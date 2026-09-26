---
id: what-is-mechanism-design
prereqs: nash-equilibrium, bayesian-games
demo: mechanism-flow
---

# What Mechanism Design Is: Fix the Goal, Then Build the Rules

## @hook
For four stages we have asked one question: **given the rules, what will clever, self-interested people do?** Mechanism design turns that question around: **decide what you want to happen, then find the rules under which that outcome is the equilibrium.** The people you face hold private information you lack and act only for themselves; the one thing you control is the rules. Leonid Hurwicz turned this problem into mathematics in 1960 and shared the 2007 Nobel Prize for it with Maskin and Myerson. Once you learn it, you stop complaining that “nobody cooperates” and start asking “which rule change makes cooperating the thing they most want to do.” Pricing pages, ranking algorithms, hiring funnels, equity plans — every one of them is a mechanism you wrote.

## @intuition
Suppose you are the product manager of a used-car marketplace. You want **the highest-quality sellers to rank first**. The cheapest fix is to add a field: “Sellers, please rate your car's condition, 1 to 5 stars.” Guess what happens. A week later every seller is a 5. The field tells you nothing — not because sellers are wicked, but because your rule made “say 5” everyone's best response.

That small failure contains the whole of mechanism design. For four stages we have been doing one thing: **take the rules as given, predict the behavior.** The prisoner's dilemma, repeated games, signaling, Bayesian games — the rules fell from the sky and our job was to work out how clever, self-interested people would play them. Mechanism design reverses the arrow: **first decide the outcome you want, then search for a set of rules under which self-interested people, playing their equilibrium, produce exactly that outcome.** Some people call it “game theory in reverse.”

Why is the reverse direction hard? Because the designer is missing two things. First, she does not know the participants' private information: the true condition of each car, what each buyer would really pay, how able each employee is — what Harsanyi, in [[bayesian-games|Stage 4.1]], called their “types.” Second, she cannot command anyone: each participant does whatever is best for themselves. The only thing she controls is the **rules** — who may say what, what happens after they say it, and who pays whom. The entire discipline is the study of how much truth, efficiency and revenue you can extract *with rules alone*, and where you run into walls of impossibility.

Its victories are concrete. In 1961 William Vickrey noticed that changing one auction rule — from “the winner pays their own bid” to “the winner pays the second-highest bid” — makes honest bidding a dominant strategy for everyone. That one edit went on to underpin the trillion-dollar search-advertising market ([[ad-auctions|Stage 6.5]]), the U.S. spectrum auctions ([[case-fcc-spectrum|Stage 15.2]]) and residency matching in dozens of countries ([[school-choice|Stage 7.2]]). Its limits are just as concrete: Arrow, Gibbard and Satterthwaite proved that some goals **cannot be achieved by any rule at all** ([[impossibility|Stage 5.4]]), and the Hayekians remind the designer that she does not know what she would need to know ([[hayek-critique|Stage 13.3]]).

For a founder this is not a spectator subject. Your pricing page, leaderboard, referral bonus, hiring funnel, vesting schedule and community guidelines are rules you wrote, and each will be played to its equilibrium by people acting in their own interest. **If you don't design the equilibrium, one will grow anyway — usually not the one you wanted.** By [[consensus-as-game|Stage 18]] you will see it written directly into smart-contract code; by [[mechanism-design-for-ai|Stage 19.2]] it is being used to set the rules for AI systems.

**In this lesson we break it into six pieces:**

- **① Game theory in reverse: Hurwicz's problem**
- **② The anatomy of a mechanism: messages, rules, the induced game and four constraints**
- **③ The classic problems it solves, and Maskin's “every equilibrium must be right”**
- **④ The founder as mechanism designer: one goal, three rule-sets, three behaviors**
- **⑤ What the discipline is honest about: assumptions, computation, collusion and Hayek**
- **⑥ The road ahead: from the revelation principle to mechanisms written in code**

## @mechanics
### ① Game theory in reverse: Hurwicz's problem

In the 1930s and 40s economics had a famous argument: should resources be allocated by central planning or by markets? Oskar Lange said a planner could simulate market prices; Friedrich Hayek replied that no planner could gather the knowledge scattered across millions of heads. What the debate lacked was a framework that could put both sides on one table and compare them.

In 1960 Leonid Hurwicz supplied one, in a paper called “Optimality and Informational Efficiency in Resource Allocation Processes.” His move was a revolution: **treat any allocation system — a market, a plan, an auction, a vote — as a message-exchange machine.** Participants send messages (prices, declarations, ballots); a rule turns the messages into an outcome (who gets what, who pays what).

