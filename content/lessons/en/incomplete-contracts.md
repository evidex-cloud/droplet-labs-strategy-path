---
id: incomplete-contracts
prereqs: moral-hazard, bargaining
demo: holdup-investment
---

# Incomplete Contracts & Property Rights: Grossman–Hart–Moore

## @hook
The contracts of the last two lessons assumed that anything worth writing down could be written down. Real contracts always have gaps: the future can't be fully anticipated, what is anticipated can't be fully described, and what is described often can't be verified by a court. **Someone has to decide what the contract doesn't say — and the right to decide is what ownership is.** Grossman–Hart (1986) and Hart–Moore (1990) used that idea to answer a question Coase had posed fifty years earlier: why are some transactions done inside firms and others across markets? The answer is a number you can compute: whoever owns the asset has the stronger threat point in ex post bargaining, so they dare to make relationship-specific investments ex ante — and the other party dares less. Ownership is a dial, not a fix.

## @intuition
In [[moral-hazard|Stage 4.5]] and [[optimal-contracts|Stage 10.1]] you met the “optimal contract”: the principal can't see effort but can see a signal, so she writes the wage as a function of the signal and lets the agent choose to work hard. That whole theory rests on a hidden premise — **anything you want to write can be written, and a court will enforce it as written.**

Real contracts don't work like that. Sign a three-year supply agreement for a component and you can specify price, quantity, delivery dates, acceptance tests. You cannot specify what happens if chip prices double, if your product line changes and the part needs a redesign, or if the supplier ships something that “passes inspection but is obviously cheaper than what we agreed.” You can see the corner-cutting; a judge can't. You can **observe** it but you can't **verify** it. That is the line Oliver Hart drew again and again: **observable is not the same as verifiable**. A contract can only be built on what is verifiable, so it necessarily leaves gaps.

Who fills the gaps? Somebody has to decide. Hart's insight: **ownership is the right to decide whatever the contract doesn't say** — he called it residual control rights. If you own the machine, every use the contract hasn't explicitly given away is yours to decide: switch suppliers, repurpose it, sell it. Combine this with the bargaining of [[bargaining|Stage 2.5]] and a striking conclusion appears. Ownership isn't just the right to a share of the pie. It determines **what each side is left holding if talks break down** — the threat point. The threat point determines how the pie is split ex post. And the ex post split determines **who dares to invest ex ante.**

A number makes it concrete. A supplier can spend 30 on an investment that is useful only to you (a die, a bespoke process, code written for your interface), raising a component's value to you from 100 to 160. The contract can't fix the reward for this investment in advance, because “was the investment done well?” isn't verifiable — so the reward has to be negotiated afterwards. Suppose you split the bargaining power evenly and divide the extra 60 down the middle. The supplier gets 30, exactly its cost, and earns nothing. **It created 60, kept 30, and at a cost of 31 it wouldn't invest at all.** That is the hold-up problem: nobody behaved badly; the ex post negotiation itself cut the ex ante incentive in half.

What's the fix? Give the supplier the asset. Now it can take the die to another buyer, its threat point hardens, it gets more ex post, and it invests more readily ex ante. But what about *your* investment — the production line you retooled for this supplier? Now you are the one being held up. **Giving ownership to one side takes incentive away from the other.** So the Grossman–Hart–Moore (GHM) conclusion is not “someone should own everything.” It is: **the asset should go to the party whose investment matters more; joint ownership, where neither side can use the asset alone, is often the worst of all.** The demo in this lesson lets you turn that dial yourself.

Why should a founder care? Because nearly every decision that hurts has this shape. Should you build on someone else's platform when the API terms can change? Are an investor's board seat and veto rights a division of money or a division of control? What do you do when the only engineer who understands the codebase asks for a raise? Who owns the model you fine-tuned with an AI partner? Can a smart contract make an incomplete contract complete? Hart shared the 2016 Nobel Prize with Holmström for exactly this body of work, and the citation's key phrase was “contract theory.” This lesson turns it into something you can compute.

**In this lesson we break it into six pieces:**

