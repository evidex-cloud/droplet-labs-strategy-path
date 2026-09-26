---
id: peg-games
prereqs: stag-hunt-trust, coordination-focal, case-2008-incentives, token-governance
demo: peg-run-simulator
---

# Peg Games & Bank Runs: Diamond–Dybvig & the Collapse of Terra

## @hook
A bank turns “assets that pay off in three years” into “deposits you can withdraw today.” It is finance's most useful trick and its most dangerous game: **if everyone believes nobody will run, nobody needs to; if everyone believes others will run, the first out the door survives.** Diamond and Dybvig wrote that two-equilibrium structure down in 1983 and won the Nobel for it in 2022. Rename the players and the same table describes sterling in 1992, money-market funds in 2008, Silicon Valley Bank and USDC in 2023, and Terra/UST, which erased roughly forty billion dollars in about a week in 2022. This lesson works the run out with 100 depositors and real numbers, drops stablecoins into the same model, and ends with a worksheet for the question “can my product be run on?” **It is a thinking framework and a set of historical cases, not investment advice.**

## @intuition
A small bank has 100 depositors with 1 dollar each. It has lent the 100 dollars to a factory that will repay 150 in three years. The catch: depositors may need cash sooner — say 20 of them next year. The bank's promise is **“come any time, take your dollar, every cent of it.”** To keep it, the bank must liquidate part of the loan early, and an early-liquidated loan is worth only 80 cents on the dollar: every dollar of cash costs 1.25 dollars of loan.

If only those 20 show up, everything works. The bank sells 25 dollars of loan for 20 of cash; the remaining 75 grows to 112.5 in three years and is split among the other 80 people — 1.41 each. **The impatient got liquidity, the patient got a return, everyone is better off.** That is why banks exist; Diamond and Dybvig called it liquidity transformation.

Now a rumor spreads: “the bank is in trouble.” You don't need your money, but you think: if everyone else withdraws, selling the whole loan raises only 80, and the last 20 in line get nothing. **Withdrawing pays 1 as long as the cash lasts; waiting pays whatever is left after the people ahead of you.** If you believe enough others will run, running is your best response. Everyone reasons the same way, everyone runs, and the bank really fails — **the rumor fulfills itself**.

Notice the most important detail: **nothing happened to the factory.** The loan will still pay 150 in three years. The bank died not because its assets went bad but because **beliefs changed**. This is the stag hunt of [[stag-hunt-trust|Stage 2.4]]: waiting together (the stag) is best for everyone, but the moment you suspect others will bolt (the hare), you bolt too. There are two equilibria — everyone waits, or everyone runs — and which one you get depends on the focal points of [[coordination-focal|Stage 2.2]]. A headline, a screenshot, an influencer's post: any can be the “sunspot” that pushes 100 people into the bad equilibrium at once.

The model earned a Nobel in 2022 not only because it explains the bank failures of the 1930s but because its structure **is everywhere**: a fixed exchange rate, a money-market fund's “one dollar net asset value,” a stablecoin's “one token equals one dollar,” and, inside your own product, “points redeemable any time.” **Anything that promises redemption at face value on demand, backed by assets that cannot be sold at face value on demand, is a Diamond–Dybvig bank.** The differences come down to three questions: what are the assets behind the promise? Who steps in at the last moment? How fast can the run go?

In May 2022 Terra/UST gave the most brutal answer to all three: its “assets” were another token issued by the same system, there was no outside lender of last resort, and the run moved at on-chain speed. Roughly forty billion dollars went to zero in about a week — not because the code had a bug, but because **the code had written the run equilibrium in.**

**In this lesson we break it into six pieces:**

- **① A bank with 100 depositors: the Diamond–Dybvig two equilibria**
- **② When does a run happen? Sunspots, global games and three remedies**
- **③ A peg is the same game: exchange rates, money funds and three kinds of stablecoin**
- **④ Terra/UST: a bank whose reserves were its own stock**
- **⑤ A design checklist for a robust peg: from the checklist to MiCA**
- **⑥ Your product's run threshold: founder arithmetic and machine-speed runs in the AI era**

## @mechanics
### ① A bank with 100 depositors: the Diamond–Dybvig two equilibria

Douglas Diamond and Philip Dybvig's 1983 paper in the Journal of Political Economy, “Bank Runs, Deposit Insurance, and Liquidity,” stripped a bank down to its skeleton: three dates, one asset and a crowd of depositors.

- **\(t=0\)**: \(N=100\) depositors put in 1 each. The bank invests in a **long asset** worth \(R=1.5\) at \(t=2\), but only \(L=0.8\) if liquidated early at \(t=1\).
- **\(t=1\)**: a fraction \(\pi=0.2\) of depositors turn out to be “impatient” and must withdraw; the rest can wait until \(t=2\). The bank pays anyone who withdraws at \(t=1\) the amount \(r_1=1\), **first come, first served, until the cash is gone**.
- **\(t=2\)**: whatever assets remain are sold and shared equally among those who waited.