Hurwicz soon saw the missing piece. In “On Informationally Decentralized Systems” (1972) he pointed out that participants are not faithful sensors: **they will doctor their messages in their own interest.** He coined the term that now runs through the whole field — **incentive compatibility**: a rule is incentive compatible if, under it, telling the truth is exactly what each participant finds best. He also proved a deflating early result: in a standard exchange economy no mechanism is incentive compatible, Pareto efficient and individually rational all at once — the first of the impossibility results of [[impossibility|Stage 5.4]] and [[myerson-satterthwaite|Stage 5.5]]. In 2007, aged 90, Hurwicz shared the Nobel Prize with Eric Maskin and Roger Myerson.

His problem fits in two lines. The **forward problem** of [[normal-form|Stages 1–4]] is:

$$
\begin{aligned}
&\text{Given rules } (M, g) \;\to\; \text{solve for the equilibrium } \sigma\\
&\qquad \to\; \text{read off the outcome } x = g(\sigma(\theta))
\end{aligned}
$$

The **reverse problem** of mechanism design is:

$$
\begin{aligned}
&\text{Given the desired outcome } f(\theta)\\
&\qquad \to\; \text{find rules } (M, g) \text{ whose equilibrium satisfies } g(\sigma(\theta)) = f(\theta)
\end{aligned}
$$

Here \(\theta\) is the participants' private information — each person's **type**: a buyer's valuation, an employee's ability, a seller's true quality. \(f\) is the designer's goal, formally a “social choice function”: “**if** I knew everyone's type, this is the outcome I would want.” All the difficulty lives in that *if*. The designer does not know \(\theta\); she can only infer it from the messages participants choose to send, and participants know how she will use them, so they reason backwards: “which message serves me best?”

A minimal example. You have one scarce featured slot and two sellers who want it. Seller 1 would gain 100 from it; seller 2 would gain 60. Your goal \(f\) is simple: **give the slot to whoever values it more** — that is allocative efficiency. But you do not know the 100 and the 60; they are private. The forward question: “If I flip a coin, what happens?” Half the time the slot lands on seller 2, so you realize on average only \((100 + 60) / 2 = 80\) of value, against a maximum of 100. The reverse question: “**Is there a rule under which the slot lands on seller 1 every time, even though I don't know who seller 1 is?**” There is — but first you need to see what a mechanism is made of.

### ② The anatomy of a mechanism: messages, rules, the induced game and four constraints

Every mechanism has exactly two parts, plus a side effect:

- **A message space \(M\)**: what participants are allowed to say or do. A sealed bid is a number; a ballot is a ranking of candidates; in “I cut, you choose,” the cut itself is a message.
- **An outcome function \(g\)**: a map from all the messages to an outcome — an **allocation** (who gets what) plus **payments** (who pays whom how much).
- **The induced game**: once \(M\) and \(g\) are fixed, the participants automatically find themselves in a Bayesian game. Each chooses a message as a function of their type to maximize their own payoff. The equilibrium \(\sigma\) of that game decides what actually happens. The designer cannot pick the equilibrium directly; she can only choose \((M, g)\) and *induce* one.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><defs><marker id="arrowMDen" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--muted)"/></marker><marker id="arrowMDenO" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--orange)"/></marker><marker id="arrowMDenB" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--blue)"/></marker></defs><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">How a mechanism flows: forward to the equilibrium, backward to the rule</text><rect x="120" y="36" width="400" height="44" rx="8" fill="var(--orange-soft)" stroke="var(--orange-line)"/><text x="320" y="54" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--orange-ink)">Designer: goal f (efficiency / revenue / fairness)</text><text x="320" y="70" text-anchor="middle" font-size="10.5" fill="var(--orange-ink)">Constraints: IC · participation · feasibility · budget</text><path d="M320 80 L320 118" stroke="var(--orange)" stroke-width="2" marker-end="url(#arrowMDenO)"/><text x="330" y="104" font-size="10" fill="var(--orange-ink)">picks (M, g)</text><rect x="14" y="122" width="132" height="60" rx="8" fill="var(--surface-2)" stroke="var(--line)"/><text x="80" y="143" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Private types θ</text><text x="80" y="160" text-anchor="middle" font-size="10.5" fill="var(--muted)">v₁ = 100, v₂ = 60</text><text x="80" y="174" text-anchor="middle" font-size="10" fill="var(--muted)">known only to each seller</text><path d="M146 152 L176 152" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#arrowMDen)"/><rect x="180" y="122" width="132" height="60" rx="8" fill="var(--blue-soft)" stroke="var(--blue)"/><text x="246" y="143" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Message space M</text><text x="246" y="160" text-anchor="middle" font-size="10.5" fill="var(--muted)">bids / reports / ranks</text><text x="246" y="174" text-anchor="middle" font-size="10" fill="var(--muted)">b₁, b₂ (lying allowed)</text><path d="M312 152 L342 152" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#arrowMDen)"/><rect x="346" y="122" width="132" height="60" rx="8" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="2"/><text x="412" y="143" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--orange-ink)">Outcome function g</text><text x="412" y="160" text-anchor="middle" font-size="10.5" fill="var(--orange-ink)">who gets it + who pays</text><text x="412" y="174" text-anchor="middle" font-size="10" fill="var(--orange-ink)">all she controls</text><path d="M478 152 L508 152" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#arrowMDen)"/><rect x="512" y="122" width="114" height="60" rx="8" fill="var(--green-soft)" stroke="var(--green)"/><text x="569" y="143" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Outcome x</text><text x="569" y="160" text-anchor="middle" font-size="10.5" fill="var(--muted)">1 wins, pays 60</text><text x="569" y="174" text-anchor="middle" font-size="10" fill="var(--muted)">efficient ✓ revenue 60</text><path d="M569 182 C569 212 246 212 246 186" fill="none" stroke="var(--blue)" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#arrowMDenB)"/><text x="320" y="232" text-anchor="middle" font-size="10.5" fill="var(--blue)">Participants foresee how g uses messages and pick the best one → the induced game's equilibrium σ(θ)</text><text x="320" y="262" text-anchor="middle" font-size="11" fill="var(--ink)">Forward (Stages 1–4): given (M, g), solve for σ and read off x = g(σ(θ))</text><text x="320" y="284" text-anchor="middle" font-size="11" font-weight="700" fill="var(--orange-ink)">Reverse (Stages 5–7): given the desired f(θ), find (M, g) such that g(σ(θ)) = f(θ)</text></svg><figcaption>A mechanism is a message space M plus an outcome function g. Types are private, messages may be lies, and the designer can only edit g; participants anticipate how g will use their messages and reason backward to the best one (dashed arrow), so what the designer is really choosing is the equilibrium of the induced game. The numbers shown are the second-price auction with v₁ = 100, v₂ = 60.</figcaption></figure>

The designer's **objectives** come from a short list: allocative efficiency (the thing goes to whoever values it most), revenue, fairness (for instance envy-freeness: nobody would rather have someone else's share), budget balance (no outside subsidy), and simplicity (real people can run it). They fight each other constantly — the revenue-maximizing auction is usually not the efficient one ([[optimal-auctions|Stage 6.3]]).

The **constraints** come in four kinds, and nearly every lesson in mechanism design wrestles with them:

- **Incentive compatibility (IC)**: in equilibrium, each participant sends the message the designer wants — usually the truth. Without IC, the messages you collect are garbage.
- **Individual rationality, or the participation constraint (IR)**: each participant's expected payoff from taking part is at least what they get by staying out. You cannot force anyone in.
- **Feasibility**: the allocation must be physically possible — one slot cannot go to two sellers — and payments must not push the designer into subsidizing herself broke (budget feasibility).
- Sometimes a required level of **efficiency** or **revenue** — an objective doubling as a constraint.

Two hand-sized examples.

**Example one: “I cut, you choose.”** A cake is half chocolate, half vanilla. To Alice the chocolate half is worth 70 and the vanilla half 30; to Bob, chocolate is worth 40 and vanilla 60. The rule: Alice cuts, Bob chooses first. The message space is Alice's cut plus Bob's choice; the outcome function is “Bob gets the piece he picks, Alice gets the rest.” No money changes hands.

How should Alice cut? She knows Bob will take whichever piece is worth more *to Bob*, so all she can guarantee herself is the piece she likes **less**. Her best response is to cut two pieces worth **exactly 50 each in her own eyes**: say, 5/7 of the chocolate (\(70 \times 5/7 = 50\) to Alice) versus the remaining 2/7 of the chocolate plus all the vanilla (\(20 + 30 = 50\) to Alice). To Bob those pieces are worth \(40 \times 5/7 \approx 28.6\) and \(40 \times 2/7 + 60 \approx 71.4\); he takes the second. Result: Alice gets 50, Bob gets 71.4. **Envy-freeness is guaranteed by construction**: Alice is indifferent between the pieces, so she envies nobody; Bob picked his favorite, so neither does he. The mechanism never asks anyone anything; it replaces “report your preferences” with a sequence of moves. Notice also its cost: the outcome is **not efficient**. All the chocolate to Alice (70) and all the vanilla to Bob (60) would make both better off.

