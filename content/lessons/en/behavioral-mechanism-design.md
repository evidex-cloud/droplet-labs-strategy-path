---
id: behavioral-mechanism-design
prereqs: revelation-principle, prospect-theory, does-anyone-play-nash
demo: robust-mechanism-lab
---

# Behavioral Mechanism Design: Rules for Real People, Not Rational Agents

## @hook
Classical mechanism design ([[what-is-mechanism-design|Stage 5]]) rests on two quiet assumptions: players find the equilibrium, and the designer knows the distribution of types. Real people satisfy neither. Roughly half of laboratory subjects bid above their own value in a sealed second-price auction; nobody reasons through seven rounds of iterated dominance; everyone is loss-averse, present-biased and fairness-minded. This lesson covers the two responses: make mechanisms **robust to what you don't know** (the Wilson doctrine, Bergemann–Morris, prior-free auctions, Li's “obvious strategy-proofness”) and **model the biases explicitly** (behavioral contract theory — which can protect people or exploit them with the same equations). For founders the conclusion is one sentence: **your users will not solve the game, so design rules that don't need solving.**

## @intuition
The revelation principle of [[revelation-principle|Stage 5.2]] is the most elegant theorem in mechanism design: anything an equilibrium can achieve, a direct mechanism that asks “please report your type” can achieve too. The VCG mechanism of [[vcg|Stage 5.3]], the Vickrey auction of [[four-auctions|Stage 6.1]], the deferred-acceptance algorithm of [[gale-shapley|Stage 7.1]] all descend from that idea: **telling the truth is the best strategy**. Write the rules well and rational agents walk themselves to your equilibrium.

But [[does-anyone-play-nash|Stage 13.1]] has already shown you the laboratory bill. In a Vickrey auction, bidding your true value is a **dominant strategy** — whatever anyone else does, you cannot do better; it is one of the easiest theorems in the textbook. Yet Kagel and Levin (1993), building on Kagel, Harstad and Levin (1987), found that **roughly half** of laboratory subjects systematically **bid above their values** in sealed second-price auctions, and dozens of rounds of practice do not cure it. A bidder who values the item at 100 bids 120, meets a bidder who values it at 110, wins, pays 110, and loses 10 — the winner's curse materializing where there is no common value at all.

Keep counting. [[level-k|Stage 9.3]]: most people reason one or two levels deep. [[prospect-theory|Stage 8.2]]: losses weigh about twice as much as gains. [[present-bias|Stage 8.5]]: people discount everything beyond “today.” [[fairness|Stage 9.1]]: people give up money to punish unfairness. The rational agent of classical mechanism design may not exist anywhere in your user base. And there is a second hole: Myerson's optimal auction ([[optimal-auctions|Stage 6.3]]) needs you to **know the distribution of values** to compute a reserve. A used-car marketplace that launched last week — where does it get that distribution?

So over the past two decades mechanism design has grown two new branches.

**The first is called robustness.** If you don't know people's beliefs or the distribution, design a mechanism that is **insensitive to what you don't know**. Wilson (1987) argued that a good mechanism should not depend on the designer's assumptions about who believes what about whom; Bergemann and Morris (2005) turned the sentence into a theorem: if you want implementation across all belief structures, you are usually pushed toward **dominant-strategy mechanisms**. Hartline, Roughgarden and others then priced the robustness: a **prior-free** auction that knows nothing about the distribution can still guarantee at least half of the optimal revenue.

**The second is called obviousness.** Shengwu Li (2017) asked a sharper question. Both the ascending clock auction and the sealed second-price auction make truth-telling dominant — so why do people almost never err in the clock and err constantly in the sealed format? Because in the clock, every “should I drop out?” decision is **obvious**: the best that can happen if you quit is no better than the worst that can happen if you stay. In the sealed auction you have to imagine “if the others bid 50, overbidding pays; if they bid 115, it hurts” — contingent reasoning that ordinary people don't do. Li named the property **obvious strategy-proofness** (OSP) and proved that clock auctions are OSP while sealed second-price auctions are not; serial dictatorship is OSP while deferred acceptance is not.

**The third branch is the dangerous one.** If biases are predictable, mechanism design can also **exploit** them. DellaVigna and Malmendier (2004, 2006) showed that gyms sell monthly memberships rather than per-visit tickets precisely because customers overrate their own self-control; credit cards back-load fees because today's self doesn't feel tomorrow's interest. Behavioral contract theory (Kőszegi's 2014 survey) uses one set of models to tell regulators how to protect people and firms how to extract from them. It is an ethical fork; this lesson computes both branches and lets you choose.