Only one variable matters: **the fraction \(f\) who actually withdraw at \(t=1\)**, between 0.2 (the impatient) and 1. Write the payoffs to waiting and running as functions of \(f\):

$$
\begin{aligned}
&\text{Run (withdraw at } t=1\text{):}\\
&\quad \text{pays } r_1 = 1 \text{ as long as } f \le L/r_1 = 0.8;\\
&\quad \text{if } f > 0.8 \text{ the bank fails on the spot}\\
&\quad \text{and you are paid with probability } 0.8/f\\
&\text{Wait (withdraw at } t=2\text{):}\\
&\quad \text{pays } R \times \frac{1 - f \cdot r_1/L}{1 - f} = 1.5 \times \frac{1 - 1.25f}{1 - f} \text{ for } f < 0.8;\\
&\quad \text{otherwise } 0
\end{aligned}
$$

The second formula: every dollar paid out requires selling 1.25 dollars of the asset; after paying \(f \times 100\) people, \(100 - 125f\) remains, grows by 1.5, and is shared among \((1 - f) \times 100\) people. For example:

- \(f = 0.2\) (only the impatient withdraw): waiting pays \(1.5 \times 0.75 / 0.8 = \) **1.41** — far better than running.
- \(f = 0.5\): waiting pays \(1.5 \times 0.375 / 0.5 = \) **1.125** — still better.
- \(f = 0.7\): waiting pays \(1.5 \times 0.125 / 0.3 = \) **0.625** — running is better.
- \(f = 0.8\): the asset is entirely sold; those who waited get **0**.

Where is the dividing line? Set \(1.5(1 - 1.25f) = 1 - f\): **\(f^{*} = 4/7 \approx 0.57\)**. In general,

$$
f^{*} = \frac{(R - r_1) \cdot L}{r_1 \cdot (R - L)}
$$

**If you believe fewer than 57% will withdraw, waiting is your best response; above 57%, running is.** That is the stag hunt of [[stag-hunt-trust|Stage 2.4]]: “wait” is the stag — a high payoff that depends on others waiting too — and “run” is the hare — a flat 1 that depends on nobody. Two Nash equilibria:

- **The good equilibrium**: only the 20 impatient withdraw; the other 80 get 1.41 each. Nobody wants to deviate — withdraw early and you get 1 instead of 1.41.
- **The bad equilibrium**: all 100 run. Liquidation yields 80; the first 80 in line get 1, the last 20 get 0, the expected payoff is 0.8. Nobody wants to deviate here either — wait, and you get 0 for certain.

**Same bank, same loan, same depositors: in one equilibrium everyone gets more than 1, in the other the average is 0.8 and 20 people lose everything.** What decides the equilibrium is not the asset. It is expectations.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Wait vs run: payoffs as a function of the withdrawing share f (R=1.5, L=0.8, r₁=1)</text><rect x="70" y="40" width="303" height="210" fill="var(--green-soft)" opacity="0.35"/><rect x="373" y="40" width="227" height="210" fill="var(--red-soft)" opacity="0.45"/><path d="M70 40 V250 H600" fill="none" stroke="var(--line)" stroke-width="1.5"/><g font-size="10" fill="var(--muted)"><text x="62" y="57" text-anchor="end">1.5</text><text x="62" y="123" text-anchor="end">1.0</text><text x="62" y="253" text-anchor="end">0</text><text x="70" y="265" text-anchor="middle">0</text><text x="176" y="265" text-anchor="middle">0.2</text><text x="373" y="265" text-anchor="middle">0.57</text><text x="494" y="265" text-anchor="middle">0.8</text><text x="600" y="265" text-anchor="middle">1</text><text x="600" y="282" text-anchor="end" font-size="11">share f withdrawing at t=1 →</text><text x="180" y="245" font-size="9.5">impatient π=0.2</text></g><line x1="373" y1="40" x2="373" y2="250" stroke="var(--orange)" stroke-width="1.5" stroke-dasharray="5 3"/><text x="378" y="52" font-size="10.5" font-weight="700" fill="var(--orange-ink)">threshold f*=4/7</text><polyline points="70,53 176,65.5 282,86 335,102 373,119 388,127 441,168 467,201 483,230 494,250" fill="none" stroke="var(--green)" stroke-width="2.5"/><polyline points="70,119 494,119 520,126.5 547,133 600,145" fill="none" stroke="var(--red)" stroke-width="2.5"/><text x="80" y="112" font-size="11" font-weight="700" fill="var(--green)">payoff to waiting (depends on others)</text><text x="75" y="140" font-size="11" font-weight="700" fill="var(--red)">payoff to running (=1 until the bank fails)</text><circle cx="176" cy="65.5" r="6" fill="var(--green-soft)" stroke="var(--green)" stroke-width="2"/><text x="60" y="38" font-size="10" fill="var(--ink)">good equilibrium: only the impatient withdraw, waiters get 1.41</text><circle cx="600" cy="145" r="6" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2"/><text x="596" y="165" text-anchor="end" font-size="10" fill="var(--ink)">bad equilibrium: all run, 0.8 each</text><text x="498" y="240" font-size="9.5" fill="var(--red)">f=0.8: bank fails</text><text x="222" y="228" text-anchor="middle" font-size="10" fill="var(--green)">waiting is the best response</text><text x="540" y="228" text-anchor="middle" font-size="10" fill="var(--red)">running is best</text></svg><figcaption>The green line is the payoff to waiting, falling as the withdrawing share \(f\) rises; the red line is the payoff to running, flat at 1 until the bank fails. They cross at \(f^{*}=4/7\); each endpoint is a Nash equilibrium — the stag hunt, in banking form.</figcaption></figure>