**Example two: one slot, two sellers.** Back to the featured slot with \(v_1 = 100\) and \(v_2 = 60\).

- **Coin flip.** The message space is empty. Wrong half the time, expected realized value 80. Revenue 0. IC and IR hold trivially — nothing to say, nothing to pay.
- **Self-reported value, highest report wins, no payment.** Each seller's best response is to report the largest number allowed — reporting a million costs nothing. Both report the cap, the rule degenerates into a coin flip, efficiency is 80 again. **IC collapses.**
- **Second-price sealed-bid auction** (Vickrey 1961, [[four-auctions|Stage 6.1]]). Each seller submits a sealed bid; the higher bid wins and **pays the second-highest bid**. Seller 1 reasons: what I pay depends only on my rival's bid, not mine. Bidding 100 means “I take it whenever the rival is below 100,” exactly what I want — bidding higher risks paying more than 100, bidding lower risks losing a bargain. **Truth-telling is a dominant strategy.** So seller 1 bids 100, seller 2 bids 60, seller 1 wins and pays 60. The slot goes to the higher valuation every time: efficiency 100, revenue 60, seller 1 nets 40, seller 2 nets 0 and loses nothing. IC, IR, feasibility and efficiency **all hold at once** — and the designer never learned the 100 or the 60. That answers the question at the end of ①.

Same goal, three rules, three behaviors. What differs is not the sellers but \(g\): the second-price rule **decouples** “what I pay” from “what I say,” and lies lose their purpose. [[revelation-principle|Stage 5.2]] generalizes this into the revelation principle; [[vcg|Stage 5.3]] into the VCG mechanism.

### ③ The classic problems it solves, and Maskin's “every equilibrium must be right”

The same grammar — fix \(f\), then search for \((M, g)\) — has since been laid over half the map of economics:

- **Public goods.** Should the lighthouse (or the open-source project) be built, and who pays how much? Everyone wants to understate their benefit to pay less — free riding. Clarke (1971) and Groves (1973) found payment rules that make honest reporting optimal: the VCG mechanism of [[vcg|Stage 5.3]]. But VCG generally cannot balance its budget (Green and Laffont 1979); money leaks out.
- **Auctions.** How should one object be sold to maximize efficiency, or revenue? Vickrey (1961) opened the door; Myerson's “Optimal Auction Design” (1981) gave the complete answer ([[optimal-auctions|Stage 6.3]]).
- **Matching without money.** Residents to hospitals, students to schools, kidneys to patients ([[gale-shapley|Stages 7.1]] through 7.3). Here the messages are preference rankings, \(g\) is a matching algorithm, and there is no payment term at all.
- **Voting.** How do you choose a candidate so that strategic voting cannot manipulate the result ([[voting-social-choice|Stage 12.3]])? [[impossibility|Stage 5.4]] answers: you almost never can.
- **Contracts.** The boss cannot observe effort ([[moral-hazard|Stage 4.5]]); shareholders cannot observe the CEO's information ([[optimal-contracts|Stage 10.1]]). Which pay rules make them do the right thing on their own?
- **Regulation.** Baron and Myerson (1982): a regulator must set prices for a monopolist without knowing its true cost. The answer is a **menu** — “high price, low subsidy” or “low price, high subsidy” — designed so a low-cost firm voluntarily picks the first and a high-cost firm the second: the mechanism-design version of the screening in [[screening|Stage 4.3]]. The price is an **information rent**: to make the low-cost firm tell the truth, the regulator must let it earn more than it would if its cost were known.

All of these ask whether **some** equilibrium implements \(f\). In 1977 (published formally in 1999) Eric Maskin asked a harsher question: **does every Nash equilibrium of the induced game implement \(f\)?** Games often have several equilibria ([[coordination-focal|Stage 2.2]]); if your rule has one good equilibrium and three bad ones, which one participants land on is not up to you. Maskin proved that a goal \(f\) can be “fully implemented” essentially if and only if it satisfies **monotonicity** — intuitively: if \(f\) picks outcome \(x\) under some preferences, and preferences then change so that \(x\)'s standing **does not fall** in anyone's eyes (nobody moves an option they ranked below \(x\) to above it), then \(f\) must still pick \(x\). In other words, \(f\) may not change its mind for no reason. Add “no veto power” and at least three participants, and monotonicity is sufficient. Majority rule fails it, which is why multiple equilibria haunt voting; “give it to the highest valuation” satisfies it. Implementation theory is rarely applied directly, but it leaves every product manager with a reflex: **don't look only at the equilibrium you want; look at which other equilibria your rules permit.**

