---
id: dao-sybil
prereqs: commons-ostrom, token-governance, vcg, reputation-systems
demo: sybil-resistance-lab
---

# DAOs, Collective Action & Sybil Attacks: Mechanism Design without Identity

## @hook
Almost every mechanism in this course — one person one vote, quadratic voting and funding, VCG, referral bonuses, airdrops, reputation — quietly assumes one thing: **“a person” is a countable unit**. Blockchains removed that assumption. A new wallet costs almost nothing, so one attacker can be a thousand “people.” That is the **Sybil attack**, and it is not a bug in any one protocol: it is the common enemy of every mechanism that depends on identity. In this lesson we pull identity out into the open as the axiom everything else was leaning on: which mechanisms collapse without it, what each of seven defenses costs, how a DAO — an Ostrom commons written in code — scores against the eight design principles, and what happens when a governance vote acquires a cash price. For founders this is not a crypto curiosity: every growth mechanism you run — referrals, points, free tiers — is a Sybil target.

## @intuition
Start in 2002. John Douceur of Microsoft Research asked a plain question in a short paper called “The Sybil Attack”: in a peer-to-peer network with no central authority, how do you know the hundred nodes on the other side of the wire are not one computer? His answer was cold: **you can't.** As long as minting a new identity is cheap enough, one entity can present as many identities as it likes, and nobody inside the network can tell them apart. The name comes from a book about a woman with many personalities.

Why does it matter? Nearly every mechanism we have studied counts heads:

- One person one vote ([[voting-social-choice|Stage 12.3]]) counts people.
- Quadratic voting and funding ([[voting-social-choice|Stage 12.3]], [[token-governance|Stage 18.2]]) use a square root to tame the rich — assuming each person has one account.
- VCG ([[vcg|Stage 5.3]]) charges each participant the cost he imposes on others — assuming “each participant” is one participant.
- Reputation systems ([[reputation-systems|Stage 17.1]]) treat each review as an independent voice.
- Even the \(n\) in the cartel formula of [[collusion-cartels|Stage 3.4]] is a count of firms.

Remove identity and each fails in its own way. One person one vote becomes one wallet one vote. Quadratic funding was meant to reward “projects many people care about,” but a donor who splits 1,000 into 100 accounts turns a match of 0 into 99,000. In VCG a bidder who splits into two “false names” cuts his payment from 8 to 0 — Yokoo, Sakurai and Matsubara's 2004 theorem: **VCG is not false-name-proof**. A referral program pays 20 per invited user while a fake account costs 2 — a 900% return for the attacker.

The twist is that blockchains already solved the Sybil problem once — but only at the **consensus** layer. [[consensus-as-game|Stage 18.1]] showed that Satoshi's trick was not to identify people but to **price each vote**, in hash power or stake: power is counted in hashes, not heads. But the moment you move from consensus to **governance and distribution** — how the treasury is spent, who gets the airdrop, which public good gets matched — “a price per vote” is no longer enough, because the whole point of those mechanisms is to distinguish people from money. Counting people with money is handing governance to money.

That makes the DAO — the decentralized autonomous organization — a superb laboratory. It is the **Ostrom commons** of [[commons-ostrom|Stage 12.2]]: a shared treasury, appropriators, rules they wrote themselves — except that the rules are code, the members are wallet addresses, entry and exit are free, and nobody knows who anybody is. Ostrom's first principle is “clearly defined boundaries.” What happens to a commons whose boundary is wide open? The DAO of 2016 gave the first answer, at a cost of roughly fifty million dollars.

The other half of this lesson is what happens when a governance vote acquires a **cash price**. If one vote directs a million dollars and each voter cares only a little, the rational move is to sell it — Olson's logic ([[public-goods|Stage 12.1]]), made worse by on-chain transparency, which makes bribes verifiable and automatically settled. The “Curve wars” turned this into a public marketplace. The lesson: **any valuable vote without identity and secrecy behind it becomes an auction** ([[four-auctions|Stage 6.1]]).

Finally, AI upgrades the problem from “cheap” to “convincing”: a language model can give a thousand fake identities their own voice, history and circle of friends. Identity is becoming both more expensive and more valuable.

**In this lesson we break it into six pieces:**

- **① The hidden axiom: every mechanism counts people, and people are not free**
- **② The DAO as a commons in code: an audit against Ostrom's eight principles**
- **③ Seven weapons against Sybils: each trades privacy, decentralization or cost for robustness**
- **④ Collective action inside DAOs: apathy, delegation, bribe markets and exit**
- **⑤ Founder arithmetic: every growth mechanism you run is a Sybil target**
- **⑥ The AI era: mechanism design when “one person” is no longer a natural unit**