### ② When does a run happen? Sunspots, global games and three remedies

Two equilibria answer “can a run happen?” but not “when?” The original answer was the **sunspot**: any signal that everyone sees and believes everyone else sees can push all 100 depositors into the bad equilibrium at once — even if it has nothing to do with the bank's assets. That is the focal point of [[coordination-focal|Stage 2.2]]: a run needs only a **shared belief**, not bad assets. But bad assets make the belief easy to focus on.

If any sunspot will do, the theory predicts nothing. In 1998 Stephen Morris and Hyun Song Shin broke the deadlock with **global games**, and in 2005 Itay Goldstein and Ady Pauzner transplanted the idea into the Diamond–Dybvig bank. The move: depositors lack common knowledge of the fundamentals (say, the true liquidation value \(L\)); instead **each receives a private signal with a little noise**, and that sliver changes everything. “I see \(L\) looks a bit low” implies “others probably see something similar,” and “others will run” implies “I should run.” **The multiplicity collapses to a single threshold**: below some computable \(L^{*}\), a run happens for certain; above it, it does not.

How do you compute it? The “marginal depositor” at the threshold knows almost nothing about how many others will run — her best guess is that \(f\) is uniform on \([\pi, 1]\) — and she is indifferent: under that distribution the average payoff to waiting equals the average payoff to running. With the parameters of ① (\(R=1.5\), \(r_1=1\), \(\pi=0.2\)) the numerical answer is **\(L^{*} \approx 0.89\)**. Only if the emergency sale value is at least 0.89 does this bank escape a run; our example, with \(L=0.8\), is below it even though its critical share of 57% looked safe. Why so harsh? Because the payoff to waiting crashes to 0 once \(f\) exceeds 0.8, dragging the average down, and the marginal depositor would rather run first. So: **the more generous \(r_1\), the lower \(L\), the smaller \(R\), the higher \(L^{*}\) and the larger the run region.** “How bad must the bank be before it gets run on?” now has a number; the demo's global-games mode lets you watch it move.

Three remedies follow, each redrawing one line in the figure of ①.

- **Deposit insurance.** The government promises that those who wait receive at least 1, whatever happens to the bank. The green line is now never below the red at any \(f\) — **the “run” best-response region disappears and the bad equilibrium ceases to exist** — and it costs almost nothing, because nobody runs and the insurance is never triggered. That is the paper's central policy conclusion, and why US bank runs all but vanished after 1933.
- **Suspension of convertibility.** The bank announces in advance that at \(t=1\) it will pay 20 people and close. Now, however loud the rumor, those who wait receive 1.41 — provided \(\pi\) is known. This is the commitment of [[chicken-commitment|Stage 2.3]]: **tie your hands in advance and the bad equilibrium has nowhere to stand.** The weakness: \(\pi\) is usually uncertain, and if 30 people genuinely need cash the 21st is locked out.
- **A lender of last resort.** Walter Bagehot's 1873 Lombard Street gave the rule still quoted today: lend freely to solvent but illiquid banks, against good collateral, at a penalty rate. It pulls \(L\) from 0.8 back to 1: the assets never have to be dumped, so the red line never overtakes the green.

All three share one side effect: **moral hazard** ([[moral-hazard|Stage 4.5]]). Once depositors stop watching the assets, the bank has every incentive to buy riskier ones — someone else covers the downside. The 2008 crisis of [[case-2008-incentives|Stage 15.3]] was largely that side effect surfacing after seventy years of medication. So real designs pair the three remedies with a bitter one: insurance is capped (250,000 dollars in the US), the lender of last resort demands collateral and a penalty rate, regulators require capital — all ways to **preserve some of the run's disciplining threat**.