For a founder this lesson is the reality check on every beautiful mechanism from [[what-is-mechanism-design|Stages 5]] through 7: **if a rule requires users to compute an equilibrium before they can use it correctly, it will be misused — and the equilibrium of a misused mechanism is not the one you designed.** By [[dynamic-pricing|Stage 17.2]] and [[ai-agents-players|Stage 19.1]] you will meet a third kind of player, the algorithm: deep reasoning, no fairness preferences, its own exploitable weaknesses. Designing for a mixed population of humans and algorithms is an open problem of [[open-problems|Stage ∞.1]].

**In this lesson we break it into six pieces:**

- **① The problem: two hidden assumptions of classical design, and real people fail both**
- **② Robustness: the Wilson doctrine, Bergemann–Morris and the price of robustness**
- **③ Obviousness: Li's obvious strategy-proofness — truth without contingent reasoning**
- **④ Designing with biases: reference points, level-k, present bias and the ethical fork**
- **⑤ Founder applications: rules your users can actually play, and mixed human–machine populations**
- **⑥ Honest limits: robustness costs revenue, biases are many, and “simplicity” is young**

## @mechanics
### ① The problem: two hidden assumptions of classical design, and real people fail both

Take the mechanism-design framework of [[what-is-mechanism-design|Stage 5.1]] apart and you find it leaning on the rational agent in two places:

- **The solution assumption.** Given the mechanism, players find and execute the equilibrium strategy. VCG and Vickrey ask for the weakest version — the strategy is dominant, so you don't even have to guess what others do.
- **The knowledge assumption.** The designer knows the distribution \(F\) of types (Myerson's 1981 reserve price, the screening menu of [[screening|Stage 4.3]], the optimal contract of [[optimal-contracts|Stage 10.1]] are all functions of \(F\)), and the players' beliefs about one another are common knowledge (Harsanyi's type space, [[bayesian-games|Stage 4.1]]).

Both crack in the lab.

**The solution assumption cracks.** In a Vickrey auction, bidding your true value \(v\) is dominant, and the proof takes two lines. A bid \(b > v\) only changes the outcome when the second-highest bid lands between \(v\) and \(b\) — and then you win at a price above your value. A bid \(b < v\) only changes the outcome when the second-highest bid lands between \(b\) and \(v\) — and then you give up a profit you could have had. Yet in Kagel, Harstad and Levin (1987, Econometrica) and Kagel and Levin (1993, Economic Journal), **roughly half** of subjects persistently bid above value, by something like 10%–20% on average, and experience does not wash it out. A concrete ledger: A values the item at 100 and bids 120; B values it at 110 and bids honestly. A wins, pays 110, **loses 10** — and the item goes to the lower-value bidder, so the allocation is **inefficient**. Two bad outcomes, both “impossible” in theory.

**The knowledge assumption cracks.** [[optimal-auctions|Stage 6.3]] computed that with one buyer whose value is \(U[0, 100]\), the optimal reserve is 50 and expected revenue 25. Suppose the true distribution is \(U[0, 60]\). Your reserve of 50 sells with probability 1/6, for revenue \(50 \times 1/6 \approx 8.3\); the correct reserve of 30 would earn 15. **Guess the distribution wrong and revenue nearly halves.** A new platform with no history guesses wrong by default.

Now stack the four behavioral bills on top: level-k reasoning from [[level-k|Stage 9.3]] (most people go one or two levels deep, so any mechanism that relies on iterated elimination carried to the end will be misplayed); loss aversion and reference points from [[prospect-theory|Stage 8.2]] (bidders code “losing what I should have won” as a loss); present bias from [[present-bias|Stage 8.5]] (the self who signs and the self who performs are different people); fairness from [[fairness|Stage 9.1]] (an optimal price that looks unfair gets refused).

The field's two responses map onto the two assumptions: **for the knowledge assumption, robustness; for the solution assumption, obviousness** — plus a third: **model the biases directly**. We take them in turn.

### ② Robustness: the Wilson doctrine, Bergemann–Morris and the price of robustness

Steelman the classical school first. Bayesian mechanism design asks only for a **prior**, and priors can come from data. In spectrum and ad auctions with oceans of history ([[ad-auctions|Stage 6.5]], [[case-google-ads|Stage 15.4]]) the distribution is estimable, and the optimal mechanism's revenue edge is real money.

Robert Wilson's 1987 critique (he shared the 2020 Nobel with Milgrom) aimed at a different layer: Bayesian mechanisms often depend not only on the distribution but on **players' beliefs about each other's beliefs** — the whole tower of common knowledge. The theory, he wrote, should progressively free itself from such assumptions — the **Wilson doctrine**: good mechanisms should be **detail-free**.

Bergemann and Morris (2005, Econometrica, “Robust Mechanism Design”) turned the doctrine into a theorem. Suppose you require a social choice function to be implementable on **every possible type space** — every hierarchy of beliefs. What does that take? In many natural environments the answer is **ex post implementation**: each player's strategy remains optimal even after everyone's true types are revealed. In private-value settings, ex post implementation is **dominant-strategy implementation**. In other words: **the less you rely on belief assumptions, the more you are confined to VCG-style dominant-strategy mechanisms** — which is why VCG and Vickrey are “clumsy but durable.”

Robustness has a price, and it can be computed. From [[optimal-auctions|Stage 6.3]]: with \(n\) buyers drawn from \(U[0, 100]\), a no-reserve second-price auction earns \(100 \times (n - 1)/(n + 1)\); at \(n = 2\) that is 33.3, while the optimal reserve of 50 yields 41.7. Now suppose you do not know the distribution. Dhangwatnotai, Roughgarden and Yan (2015, GEB, “Revenue Maximization with a Single Sample”) offer a **prior-free** substitute: **draw one sample from the same distribution and use it as the reserve.** With a single buyer and any “regular” distribution (monotone virtual value), this random reserve guarantees **at least half of the optimal revenue**. Check it on \(U[0, 100]\): the reserve \(r\) is itself \(U[0, 100]\), so expected revenue is \(E[r \times P(v \ge r)] = E[r(1 - r/100)] = 50 - 33.3 = 16.7\), versus the optimal 25. The ratio is \(2/3\), comfortably above \(1/2\). With several buyers, the single-sample mechanism takes one random buyer's value as the reserve for everyone else — and at \(n = 2\) that sacrifices half the buyers, yielding 16.7, worse than the 33.3 of no reserve at all. **That is the price of robustness: with few buyers, it is expensive.**

Bulow and Klemperer (1996) found a cheaper road: **one more bidder is worth more than the optimal reserve.** A no-reserve auction with \(n + 1\) bidders earns at least as much as the optimal mechanism with \(n\); on \(U[0, 100]\), three bidders with no reserve earn 50, above the two-bidder optimum of 41.7. For a platform: rather than guessing the distribution to tune a reserve, recruit a third bidder (the “thickness” of [[market-design-principles|Stage 7.4]]).

Return to the mis-guessed distribution: true values \(U[0, 60]\), your reserve of 50 (set assuming \(U[0, 100]\)) earns 8.3. The single-sample mechanism knows no distribution and still earns about \(2/3\) of the \(U[0, 60]\) optimum of 15, roughly 10. **The robust mechanism is worse when your guess is right and better when it is wrong** — it is insurance. The demo's second tab lets you flip the true distribution and watch the trade-off.

### ③ Obviousness: Li's obvious strategy-proofness — truth without contingent reasoning

The Vickrey auction and the ascending clock auction are, in theory, **the same mechanism**: the highest value wins and pays the second-highest value, and truth-telling is dominant in both. In the lab they are worlds apart: almost nobody errs in the clock, and errors are rampant in the sealed format. Classical theory cannot explain it — in its eyes the two are identical.

Shengwu Li (2017, AER, “Obviously Strategy-Proof Mechanisms”) supplied the precise distinction. Definition: a strategy is **obviously dominant** if, at **every node where you must decide**, **the worst outcome from following the strategy is at least as good as the best outcome from any deviation.** “Worst” and “best” range over everything the other players and nature might do — so the comparison requires no contingent reasoning, no imagining “if the opponent bids 50” or “if the opponent bids 115.”

Put numbers on it. Your value is 100.

**Sealed second-price, the node “what do I bid?”** The worst outcome from bidding 100 honestly is 0 (you lose, or you win at exactly 100). The **best** outcome from deviating to 120 is: the highest rival bid is 50, you win, pay 50, gain 50. Since \(50 > 0\), honest bidding is **not obviously dominant** — to convince yourself you must compare across contingencies, “when the rival bids 50” versus “when the rival bids 115,” and that is exactly the step ordinary people skip.

**Clock auction, the node “price is 105 — stay or quit?”** The worst outcome from staying is winning at 105, a loss of 5. The best outcome from quitting is 0. Since \(0 > -5\), quitting is **obviously better**. What about price 90? The worst outcome from staying is 0 (you'll quit when the price reaches 100); the best from quitting is also 0. Staying is no worse. At no node do you need to imagine the rival. **The clock auction is OSP; the sealed second-price auction is not.**

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Same equilibrium, two levels of obviousness: what a bidder with value 100 sees</text><rect x="20" y="40" width="290" height="240" rx="8" fill="var(--surface-2)" stroke="var(--line)"/><text x="165" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="var(--blue)">Sealed second-price: node “what to bid”</text><line x1="60" y1="190" x2="290" y2="190" stroke="var(--line)"/><text x="52" y="194" text-anchor="end" font-size="10" fill="var(--muted)">0</text><rect x="90" y="100" width="60" height="90" fill="var(--blue-soft)" stroke="var(--blue)"/><text x="120" y="92" text-anchor="middle" font-size="10.5" fill="var(--blue)">deviate: bid 120</text><text x="120" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">best +50</text><rect x="200" y="188" width="60" height="4" fill="var(--orange)"/><text x="230" y="180" text-anchor="middle" font-size="10.5" fill="var(--orange-ink)">truthful: bid 100</text><text x="230" y="208" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">worst 0</text><text x="165" y="240" text-anchor="middle" font-size="10.5" fill="var(--red)">best deviation &gt; worst truthful</text><text x="165" y="258" text-anchor="middle" font-size="10.5" fill="var(--red)">→ needs contingent reasoning, not OSP</text><rect x="330" y="40" width="290" height="240" rx="8" fill="var(--surface-2)" stroke="var(--line)"/><text x="475" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="var(--orange-ink)">Clock auction: node “price 105, stay or quit”</text><line x1="370" y1="160" x2="600" y2="160" stroke="var(--line)"/><text x="362" y="164" text-anchor="end" font-size="10" fill="var(--muted)">0</text><rect x="400" y="160" width="60" height="45" fill="var(--red-soft)" stroke="var(--red)"/><text x="430" y="150" text-anchor="middle" font-size="10.5" fill="var(--red)">stay</text><text x="430" y="222" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">worst −5</text><rect x="510" y="158" width="60" height="4" fill="var(--orange)"/><text x="540" y="150" text-anchor="middle" font-size="10.5" fill="var(--orange-ink)">quit</text><text x="540" y="178" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">best 0</text><text x="475" y="240" text-anchor="middle" font-size="10.5" fill="var(--green)">worst of quitting ≥ best of staying</text><text x="475" y="258" text-anchor="middle" font-size="10.5" fill="var(--green)">→ visible at every node: OSP</text></svg><figcaption>Li's test: at each decision node, line up “the worst outcome from truth-telling” against “the best outcome from any deviation.” Left, in the sealed second-price auction, deviating to 120 has a best case (+50) above honest bidding's worst case (0), so seeing that deviation doesn't pay requires contingent reasoning. Right, in the clock at price 105, staying has worst case −5 and quitting has best case 0 — no rival needs to be imagined.</figcaption></figure>

Li's experiment in the same paper ran subjects through many rounds of both formats: deviations from the dominant strategy were **several times more frequent** in the sealed format than in the clock, and barely converged with experience. He also proved a characterization: in binary allocation problems (each agent gets a unit or doesn't), the OSP mechanisms are exactly those implementable by **personal clock processes** — bidders drop out step by step, each step comparing only a current price with your own value. So OSP is not a plea to “write the rules clearly”; it is a property with mathematical boundaries, and some goals have no OSP implementation at all.

A crucial example comes from [[school-choice|Stage 7.2]]. Ashlagi and Gonczarowski (2018, JET) proved that **deferred acceptance is not OSP** — no mechanism implementing stable matchings can be — while **serial dictatorship** (pick in order; a pick is final) is OSP. This explains a chronic headache in school choice: DA is strategy-proof, yet parents keep “ranking the reachable school first.” They aren't foolish; DA's truth-telling requires reasoning across rounds — “being rejected by my dream school won't hurt my chances at my second choice” — true, but not visible. Pycia and Troyan (2023, Econometrica, “A Theory of Simplicity in Games and Mechanism Design”) generalized the line into a **spectrum of simplicity** — from “strongly obviously dominant” through “one-step simple” to OSP — each rung matching a depth of reasoning players can manage, so you can pick a mechanism to fit your users' reasoning depth.

**The design rule:** if you need ordinary people to tell the truth, don't merely make truth optimal — make it **obviously** optimal: replace a one-shot sealed decision with a step-by-step process where each step compares only “the current price” against “my limit.”

### ④ Designing with biases: reference points, level-k, present bias and the ethical fork

The third road doesn't dodge biases; it **writes them into the model**. Four examples, each tied to a bias you've already met.

**Reference points and auctions.** Put the reference-dependent preferences of [[prospect-theory|Stage 8.2]] into a sealed auction. Lange and Ratan (2010, GEB) pointed out that laboratory bidders treat “losing the auction” as a **loss** from a reference point of expecting to win, so they overbid in private-value first-price auctions — whereas field bidders often use **money** as the reference point (cash paid is the loss), which pushes bids the other way. Same bias, opposite predictions. Before you “design for loss aversion,” ask: **where is the user's reference point?** Ascending auctions add an endowment-effect twist: the temporary high bidder treats the item as “mine,” quitting starts to feel like a loss, and bidding overheats.

**Level-k and the winner's curse.** Crawford and Iriberri (2007, Econometrica, “Level-k Auctions”) used the level-k model of [[level-k|Stage 9.3]] to explain the winner's curse of [[winners-curse|Stage 6.2]]: a level-1 bidder treats rivals as random bidders and therefore skips the contingent step “winning means my signal was high,” so she overbids. Strikingly, the model **cannot** explain overbidding in second-price private-value auctions — honest bidding is a best response to any belief about rivals, so level-1 bidders tell the truth too. SPA overbidding is not “thinking too shallowly” but “not seeing where to think” — exactly what Li's OSP captures. The two models complement, not overlap.

**Present bias and contract design.** DellaVigna and Malmendier (2004, QJE, “Contract Design and Self-Control”) asked: if consumers are the \(\beta\)–\(\delta\) people of [[present-bias|Stage 8.5]] and are overoptimistic about their own \(\beta\) (naïfs), how does a profit-maximizing firm price? The answer splits in two:

- **Investment goods** (cost now, benefit later — gyms): price each visit **below marginal cost** and earn from the flat fee, because naïfs sign expecting 10 visits and make 4. Their 2006 AER paper “Paying Not to Go to the Gym” put numbers on it: members on monthly contracts of roughly 70 dollars or more attended about 4.3 times a month — over 17 dollars per visit when a per-visit ticket cost 10. **Monthly members overpaid by roughly 70%.**
- **Leisure goods** (benefit now, cost later — credit cards, gambling): price the delayed cost **above marginal cost**, because today's self does not care about tomorrow's interest.

A worked example: an activity yields long-run benefit 15 and an immediate cost \(c\) uniform on \([0, 20]\). A rational person (\(\beta = 1\)) goes whenever \(c \le 15\): probability 75%. With \(\beta = 0.7\) she goes only when \(c \le 0.7 \times 15 = 10.5\): probability 52.5%. A naïf signs up expecting 75% and attends 52.5% — the 22.5 points in between are the firm's profit. The demo's third tab computes a fuller version of this ledger (rising cost density, six months) and adds a “regulated” switch — a **cooling-off period** and **cancellation as easy as sign-up** turn naïfs into sophisticates after the first month — so you can watch firm profit and consumer welfare trade places. This is the heart of behavioral contract theory (Kőszegi 2014, JEL survey): **the firm's optimal contract treats the consumer's bias as part of the profit function.**

**Fairness constraints and nudges.** Surge pricing ([[dynamic-pricing|Stage 17.2]]) is the mathematically right price signal, and Uber still caps it — the fairness preferences of [[fairness|Stage 9.1]] make riders facing an 8× surge in a snowstorm defect permanently; that is a participation constraint in different clothes. The nudges of [[nudges|Stage 9.4]] are mechanisms too: a default re-prices the “do nothing” strategy.

Which brings us to the **ethical fork**. The same \(\beta\)–\(\delta\) model computes “a membership that makes naïfs overpay” and “a cooling-off period that makes naïfs lose less.” The same OSP theory makes your auction more honest and a scam more frictionless. The technology is neutral; **the choice is not**. This course's position: build mechanisms **robust to** your users' biases (so they aren't hurt when they err), not mechanisms that **exploit** them — on ethical grounds, and because the reputation systems of [[reputation-systems|Stage 17.1]] and the repeated game of [[reputation|Stage 3.3]] will send the extracted surplus back as a bill.

### ⑤ Founder applications: rules your users can actually play, and mixed human–machine populations

Twist the four pieces into a checklist, each item with a number.

**Choose an auction format your users can play.** You run a used-equipment marketplace and are choosing how buyers bid: one number in a sealed box (settled at the second price), or a clock — “price rises 5% a step; drop out when you don't want to follow.” Suppose 30% of buyers behave like Kagel–Levin's subjects and overbid by about 15% in the sealed format. The demo's first tab gives the order of magnitude: under sealed bids, allocative efficiency (highest value wins) falls to around 90% and “loss trades” — the winner pays more than her value — appear in roughly 6% of auctions; under the clock, both return almost to theory. **Same equilibrium, different obviousness, different reviews.**

**Post prices; don't run sealed games against novices.** If your market mixes algorithmic professionals with novices, an “everyone bids, we match in the dark” mechanism transfers surplus from novices to pros — [[auctions-in-practice|Stage 6.6]] saw this in Treasury auctions. For novices, a **posted price** is an OSP mechanism: accept or decline, one step. Hartline and Roughgarden's “simple versus optimal” results show that under many distributions a posted price captures a constant fraction of optimal revenue — the revenue you give up buys a user base that doesn't flee.

**Design onboarding for present-biased users honestly.** You can earn the naïfs' money the way gyms do, or the reverse: defaults that serve the user's long-run self (auto-save on, high-frequency notifications off) and **cancellation as easy as sign-up** — where regulators worldwide are heading. In numbers: if 40% of your subscribers are “paying and not using,” 40% of your ARR can evaporate at the first regulatory change, viral review or competitor — [[behavioral-pricing|Stage 17.5]] returns to this.

**Make referral mechanisms robust to Sybils and level-k play.** “Invite a friend, get 20 dollars” assumes honest inviters; a level-1 player's best response is **to register five accounts of her own** (the Sybil attacks of [[dao-sybil|Stage 18.4]] are the extreme case). The robust version ties the reward to the **invitee's subsequent behavior**, not to the sign-up step.

**A/B test mechanisms rather than assuming equilibrium ([[experiments-ab|Stage 16.4]]).** The meta-rule of behavioral mechanism design: **the equilibrium of your mechanism among real people is an empirical fact, not a theorem.** Sealed versus clock, posted price versus bidding, monthly versus per-visit — all can be randomized, far more cheaply than running a year on the wrong equilibrium.

**The AI era: mixed populations.** [[ai-agents-players|Stage 19.1]] and [[compute-llm-auctions|Stage 19.3]] will show that when the bidders are algorithms, the solution assumption comes back to life — algorithms carry out iterated elimination, feel no loss aversion, and do not care about fairness. But they have their own weaknesses: adversarial inputs, learned collusion in repeated games (Calvano et al. 2020, [[ai-agents-players|Stage 19.1]]), and objectives that diverge from their principals' ([[mechanism-design-for-ai|Stage 19.2]]). A market with both humans and algorithms needs robustness **across types of reasoners** — to people who don't reason and to algorithms that reason too well. That is Bergemann–Morris's “all type spaces” extended along a new axis, and one of the open problems of [[open-problems|Stage ∞.1]].

All of this is a framework for thinking and a set of historical cases, not investment or legal advice.

### ⑥ Honest limits: robustness costs revenue, biases are many, and “simplicity” is young

**Robust mechanisms can be very conservative.** Section ② computed that at \(n = 2\) the single-sample mechanism earns only 40% of the optimum. Dominant-strategy mechanisms often pay in budget balance, efficiency or revenue (Myerson–Satterthwaite, [[myerson-satterthwaite|Stage 5.5]], is one such impossibility). With abundant data and experienced players — ad auctions, spectrum auctions — the Bayesian-optimal mechanism's revenue edge is real, and forgoing it is waste.

**The biases are many and context-dependent.** [[replication-limits|Stage 9.5]] warned you: the “list of biases” is long, many effects shrink under replication, and reference points flip between lab and field (Lange–Ratan, section ④). A mechanism designed for “the” bias is fragile — your loss-aversion framing may collide with a user whose reference point is somewhere else entirely. That is why this lesson puts robustness before bias-modeling: **first make the mechanism insensitive to biases, then consider exploiting or correcting a specific one.**

**The theory of simplicity is young.** Li's OSP dates from 2017, Pycia–Troyan's spectrum from 2023; which rung suffices for which population is still calibrated by experiment. And OSP is a strong constraint: Ashlagi–Gonczarowski means **stable matching has no OSP implementation at all** — you trade stability against obviousness and patch the gap with communication (the school-choice reforms of [[case-matching-reforms|Stage 15.5]] do exactly that).

**The synthesis.** Stack the three lenses and behavioral mechanism design collapses into a decision table:

- High stakes, heterogeneous population, no data → prefer **dominant-strategy / OSP** mechanisms (clock auctions, posted prices, serial-dictatorship-style allocation).
- Abundant data, experienced or algorithmic players → the **Bayesian-optimal** mechanism earns its revenue edge.
- Either way, **test on real people first**; “the equilibrium” is a hypothesis, not a conclusion.
- Use behavioral models to **protect** users, not to extract from them — the reputation of [[reputation|Stage 3.3]] and the ratings of [[reputation-systems|Stage 17.1]] return extracted surplus with interest.

[[hayek-critique|Stage 13.3]] attacks mechanism design from another direction — Hayek's knowledge problem says the designer can never have the knowledge the design requires; the Wilson doctrine is mechanism design's partial concession to Hayek. [[entrepreneur-as-designer|Stage 13.5]] then folds the three lenses into one founder's workflow.

## @analogy
Imagine you run a “name your price, win the toy” booth at a fair. Version one: each child writes a number on a slip; the highest wins but pays the second-highest number. You've read the textbook — a Vickrey auction, truth-telling is dominant, the children need only write what the toy is worth to them. Half of them write a huge number “to make sure I win,” then discover they owe more than the toy was worth to them, and go crying to their parents.

Version two: you call out prices from 1 dollar, rising a dollar at a time; any child who doesn't want to follow lowers her hand. One question per call: “is this toy worth that much to me?” Nobody has to imagine what the other children wrote. **The two rules are identical in theory; almost nobody misplays the second** — that is obvious strategy-proofness.

A third question: should you set a starting price? The textbook says to compute the distribution of children's valuations — but it's your first day at the fair. The robust move: pull one child aside, ask what she'd pay, and use that as the starting price. You used no distribution and still guaranteed at least half the optimal revenue. That child can't play any more, though — the price of robustness.

One last temptation: the children always think they'll come ten times and actually come four. You could sell an “unlimited monthly pass” and pocket the difference, or print “full refund within three days” on the ticket. Same model, both ways. The booth is yours; so is the choice.

## @misconceptions
- **“Truth-telling is dominant in the Vickrey auction, so there's nothing to worry about.”** — Dominant is not the same as obvious. In Kagel–Levin (1993) roughly half of subjects persistently bid above value in sealed second-price auctions; Li (2017) showed why: seeing that truth is dominant requires contingent reasoning across cases. Present the same equilibrium as an ascending clock and errors collapse — the **presentation** of a mechanism is itself a design variable.
- **“Robust mechanism design just assumes the worst case, so it always loses money.”** — Robustness is insurance with a computable premium: with one buyer and a uniform distribution, a single-sample reserve earns 2/3 of the optimum; when the distribution is mis-guessed, the Bayesian-optimal reserve can lose half its revenue while the robust mechanism keeps its share. Bulow–Klemperer even offers nearly free robustness: one extra bidder beats the optimal reserve. Robustness pays when data are scarce and populations heterogeneous; it looks conservative only when data are rich.
- **“Level-k reasoning explains all overbidding in auctions.”** — Crawford–Iriberri's (2007) level-k model explains the winner's curse under common values but cannot explain overbidding in second-price private-value auctions: honest bidding is a best response to any belief about rivals, so a level-1 bidder tells the truth. SPA errors are “not seeing where to think,” not “not thinking deeply enough” — which is exactly the division of labor between OSP and level-k.
- **“Behavioral mechanism design means using biases to help people choose better (nudges).”** — The same models compute how to exploit biases: DellaVigna–Malmendier (2004) showed that gyms' low per-visit prices with high monthly fees and credit cards' back-loaded fees are the profit-maximizing contracts for naïve present-biased consumers. Behavioral contract theory is a neutral technology; protection versus extraction is the designer's choice, and reputation and regulation price the extraction.
- **“Deferred acceptance is strategy-proof, so parents should just rank schools honestly.”** — DA is strategy-proof, but Ashlagi–Gonczarowski (2018) proved it is not obviously strategy-proof, and that no stable matching mechanism can be. Parents who rank the reachable school first aren't foolish; DA's truth-telling requires reasoning across rounds. Serial dictatorship is OSP but unstable — you must trade stability against obviousness and fill the gap with communication.

## @quiz
1. Your value is 100. Comparing an honest bid of 100 with a deviation to 120 in a sealed second-price auction, why does Li (2017) say honest bidding is not obviously dominant?
   - [ ] Because bidding 120 is better than bidding 100 in every contingency
   - [x] Because the worst outcome of bidding 100 (0) is below the best outcome of bidding 120 (a gain of 50 when the rival bids 50), so seeing that deviation doesn't pay requires comparing across contingencies
   - [ ] Because the second-price auction's equilibrium is not in dominant strategies
   - [ ] Because the auction is simultaneous and therefore has no decision nodes
   > OSP's test: at every decision node, **the worst outcome from truth-telling \(\ge\) the best outcome from any deviation**. Bidding 120 has a best case of +50 (rival bids 50), above honest bidding's worst case of 0; to convince yourself that 120 doesn't pay overall you must imagine “when the rival bids 115 I lose” — contingent reasoning. In a clock auction each step compares only the current price with your value.

2. A single buyer's value is \(U[0, 100]\). The optimal reserve of 50 earns 25 in expectation. If instead you draw one random sample from the same distribution and use it as the reserve, expected revenue is about:
   - [x] About 16.7, two-thirds of the optimum
   - [ ] About 25, the same as the optimum
   - [ ] About 12.5, exactly half the optimum
   - [ ] About 8.3, one-third of the optimum
   > The reserve \(r\) is \(U[0, 100]\) and sells with probability \(1 - r/100\), so expected revenue \(= E[r(1 - r/100)] = 50 - E[r^{2}]/100 = 50 - 33.3 \approx\) **16.7**, two-thirds of the optimal 25. Dhangwatnotai–Roughgarden–Yan (2015) prove the ratio is at least 1/2 for every regular distribution — the price of robustness, and its guarantee.

3. An activity yields long-run benefit 15 and an immediate cost \(c\) uniform on \([0, 20]\). What is the actual attendance probability of a present-biased person with \(\beta = 0.7\), and what does a naïf expect it to be when signing up?
   - [ ] Actual 75%, expected 75%
   - [ ] Actual 52.5%, expected 52.5%
   - [ ] Actual 75%, expected 52.5%
   - [x] Actual 52.5%, expected 75%
   > At the moment of action she attends only when \(c \le \beta \times 15 = 10.5\), probability \(10.5/20 =\) **52.5%**; a naïf believes her \(\beta\) is 1 and forecasts \(c \le 15\), probability **75%**. Those 22.5 percentage points are the profit source of the gym contracts in DellaVigna–Malmendier (2004), and the gap a regulatory cooling-off period is meant to close.

4. Which of the following mechanisms is obviously strategy-proof (OSP)?
   - [ ] The sealed second-price (Vickrey) auction
   - [ ] The deferred-acceptance (DA) algorithm
   - [x] The ascending clock auction
   - [ ] The sealed first-price auction
   > Li (2017) proved the **ascending clock auction** is OSP: at each node you compare only the current price with your value. The sealed second-price auction is strategy-proof but not OSP; the first-price auction is not even strategy-proof; Ashlagi–Gonczarowski (2018) proved that DA — indeed any stable matching mechanism — is not OSP.

5. Your used-equipment marketplace has just launched with no transaction history, and its buyers mix small-business novices with professional resellers. Following this lesson's synthesis, which mechanism should version one use?
   - [ ] A sealed second-price auction with a Myerson-optimal reserve computed from your guess of the value distribution
   - [x] An ascending clock auction or posted prices, with no distribution-dependent reserve, calibrated by A/B tests
   - [ ] A sealed first-price auction, so that professional buyers' bid shading improves efficiency
   - [ ] Ask every buyer to submit a full value distribution and run the Bayesian-optimal mechanism
   > High stakes, heterogeneous population, no data → prefer **dominant-strategy / OSP** mechanisms: the clock keeps novices from erring, a posted price is one-step OSP; distribution-free rules don't collapse when your guess is wrong; Bulow–Klemperer says one more bidder beats the optimal reserve; and the A/B tests of [[experiments-ab|Stage 16.4]] treat “the equilibrium” as a hypothesis. Save the Bayesian-optimal mechanism for when you have data and experienced players.

## @further
- [Shengwu Li (2017), “Obviously Strategy-Proof Mechanisms”, American Economic Review — the definition of OSP, the characterization theorem, and the clock-vs-sealed experiment](https://www.aeaweb.org/articles?id=10.1257/aer.20160425)
- [Dirk Bergemann & Stephen Morris (2005), “Robust Mechanism Design”, Econometrica — why implementation on all type spaces pushes toward ex post / dominant-strategy implementation](https://doi.org/10.1111/j.1468-0262.2005.00638.x)
- [Stefano DellaVigna & Ulrike Malmendier (2004), “Contract Design and Self-Control: Theory and Evidence”, Quarterly Journal of Economics — how gyms and credit cards price for naïve present-biased consumers](https://doi.org/10.1162/0033553041382111)
- [Botond Kőszegi (2014), “Behavioral Contract Theory”, Journal of Economic Literature — the survey of behavioral contract theory](https://www.aeaweb.org/articles?id=10.1257/jel.52.4.1075)
- [The 2020 Nobel Prize in Economic Sciences: Paul Milgrom and Robert Wilson — the author of the Wilson doctrine and the practice of auction design](https://www.nobelprize.org/prizes/economic-sciences/2020/summary/)