### ④ The founder as mechanism designer: one goal, three rule-sets, three behaviors

Back to the marketplace from the introduction. You run a C2C platform with one pinned slot per category. Your goal \(f\): **pin the highest-quality seller**, because buyer attention is scarce and every misdirection leaks trust. Say the slot is worth roughly 2,000 in extra monthly profit to whoever holds it.

**Rule one: sellers rate themselves.** Message = a number from 1 to 5; \(g\) = the highest number gets pinned. The equilibrium needs no calculation: reporting 5 costs nothing and reporting 4 loses for sure, so **everyone reports 5** and ties are broken at random. The information collected is exactly zero — a coin flip — with a side effect: buyers learn that “5 stars” means nothing, so genuinely good sellers lose any way of standing out. Akerlof's market for lemons ([[signaling-lemons|Stage 4.2]]) replays on your platform.

**Rule two: buyers rate sellers.** Message = the star rating a buyer leaves after each transaction; \(g\) = the highest average gets pinned. Better: the speaker is now a third party with no direct stake. But run the numbers. The slot is worth 2,000; a purchased five-star review costs a few units of currency (the exact price varies — only the order of magnitude matters), so fifty fake reviews cost well under 300. Or simpler: tell every buyer “leave five stars and get 10 back.” As long as 2,000 dwarfs the cost of manipulation, **manipulation is the equilibrium strategy**, ratings inflate until everyone sits at 4.9, and information goes back to zero. Rule two fails for the same reason as rule one: **the message can be manufactured independently of the fact.**

**Rule three: verified transaction outcomes.** Message = facts the platform records itself: repeat-purchase, return, on-time shipping and dispute rates. Sellers cannot *report* these numbers; they can only *change* them by shipping good products and giving good service. Now we are close to incentive compatible: the only way to climb is to raise true quality, exactly the behavior the designer wanted. It is not free — sellers can “brush,” manufacturing fake transactions to inflate repeat purchases. Compute it: a fake 100-unit transaction costs roughly 15% commission plus about 8 in shipping, call it 23; a hundred of them cost about 2,300, more than the slot's 2,000. **Brushing doesn't pay.** But if the slot were worth 5,000? Then it pays again. So the designer has dials: raise the cost of faking (non-refundable commission, real shipping required), lower the prize of any single slot (rotate several), add penalties backed by random audits. The designer's job is to turn those dials until lying is the losing move.

Three rule-sets, one goal, and the behaviors are “everyone reports 5,” “buy the ratings,” and “ship better products.” **You never changed the sellers. You changed \(g\).** [[reputation-systems|Stage 17.1]] shows how real platforms set these dials in ratings and reputation systems; [[gig-incentives|Stage 17.4]] applies the same logic to bonuses and rankings on gig platforms.

Now look at the other \(g\)'s inside your company. The pricing page (message = which plan the user picks; \(g\) = what they pay and get — the screening menu of [[screening|Stage 4.3]] and [[price-discrimination|Stage 11.3]]). The referral bonus (message = whom you invite; \(g\) = what each side receives — beware the Sybil attack, one person registering fifty accounts to invite themselves). Vesting (message = whether you stay and how hard you work; \(g\) = how many shares you keep — [[startup-equity|Stage 10.5]]). Every \(g\) you did not design deliberately is being designed for you by someone else's equilibrium.

### ⑤ What the discipline is honest about: assumptions, computation, collusion and Hayek

Mechanism design has an intoxicating elegance: fix the goal, derive the rule, and the equilibrium delivers the goal on its own. Precisely because of that, its soft spots need to be seen clearly.

**First, it runs on assumptions.** Myerson's 1981 optimal auction requires knowing the **probability distribution** of buyers' valuations; many Bayesian mechanisms also require that distribution to be common knowledge. Robert Wilson's 1987 critique, now the **Wilson doctrine**, says a good mechanism should not depend on fine-grained assumptions about what participants believe — one that works only when “everyone knows that everyone knows valuations are uniform” is fragile in the real world. The modern reply is Bergemann and Morris's **robust mechanism design** (2005): keep only mechanisms that are incentive compatible under **every** possible belief. The price is a smaller toolbox — often just dominant-strategy mechanisms like the second-price auction — and lower ceilings on revenue and efficiency. [[behavioral-mechanism-design|Stage 13.2]] adds a layer: real people are not rational agents, and a mechanism that is incentive compatible for rational agents can behave very differently when participants are loss averse ([[prospect-theory|Stage 8.2]]) or reason at level \(k\) ([[level-k|Stage 9.3]]).