A subtle corollary comes from Morris and Shin's 2002 “Social Value of Public Information”: **more transparency is not always safer**. Public bad news is dangerous not only because it is bad but because it is **common knowledge** — everyone knows everyone else saw it — so it becomes the coordinate people run on. The lesson is not secrecy but that what you publish must be **complete and verifiable** ([[cheap-talk|Stage 4.4]]). Half-transparency is the most dangerous kind.

### ③ A peg is the same game: exchange rates, money funds and three kinds of stablecoin

Replace “deposit” with anything that promises redemption at a fixed price and not a word of the model changes.

**Fixed exchange rates.** On “Black Wednesday,” 16 September 1992, Britain was forced out of the European Exchange Rate Mechanism. The Bank of England had promised to buy sterling at a fixed rate against the mark; its “asset” was the foreign-exchange reserve, its \(L\) the rate once that reserve ran out. Maurice Obstfeld's 1996 “second-generation” crisis models say it plainly: if defending the peg (rate hikes, unemployment) is costly enough, **a speculative attack can be a self-fulfilling equilibrium** even when the fundamentals could have held. George Soros was the **coordinator** who pushes the 100 depositors past 57% — he reportedly made about a billion dollars — but what broke the peg was everyone who ran after him. The Thai baht in 1997: same table.

**Money-market funds.** On 16 September 2008, the day after Lehman failed, the Reserve Primary Fund, holding roughly 785 million dollars of Lehman paper, “broke the buck” at 0.97. No insurance, first come first served: the industry lost hundreds of billions in a week until the Treasury announced a temporary guarantee. **The bad equilibrium of ①, with “bank” replaced by “fund.”**

**Stablecoins** are this game's 2020s incarnation. They promise “one token equals one dollar” and come in three kinds, corresponding to three settings of \(L\):

1. **Fully reserved, fiat-backed** (USDC, USDT): the assets are dollars and short-term Treasury bills. In theory \(L \approx 1\) and a run is impossible — **provided the reserves are truly liquid and truly there.** On 10 March 2023 Silicon Valley Bank failed; Circle disclosed that roughly 3.3 billion of USDC's roughly 40 billion dollars of reserves sat there, and USDC traded down to about 0.88 that weekend. **A run on the reserve's bank was transmitted to the coin** — USDC had done nothing wrong except place 8% of its assets in a bank being run on. On 12 March the Treasury, the Fed and the FDIC announced that all SVB deposits would be protected; USDC was back at a dollar the next day. **Diamond and Dybvig's deposit-insurance result, demonstrated live forty years later: announce the insurance and the reason to run evaporates.**
2. **Crypto over-collateralized** (DAI): for every dollar of DAI, roughly 1.5 dollars or more of ETH and other collateral is locked up. Its \(L\) is set by liquidation auctions — the liquidations of [[amm-mev|Stage 18.3]] are this model's “fire sale.” On 12 March 2020 ETH fell by about half in a day; congestion let some auctions clear near zero, leaving MakerDAO several million dollars of bad debt (approximate). In a crash its \(L\) can drop within minutes to the most dangerous region of ①.
3. **Algorithmic / under-collateralized** (Terra/UST): no outside asset at all — only another token issued by the same system. That is the next section.

In the language of ①: **the first relies on a high \(L\), the second on a large \(R\) with a buffer, the third has nothing — its \(L\) is its own share price.**

### ④ Terra/UST: a bank whose reserves were its own stock

Mechanism first, then the model ([[five-step-modeling|Stage 16.1]]).

**The mechanism.** Terra had two tokens: the stablecoin UST (target 1 dollar) and the equity-like LUNA (floating). The protocol promised an **arbitrage channel**: anyone could swap 1 UST for “one dollar's worth of LUNA,” newly minted at market price, and vice versa (the LUNA burned). If UST fell to 0.98, an arbitrageur could buy UST, swap it for a dollar of LUNA, sell, pocket 2% — shrinking the UST supply and pushing the price back to 1. **The peg rested not on reserves but on an arithmetic promise to mint and burn.** Its “asset” was LUNA's market value — about 40 billion dollars at the April 2022 peak — against about 18 billion dollars of UST: on paper, a “collateral ratio” above 200%.

Where did demand for UST come from? Largely from Anchor, the ecosystem's lending protocol, which paid roughly 19–20% a year on UST deposits — far more than borrowing interest could support, the gap filled from a foundation subsidy pool that, as reported, needed repeated top-ups in early 2022. That is the cold-start subsidy of [[platforms-as-designers|Stage 7.5]] and the “mercenary capital” of [[token-governance|Stage 18.2]]: **money that came for the 20% would leave when the 20% went.** In the language of ①: a bank with a very high \(r_1\).