- **① Why contracts are incomplete: observable, not verifiable, and “residual control rights”**
- **② Hold-up, worked with numbers: from Williamson to General Motors and Fisher Body**
- **③ The GHM core: ownership moves threat points, and threat points decide who invests**
- **④ What it explains and who objects: Maskin–Tirole's “irrelevance” and the Hart–Moore reply**
- **⑤ Remedies beyond ownership: long-term contracts, options, hostages, reputation, relational contracts, standardization**
- **⑥ Founder and investor applications, and the theory's honest limits**

## @mechanics
### ① Why contracts are incomplete: observable, not verifiable, and “residual control rights”

In Holmström's world of [[optimal-contracts|Stage 10.1]] a contract is a *complete* machine: every possible state is enumerated in advance, every state says who pays whom how much, and the court executes the list. Hart pointed out that real contracts leak in at least three places:

- **Unforeseen contingencies**: the future (a technology shift, a regulatory change, the other side's new customer) can't be fully enumerated.
- **Description costs**: even when foreseen, turning “the part's quality has slipped to barely usable” into language a court can apply is prohibitively expensive.
- **Non-verifiability**: the decisive one. Many things both parties can **observe** (a supplier's corner-cutting, an employee's effort, a product's “feel”) cannot be **verified** to a third party. Courts enforce only verifiable terms.

So a contract necessarily leaves gaps, and the gaps require someone to decide *ex post*. GHM define ownership as exactly that decision right: **residual control rights = the right to decide everything the contract doesn't cover.** Owning a machine means that every use the contract hasn't explicitly ceded is yours to call.

This is a different problem from the moral hazard of [[moral-hazard|Stage 4.5]]. Moral hazard says “effort is invisible, so pay on the signal.” Incomplete contracts say “it's visible, but a court won't recognize it, so it must be renegotiated later.” The cure for the first is an incentive contract; the cure for the second is **the allocation of control**. Both belong to mechanism design ([[what-is-mechanism-design|Stage 5.1]]), but they pull different levers: one adjusts payment rules, the other adjusts who decides.

### ② Hold-up, worked with numbers: from Williamson to General Motors and Fisher Body

**Relationship-specific investment** is where it all starts. An investment that is valuable inside one particular relationship and worthless outside it is relationship-specific: a die cut for one customer, a plant built next to the buyer's factory, interface code that only works on one platform, contacts and skills that only matter inside one company. Oliver Williamson (*Markets and Hierarchies*, 1975; *The Economic Institutions of Capitalism*, 1985; Nobel 2009) made “asset specificity” the number-one source of transaction costs. Klein, Crawford and Alchian's 1978 paper gave the resulting pathology its name: **hold-up**.

Compute it. A supplier can invest \(I = 30\) to raise a component's value to the buyer from 100 to 160, so \(\Delta V = 60\). The investment is fully specific (worth 0 elsewhere). The contract can't fix a reward for the investment in advance, so the split is settled ex post by the Nash bargaining of [[bargaining|Stage 2.5]]. Bargaining power is 50/50 and both threat points are 0 (if talks collapse, nobody gets the 60):

$$
\begin{aligned}
\text{Supplier's ex post payoff} &= \text{threat point} + \alpha \times \text{surplus}\\
&= 0 + 0.5 \times 60 = 30\\
\text{Supplier's net return} &= 30 - 30 = 0\\
\text{Social net gain} &= 60 - 30 = 30 > 0
\end{aligned}
$$

The investment is good for the pair (a net 30) and worthless to the supplier. Raise the cost to 40: still efficient (\(60 > 40\)), but the supplier's \(30 < 40\) — **no investment**. In general, with bargaining power \(\alpha\), every investment whose cost lies in the interval \((\alpha\cdot\Delta V, \Delta V)\) “should be made and isn't.” At \(\alpha = 0.5\) that dead zone is every project costing between 30 and 60. This is underinvestment, and it has nothing to do with bad faith: **the structure of ex post bargaining** lops off a fraction \((1 - \alpha)\) of the ex ante incentive.

The textbook case is General Motors and Fisher Body. In 1919 Fisher Body made closed bodies for GM under a ten-year contract. As demand for closed bodies exploded, GM wanted Fisher to build plants next to GM's assembly lines; Fisher (in Klein et al.'s telling) balked at making such a specific investment, the two sides deadlocked, and in 1926 GM bought Fisher outright — **vertical integration** ended the hold-up. Honesty requires a caveat: the history is contested. Coase (2000), Freeland (2000), and Casadesus-Masanell and Spulber went through the archives and concluded the acquisition looked more like production integration and a bid to keep the Fisher brothers' management talent than a response to hold-up. The lesson stands (specific investment + incomplete contract = danger), but don't treat the story as proof.

### ③ The GHM core: ownership moves threat points, and threat points decide who invests

Grossman and Hart (1986, “The Costs and Benefits of Ownership,” *JPE*) and Hart and Moore (1990, “Property Rights and the Nature of the Firm,” *JPE*) turned this story into a model you can solve. The crucial step: **ownership matters only when talks break down.** Whoever owns the asset can use it without the other party — which fixes each side's threat point; threat points determine the ex post split through bargaining; the ex post split determines ex ante investment.

Add one parameter, \(\omega\): the fraction of an investment's value the owner can realize alone, without the other party. Set \(\omega = 0.5\), bargaining power \(\alpha = 0.5\), investment fully specific. Under three regimes, how much of each dollar of \(\Delta V\) does the supplier keep? Call it the **marginal share**:

- **Joint ownership** (neither can use the asset alone; both threat points 0): marginal share = 0.5. With \(\Delta V = 60\) the supplier gets 30.
- **Supplier owns**: the supplier can take the asset to another buyer, so its threat point is \(0.5 \times 60 = 30\), and it also gets half of what remains: \(30 + 0.5 \times 30 = 45\). Marginal share 0.75.
- **Buyer owns**: the buyer can take the die to another supplier; the buyer's threat point is 30, and the supplier gets half of the remaining 30 = 15. Marginal share 0.25.

At an investment cost of 40, only “supplier owns” produces investment. **Ownership turned the supplier's incentive dial from 0.5 to 0.75.**

The cost appears immediately. Now let the buyer make a specific investment too: cost 30, value \(\Delta V_B = 56\). Run the same arithmetic for the buyer's marginal share: joint 0.5 (gets 28), supplier owns 0.25 (gets 14), buyer owns 0.75 (gets 42). Put the two side by side:

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The GHM trade-off: ownership raises one side's return and lowers the other's</text><rect x="120" y="36" width="11" height="11" rx="2" fill="var(--orange)"/><text x="137" y="46" font-size="10.5" fill="var(--muted)">Supplier's return (cost 40, ΔV = 60)</text><rect x="360" y="36" width="11" height="11" rx="2" fill="var(--blue)"/><text x="377" y="46" font-size="10.5" fill="var(--muted)">Buyer's return (cost 30, ΔV = 56)</text><line x1="100" y1="250" x2="600" y2="250" stroke="var(--line)" stroke-width="1.5"/><line x1="100" y1="250" x2="100" y2="50" stroke="var(--line)" stroke-width="1.5"/><text x="92" y="254" text-anchor="end" font-size="10" fill="var(--muted)">0</text><text x="92" y="187" text-anchor="end" font-size="10" fill="var(--muted)">20</text><text x="92" y="121" text-anchor="end" font-size="10" fill="var(--muted)">40</text><text x="92" y="54" text-anchor="end" font-size="10" fill="var(--muted)">60</text><line x1="100" y1="116.7" x2="600" y2="116.7" stroke="var(--orange)" stroke-width="1.5" stroke-dasharray="6 4"/><text x="524" y="112" font-size="10.5" fill="var(--orange-ink)">Supplier cost 40</text><line x1="100" y1="150" x2="600" y2="150" stroke="var(--blue)" stroke-width="1.5" stroke-dasharray="6 4"/><text x="524" y="146" font-size="10.5" fill="var(--blue)">Buyer cost 30</text><rect x="122" y="150" width="44" height="100" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="1.5"/><text x="144" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="var(--orange-ink)">30</text><rect x="174" y="156.7" width="44" height="93.3" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="1.5"/><text x="196" y="181" text-anchor="middle" font-size="11" font-weight="700" fill="var(--blue)">28</text><rect x="272" y="100" width="44" height="150" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="1.5"/><text x="294" y="94" text-anchor="middle" font-size="11" font-weight="700" fill="var(--orange-ink)">45</text><rect x="324" y="203.3" width="44" height="46.7" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="1.5"/><text x="346" y="197" text-anchor="middle" font-size="11" font-weight="700" fill="var(--blue)">14</text><rect x="422" y="200" width="44" height="50" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="1.5"/><text x="444" y="194" text-anchor="middle" font-size="11" font-weight="700" fill="var(--orange-ink)">15</text><rect x="474" y="110" width="44" height="140" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="1.5"/><text x="496" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="var(--blue)">42</text><text x="170" y="269" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Joint ownership</text><text x="170" y="286" text-anchor="middle" font-size="10.5" fill="var(--red)">neither invests → surplus 0</text><text x="320" y="269" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Supplier owns</text><text x="320" y="286" text-anchor="middle" font-size="10.5" fill="var(--muted)">only supplier invests → 20</text><text x="470" y="269" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Buyer owns</text><text x="470" y="286" text-anchor="middle" font-size="10.5" fill="var(--green)">only buyer invests → 26 ✓</text></svg><figcaption>The same pair of investments under three ownership regimes. A party invests only if its bar clears its own dashed cost line. No regime gets both investments made (first-best = 20 + 26 = 46); buyer ownership loses least because the buyer's investment matters more. Joint ownership zeroes both threat points and is the worst option here.</figcaption></figure>

Three conclusions follow, each a proposition in the original papers, stated in plain words:

1. **Ownership is scarce.** Giving the asset to one side takes a threat point away from the other. There is no free lunch.
2. **The asset should go to the party whose investment matters more** — “matters more” meaning contributes more to total surplus and is more sensitive to incentives. In the figure the buyer's investment nets 26 and the supplier's 20, so the buyer should own.
3. **Complementary assets belong together** (a single owner), and **joint ownership is often worst.** Hart–Moore 1990 show that when assets are strictly complementary, joint ownership (mutual veto) is weakly dominated by single ownership, because it zeroes both threat points. The figure shows exactly that: joint ownership yields a surplus of 0.

One more layer: **human capital is inalienable.** An engineer's knowledge walks out with the engineer; buying the company doesn't buy the brain. So “integration” in GHM doesn't mean making the other party disappear; it means taking the residual control rights over the *assets* and turning the other party into an employee who owns none. Their threat point falls, and so does their incentive to invest. That is the “cost of integration” of [[theory-of-firm|Stage 10.4]]: bureaucracy and blunted incentives.

### ④ What it explains and who objects: Maskin–Tirole's “irrelevance” and the Hart–Moore reply

GHM is the most influential framework in organizational economics of the past forty years because it turned Coase's 1937 question — where are the boundaries of the firm? — into something you can derive ([[theory-of-firm|Stage 10.4]] lines up Coase, Williamson and GHM side by side). It explains why a buyer won't customize when the upstream supplier owns the critical tooling; why franchising (the franchisee owns the store, the franchisor owns the brand) is a carefully split bundle of control rights; why who owns a startup's IP, customer relationships and data decides who works hard; and why “just write a better contract” so often fails — the thing you want to write is precisely the unverifiable thing.

**Extension one: contracts as reference points** (Hart–Moore 2008, *QJE*). This is the behavioral version. A contract can't cover everything, but it sets each side's reference point ([[prospect-theory|Stage 8.2]]) for what they are entitled to. If a party ends up with less than the contract led it to expect, it “shades” — performs grudgingly in all the places the contract doesn't specify — and value is destroyed. Fehr, Hart and Zehnder's 2011 experiments confirmed the effect. This plugs the fairness preferences of [[fairness|Stage 9.1]] into contract theory: **rigid contracts reduce ex post quarrels, flexible contracts leave room to adapt, and there is a real trade-off between them.**

**Extension two: renegotiation design** (Aghion, Dewatripont and Rey 1994, *Econometrica*). They showed that if the contract can specify *the rules of renegotiation* in advance — who makes the first offer, what the default is if talks fail — bargaining power can be allocated so that the investor captures the full marginal return, achieving first-best. The disease, in other words, isn't incompleteness itself but incompleteness *about the renegotiation rules*.

**The critique: Maskin–Tirole's 1999 irrelevance theorem.** State it at full strength. They argued that GHM's “unforeseen contingencies” are beside the point. As long as both parties can observe the payoffs ex post (even if a court can't), you can design a mechanism of the kind in [[revelation-principle|Stage 5.2]]: each side “reports” the state ex post, and cross-checked reports with penalties (if the reports disagree, both get very little) implement truth-telling — which lets the parties **replicate ex ante anything a complete contract could do.** In short: unverifiable is not the same as uncontractable; a clever mechanism routes around the court. The critique was serious enough that Hart and Moore published “Foundations of Incomplete Contracts” in the same issue of the *Review of Economic Studies* to answer it.

**The Hart–Moore reply**, also at full strength: such mechanisms rest on one premise — **the parties can't tear up the mechanism and renegotiate.** But if the mechanism prescribes an outcome that is bad for both, they'll look at each other afterwards and say “forget it, let's just split this privately.” Once renegotiation can't be prevented, the mechanism's threats are empty — the credibility problem of [[sequential-games|Stage 1.5]]. Complex mechanisms also assume common knowledge of each other's payoffs, which reality rarely provides; and “contracts as reference points” adds that real people react to elaborate penalty clauses with a sense of unfairness. The debate has no final verdict: in theory Maskin–Tirole are right; in practice the Hart–Moore world looks more like the one we live in.

### ⑤ Remedies beyond ownership: long-term contracts, options, hostages, reputation, relational contracts, standardization

Ownership is one remedy for hold-up, and the most expensive. The toolbox also holds:

- **Long-term contracts with price-adjustment rules**: index the price to something verifiable (input prices, CPI, volume) to shrink the room for renegotiation. The cost is rigidity: when a state the index doesn't cover arrives, the contract is either torn up or locks both sides into the wrong price.
- **Option contracts** (Nöldeke and Schmidt 1995): give the buyer the right to purchase at a fixed price \(P\). After the supplier invests, the buyer either exercises (the supplier gets \(P\)) or doesn't (the supplier keeps the asset). The trick is that with \(P\) set correctly the buyer's exercise decision itself becomes a verifiable signal; the investor captures the full marginal return, and renegotiation can't undo it.
- **Hostages and mutual specific investment** (Williamson 1983): make the buyer post a specific investment too — you build a plant for me, I retool a line for you — so both sides are locked in and neither dares squeeze. This turns one-sided hold-up into the mutual commitment device of [[chicken-commitment|Stage 2.3]].
- **Reputation** ([[reputation|Stage 3.3]]): hold someone up once and nobody makes specific investments for you again. A platform that still needs to attract ten thousand developers pays for squeezing this one with the next ten thousand.
- **Relational contracts** (Baker, Gibbons and Murphy 2002): informal deals, never written down, enforced by the shadow of the future ([[folk-theorem|Stage 3.1]]) — Toyota's decades-long “fair sharing” with suppliers is the classic case. Their strength is that they can govern the unverifiable; their fragility is that when the discount factor drops or the relationship nears its end, they collapse abruptly.
- **Standardization, i.e. de-specification**: replace custom interfaces with industry standards, use several suppliers, deploy multi-cloud, publish open APIs. The investment is no longer specific and there is nothing to hold up. The price is giving up the value customization would have added.
- **Vertical integration**: buy the other party. External hold-up disappears; internal bureaucracy and blunted incentives take its place — the subject of [[theory-of-firm|Stage 10.4]].

Which one to pick depends on the specific non-verifiability you face. It's the old rule of mechanism design: diagnose the information structure first, then choose the lever.

### ⑥ Founder and investor applications, and the theory's honest limits

(What follows is a thinking framework with historical cases, not investment or legal advice.)

**Betting on someone else's platform.** You build a product on a platform's API, investing 200 (thousand dollars); if the terms stay put the product is worth 500. But the platform holds the residual control rights — it can reprice, throttle, or ship your feature itself. In 2023 Twitter and Reddit raised API prices dramatically and a wave of third-party clients shut down overnight; app-store revenue rules have the same structure. Suppose you put a 30% probability on a “repricing” event in which you salvage only 20% of the value. Expected value \(= 0.7 \times 500 + 0.3 \times 100 = 380\), net 180. Now consider **multi-homing**: spend an extra 60 to make the product run on a second platform too, so that in the bad state you can migrate 70% of the value. Expected value \(= 0.7 \times 500 + 0.3 \times 350 = 455\), net \(455 - 260 = 195\). The multi-homing “option” is worth 15 — and it carries a benefit the arithmetic leaves out: **a platform that knows you can leave squeezes less hard ex post.** This is one of the central variables of platform competition in [[platform-competition|Stage 11.4]] and of the AI-era platform strategy of [[founder-strategy-ai|Stage 19.6]].

**Founder–investor control.** Board seats, protective provisions, drag-along rights, vetoes — none of these divide money; they divide **residual control**. Kaplan and Strömberg (2003) analyzed over two hundred venture-capital contracts and found that control is **state-contingent**: founders control the board when milestones are met, investors take over when they aren't — Aghion and Bolton's 1992 theory of contingent control rights, observed in the wild. [[startup-equity|Stage 10.5]] puts this together with equity, vesting and liquidation preferences.

**Key-employee hold-up.** The only engineer who understands the core codebase asks for a raise. If replacing them (recruiting, handover, downtime) would cost roughly 50, they can in principle extract a premium approaching 50. Spend 10 on documentation, code review and knowledge sharing to bring the replacement cost down to 15, and their hold-up capacity shrinks from 50 to 15. **Documentation is de-specification.** Conversely, if you *want* them to invest heavily in your systems, you have to give them a form of ownership: equity, title, decision rights over the project.

**Supplier and customer concentration.** If one customer is 60% of your revenue, it holds residual control over you — not legally, but economically. When an investor asks about concentration, they are asking about hold-up risk.

**Who owns the data and the model in an AI partnership.** You hand proprietary data to a model company for fine-tuning. Who owns the resulting model? The weights? Can they serve your competitors with it? Can you take it with you? This is a textbook incomplete-contract setting: “how much does the model depend on your data?” is unverifiable. [[mechanism-design-for-ai|Stage 19.2]] treats the mechanism design of data markets; for now, remember the GHM prescription — **give control to the party whose investment matters more, and turn as much of the unverifiable into the verifiable as you can** (for example, by isolating data in an auditable way).

**Two experiments from crypto.** Smart contracts ([[consensus-as-game|Stage 18.1]]) are “more complete” contracts: the state is verified by code and execution doesn't need a court. DAOs ([[dao-sybil|Stage 18.4]]) try to replace residual control with code. Both hit the same wall: **whatever the code doesn't cover still needs someone to decide.** After The DAO was exploited in 2016 the community “renegotiated” the outcome through a hard fork; many protocol disputes end up in forum votes and sometimes in court. Incompleteness was relocated, not eliminated.

**Honest limits.** First, GHM abstracts from financial constraints and from the people inside firms. Holmström's 1999 “The Firm as a Subeconomy” argues that what firms really do is *suppress* employees' external incentives so they can coordinate — a view that complements the asset-ownership lens without coinciding with it. Second, the empirical evidence is suggestive rather than decisive: Whinston (2003) showed that most empirical studies of vertical integration test Williamson-style asset specificity and rarely test GHM's distinctive predictions about *marginal* incentives. Third, behavioral hold-up cuts both ways: people refuse “unfair” renegotiations even at the cost of mutual ruin, which makes the problem worse, yet contractual reference points also discipline it — squeezing too hard feels shabby. Fourth, the theory is exposed to the Hayekian critique of [[hayek-critique|Stage 13.3]]: the “optimal” allocation of ownership depends on judging how much each side's future investment will matter, which is precisely the hardest thing to know. Ownership is a dial, and you must know which way to turn it — the theory tells you the direction, not the setting.

## @analogy
Picture two housemates, Zhou and Lin, renting a house with a small yard. Zhou wants to build a barbecue pit in the yard for 3,000. Once it's built, both of their weekends improve — by what each would be willing to pay, it's worth 6,000. But a barbecue pit can't be moved or sold: it is a completely specific investment.

Before building, Zhou does the sums. After the pit exists, how it's used, who gets invited, whose weekend it is — all of that has to be negotiated, and Lin can always say “I need a quiet weekend.” When that happens Zhou holds no cards: the yard is shared and the pit can't be carried off. They split the enjoyment down the middle, so Zhou enjoys 3,000 worth, exactly what he paid. At 3,500 he wouldn't build. **Something good for both goes undone, because it will have to be negotiated later.**

Now change the arrangement: the lease says the yard is Zhou's to use. Zhou builds — if there's a fight, he can barbecue on his own. But Lin had a project too: 2,000 to turn the living room into a home theater. With the yard assigned to Zhou, Lin's standing over the living room is weaker (“you got the whole yard, why should the living room be mine to decide?”) — and his project stalls. Who gets the yard decides whose investment happens.

The best lease isn't the one that spells everything out — you can't write down every possible weekend. It gives the **decision right** over each space to the person who most needs to invest in it, and fills the remaining gaps with a little reputation: “we'll want to renew together next year.” That is what Grossman, Hart and Moore said across a series of papers: **property is who decides where the contract is silent.**

## @misconceptions
- **“If the contract is detailed enough, there's no hold-up.”** — Hold-up comes from non-verifiability, not from forgetting to write things down. You can see the supplier cutting corners; a court can't, so the clause can't be enforced. A contract covers only verifiable terms; the gaps must be filled by residual control (ownership), reputation or relational contracts. Maskin–Tirole mechanisms can route around this in theory, but only if ex post renegotiation is impossible — a condition rarely met in practice.
- **“More ownership is always better; whoever has the money should buy up the chain.”** — Ownership is scarce: giving it to one side removes the other side's threat point. After you buy the supplier, its people become employees who own no assets, and their incentive to make specific investments falls. GHM's prescription is to give the asset to the side whose investment matters more and to keep complementary assets together — not to put everything under one roof.
- **“Joint ownership is the fairest, so it's the most efficient.”** — Joint ownership (mutual veto) sets both threat points to zero: neither side can use the asset alone ex post, so neither has an investment incentive ex ante. Hart–Moore 1990 show that with complementary assets it is weakly dominated by single ownership. In this lesson's figure joint ownership yields a surplus of 0, the worst of the three.
- **“GM's acquisition of Fisher Body proves the hold-up theory.”** — It is the most-cited example in the textbooks, but Coase (2000) and Freeland (2000) went through the archives and concluded the merger looked more like production integration and retention of management than a response to hold-up. The logic of the theory doesn't depend on the case, but citing it as proof isn't honest.
- **“Incomplete contracts and moral hazard are the same problem.”** — Moral hazard ([[moral-hazard|Stage 4.5]]) is “effort is invisible, so pay on a signal,” and its cure is the payment rule of an incentive contract. Incomplete contracts are “it's visible but a court won't recognize it, so it gets renegotiated,” and the cure is the allocation of control. One turns the payment dial, the other turns the who-decides dial. They complement each other but pull different levers.

## @quiz
1. A supplier can invest 40 to raise a component's value by 60 (fully specific). Ex post the parties split by 50/50 Nash bargaining with both threat points at 0. Does it invest?
   - [ ] Yes: the investment is efficient (\(60 > 40\)), and a rational supplier does what's good for the pair
   - [x] No: ex post it gets half of 60 = 30, less than its cost of 40
   - [ ] Yes: the buyer will commit in advance to reimburse the 40
   - [ ] Can't say: it depends on the component's price in outside markets
   > With threat points of 0 and bargaining power 0.5, the supplier's ex post payoff is \(0 + 0.5 \times 60 =\) **\(30 < 40\)**, so it doesn't invest. The investment is jointly efficient (net 20) but privately unprofitable — hold-up-induced underinvestment. An advance commitment to reimburse is exactly what an incomplete contract can't deliver, because whether the investment was made well isn't verifiable.

2. What is GHM's core conclusion about who should own an asset?
   - [ ] The party that put up the most money
   - [ ] Both parties jointly, to guarantee fairness
   - [x] The party whose investment matters more (contributes more surplus and is more incentive-sensitive); complementary assets together
   - [ ] The party with more bargaining power
   > Ownership shifts threat points and therefore marginal investment incentives; giving the asset to one side raises its incentive and lowers the other's. So the asset should go to the party **whose investment matters more**, complementary assets should be concentrated under one owner, and joint ownership is often worst.

3. What does Maskin–Tirole's 1999 “irrelevance” critique say?
   - [x] If both parties observe payoffs ex post, a mechanism of cross-checked reports can replicate any complete contract ex ante, so “unforeseen contingencies” don't matter
   - [ ] Ownership has no effect on investment incentives
   - [ ] Courts can verify everything, so contracts are always complete
   - [ ] Specific investments don't exist in practice
   > Maskin–Tirole argue that unverifiable is not the same as uncontractable: a clever reporting-and-penalty mechanism can implement truth-telling. Hart–Moore reply that such mechanisms rely on “no ex post renegotiation,” which usually can't be guaranteed — the punishment outcomes are bad for both sides and get privately overturned.

4. A startup invests 200 building on a platform API; the product is worth 500 if terms hold. There is a 30% chance of a repricing in which only 20% of the value survives. Spending an extra 60 on multi-homing lets 70% survive in the bad state. What is the multi-homing option worth?
   - [ ] 0: a 30% chance isn't worth insuring against
   - [ ] 60: equal to its cost
   - [ ] 75: the difference in value across the two scenarios
   - [x] 15: net profit rises from 180 to 195
   > Without multi-homing: \(0.7 \times 500 + 0.3 \times 100 = 380\), net 180. With it: \(0.7 \times 500 + 0.3 \times 350 = 455\), net \(455 - 260 = 195\). The difference is **15**. There is also an uncounted benefit: a platform that knows you can leave squeezes less hard ex post.

5. Which of these removes hold-up by “de-specification”?
   - [ ] Promote the only engineer who understands the core code to CTO
   - [x] Document the core code, institute code review, and spread the knowledge across several people
   - [ ] Sign that engineer to a ten-year employment contract
   - [ ] Sell them the company
   > Documentation and knowledge sharing cut the replacement cost from roughly 50 to 15, shrinking the engineer's hold-up capacity — the logic of **de-specification** (standardization). Promotion and equity are “give them ownership” remedies; a long contract is a contractual remedy. Each has its own cost.

## @further
- [Grossman & Hart (1986), “The Costs and Benefits of Ownership: A Theory of Vertical and Lateral Integration”, JPE — the founding paper of the property-rights theory](https://www.journals.uchicago.edu/doi/10.1086/261404)
- [Hart & Moore (1990), “Property Rights and the Nature of the Firm”, JPE — the formal results on complementary assets and why joint ownership is often worst](https://www.journals.uchicago.edu/doi/10.1086/261729)
- [Klein, Crawford & Alchian (1978), “Vertical Integration, Appropriable Rents, and the Competitive Contracting Process”, JLE — the original account of hold-up and GM–Fisher Body](https://www.journals.uchicago.edu/doi/10.1086/466922)
- [The 2016 Nobel Prize in Economic Sciences: Hart and Holmström (contract theory) — official summary and scientific background](https://www.nobelprize.org/prizes/economic-sciences/2016/summary/)
- [Oliver Hart's Nobel lecture, “Incomplete Contracts and Control” — the author's own retrospective on forty years of debate](https://www.nobelprize.org/prizes/economic-sciences/2016/hart/lecture/)