**Second, it may not be computable.** “An optimal mechanism exists” and “it runs in under a second” are different claims. Winner determination in combinatorial auctions is NP-hard ([[combinatorial-auctions|Stage 6.4]]). Nisan and Ronen's “algorithmic mechanism design” (1999) asks whether incentive compatibility survives when we can only afford approximation algorithms. Often it does not — approximations open new room for manipulation.

**Third, it assumes everyone plays alone.** Nearly every classic result assumes no collusion. Yet the Vickrey auction is spectacularly vulnerable to bid rigging ([[auctions-in-practice|Stage 6.6]]): two bidders who agree that one bids high and the other bids zero take the object for nothing. Online, the harder problem is the **Sybil attack**: one participant masquerading as many. Any “one person, one vote” or “one person, one subsidy” mechanism must be redesigned where identity is unreliable — the subject of [[dao-sybil|Stage 18.4]].

**Fourth, Hayek's objection.** This is the deepest, and deserves its strongest form. Hayek's 1945 essay “The Use of Knowledge in Society” argues that the most important knowledge in an economy is dispersed, local and often tacit — the people who hold it cannot fully articulate it — so no center can ever collect it. Aimed at mechanism design: before the designer writes down \(f\), she has already assumed she knows what a good outcome is, what the type space looks like, and which outcomes are available. But a founder's most valuable discoveries are precisely cases where **the type space itself has changed** — a demand nobody anticipated, a new good, a new way to cheat. The field's defense is limited but sincere: Hurwicz himself started from Hayek's question and studied markets as one mechanism among others; the modern answer is to admit the designer's ignorance and build it into the model — robust design, simple mechanisms, rules that can be revised. [[hayek-critique|Stage 13.3]] lays out the whole argument.

Put the four together and you get a careful stance: **mechanism design is engineering, not physics.** It tells you what is achievable and what is impossible *under stated assumptions*; get the assumptions wrong and the conclusions go with them. Good designers write the assumption list before the rule — the checklist in [[mechanism-checklist|Stage 16.3]] exists for that.

### ⑥ The road ahead: from the revelation principle to mechanisms written in code

This lesson is the doorway to Stages 5–7; each lesson that follows makes “fix the goal, then build the rules” concrete:

- **[[revelation-principle|Stage 5.2]], the revelation principle.** Whatever a mechanism's equilibrium can achieve, a mechanism that simply asks “what is your type?” can achieve with truth-telling as the equilibrium. It compresses the search from “all conceivable rules” to “all direct mechanisms” — the lever of the entire field.
- **[[vcg|Stage 5.3]], VCG.** Charge each participant the loss their presence imposes on everyone else — a general-purpose truth machine, and its budget hole.
- **[[impossibility|Stage 5.4]] and [[myerson-satterthwaite|Stage 5.5]], the impossibility theorems.** Arrow, Gibbard–Satterthwaite, Myerson–Satterthwaite: three walls that tell you which goals no rule can reach. Knowing where the walls are matters more than knowing where the roads are.
- **[[four-auctions|Stage 6]], auctions.** “One slot, two sellers” pushed to \(n\) bidders, common values, many items and ad positions.
- **[[gale-shapley|Stage 7]], matching.** Mechanism design with the money removed — deferred acceptance, school choice, kidney exchange.
- **[[optimal-contracts|Stage 10]].** Mechanisms inside the firm — contracts, tournaments, property rights, equity.

Beyond that is where this course parts company with the standard textbook. **[[reputation-systems|Stage 17]]** treats platforms: rating systems, dynamic pricing and recommendation rankings are mechanisms running on hundreds of millions of people, A/B tested daily. **[[consensus-as-game|Stage 18]]** treats crypto-economics: Satoshi's consensus rule ([[consensus-as-game|Stage 18.1]]) buys “honest bookkeeping” with token payments, an AMM is a market-making rule written in code, and MEV is a mechanism's manipulation room being exploited without mercy — on a blockchain \(g\) *is* the contract code, there is no court to fall back on, and mechanism design stops being a metaphor. **[[mechanism-design-for-ai|Stage 19.2]]** treats mechanisms for AI systems: how a data market prices contributions, the incentives of labelers inside RLHF, and “alignment” itself as a principal–agent problem. [[open-problems|Stage ∞.1]] shows what the field genuinely has not solved — robust mechanisms, behavioral design, equilibria among AIs.