**Into the model.** What is this bank's \(L\)? Every dollar of UST redeemed mints a dollar of new LUNA that is sold into the market, and LUNA's value is “confidence in Terra,” whose core use was UST — so UST redemptions *are* declines in LUNA's value:

$$
\begin{aligned}
&\text{UST selling} \to \text{LUNA minted} \to \text{LUNA supply explodes}\\
&\to \text{LUNA price falls} \to \text{the “reserve” (LUNA market cap) shrinks}\\
&\to \text{more UST selling} \to \dots
\end{aligned}
$$

This is the **cascade** of [[case-2008-incentives|Stage 15.3]], but purer than 2008: then the assets (mortgages) were at least outside the bank; Terra's asset was **its own stock**. A bank whose reserve is its own equity has an \(L\) that is a decreasing function of \(f\) — the more people run, the less what remains is worth. In the figure of ①, the green line falls more steeply and the threshold \(f^{*}\) slides leftward from 57%. **The run equilibrium was there from day one; the 20% yield only raised the stakes.**

**The events, as reported (figures approximate).** Around 7 May 2022 Terra was migrating UST's main on-chain liquidity from one Curve pool to a new one, leaving the pool thin. At that moment several hundred million dollars of UST were sold in concentrated fashion and UST slipped to about 0.98. A small deviation — but **public information**: everyone saw that everyone else had seen it (the Morris–Shin point of ②). Anchor deposits drained from about 14 billion dollars to a few billion within days; the foundation's roughly 3 billion dollars of bitcoin, deployed to defend the peg, was a lender of last resort arriving late and too small. On 9 May UST broke 0.70; LUNA's supply ballooned from about 350 million tokens to more than 6 trillion and its price fell from above 80 dollars to below 0.0001. By around 13 May UST traded near 0.10, and more than forty billion dollars of combined value had gone to zero. **The threshold was crossed on 7 May — not because anyone proved Terra worthless, but because large redemptions plus thin liquidity made “others will run” common knowledge.**

Attack or organic collapse? Still an open question: some read the timing as a deliberate short, others argue that with crypto falling and the Anchor subsidy unsustainable, collapse was a matter of time. **In equilibrium the two stories are indistinguishable**: a bad equilibrium can be triggered by anyone at any moment. “Who lit the match” is a criminal question; “why was the house full of kindling” is the design question.

**The steelman for algorithmic stablecoins.** The idea comes from Robert Sams's 2014 “seigniorage shares”: central banks do not hold 100% reserves either; they issue money against expected future seigniorage, so why can't a protocol? Basis raised about 133 million dollars for this in 2018 and returned it, citing regulation. **Sovereign money really does work this way.** But sovereign money has two things a protocol lacks: an **outside** asset that does not move with demand for the currency — tax revenue — and legal-tender status, which gives demand that cannot evaporate overnight. Without those, “expected seigniorage” becomes “the expectation that someone will buy later,” and the model collapses back to the bad equilibrium of ①. Hence the **stablecoin trilemma**: decentralization, capital efficiency, peg stability — pick at most two. USDC gave up decentralization, DAI capital efficiency; Terra wanted all three and lost the third. There is no counterexample yet.

### ⑤ A design checklist for a robust peg: from the checklist to MiCA

Apply the checklist of [[mechanism-checklist|Stage 16.3]] to a “peg”; each line maps to a parameter in the figure of ①:

- **Outside, liquid, verifiable reserves** (raise \(L\)). “Outside” rules out your own token; “liquid” rules out long-dated bonds — SVB showed that even Treasuries turn illiquid in a rate-hiking cycle if their duration is long; “verifiable” is the problem of [[cheap-talk|Stage 4.4]]: an accountant's “attestation” is a snapshot, not an audit, and an on-chain “proof of reserves” proves the assets exist but not that the liabilities stop there — the reason Tether was questioned for years.
- **Redemption at par with published capacity, and a pre-announced, credible circuit breaker** (the commitment of [[chicken-commitment|Stage 2.3]]). Promising redemption but processing a sliver a day is a failure line far to the left; “once daily redemptions exceed \(X\%\) of supply, requests are queued” is far more credible written into the rules than announced mid-crisis — an ad hoc announcement is itself bad news. Money-fund regulation absorbed this after 2008 (fees and gates).
- **A lender of last resort or insurance** (lift the whole green line). Banks have central banks and deposit insurance; stablecoins, for the most part, have **nobody** — the most fundamental difference between the two, and one every “crypto bank” should print on its front page.
- **Transparency that shrinks the run region** (the Morris–Shin point of ②): daily, complete, reconcilable disclosure, not a half-disclosed piece of bad news that becomes a focal point.
- **No self-referential backing** (\(L\) must not be a function of \(f\)). Anything that “guarantees A's stablecoin with A's token,” however wrapped, is Terra. FTX in November 2022 was, as reported, this structure: customer assets diverted, the hole filled with the exchange's own FTT token; when the run came, both went to zero together, leaving a gap of about 8 billion dollars.