## @mechanics
### ① The hidden axiom: every mechanism counts people, and people are not free

Write the attack as a game. The attacker has one real identity and can mint \(k\) fake ones at cost \(c\) each. His problem is:

$$
\begin{aligned}
&\text{choose } k \text{ to maximize } \pi(k) = R(k) - k \cdot c\\
&\text{where } R(k) \text{ is what } k \text{ fake identities jointly extract from the mechanism}
\end{aligned}
$$

**Referral bonuses** are the simplest case: each identity earns a fixed bonus \(b\), so \(\pi(k) = k(b - c)\). Whenever \(b > c\) profit grows linearly with no ceiling — the optimal \(k\) is “as many as you can make.” With \(b = 20\) and \(c = 2\), each fake nets 18 on an outlay of 2: a 900% ROI. A thousand fakes: 18,000 in profit, 20,000 of your budget gone.

**Airdrops by wallet** have an endogenous ceiling. A pool \(P = 1{,}000{,}000\) dollars is split equally among eligible wallets; there are \(N = 10{,}000\) honest wallets; each fake wallet costs \(c = 5\) dollars in gas and activity. With \(k\) fakes the attacker collects \(k \cdot P/(N + k)\); the marginal wallet is worth \(P \cdot N/(N + k)^{2}\), which declines; setting it equal to \(c\) gives:

$$
\begin{aligned}
k^{*} &= \sqrt{P \cdot N / c} - N\\
&= \sqrt{10^{6} \times 10^{4} / 5} - 10^{4} \approx 34{,}700
\end{aligned}
$$

So the attacker's best move is roughly 35,000 fake wallets — 78% of all eligible wallets. Each wallet's airdrop falls from 100 dollars to about 22; the attacker's profit is roughly \(776{,}000 - 174{,}000 \approx\) **600,000 dollars**. Honest users lose almost 80%, and none of it depends on the designer's intentions — only on \(P\), \(N\) and \(c\). That is the arithmetic behind the “Sybil farm” headlines around nearly every large airdrop.

**Quadratic funding** ([[token-governance|Stage 18.2]]) is wounded more deeply, because its formula explicitly rewards “many people”: a project receives the square of the sum of the square roots of its contributions:

$$
F = \Big(\sum_i \sqrt{c_i}\Big)^{2}
$$

One person gives 1,000: \(F = (\sqrt{1000})^{2} = 1{,}000\), match 0. The same person splits into 100 identities giving 10 each: \(F = (100 \times \sqrt{10})^{2} = 100{,}000\), a match of **99,000**. Buterin, Hitzig and Weyl acknowledged this soft spot in their 2019 paper: everything good about QF rests on the axiom that each \(i\) is one real person.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The same 1,000, two ways to show up: why quadratic funding needs identity</text><rect x="20" y="40" width="290" height="232" rx="8" fill="var(--surface-2)" stroke="var(--line)"/><text x="165" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="var(--blue)">Honest: 1 identity gives 1,000</text><circle cx="70" cy="118" r="18" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/><text x="70" y="122" text-anchor="middle" font-size="10.5" fill="var(--ink)">1,000</text><text x="70" y="152" text-anchor="middle" font-size="10.5" fill="var(--muted)">donor</text><defs><marker id="arrowSybEn" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--muted)"/></marker></defs><line x1="92" y1="118" x2="128" y2="118" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#arrowSybEn)"/><rect x="134" y="98" width="160" height="40" rx="6" fill="var(--surface-2)" stroke="var(--line)"/><text x="214" y="122" text-anchor="middle" font-size="11.5" fill="var(--ink)">√1000 = 31.6</text><text x="165" y="182" text-anchor="middle" font-size="11.5" fill="var(--ink)">(Σ√)² = 1,000</text><text x="165" y="212" text-anchor="middle" font-size="12" font-weight="700" fill="var(--green)">match = 1,000 − 1,000 = 0</text><text x="165" y="248" text-anchor="middle" font-size="10.5" fill="var(--muted)">QF pays for “many people care”; one rich donor gets no match</text><rect x="330" y="40" width="290" height="232" rx="8" fill="var(--surface-2)" stroke="var(--red)"/><text x="475" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="var(--red)">Sybil: 100 identities give 10 each</text><circle cx="362" cy="118" r="9" fill="var(--red-soft)" stroke="var(--red)" stroke-width="1.5"/><circle cx="386" cy="118" r="9" fill="var(--red-soft)" stroke="var(--red)" stroke-width="1.5"/><circle cx="410" cy="118" r="9" fill="var(--red-soft)" stroke="var(--red)" stroke-width="1.5"/><text x="428" y="122" text-anchor="start" font-size="11" fill="var(--muted)">…×100</text><text x="404" y="152" text-anchor="middle" font-size="10.5" fill="var(--muted)">same person, cost c per fake identity</text><rect x="500" y="98" width="110" height="40" rx="6" fill="var(--surface-2)" stroke="var(--line)"/><text x="555" y="122" text-anchor="middle" font-size="11.5" fill="var(--ink)">100×√10 = 316</text><text x="475" y="182" text-anchor="middle" font-size="11.5" fill="var(--ink)">(Σ√)² = 100,000</text><text x="475" y="212" text-anchor="middle" font-size="12" font-weight="700" fill="var(--red)">match = 99,000 − 100·c</text><text x="475" y="248" text-anchor="middle" font-size="10.5" fill="var(--muted)">at c = 2 the attacker nets 98,800; deterrence needs c ≥ 990</text><text x="320" y="292" text-anchor="middle" font-size="10.5" fill="var(--orange-ink)">The mechanism did not change — only “who is i” did</text></svg><figcaption>Quadratic funding's match depends only on “how many \(i\) there are”: the same person split into 100 identities turns a match of 0 into 99,000. A defense must raise \(c\) or make the right-hand formula stop working.</figcaption></figure>