Keep this route in mind and every lesson becomes the same four questions: **what is the goal, what are the constraints, which rule makes the equilibrium land on the goal, and what does it cost?** Those four questions are how a mechanism designer breathes.

## @analogy
Imagine you are a city's traffic planner. Your goal is clear: the morning rush should not seize up. But you face two limits. You do not know how urgent each driver's trip is today — that is private information — and you cannot sit in every car and choose its route; each driver takes whatever is fastest for them. All you can do is draw roads, set signals and charge tolls.

Put up a sign reading “Drivers who aren't in a hurry, please detour,” and the effect is zero: everyone is in a hurry. That is the self-rated-quality rule. Post an officer who waves cars through by the last digit of their plate, and it is fair but blind: the parent rushing to school is stopped as often as the sightseer. That is the coin flip. What Singapore has done since 1998 is called Electronic Road Pricing: entering the center at peak hours costs money, and the charge rises with congestion. Urgent drivers pay and go; the rest decide on their own to leave later. **Nobody asks any driver how urgent they are, yet every one of them casts an honest vote with their wheels.** The planner never changed the drivers; she changed the rule, and the drivers' self-interested equilibrium delivered exactly the “urgent first” outcome she wanted.

The rule has assumptions, of course. It treats “able to pay” as “more urgent,” measuring a rich person's hurry and a poor person's with the same stick; it assumes drivers do the arithmetic rather than driving the old route from habit. That is the honesty a designer owes on page one: a mechanism is not magic, it is engineering that turns assumptions into behaviors.

## @misconceptions
- **“Isn't mechanism design just writing rules and policies?”** — Policies assume people will comply; mechanism design assumes people will **best-respond** to the rule and builds that fact into the rule itself. “Sellers, rate your own quality” is a policy whose equilibrium is a wall of 5 stars; “rank by verified repeat-purchase rate” is a mechanism whose equilibrium is shipping better products. The difference is not whether you write rules but whether you solve for the equilibrium before you write them.
- **“If participants are smart and self-interested, you can't make them tell the truth.”** — The second-price auction is the counterexample: the highest bid wins and pays the second-highest, and honesty is every bidder's **dominant strategy** — not because they are virtuous, but because “what you pay” has been decoupled from “what you say,” so lying has no purpose. The revelation principle ([[revelation-principle|Stage 5.2]]) shows that any outcome some equilibrium can reach can be reached by a truthful direct mechanism.
- **“Incentive compatibility means people tell the truth out of morality.”** — Incentive compatibility is a property of the **rules**, not of the people. It says that under this rule, telling the truth happens to be what serves you best. An incentive-compatible mechanism gives the same result for saints and for cheats — that is exactly its value: you never have to judge anyone's character. A rule that relies on “everyone being a bit more honest” is not mechanism design. It is prayer.
- **“Once I find an equilibrium that achieves the goal, the design is done.”** — Games routinely have several equilibria. Maskin's implementation theory (1977/1999) asks whether **every** equilibrium achieves the goal, and the answer depends on whether the goal is monotonic. A platform's rating system may have one equilibrium where everyone rates carefully and another where everyone taps five stars without looking; you want the first, and users may settle on the second. Check which equilibria you did not want but still permitted.
- **“The mechanism designer is an omniscient central planner.”** — The opposite: the field's starting point is that the designer **does not know** the participants' private information and can only extract it with rules; Hurwicz invented the framework precisely by starting from Hayek's knowledge problem. Yet part of Hayek's critique still bites: the designer at least assumes she knows the shape of the type space and the set of available outcomes, and a founder's most valuable discoveries are often that those two things have changed. Robust mechanism design (Bergemann–Morris 2005) is the field's answer to that soft spot.

## @quiz
1. Which of these is a mechanism-design question rather than a forward game-theory question?
   - [ ] Given the rules of a second-price auction, how will two bidders bid?
   - [ ] Given the prisoner's dilemma payoff matrix, what is the equilibrium?
   - [x] I want the slot to go to the highest valuation every time — which bidding and payment rule makes that the equilibrium?
   - [ ] Given this vesting schedule, in which month will the co-founder leave?
   > Only the third option **fixes the goal (efficiency) first and then searches for the rule** — the reverse problem. The other three take the rules as given and ask what behavior follows, which is the forward problem. Hurwicz's 1960 contribution was to make the reverse problem mathematically tractable.