Regulators are turning the checklist into law. The EU's MiCA (adopted 2023, in force for stablecoins from 2024) requires issuers of “e-money tokens” to hold full, segregated, liquid reserves, gives holders a right to redeem at par at any time, and bans paying interest on the tokens — aimed squarely at Anchor-style subsidies. The US stablecoin legislation of 2025 (as reported) requires 1:1 reserves in cash and short-term Treasuries, monthly disclosure, and excludes algorithmic designs. **These laws force \(L\) to 1, \(r_1\) to 1 and the subsidy to zero — turning a bank back into a warehouse**, at the price of the trilemma's other two corners.

### ⑥ Your product's run threshold: founder arithmetic and machine-speed runs in the AI era

You may already operate a Diamond–Dybvig bank. Check: does your product carry a **liability redeemable at face value on demand** whose matching assets cannot be sold at face value on demand? A marketplace's **escrow float** (sellers withdraw at will while the platform lends the float to merchants); **points and prepaid balances** (gym memberships, coffee-app credit, airline miles); a **buy-now-pay-later** book funded by credit lines that can stop rolling; an exchange or wallet **holding customer assets** (FTX taught that lesson for everyone).

Run the numbers with the formula of ①. A prepaid coffee app: users hold 10 million in refundable balances; the company has 3 million in cash and 7 million in store fit-outs (liquidation value about 40 cents on the dollar). \(L \approx (3 + 7 \times 0.4)/10 = 0.58\), \(r_1 = 1\). **\(\text{Failure line} = L/r_1 = 58\%\)**: if 58% of users demand refunds at once, you cannot pay. The critical share \(f^{*}\) is lower still — if the remaining users expect less than face value from what is left, refunding is their best response too. Add one operational constraint: finance can process refunds of 2% of balances per day, so the time from “a refund rumor” to “cash exhausted” is about \(3 / (10 \times 2\%) = 15\) days. **A social network that spreads the rumor five times faster compresses 15 days into 3.** The demo's third tab computes this from your own figures.

Four founder lessons:

1. **Compute your run threshold; put it in the board deck.** Liquid assets over on-demand liabilities is your \(L\); below 1, you are a bank.
2. **Design the suspension and queue rules before the run, and publish them.** A suspension announced afterward is a focal point; one announced beforehand is a commitment.
3. **Do not attract hot money with subsidies.** A 20% yield or a “top up 1,000, get 300 free” card raises \(r_1\), enlarges the run region, and attracts precisely the people who leave first ([[token-governance|Stage 18.2]]).
4. **Do not back the promise with your own equity.** Backing an on-demand liability with your own token, stock or “future revenue” makes \(L\) a decreasing function of \(f\).

**The investor's and observer's lens (not investment advice):** read the reserve composition (outside? liquid? audited by whom?) and the redemption mechanics (at par? with capacity? with a breaker?), and remember that **the yield is the price of the run risk** — if a stablecoin pays 20% while Treasuries pay 4%, much of those 16 points is you underwriting the bad equilibrium of ①.

**Runs in the AI era.** On 9 March 2023 Silicon Valley Bank faced roughly 42 billion dollars of withdrawal requests in a single day, much of it coordinated within hours through founder group chats and Twitter — the first “social-media bank run,” orders of magnitude faster than the queues of the 1930s. Now replace the depositors with AI agents ([[ai-agents-players|Stage 19.1]]): a treasury agent whose rule is “if a bank's CDS spread or a stablecoin's discount crosses a threshold, move the funds.” It does not panic or sleep. Thousands of such agents reading the same public data cross the same threshold **in the same second** — in the global game of ②, signal noise goes to zero, and less noise means more synchronized action. Three implications:

- **Design circuit breakers for algorithmic participants.** Human runs take hours, so a suspension can be announced after a board meeting; machine runs take seconds, so the rule must be **written into the code in advance and triggered automatically** ([[ai-agents-players|Stage 19.1]]).
- **A mechanical run needs no rumor.** When every agent monitors the same threshold, the threshold is the focal point, acted on by everyone the instant it is crossed.
- **With instantaneous coordination, only outside assets and credible suspension stop runs.** Deposit insurance still works (it changes payoffs, not speed); anything that relies on “everyone calm down” is finished.