**VCG** ([[vcg|Stage 5.3]]) fails more subtly, because for a **single identity** it keeps its famous property that truth-telling is dominant. Yokoo, Sakurai and Matsubara proved in 2004 that in combinatorial auctions VCG is not **false-name-proof**. Minimal example: two items, A and B. A rival wants only the bundle \(\{A,B\}\) and bids 8; the attacker also wants only the bundle and values it at 10. Bidding honestly, he wins and pays 8 for a surplus of 2. Now he splits into two false names: 1a bids 10 for A alone, 1b bids 10 for B alone. The mechanism gives A to 1a and B to 1b (\(20 > 8\)). What does 1a pay? Others' best welfare without 1a = 1b takes B for 10 (above the rival's 8); others' welfare with 1a present = 1b's 10. \(\text{Payment} = 10 - 10 = \) **0**, and likewise for 1b. The attacker gets something worth 10 for nothing and the seller's revenue falls from 8 to 0: the two false names shield each other from the rival, so neither appears to impose an externality. Conitzer and Yokoo (2010) made false-name-proofness an axiom and proved impossibility results: in fairly general combinatorial settings, **no mechanism is at once efficient, false-name-proof and individually rational**.

One mechanism is **naturally immune**: one token one vote. \(k\) fake wallets merely divide the same pile of tokens; voting power does not grow by a single unit — [[consensus-as-game|Stage 18.1]]'s “count cost, not heads.” The price of that immunity is that it hands governance to capital — the plutocracy of [[token-governance|Stage 18.2]]. **Sybil-immunity and anti-plutocracy are two faces of the same coin: a mechanism either counts money or counts people, and counting people forces it to answer “who is a person?”**

### ② The DAO as a commons in code: an audit against Ostrom's eight principles

A DAO is very nearly the textbook common-pool resource of [[commons-ostrom|Stage 12.2]]: a shared treasury (the resource), token holders (the appropriators) and rules they vote on themselves (the institution). The natural test is to grade real DAOs against the **eight design principles** Ostrom distilled in 1990.

**1. Clearly defined boundaries.** Who is a member? For most DAOs, “any address holding the token” — the weakest boundary there is: entry costs the token price, exit costs nothing, and nobody knows whether two addresses are one person. Ostrom meant boundaries that let members recognize one another and exclude free riders; an open, anonymous one does neither. **This is where the Sybil problem lives inside a DAO: it is the failure of the boundary principle.**

**2. Congruence with local conditions.** Quorum, thresholds and voting periods can be changed by vote in theory; in practice they are rarely tuned and usually copied from a template.

**3. Collective-choice arrangements.** The principle DAOs satisfy best: any holder can propose and vote. But one token one vote makes “the collective” capital-weighted — back to [[token-governance|Stage 18.2]].

**4. Monitoring.** DAOs overshoot: every payment and ballot is permanently public. But what is monitored is **wallets**, not **people** — you can see that 0x3f… voted yes, not that 0x3f… and 0x7a… are the same person. Perfect transparency plus zero identity: everything visible, nobody accountable.