2. One featured slot; seller 1 values it at 100, seller 2 at 60; it is allocated by a second-price sealed-bid auction. What happens in equilibrium?
   - [x] Seller 1 bids 100, seller 2 bids 60; seller 1 wins and pays 60; seller 2 pays nothing
   - [ ] Seller 1 bids 50, seller 2 bids 30; seller 1 wins and pays 50
   - [ ] Both report the maximum allowed and a coin flip decides
   - [ ] Seller 1 bids 100, seller 2 bids 60; seller 1 wins and pays 100
   > In a second-price auction truth-telling is dominant: what you pay depends only on the rival's bid, so shading or inflating only makes you win when you shouldn't or lose when you should win. Both bid their values; seller 1 wins, pays the second-highest bid of 60, and nets 40. Option B is the first-price equilibrium under uniform values (\(b = v/2\)); option C is the equilibrium of “self-report and pay nothing.”

3. Why does the rule “sellers rate their own quality 1–5, highest rating gets pinned” fail?
   - [ ] Because sellers don't know their own true quality
   - [ ] Because the platform doesn't have enough sellers
   - [ ] Because buyers ignore star ratings
   - [x] Because reporting a higher rating costs nothing and reporting lower loses for sure, so everyone's best response is to report the maximum and the message carries no information
   > A textbook failure of incentive compatibility: the message has no cost link to the true type, and \(g\) rewards only “report high,” so the equilibrium is everyone at the cap and the rule degenerates into a coin flip. The fix is not to ask for honesty but to change \(g\) — for instance, rank by verified transaction outcomes, so the only way to change the message is to change the fact.

4. Alice values chocolate at 70 and vanilla at 30; Bob values chocolate at 40 and vanilla at 60. The cake is divided by “Alice cuts, Bob chooses.” Which statement is correct?
   - [ ] The outcome is both envy-free and efficient
   - [x] The outcome is envy-free (Alice gets 50, Bob about 71.4) but not efficient — all chocolate to Alice and all vanilla to Bob would make both better off
   - [ ] Alice will cut the cake 70 / 30 in her own eyes and gamble that Bob takes the small piece
   - [ ] The mechanism requires Alice and Bob to report their valuations honestly first
   > Alice's best response is to cut two pieces worth 50 each to her (otherwise Bob takes the piece she likes more); Bob takes the piece worth 71.4 to him. Neither envies the other's share — **envy-freeness by construction**. But all-chocolate-to-Alice (70) and all-vanilla-to-Bob (60) is a Pareto improvement, so the outcome is not efficient. The mechanism asks for no reports at all; it replaces messages with a sequence of moves.

5. The Wilson doctrine criticizes which weakness of mechanism design?
   - [ ] Mechanisms are often computationally infeasible
   - [ ] Mechanisms assume participants do not collude
   - [x] Many mechanisms depend on fine-grained assumptions about participants' beliefs and distributions, and those assumptions are unreliable in the real world
   - [ ] Mechanism design ignores participants' moral sense
   > Wilson (1987) argued that a good mechanism should not rely on nested common-knowledge assumptions about distributions. Bergemann and Morris's robust mechanism design (2005) is the formal reply: keep only mechanisms that are incentive compatible under every belief, at the cost of a smaller toolbox. Option A is the concern of algorithmic mechanism design and option B is the collusion and Sybil problem — real weaknesses, but not what the Wilson doctrine is about.

## @further
- [The 2007 Nobel Prize in Economic Sciences: Hurwicz, Maskin and Myerson, “for having laid the foundations of mechanism design theory”](https://www.nobelprize.org/prizes/economic-sciences/2007/summary/)
- [Leonid Hurwicz's Nobel lecture, “But Who Will Guard the Guardians?” — the founder's last word on mechanisms and enforcement](https://www.nobelprize.org/prizes/economic-sciences/2007/hurwicz/lecture/)
- [Roger Myerson's Nobel lecture, “Perspectives on Mechanism Design in Economic Theory” — a panorama of the field, including the revelation principle and impossibility results](https://www.nobelprize.org/prizes/economic-sciences/2007/myerson/lecture/)
- [Eric Maskin's Nobel lecture, “Mechanism Design: How to Implement Social Goals” — the most readable introduction to implementation theory](https://www.nobelprize.org/prizes/economic-sciences/2007/maskin/lecture/)
- [Tim Roughgarden, Algorithmic Game Theory (Stanford CS364A) — the modern, computation-aware treatment of mechanism design](https://timroughgarden.org/f13/f13.html)