**Honest limits.** First, Diamond–Dybvig is a highly stylized model, and its authors said so: it explains neither why banks choose such fragile contracts nor the dynamics of a run in progress. Second, the “panic versus fundamentals” debate is empirically unresolved: Gary Gorton (1988) found most nineteenth-century American panics predictable from leading indicators of recession, and Calomiris and Mason (2003) found that Depression-era failing banks mostly did have weaker assets — **pure sunspot runs are rare in the data; most runs are a conspiracy of bad fundamentals and bad expectations**, which is what global games capture. Third, stablecoin reserve data are largely self-reported and Terra's flows have competing accounts; every figure here is “as reported, approximate.” Fourth, the model treats depositors as identical rational agents, while the loss aversion of [[prospect-theory|Stage 8.2]] plainly matters in real runs.

## @analogy
Picture the coat check in a small town. In winter, 100 people leave their coats and get a tag redeemable at any time. The owner is clever: most people won't return until spring, so he rents 80 coats to a theater company in the next town and gets them back, with a fee, in spring. Idle coats earn nothing; the owner earns a fee, depositors pay less for storage.

One day a sentence goes around town: “the coat check doesn't have enough coats.” You don't need yours yet, but you think: if everyone else collects, there are only 20 coats on the rack and latecomers get nothing — so I'd better go now. Everyone thinks the same, and 100 people crowd the door. The owner really has only 20 coats; the theater's 80 won't be back until spring. The coat check fails. The theater is fine.

Three things could have prevented the scene. The council announces “anyone who can't get their coat gets a new one from the town,” and nobody hurries (deposit insurance). The owner hangs a sign, “at most 20 coats a day,” and people, knowing their coat isn't going anywhere, stop running (suspension). Or the pawnshop next town over advances the money for 80 coats against the theater's contract (lender of last resort). **Terra's story is a coat check that rented out every coat and kept on the rack not coats but shares in the coat check itself — when the run came, shares and coats vanished together.** The AI-era twist: the depositors are now 100 robots with sensors, at the door in the same second the first coat goes missing.

## @misconceptions
- **“Runs happen because the bank's assets went bad.”** — Diamond and Dybvig's central insight is the opposite: **a bank with perfectly sound assets can be run on**, because a run is a self-fulfilling equilibrium — running is the best response to “others will run.” Bad assets make that belief easier to focus on (the global-games threshold is crossed sooner), but they are not necessary. USDC's depeg in March 2023 is a case of “assets fine, beliefs changed first.”
- **“A stablecoin with a collateral ratio above 100% is safe.”** — What matters is not the ratio but **what the collateral is and whether it can be sold at value during a run**. Terra's “collateral ratio,” measured at market prices, once exceeded 200%, but the collateral was LUNA, issued by the same system, whose value fell with every redemption — \(L\) was a decreasing function of \(f\), so the ratio went to zero automatically in the run. Only outside, liquid assets count.
- **“Global games prove runs are always driven by fundamentals, so ‘panic’ doesn't exist.”** — Global games say that, given noisy private signals, the **threshold** at which a run occurs is determined by fundamentals — and that threshold is typically well above the point where the assets are genuinely insufficient. Between the threshold and true insolvency lies a region of banks that **could have survived on fundamentals but are run on anyway**. Panic did not disappear; it became computable.
- **“More transparency always reduces runs.”** — Morris and Shin (2002) showed that public information, being common knowledge, becomes a coordinate for collective action; a half-disclosed piece of bad news (“8% of reserves sit at that bank”) can trigger a run more readily than no disclosure. The right conclusion is not secrecy but that **transparency must be complete, verifiable and paired with buffers**, so that public information pushes people toward the good equilibrium, not the bad one.
- **“Deposit insurance is expensive — a taxpayer subsidy to banks.”** — In the Diamond–Dybvig model a credible guarantee almost **never has to pay out**: it removes the reason to run, the bad equilibrium never occurs, and the insurance is never triggered. Its real cost is not payouts but moral hazard — a bank whose depositors no longer watch its assets will take more risk. That is why insurance is capped and paired with supervision and capital requirements.

## @quiz
1. In the Diamond–Dybvig bank with 100 depositors, a long asset worth 1.5 at \(t=2\) but 0.8 if liquidated at \(t=1\), and early withdrawals paid 1: above what withdrawing share \(f\) does running become the best response?
   - [ ] 20% (the share of impatient depositors)
   - [ ] 80% (the share at which the bank fails outright)
   - [x] About 57% (4/7)
   - [ ] 50%
   > Set the waiting payoff \(1.5(1 - 1.25f)/(1 - f)\) equal to the running payoff 1 and solve: **\(f^{*} = 4/7 \approx 0.57\)**. Below it waiting is better; above it running is. 80% is where the asset is entirely sold and the bank fails on the spot; 20% is merely the number who must withdraw — neither is the threshold.