**5. Graduated sanctions.** Almost absent. Validators can be slashed ([[consensus-as-game|Stage 18.1]]); governance participants cannot be. Vote the treasury to your own project and dump your tokens the moment the vote closes — nothing happens, because exit is free. Ostrom wanted sanctions graduated (warning, fine, expulsion); DAO sanctions have one level: none.

**6. Conflict-resolution mechanisms.** Forums, Snapshot votes, Kleros-style courts — and the unavoidable **legal wrapper** question. Wyoming passed a DAO LLC statute in 2021; the cautionary case is the CFTC's 2022 suit against Ooki DAO (as reported), where a 2023 default judgment treated the DAO as an unincorporated association, token voters potentially liable. “No legal wrapper” does not mean “no law”; it means the law finds you in the way you least wanted.

**7. Right to organize recognized.** Contested in most jurisdictions.

**8. Nested enterprises.** Large DAOs have universally grown sub-DAOs and working groups — consistent with Ostrom's observation that large commons must be layered.

Now run real cases through the checklist (as reported):

- **The DAO (2016)**: open boundary, no sanctions, no conflict resolution; the only “monitor” was the code. It raised roughly 150 million dollars' worth of ether; two months later a recursive-call exploit drained about 3.6 million ETH, and Ethereum hard-forked to reverse it — off-chain politics standing in for the absent on-chain mechanism.
- **MakerDAO**: from founder control to MKR-holder votes to “Core Units” and, from 2022, the “Endgame” restructuring (as reported: a split into sub-DAOs, rebranded Sky in 2024). A positive sample for principle 8, a negative one for principle 3: major plans are frequently decided by a handful of large holders.
- **ConstitutionDAO (2021)**: roughly 17,000 people pooled about 47 million dollars in a week to bid for a copy of the U.S. Constitution — astonishingly fast collective action. Then it lost the auction (to a bid of about 43.2 million) with no rule for “what if we lose”: refund gas fees left many small donors with less than they put in. Principles 2 and 6 missing.
- **Nouns DAO (from 2021)**: one Noun auctioned every 24 hours, proceeds to the treasury, one Noun one vote. Membership is itself **continuous price discovery** — a daily English auction ([[four-auctions|Stage 6.1]]) tells you what a vote is worth, and the boundary is drawn by price, not KYC. In 2023 it added a “fork”: a dissenting minority can leave with a proportional share of the treasury — [[rent-seeking|Stage 12.4]]'s voting with your feet, in code.
- **Optimism Collective (from 2022)**: explicitly **bicameral** — a Token House voting by OP tokens and a Citizens' House voting one person one vote with non-transferable “citizen” status, which runs retroactive public-goods funding. The most direct institutional response to this lesson's theme: **put the money-counting vote and the person-counting vote in separate rooms.** It does not solve “who is a citizen” (citizens are hand-picked), but it concedes that no single voting rule can digest the problem.

Add Olson ([[public-goods|Stage 12.1]]) and the picture is complete. A DAO with 100,000 holders is a “large group”: no single vote decides anything and a forty-page proposal costs an evening, so the rational choice is not to vote. Outcomes are decided by a “small group”: the founding team, a few funds, a few full-time delegates. On-chain turnout typically runs from single digits to the low teens of a percent (as reported, with wide variation) — as Olson predicted in 1965.

### ③ Seven weapons against Sybils: each trades privacy, decentralization or cost for robustness

If the Sybil attack is “the identity axiom failing,” there are only two roads to a defense: **make identity expensive, or make the mechanism stop needing it.** Here is the menu, with what each item buys and costs.

**(1) A price per identity**: stake, proof of work, registration fees. Useless for “one person one vote” semantics (the rich still buy ten thousand identities), but it raises \(c\). In the airdrop, raising \(c\) from 5 to 50 gives \(k^{*} = \sqrt{10^{10}/50} - 10^{4} \approx 4{,}100\) and cuts the attacker's profit from about 600,000 to about 70,000; at \(c = 100\), \(k^{*} \approx 0\). The cost: honest users pay too, and the poor are shut out.

**(2) Social graphs and webs of trust**: BrightID has real people vouch for one another in video calls; the general idea is SybilGuard (Yu, Kaminsky, Gibbons and Flaxman, 2006): fake identities can link to each other freely but have few edges into the honest world — Sybils **cluster**, and a “bottleneck cut” separates the cluster from the main graph. Costs: false positives (real people with small circles get flagged), privacy (an algorithm reads your social graph), an arms race (attackers pay real people for vouches).