2. In March 2023 USDC fell to about 0.88 and returned to 1 the day after the US government announced that all Silicon Valley Bank deposits would be protected. In this lesson's terms, the most accurate description is:
   - [ ] USDC's reserve assets had gone bad and the government filled Circle's hole
   - [x] A run on the reserve's bank was transmitted to the stablecoin; deposit insurance removed the reason to run and the bad equilibrium vanished
   - [ ] An algorithmic stablecoin's reflexive spiral was interrupted by the government
   - [ ] USDC minted new tokens to push the price back to a dollar
   > USDC's reserves were sound; about 8% simply sat at a bank being run on. The government's guarantee lifted the payoff to waiting back above par, so **the run best-response region disappeared** — Diamond and Dybvig's deposit-insurance result. USDC is not algorithmic, and it did not restore the peg by minting.

3. Why couldn't Terra/UST's “collateral ratio” of more than 200% prevent the run?
   - [ ] Because 200% was not high enough; 300% was needed
   - [ ] Because Anchor's 20% yield was too low to retain funds
   - [x] Because the collateral, LUNA, lost value with every UST redemption — the reserve was the same system's equity, so the liquidation value was a decreasing function of the run share
   - [ ] Because Ethereum congestion caused the liquidation auctions to fail
   > Redeeming UST minted and dumped LUNA, and LUNA's value depended on demand for UST, so **redemption itself destroyed the collateral**. Any structure that “backs the promise with its own equity” behaves this way, and the ratio's number is meaningless. Failed liquidation auctions were DAI's problem in March 2020, not Terra's.

4. A prepaid-balance app: users hold 10 million in refundable balances; the company has 3 million in cash and the rest in store fit-outs (liquidation value 40%). Finance can process refunds of at most 2% of balances per day. Which set of conclusions is correct?
   - [x] Failure line about 58%; under a sustained refund rumor, cash lasts about 15 days; a pre-announced queue rule reduces the incentive to run
   - [ ] Failure line 30%; cash lasts 3 days; a queue rule accelerates the run
   - [ ] Failure line 100%, since store assets can also be sold; there is no run risk
   - [ ] Failure line 70%; raising the top-up bonus will keep users from leaving
   > \(L = (3 + 7 \times 0.4)/10 = 0.58\), so 58% of users refunding at once cannot be paid; at \(2\% \times 10\) million \(= 200{,}000\) a day, 3 million lasts about **15 days**. A pre-announced queue or suspension rule is a credible commitment that tells those who stay their money is safe, which **shrinks** the run region; a bigger top-up bonus raises \(r_1\) and enlarges it.

5. Once depositors are replaced by AI agents that move funds automatically when a threshold is crossed, which conclusion about peg design does this lesson say must change most?
   - [ ] Deposit insurance stops working because machines don't care about payoffs
   - [x] Suspension rules must be written into code in advance and trigger automatically, because machine runs take seconds and near-zero signal noise makes action almost perfectly synchronized
   - [ ] AI will eliminate runs because agents are more rational than people
   - [ ] More transparency is all that is needed, since AI can judge a bank's safety on its own
   > In global games, less noise means more synchronization; thousands of agents reading the same public data cross the same threshold in the same second. Deposit insurance still works (it changes payoffs), but anything that relies on “announce later” or “everyone calm down” fails — **the breaker must be pre-written and automatic** ([[ai-agents-players|Stage 19.1]]). Publishing more thresholds only creates more focal points.

## @further
- [Diamond & Dybvig (1983), “Bank Runs, Deposit Insurance, and Liquidity”, Journal of Political Economy — the original two-equilibrium model and the deposit-insurance result](https://www.journals.uchicago.edu/doi/10.1086/261155)
- [Nobel Prize in Economic Sciences 2022: Bernanke, Diamond and Dybvig — official summary with popular-science background](https://www.nobelprize.org/prizes/economic-sciences/2022/summary/)
- [Goldstein & Pauzner (2005), “Demand-Deposit Contracts and the Probability of Bank Runs”, Journal of Finance — the global-games version of Diamond–Dybvig](https://onlinelibrary.wiley.com/doi/10.1111/j.1540-6261.2005.00762.x)
- [Walter Bagehot (1873), Lombard Street — the source of the lender-of-last-resort rule (full text at Econlib)](https://www.econlib.org/library/Bagehot/bagLom.html)
- [Regulation (EU) 2023/1114 (MiCA) — official text, including reserve and redemption rules for stablecoins](https://eur-lex.europa.eu/eli/reg/2023/1114/oj)