**(3) Biometrics**: Worldcoin scans irises with its Orb to issue a “unique human” proof (launched 2023; as reported, investigated or suspended by regulators in several countries). The hardest answer to “one per person,” at the price of centralized hardware and databases, irrevocable biometric data, and coercion risk — an iris proves you are a person, not that you control the account.

**(4) Government ID / KYC**: effective, mature, legally the least trouble, at the cost of abandoning pseudonymity — one of blockchain governance's founding promises. Where fiat, securities or taxes are involved it is nearly unavoidable.

**(5) Aggregated proof of personhood**: Gitcoin Passport weights many weak signals into a “personhood score.” It is itself a **scoring mechanism** and therefore a target to optimize ([[reputation-systems|Stage 17.1]]'s Goodhart problem): attackers buy whichever points are cheapest.

**(6) Don't detect — drive the Sybil payoff to zero**: the most “mechanism design” road. Admit you cannot tell people apart and design a payoff rule **insensitive to cloning**. Three examples:

- **Pairwise-bounded quadratic funding** (Buterin, 2019): decompose the match into “coordination subsidies” between every pair of donors and cap each pair at \(M\). One person split into \(k\) identities can trigger at most about \(k(k - 1)M/2\) of matching. The attack does not vanish, but “split into 100 and take 99,000” becomes “take at most \(4{,}950 \cdot M\)” — under 5,000 at \(M = 1\). The attacker must push \(k\) very high, which is where defenses (1) and (2) bite. At heart it is **anti-collusion** design: the rule treats \(k\) identities the same whether they are one person or a cartel.
- **MACI (minimal anti-collusion infrastructure)**: ballots are encrypted, voters can quietly change them later, and nobody can prove what they finally voted. This attacks the **verifiability** of a bribe. [[cheap-talk|Stage 4.4]]: a commitment is credible only if it can be checked, and a bribe is a commitment. The buyer pays and cannot verify; the seller pockets the money and votes as she pleases; the market unravels.
- **Pay on verified downstream behavior**: pay the referral bonus not at sign-up but after the invitee has made a real purchase and stayed 30 days. Faking a sign-up is cheap; faking sustained purchasing costs about what a real user is worth, so the attack's marginal payoff goes to zero.

**(7) Reputation that can only be earned slowly**: soulbound tokens (non-transferable credentials; Weyl, Ohlhaver and Buterin, 2022), time-locked voting power, reputation accumulated from participation history. The logic of [[reputation|Stage 3.3]]: make an identity's value come from **time** — Sybils can be made in bulk, but not fast. Cost: newcomers are structurally weak and early participants become an aristocracy.

Side by side, a triangle emerges: **private, decentralized, robust — pick at most two.** KYC and biometrics are robust but neither private nor decentralized; social graphs are decentralized but spend privacy; cost mechanisms are decentralized and private but robust only against money, not people. The theoretical counterpart is Conitzer and Yokoo's 2010 result: add false-name-proofness to the axioms and many properties we like begin to conflict.

### ④ Collective action inside DAOs: apathy, delegation, bribe markets and exit

**Apathy and delegation.** The standard patch for Olson's large-group problem is **delegation**: hand your votes to a full-time “delegate.” Turnout rises, but the fix imports [[moral-hazard|Stage 4.5]]'s principal–agent problem: delegates' interests diverge from delegators', who barely monitor them — so a few top delegates hold decisive power and the DAO becomes a committee of a dozen. The **governance minimization** school (a recurring debate in the Uniswap and Lido communities, as reported) answers: since governance will be captured, let it do as little as possible — hard-code parameters, timelock upgrades, leave the fewest switches. That is Buchanan's constitutional move ([[rent-seeking|Stage 12.4]]): not better people, but less for bad people to do.

**Bribe markets.** Put in a number. A vote decides where \(V = 1{,}000{,}000\) dollars of incentives goes. The DAO has \(N = 10{,}000\) tokens; at 30% turnout about 1,501 votes carry a majority. Each holder's private value \(\varepsilon\) for “voting my conscience” is only about 1 dollar, because her vote almost never decides anything ([[public-goods|Stage 12.1]]). So a bidder offering just over 1 dollar per vote — roughly 1,500 dollars — buys a decision worth a million. **The vote is not governance; it is an auction with \(\varepsilon\) as the reserve price** ([[optimal-auctions|Stage 6.3]]). The 2021–22 “Curve wars” productized this: protocols paid veCRV holders openly, through platforms such as Votium and bribe.crv, to steer CRV emissions toward their pools — by press accounts often a few cents to tens of cents per vote, for emissions worth far more. On-chain governance turned bribery from “illegal and unenforceable” into “public and automatically settled.”

Why can't political vote-buying run this smoothly? Because ballots are **secret** — the buyer pays and cannot verify, the seller takes the money and votes as before, and [[cheap-talk|Stage 4.4]]'s credibility problem starves the market. On-chain voting is public by default, supplying the piece bribery was missing. That is the meaning of MACI: **put the secret ballot back** — encrypted, revisable, unprovable. It does not outlaw bribery; it stops bribery from being an equilibrium.

**Exit and forks.** Hirschman's 1970 “Exit, Voice, and Loyalty” gives a third angle: when an organization goes wrong, members can use voice or exit. [[rent-seeking|Stage 12.4]]'s Tiebout model says that when exit is cheap enough, people discipline governors by leaving rather than speaking. Open source and blockchains made exit cheaper than ever — copy the code, fork the chain, take the treasury. The counter-intuitive consequence is that **voice weakens**: if anyone can leave at any time, nobody bothers to fix things, and governors who expect the discontented to leave rather than fight care even less.

### ⑤ Founder arithmetic: every growth mechanism you run is a Sybil target

Take off the crypto costume and the problem belongs to any company: **any mechanism that pays per head is a Sybil target** — referrals, sign-up gifts, points, free tiers ([[behavioral-pricing|Stage 17.5]]), merchant exposure per review ([[reputation-systems|Stage 17.1]]).

First, the attacker's ledger. Your referral program pays 20 dollars per new user. A fake account (phone, email, device fingerprint) costs about 1–3 dollars on the grey market; call it 2. Each fake nets 18, a 900% ROI; a small operation running a thousand accounts overnight makes 18,000 against 20,000 of your budget. No technology required — the number was fixed the moment you wrote “20 dollars.”

The designer's levers — section ③ in product language:

- **Tie the payout to behavior that cannot be faked**: release the bonus only after the invitee's first order and 30 refund-free days. Faking “purchase plus retention” costs about as much as being a real user, so \(R(k)\) drops from \(20k\) to near zero.
- **Cap per identity**: at most 10 rewards per referrer; one device or payment method counts as one identity. It turns \(\pi(k)\) from linear into bounded.
- **Delay payment**: the bonus lands after 30 days. The attacker's capital turns slowly and you have 30 days to detect — time as a cost, from [[reputation|Stage 3.3]].
- **Graph and behavior detection**: fakes cluster on the referral graph (same IP, adjacent sign-up times, inviting each other) — SybilGuard's bottleneck cut. A simple graph-feature score with manual review of suspicious clusters goes a long way. But false positives cost: ban one real referrer and you lose their whole circle.
- **Identity is a spectrum, not a switch**: where money moves (withdrawals, large rewards) use KYC; where reputation is at stake use lighter signals (phone, device, time); where only content is involved accept some noise. Ostrom's boundary principle translates as: **governance cannot work without some threshold; the question is never “threshold or not” but “which one, for whom.”**

From the investor's chair (not investment or legal advice): a treasury with weak boundaries, cheap votes and public bribes is an attack surface with a posted price; a governance token's “governance value” depends on whether its votes can be bought cheaply — if so, it is closer to a dividend right than a control right. Likewise “user growth”: first ask how many **people** it contains.

### ⑥ The AI era: mechanism design when “one person” is no longer a natural unit

Until now the Sybil's binding constraint has been “cheap but dumb”: fake accounts have no history, no friends, talk like bots, and detection works off those tells. **Large language models remove the dumb part.** An AI agent can give a thousand fake identities their own life stories and tone, have them argue on forums for months, and pass video-style “proof of personhood parties.”

This pushes section ③'s menu in two opposite directions:

- **Hard identity becomes more valuable**: biometrics, government ID and hardware attestation are what AI cannot yet copy. AI will raise the adoption of KYC and biometric checks, and their privacy costs with them.
- **AI is also the defender**: graph-plus-behavior detection is itself an AI task, and the defender has a structural edge — it sees the whole graph while the attacker sees only its own cluster. The arms race of [[reputation-systems|Stage 17.1]] accelerates, but need not tilt toward the attacker.

One level deeper: AI agents are becoming **legitimate** DAO participants — delegate agents that read proposals and vote for holders, treasury agents that rebalance, contributor agents that submit code ([[ai-agents-players|Stage 19.1]] and [[mechanism-design-for-ai|Stage 19.2]]). They need identity and accountability of their own: who is liable when an agent errs? can it vote? if so, how many votes is one person with a thousand agents? The questions loop back to where this lesson began — except that now cloning is not an attack but **normal use**.

That leaves mechanism design facing a philosophical turn: **if “one person” is no longer a natural unit, should we abandon personhood-based mechanisms and return to cost-based and reputation-based ones?** The former count people; the latter count what was put in — money, time, verifiable contribution. Satoshi chose the latter; Ostrom's fishermen relied on the former. [[open-problems|Stage ∞.1]] puts this on the table as an open problem: should a robust mechanism be entirely insensitive to how many people its participants are?

Honest limits, in three sentences. First, no Sybil solution is at once private, decentralized and robust — pick two. Second, the evidence on DAO governance is mostly cases and reporting, not replicable causal studies; the turnout and bribe figures here are orders of magnitude. Third, much “decentralization” is nominal: those who can actually move the treasury are usually a few multisig signers. **When you look at a DAO, count the signers before you count the holders.**

## @analogy
Picture a homeowners' association voting on whether to spend 1,000,000 from the repair fund on a pool. The rule is elegant: one household, one vote, majority wins.

On day one, someone notices that “household” means “an account in the property-management system,” and opening one only takes a form. A contractor who wants the pool job opens 500 accounts, and the motion passes. That is a Sybil attack — the rule was fine; wrong was its silent assumption that one account equals one household.

Management starts patching. A 100 deposit per account — owners grumble, the contractor keeps opening accounts, just fewer. “Two existing owners must vouch for a new account” — the contractor pays a few old-timers 50 each. “Register with your property deed” — that works, but owners complain about privacy and tenants can no longer vote. Finally someone proposes: “don't count accounts, count who will pay for the pool; more money, more say.” The Sybils become pointless overnight — and all the say goes to the three richest households.

On day two, a different problem. The million-dollar decision is worth a few dollars to any household, nobody wants to spend an evening on the plans, turnout is 8%. The contractor stops making fake accounts and hands a 20 envelope to everyone who votes — buying a million-dollar decision for a few thousand, because the ballot box is transparent and he can count who voted how. The envelopes stop only when management switches to an opaque box: people take the money and vote the other way, the contractor can't check, so he stops paying.

That association is a DAO. Every step — account cost, vouching, real names, counting money instead of heads, vote-buying, secret ballots — is the menu of sections ③ and ④. Ostrom would say it lacked a boundary from the start; a mechanism designer would add: a boundary need not be a wall; it can be a formula that makes cloning unprofitable.

## @misconceptions
- **“Blockchains already solved the Sybil problem — proof of work and proof of stake were designed for exactly that.”** — They solved it at the **consensus layer**, by counting hash power or stake and never counting people at all. The moment you reach governance and distribution (airdrops, quadratic funding, a one-person-one-vote citizens' house), the whole purpose of the mechanism is to distinguish people from money, so “count money” stops being the solution and becomes the problem. Consensus's Sybil immunity and governance's Sybil exposure come from the same design choice.
- **“One token one vote is the worst form of governance because it is plutocracy.”** — Start with its strength: it is the only rule that is natively **Sybil-immune**, because \(k\) fake wallets merely split the same pile of tokens. Its flaws (capital weighting, cheap bribery) are real, but any alternative that tries to “count people” must first answer “who is a person?” and pay for the answer in privacy, decentralization or entry barriers. Before criticizing it, name your identity scheme.
- **“Quadratic funding is more democratic than plain donations, so it is safer.”** — The reverse: QF uses the *number of donors* as its signal of public value, which makes it **more** fragile to Sybils than plain donation. One person giving 1,000 gets no match; split into 100 identities the same person gets 99,000. Its democratic character rests entirely on the identity axiom; pairwise bounds, proof of personhood and time-locks exist to prop that axiom up.
- **“VCG makes truth-telling dominant, so it cannot be manipulated.”** — It is strategy-proof for a **single identity**, but Yokoo and co-authors showed in 2004 that it is not false-name-proof: in a combinatorial auction, one bidder split into two names can cut his payment from 8 to 0. “Truth-telling is dominant” and “one person can only be one person” are two independent axioms; VCG guarantees only the first.
- **“Encrypted voting (MACI) is about protecting privacy.”** — Privacy is a by-product; the purpose is to **destroy the verifiability of bribes**. Public on-chain votes let the buyer confirm the seller delivered, which is what makes bribery an equilibrium. With encrypted, revisable, unprovable ballots the seller can take the money and vote the other way, the buyer cannot check, and so stops paying. It does not make bribery illegal; it makes bribery unprofitable.

## @quiz
1. An airdrop pool of 1,000,000 dollars is split equally among all eligible wallets. There are 10,000 honest wallets and each fake wallet costs 5 dollars. Roughly how many fake wallets maximize the attacker's profit?
   - [ ] About 10,000 (as many as the honest wallets)
   - [x] About 34,700
   - [ ] Unlimited — every fake wallet is profitable
   - [ ] Zero — per-wallet airdrops are Sybil-immune
   > The attacker collects \(k \cdot P/(N + k)\); the marginal wallet is worth \(P \cdot N/(N + k)^{2}\), which falls with \(k\). Setting it equal to \(c\) gives \(k^{*} = \sqrt{P \cdot N/c} - N = \sqrt{10^{6} \times 10^{4} / 5} - 10^{4} \approx\) **34,700**. Each wallet's share drops from 100 to about 22 dollars and the attacker nets about 600,000. A fixed pool gives the profit an endogenous ceiling — but that ceiling is far above zero.

2. Which of these mechanisms is **naturally immune** to Sybil attacks (\(k\) fake identities do not raise the attacker's payoff)?
   - [ ] Quadratic funding
   - [ ] One person one vote
   - [x] One token one vote
   - [ ] Equal airdrop per wallet
   > One token one vote counts tokens; \(k\) fake wallets split the same pile, so voting power does not rise by a single unit — Sybil immunity by counting cost, at the price of handing governance to capital. The other three all count heads, and heads can be forged.

3. Two items, A and B. A rival wants only the bundle \(\{A,B\}\) and bids 8; the attacker values the bundle at 10. If the attacker splits into two false names bidding 10 for A and 10 for B respectively, what does VCG charge him?
   - [ ] 8 each, 16 in total
   - [ ] 4 each, 8 in total
   - [x] 0 each, 0 in total
   - [ ] 5 each, 10 in total
   > Compute 1a's payment: others' best welfare without 1a = 1b takes B for 10 (above the rival's 8); others' welfare with 1a present = 1b's 10. \(\text{Payment} = 10 - 10 = \) **0**, and likewise for 1b. The two false names shield each other from the rival so neither appears to impose an externality — the minimal example behind Yokoo, Sakurai and Matsubara's 2004 result that VCG is not false-name-proof.

4. Why is vote-buying more likely to be an equilibrium in on-chain governance than in real-world elections?
   - [ ] Because on-chain voters are less ethical
   - [ ] Because tokens are easier to transfer than cash
   - [ ] Because no law forbids bribery on-chain
   - [x] Because on-chain ballots are public, so the buyer can verify that the seller delivered
   > A bribe is a commitment, and a commitment is credible only if it can be **verified** ([[cheap-talk|Stage 4.4]]). The secret ballot means a buyer pays and cannot check, the seller pockets the money and votes as before, and the market starves. Public on-chain voting supplies the missing piece. MACI's answer is to re-encrypt ballots, allow later changes and make votes unprovable — so bribes become unverifiable again.

5. A company pays 20 dollars per referred user; a fake account costs 2 dollars. Which change most directly pushes the attacker's profit \(\pi(k) = k(20 - 2)\) toward zero?
   - [x] Pay the bonus only after the invitee's first order and 30 days without a refund
   - [ ] Cut the bonus from 20 to 15 dollars
   - [ ] Require referrers to upload a profile photo
   - [ ] Pay the bonus in points instead of cash
   > Tying the payout to **downstream behavior that cannot be faked cheaply** makes counterfeiting “real purchase plus retention” cost about as much as being a real user, so \(R(k)\) falls from \(20k\) to near zero. Cutting to 15 only lowers the ROI from 900% to 650%; photos and points do not change the attacker's arithmetic (redeemable points are cash).

## @further
- [John R. Douceur (2002), “The Sybil Attack” — the original paper (Microsoft Research page)](https://www.microsoft.com/en-us/research/publication/the-sybil-attack/)
- [Buterin, Hitzig & Weyl (2019), “A Flexible Design for Funding Public Goods” — the quadratic funding paper (arXiv), including its discussion of collusion and Sybil vulnerability](https://arxiv.org/abs/1809.06421)
- [Vitalik Buterin (2019), “Minimal Anti-Collusion Infrastructure” — the original MACI proposal (ethresear.ch)](https://ethresear.ch/t/minimal-anti-collusion-infrastructure/5413)
- [Nobel Prize: Elinor Ostrom 2009 — source of the eight design principles in Governing the Commons (1990)](https://www.nobelprize.org/prizes/economic-sciences/2009/ostrom/facts/)
- [Weyl, Ohlhaver & Buterin (2022), “Decentralized Society: Finding Web3's Soul” — soulbound tokens and decentralized identity (SSRN)](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4105763)
