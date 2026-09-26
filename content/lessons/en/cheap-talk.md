---
id: cheap-talk
prereqs: signaling-lemons, coordination-focal
demo: cheap-talk-intervals
---

# Cheap Talk: When Words Count

## @hook
The signals of [[signaling-lemons|Stage 4.2]] are credible because sending them costs something, and the good types pay less than the bad ones. Yet most of the information that actually moves through the world travels in words that **cost nothing, bind nobody and cannot be checked**: a founder's monthly update, an analyst's “buy” rating, “this is my final offer” across a negotiating table, one AI agent telling another “I recommend we close.” When do such words carry content, and when are they noise? Crawford and Sobel's 1982 answer is remarkably clean: **the further your interests diverge from your listener's, the vaguer your credible message must be** — a speaker can only say roughly which interval the truth lies in, the number of intervals is set by the conflict of interest, and past a threshold the listener should stop listening altogether. This lesson computes that threshold, and adds two more useful facts: when a single sentence can change the outcome (coordination), and when only *provable* words count (disclosure, and the cost of “no comment”).

## @intuition
Start with a small experiment. You are buying a used laptop and the seller says, “The battery is great, less than a year old.” What is that worth?

It depends on exactly one thing: **if the battery were bad, would he say the same thing?** If yes — because saying nice things costs nothing, you cannot check, and you cannot find him after the sale — the sentence is worth precisely nothing. Game theorists call this kind of message **cheap talk**: costless, non-binding, unverifiable communication. It is the mirror image of the signaling in [[signaling-lemons|Stage 4.2]]: Spence's diploma proves ability because earning it is costly, and more costly for the less able. Cheap talk has no cost, so at first glance it proves nothing at all.

But that conclusion is obviously too strong. You make decisions on costless words all day: a colleague says “that client is flaky,” a doctor says “let's watch it for two weeks.” Nobody guaranteed those words, you believed them anyway, and you were usually right to. **Why?**

Because whether cheap talk carries content has nothing to do with cost, and everything to do with **whether speaker and listener want the same outcome**. Two extremes are clear:

- **Perfectly aligned interests**: talk is the cheapest coordination tool there is. In [[coordination-focal|Stage 2.2]], two people trying to meet in a city need only one of them to say “the clock tower.” The speaker has no reason to lie, since lying would leave him alone too. One sentence selects one equilibrium out of many (Farrell 1987).
- **Perfectly opposed interests**: talk is pure noise. At the poker table of [[mixed-strategies|Stage 1.4]], when your opponent says “I have aces,” you should update nothing — whatever he holds, he says whatever helps him most.

Almost everything real sits in between. A founder **partly** wants investors to believe the truth (otherwise there is no next round) and **partly** wants to exaggerate (a higher valuation). An analyst wants you to make money, and wants the bank's underwriting clients happy. Your CFO wants the board to see clearly, and wants her division to look a little better than it is. **Interests partly overlap and partly conflict**, so words are partly credible. The question is how much “partly” is — and whether it can be computed.

In 1982 Vincent Crawford and Joel Sobel, writing in Econometrica, computed it. Their model has one parameter: a bias \(b\), measuring how far what the speaker wants the listener to do lies from what the listener would do with full information. The conclusion is three sentences. First, **in equilibrium a truthful speaker can only say which interval the truth lies in**. Second, **the larger the bias, the fewer and coarser the intervals**. Third, **beyond a threshold (1/4 in the model) only one interval remains — which is to say nothing at all**. We will work out the whole equilibrium for \(b = 0.1\): two intervals, a breakpoint at 0.3, and a speaker at the breakpoint who is exactly torn.

The lesson also answers two practical questions. Why is “I'll cooperate” worthless in the prisoner's dilemma but decisive in a coordination game ([[prisoners-dilemma|Stage 2.1]] versus [[coordination-focal|Stage 2.2]])? Two tests — self-commitment and self-signaling. And when words are worthless, what makes them count? A second speaker to cross-check, words that can be **proven** (at which point “no comment” becomes bad news), a committed rule for generating information, or simply handing the decision to the person who knows. Finally we look at the model's limits: real people are more honest than it assumes, and reputation can make cheap words expensive over time. All of this matters more in the AI era: when large language models push the marginal cost of speech to zero and tailor the pitch to each of thousands of listeners ([[ai-debias-hypernudge|Stage 19.5]]), the gap between “provable” and “unprovable” words widens — which is exactly the economic meaning of the on-chain data and cryptographic proofs of [[token-governance|Stage 18.2]].

**In this lesson we break it into six pieces:**

- **① What free words can do: two extremes and the middle**
- **② Crawford–Sobel: a truthful speaker can only say “roughly which interval”**
- **③ Why talk is cheap in the prisoner's dilemma but not in coordination: self-committing and self-signaling**
- **④ Four extensions: more speakers, provable words, persuasion with commitment, and handing over the decision**
- **⑤ Founders and investors: cheap talk with the numbers worked out**
- **⑥ Honest limits: stylization, reputation, and the cost of lying**

## @mechanics
### ① What free words can do: two extremes and the middle

Pin the term down first. A message is **cheap talk** when it is **costless** (the same for every type), **non-binding** (saying it does not oblige you to do it) and **unverifiable** (the listener cannot check it, or cannot punish a lie if he does). Drop any one and you are in a different model: a cost that varies by type is the signaling of [[signaling-lemons|Stage 4.2]]; a binding message is the commitment of [[chicken-commitment|Stage 2.3]]; a checkable message is the verifiable disclosure of part ④.

Every cheap-talk game has a **babbling equilibrium**: the sender says random things regardless of the truth, and the receiver ignores the message and acts on his prior. Since the receiver ignores him, babbling is a best response; since the message is unrelated to the truth, ignoring it is one too. So the question is never “can cheap talk transmit information?” but “**is there any equilibrium besides babbling?**” The principle that decides it fits in one sentence: **a message carries information if and only if different types of sender want to send different messages.**

**Extreme one: perfectly aligned interests.** In the coordination game of [[coordination-focal|Stage 2.2]] both players want to end up in the same place (2 each if they match, 0 if not). One says “go to A”; the other believes it and goes; the speaker goes too, since he has no motive to say A and go to B. Joseph Farrell (1987) pointed out that this is cheap talk's cleanest use: it changes no payoffs, but it **selects one equilibrium** among several, turning Schelling's focal point from “shared culture” into “somebody spoke first.”

**Extreme two: perfectly opposed interests.** In the zero-sum games of [[mixed-strategies|Stage 1.4]], any message that lets the opponent understand you better will be used against you: if some message moved his beliefs, the type sending it would be worse off, so he changes what he says and the message loses its meaning. “I have aces” carries no information — not because opponents love to lie, but because **every hand would say it**.

**The middle** is this lesson's subject: the speaker wants the listener to move **toward** the truth (so he has something to say) but **a bit beyond it** (so he has something to exaggerate). Founder to investor, CFO to board, analyst to client, adviser to boss — they all live here.

### ② Crawford–Sobel: a truthful speaker can only say “roughly which interval”

Crawford and Sobel's 1982 model (“Strategic Information Transmission”) looks like this:

- A **state** \(\theta\) is uniformly distributed on \([0, 1]\). Only the **sender** knows it.
- The sender sends a message \(m\) (any words at all, at no cost); the **receiver** sees it and chooses an action \(a\).
- The receiver wants the action to match the state: loss \((a - \theta)^{2}\). The sender wants the action to exceed the state by \(b\): loss \((a - \theta - b)^{2}\). **\(b\) is the bias** — how much “more” the sender wants the receiver to do.

**Theorem (Crawford–Sobel).** For any \(b > 0\) there is **no** fully revealing equilibrium. Every equilibrium is a **partition equilibrium**: \([0, 1]\) is cut into \(N\) intervals, the sender says only “\(\theta\) is in interval \(i\),” and the receiver plays that interval's mean. The maximum number of intervals is

$$
\begin{aligned}
&N(b) = \left\lceil -\tfrac{1}{2} + \sqrt{\tfrac{1}{4} + \tfrac{1}{2b}} \,\right\rceil\\
&b \ge \tfrac{1}{4} \;\Longrightarrow\; N = 1 \quad \text{(only babbling survives)}
\end{aligned}
$$

Why is full revelation impossible? Suppose the receiver believed you literally: you say \(\theta\), he plays \(a = \theta\). Then you would say \(\theta + b\). But once every sender adds \(b\), the receiver subtracts \(b\); then you add more… there is no fixed point. **Any language precise enough to be read literally is destroyed by exaggeration**; what survives is the “interval,” a message too coarse to inflate.

**Work out the two-interval equilibrium for \(b = 0.1\).** Let the breakpoints be \(a_0 = 0 < a_1 < a_2 = 1\). The action for the first interval is its midpoint \(a_1/2\); for the second, \((a_1 + 1)/2\). The sender sitting exactly at \(a_1\) must be **exactly indifferent** — otherwise he would switch intervals. His ideal action is \(a_1 + b\), and indifference means that ideal point lies exactly halfway between the two actions:

$$
\begin{aligned}
a_1 + b &= \big[\, a_1/2 + (a_1 + 1)/2 \,\big] / 2 = (2a_1 + 1)/4\\
\Longrightarrow\; a_1 &= 1/2 - 2b = 0.3
\end{aligned}
$$

So the intervals are **\([0, 0.3]\)** and **\([0.3, 1]\)**, with actions **0.15** and **0.65**. Check the indifference: the sender at \(\theta = 0.3\) wants 0.4, and both actions are 0.25 away — exactly torn. Check that nobody else wants to lie: a sender at \(\theta = 0.2\) wants 0.3, and is 0.15 off by saying “low” versus 0.35 by saying “high,” so honesty wins; a sender at \(\theta = 0.35\) wants 0.45, and is 0.20 off by saying “high” versus 0.30 by saying “low,” so honesty wins again. **The equilibrium holds** — everyone tells the truth; the truth is just coarse.

The same logic extends to \(N\) intervals and gives a lovely recursion: adjacent intervals differ in length by exactly \(4b\).

$$
\begin{aligned}
&a_{i+1} - a_i = (a_i - a_{i-1}) + 4b, \quad a_0 = 0,\ a_N = 1\\
&\text{closed form: } a_i = i/N + 2b\cdot i\cdot(i - N)
\end{aligned}
$$

Intervals grow as you move right: the sender always wants to inflate upward, so higher messages must be “discounted,” and the discount takes the form of extra vagueness. At \(b = 0.05\), \(N = 3\) with breakpoints 0.133 and 0.467; the intervals have lengths 0.133, 0.333 and 0.533, each exactly \(0.2 = 4b\) longer than the last. Smaller \(b\) means more intervals — but **for any \(b > 0\) the number is finite**.

<figure><svg viewBox="0 0 640 290" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif" font-size="10.5"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Crawford–Sobel partitions: a larger bias b means coarser credible messages</text><g fill="var(--orange-soft)" stroke="var(--orange-line)"><rect x="60" y="48" width="72" height="24"/><rect x="132" y="48" width="180" height="24"/><rect x="312" y="48" width="288" height="24"/></g><g fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="1.5"><rect x="60" y="108" width="162" height="24"/><rect x="222" y="108" width="378" height="24"/></g><rect x="60" y="212" width="540" height="24" fill="var(--surface-2)" stroke="var(--line)"/><g fill="var(--muted)" font-weight="700" font-size="11"><text x="8" y="64">b = 0.05</text><text x="8" y="124">b = 0.10</text><text x="8" y="228">b ≥ 0.25</text></g><g fill="var(--orange-ink)" text-anchor="middle"><text x="96" y="64">a=0.07</text><text x="222" y="64">a = 0.30</text><text x="456" y="64">a = 0.73</text><text x="141" y="124" font-weight="700">a = 0.15</text><text x="411" y="124" font-weight="700">a = 0.65</text></g><text x="330" y="228" text-anchor="middle" fill="var(--muted)">a = 0.5 — one cell left: every message means the same (babbling)</text><line x1="222" y1="132" x2="222" y2="172" stroke="var(--ink)" stroke-dasharray="3 3"/><text x="222" y="190" text-anchor="middle" font-weight="700" fill="var(--ink)">breakpoint θ = 0.3</text><g fill="var(--blue)" stroke="var(--blue)" stroke-width="1.5"><line x1="270" y1="158" x2="147" y2="158"/><line x1="282" y1="158" x2="405" y2="158"/><circle cx="276" cy="158" r="5" stroke="none"/></g><circle cx="141" cy="158" r="4" fill="var(--orange)"/><circle cx="411" cy="158" r="4" fill="var(--orange)"/><g fill="var(--blue)"><text x="284" y="148">sender's ideal θ + b = 0.4</text><text x="208" y="173" text-anchor="middle">distance 0.25</text><text x="344" y="173" text-anchor="middle">distance 0.25</text></g><text x="490" y="192" text-anchor="middle" fill="var(--muted)">equidistant → exactly indifferent</text><line x1="60" y1="254" x2="600" y2="254" stroke="var(--line)" stroke-width="1.5"/><g fill="var(--muted)" text-anchor="middle"><text x="60" y="272">θ = 0</text><text x="222" y="272">0.3</text><text x="330" y="272">0.5</text><text x="600" y="272">θ = 1</text></g></svg><figcaption>The state θ is uniform on [0, 1], and the sender can credibly say only which cell θ is in. At b = 0.05 there are three cells (breakpoints 0.133 and 0.467); at b = 0.10, two (breakpoint 0.3, actions 0.15 and 0.65); at b ≥ 0.25, only one. The middle row shows the sender at the breakpoint: his ideal action 0.4 is 0.25 from both actions, so he is exactly indifferent — which is what defines a breakpoint.</figcaption></figure>

**Who pays for the vagueness?** The receiver's expected loss has a closed form:

$$
\begin{aligned}
&E[\text{loss}_R] = 1/(12N^{2}) + b^{2}(N^{2} - 1)/3\\
&b = 0.1,\ N = 2\text{: } 1/48 + 0.01 = 0.0308;\\
&\text{babbling, } N = 1\text{: } 1/12 = 0.0833; \quad \text{full revelation: } 0
\end{aligned}
$$

The sender's expected loss is exactly \(b^{2}\) higher (the receiver's action is unbiased within each cell): \(0.0308 + 0.01 = 0.0408\). Two things to notice. First, **the two-interval equilibrium beats babbling for both sides** — under a mild condition more intervals are better for both, so the “most informative equilibrium” is the one both want. Second, even the best equilibrium is far worse than full revelation: the sender loses 0.0408 rather than 0.01. **The urge to exaggerate costs the speaker himself** — if he could tie his own hands, both would gain. That theme recurs: the speaker often wants a “make it impossible for me to lie” mechanism more than the listener does.

In one sentence: **the further your interests are from your listener's, the vaguer your credible words must be; past 1/4, he should stop listening entirely.**

### ③ Why talk is cheap in the prisoner's dilemma but not in coordination: self-committing and self-signaling

Crawford–Sobel is about *transmitting information*. A second kind of cheap talk is *announcing intentions* — “I'll cooperate,” “I'll go to A.” [[prisoners-dilemma|Stage 2.1]] said oaths are worthless in the prisoner's dilemma; [[coordination-focal|Stage 2.2]] said one sentence can select an equilibrium. Same costless words — why does one work and the other not? Farrell and Rabin's 1996 survey “Cheap Talk” offers two tests:

- **Self-committing**: if the other player believes me and acts on it, do I actually want to do what I said?
- **Self-signaling**: do I want to say this **only** when it is true?

**Prisoner's dilemma** (the 3/0/5/1 matrix): “I'll cooperate” fails both. Not self-committing — even if you believe me and cooperate, defecting for 5 beats cooperating for 3. Not self-signaling — whatever I plan, I want you to cooperate, so I say it regardless. The sentence has no content.

**Stag hunt** ([[stag-hunt-trust|Stage 2.4]]): “I'll hunt stag” is self-committing — if you believe me and hunt stag, I want to hunt stag too. But Robert Aumann (1990) objected that it need not be self-signaling. Take his payoffs: both stag 9/9; stag against hare, the stag hunter gets 0 and the hare hunter 8; both hare 7/7. Suppose I intend to hunt hare: I get 8 if you hunt stag and 7 if you hunt hare — **I still want you to hunt stag**. So whatever I intend, I say “I'll hunt stag,” and the sentence should not move your beliefs.

Logically he is right; experimentally he lost. Cooper, DeJong, Forsythe and Ross (1992) had subjects play coordination games with Pareto-ranked equilibria: without communication most ended up at the bad equilibrium; **allowing one player a single message** sent the large majority to the good one, with coordination close to complete. Charness (2000) tested Aumann's objection directly and found that “I'll hunt stag” still raised stag hunting substantially. People take announcements at face value even where the logic says they shouldn't.

Now the information-transmission side. Cai and Wang (2006) had real people play the Crawford–Sobel game and found two systematic deviations: **senders were more precise than equilibrium predicts (overcommunication), and receivers trusted more than equilibrium predicts (overtrust).** The level-k reasoning of [[level-k|Stage 9.3]] explains it: a level-0 sender reports \(\theta\); a level-1 receiver believes literally, \(a = m\); a level-1 sender anticipates this and reports \(\theta + b\); a level-2 receiver subtracts \(b\)… **Real people who stop at a finite level** transmit more than the infinitely suspicious equilibrium does. With \(b = 0.1\), a level-1 sender says \(\theta + 0.1\) and a level-2 receiver subtracts 0.1 — recovering the truth exactly (unless the report hits the ceiling of 1). Behavioral economics here does not overturn game theory; it **corrects the magnitude**: words are a bit more useful than the theory says, but the direction — more bias, less information — is exactly right.

### ④ Four extensions: more speakers, provable words, persuasion with commitment, and handing over the decision

One speaker, no proof, no commitment: that is the worst case. Change any one of those and the flow of information jumps.

**Extension one: several speakers and cross-checking.** Marco Battaglini (2002) proved that when the state is **multidimensional** (say, a company has both “technical risk” and “market risk”) and you can hear two advisers whose biases point in different directions, cross-checking recovers the truth **completely**, even if each bias is large — each adviser has no motive to lie along the dimension he does not care about. In one dimension things are not that good, but Krishna and Morgan (2001) showed that two experts with opposite biases still improve information. The lesson for a board: have the CTO and the CFO speak directly to their own dimensions; **people with different biases, put together, are more honest than any one of them.**

**Extension two: provable words and the cost of saying nothing.** Grossman (1981) and Milgrom (1981, “Good News and Bad News”) discovered the **unraveling** logic. Suppose the sender can **show evidence** proving \(\theta\) (an audit, bank statements, third-party data) or stay silent, and wants the receiver to believe \(\theta\) is as high as possible. Start with everyone silent; the receiver reads silence as the mean, 0.5. Then everyone with \(\theta > 0.5\) shows evidence. Now only \([0, 0.5]\) is silent, so silence reads as 0.25; those in \((0.25, 0.5]\) step forward… **\(0.5 \to 0.25 \to 0.125 \to 0\)**, until everyone discloses. Conclusion: **if you can prove good news, silence is read as bad news** — “no comment” is itself a statement. The boundaries matter too. With a disclosure cost \(c\), the unraveling stops at \(\theta^{*} = 2c\) (Verrecchia 1983): types below \(2c\) would rather not pay. And when the receiver is unsure whether the sender is even informed (Dye 1985), silence has an innocent explanation and the unraveling halts.

**Extension three: persuasion with commitment.** Kamenica and Gentzkow's 2011 “Bayesian Persuasion” asks the reverse question: if the sender cannot choose what to say but can **commit in advance to a rule for generating information**, how far can he push the receiver? The classic example is a prosecutor. The judge convicts only when the probability of guilt is at least 50%, and the prior is 30%. A thorough investigation honestly reported convicts 30% of defendants. But the prosecutor can commit to this procedure: when the defendant is guilty, the investigation always returns “convict”; when innocent, it returns “convict” with probability 3/7. Seeing “convict,” the judge computes a guilt probability of \(0.3 / (0.3 + 0.7 \times 3/7) = 0.5\) — just enough. The conviction rate becomes \(0.3 + 0.7 \times 3/7 =\) **60%**, doubled, with a fully rational judge. This is not cheap talk, because the procedure is **committed and verifiable** — the commitment gives the information its force. A published review protocol or pre-registered performance metrics turn persuasion from cheap talk into a committed rule (and remind you that the rule itself may have been designed).

**Extension four: just hand over the decision.** Wouter Dessein (2002) asked: if reports can only carry coarse words, why not let the informed subordinate decide? Under delegation the subordinate chooses \(a = \theta + b\) and the boss's loss is a constant \(b^{2}\). Under communication it is \(1/(12N^{2}) + b^{2}(N^{2} - 1)/3\). At \(b = 0.1\): delegation 0.01, communication 0.0308 — **delegation is three times better**. Dessein proved that in this model delegation beats communication whenever \(b\) is below roughly 0.29 — in particular, whenever communication can carry any information at all (\(b < 1/4\)). The subordinate's bias is bounded and predictable; the information lost in communication is enormous. This is an organizational principle that returns in [[optimal-contracts|Stage 10.1]] and [[theory-of-firm|Stage 10.4]]: **decision rights belong near the information — unless the holder's bias is so large that his judgment is worse than noise.**

### ⑤ Founders and investors: cheap talk with the numbers worked out

**The founder's monthly update.** Let the company's true progress be \(\theta \in [0, 1]\), and the investor's action \(a\) the support he gives next (follow-on money, introductions, valuation). Your bias \(b\) is how much higher than the truth you want him to see it; for a typical founder it is around 0.1 — you'd like a higher valuation, but you fear a down round next time. By part ②, you can credibly convey only **two cells**: “broadly on track” (\(\theta \ge 0.3\), investor acts on 0.65) and “struggling” (\(\theta < 0.3\), investor acts on 0.15). This is why “we're crushing it” carries **zero information** — every \(\theta\) would say it. Now suppose your \(\theta\) really is 0.9. Lumped into “broadly on track,” the investor acts on 0.65, and your loss is \((0.65 - 1.0)^{2} = 0.1225\). If you can let him **verify** \(\theta = 0.9\) (audited bank statements, read-only access to the live dashboard), he acts on 0.9 and your loss is just \(b^{2} = 0.01\). **The founders of good companies want verifiability more than anyone** — the cheap-talk equilibrium pools them with average companies, exactly the position of the good used-car owner in the lemons market of [[signaling-lemons|Stage 4.2]]. And once the strong start showing evidence, the unraveling of part ④ kicks in: founders who won't share data get read as “the data must be bad.” This is the micro-mechanism behind the “collapse of information asymmetry” of [[founder-strategy-ai|Stage 19.6]].

**Analyst ratings and earnings guidance.** Sell-side “buy / hold / sell” is a living three-cell equilibrium. Because of the bias from underwriting relationships, “sell” almost never appears, and the market long ago learned to read “hold” as “sell” — **the language is systematically inflated, yet still informative once decoded** (Kartik 2009). Management guidance is disciplined by the reputation of [[reputation|Stage 3.3]]: a CFO who must issue guidance every quarter pays for one exaggeration with a discount on every future number. Reviews and influencer endorsements work the same way: “honestly, I love it” is cheap talk; a “verified purchase” badge, a mandatory “ad” label and traceable return rates push it toward verifiability — the reputation systems of [[reputation-systems|Stage 17.1]] are ways to attach cost and verification to cheap evaluations.

**Internal reporting.** A CFO forecasting for the board has a bias of perhaps 0.05 (she wants her division to look good, but fears being contradicted by the actual numbers later): three cells — “above plan / on plan / below plan,” which is why most companies' forecasting language settles into three grades. Want finer? Lower \(b\) (tie her bonus to forecast **accuracy**, not to the forecast number), or, following Dessein, hand her some of the decision rights.

**“This is my final offer.”** The sentence itself is cheap talk — anyone who still wanted to negotiate would say it too. It counts only when propped up by commitment in the sense of [[chicken-commitment|Stage 2.3]]: a public deadline, a real cost of walking away, another verifiable offer in hand. The test: **if this weren't his final offer, would he say the same thing?** If yes, treat it as unsaid.

**The AI era.** When negotiations are conducted by large-language-model agents ([[ai-agents-players|Stage 19.1]]), messages cost nothing, come in unlimited quantity and can be tailored to each receiver — the “cheap” in cheap talk is pushed to its limit, and persuasion at scale ([[ai-debias-hypernudge|Stage 19.5]]) follows. This lesson's conclusion only sharpens: **the cheaper the talk, the more valuable the proof.** Cryptographic signatures, the on-chain data of [[token-governance|Stage 18.2]] and zero-knowledge proofs (proving “my revenue exceeds \(X\)” without revealing the details) convert cheap talk into verifiable disclosure — and once verification is possible, unraveling turns “refusing to provide proof” into a message in itself. A first principle for founders: **in a world where talk keeps getting cheaper, letting users verify your claims at low cost is itself a moat.**

### ⑥ Honest limits: stylization, reputation, and the cost of lying

**Stylization.** Crawford–Sobel's continuum of states, uniform distribution and quadratic losses make the algebra clean. The qualitative conclusions (more bias, more vagueness; a threshold) are robust; the quantitative ones (1/4, the formula for \(N\)) hold only in this setup. Language is also richer than “intervals”: Farrell (1993) showed that a fresh “neologism” only the right types would utter can eliminate some equilibria (including babbling), and Aumann and Hart (2003) showed that **many rounds** of conversation enlarge what can be achieved. Multiple equilibria remain game theory's old weak spot ([[does-anyone-play-nash|Stage 13.1]]): the most informative equilibrium is best for both, but nothing guarantees they coordinate on it.

**Reputation makes cheap words expensive over time.** Sobel's 1985 “A Theory of Credibility” imports the reputation logic of [[reputation|Stage 3.3]] into cheap talk: an adviser may be an “honest type” or a “hostile type,” and the receiver cannot tell; the hostile type tells the truth for a long time to build trust, then cashes it in when it matters most. So **advice inside a repeated relationship is far more credible than one-shot advice** — but credibility is most fragile at exactly the critical moment: the story of the rating agencies in 2008 ([[case-2008-incentives|Stage 15.3]]).

**People are more honest than the model — take this evidence seriously.** Gneezy (2005, “Deception: The Role of Consequences”) let senders tell a lie that gained them money and cost the receiver money. When the lie gained the sender $1 and cost the receiver $1, about 36% lied; at $10 and $10, about 52%; when the sender gained only $1 but the receiver lost $10, only about 17%. **People care about what the lie does to the other person**, not just about their own gain. In Fischbacher and Föllmi-Heusi's (2013) die-roll experiment, subjects could report any number for money and could not be checked: roughly two-fifths were completely honest, only about one-fifth reported the maximum, and many “lied just a little.” Abeler, Nosenzo and Raymond's 2019 meta-analysis in Econometrica, covering about 90 studies and over 40,000 subjects, found that **people give up roughly three-quarters of what they could gain by lying**, stably across countries and cultures. Against this evidence, “a rational agent tells any lie that pays” is plainly wrong; the information Crawford–Sobel predicts is a **lower bound**, and real people transmit more — which fits Cai and Wang's overcommunication exactly.

So what is the reply? Three points. First, lying costs are **heterogeneous**: some people almost never lie, some have no compunction, and competitive markets plus the frame of “everyone says this” push the average cost down — analyst ratings are an equilibrium in which a whole industry inflates. Second, lying costs make language **inflate rather than vanish**: Kartik (2009) showed that with costly lying, senders exaggerate by a predictable amount, and a listener who subtracts it still learns something. Third, for designers: **do not bet the system on human honesty, but do treat honesty as a lever that can be amplified.** Ask for specific numbers rather than adjectives (fabricating a number is psychologically far costlier than saying “pretty good”); make lies explicit rather than vague; make verification cheap. None of this assumes people are honest — it lets a real tendency toward honesty do the most work. The behavioral mechanism design of [[behavioral-mechanism-design|Stage 13.2]] makes this systematic.

## @analogy
Imagine you have a friend, Chen, who really knows food. Whenever you visit a new city you ask him where to eat. The trouble is that Chen also does part-time promotion for a few restaurants and gets a kickback when he sends people their way. He wants you to eat well (or you'll stop asking) — and he wants to steer you, a little, toward the places that pay him.

If his kickback appetite is small and you ask “which one is good?”, he'll say “the Sichuan place on that street is good, skip the sushi bar.” **The rough ranking** you can trust; five stars versus four and a half, don't take seriously. If he oversells an ordinary place as “incredible,” you'll discount every future “incredible” — he knows that, so he won't. That is a partition equilibrium: he can credibly say “good / fine / avoid,” and no finer.

If his kickback appetite grows past a certain point — say one restaurant pays him per head — you should stop asking altogether. Good or bad, he'll push that place; “Chen recommends it” now carries zero information. That is the threshold.

Now change the situation: Chen starts sending you **receipts and photos** — “I ate here last week, spent 180, here's the food.” Those are verifiable words. Then one day he recommends a place and does **not** send a receipt. What do you think? “He's never actually been there, has he.” Once the people who can prove it start proving it, not proving it becomes bad news. Silence has begun to speak.

Change it once more: Chen says “stop asking — I'll just book for you.” That is delegation. You lose a little to his kickback bias, but you save every detail lost in “three coarse grades.” As long as his bias is modest, letting him book beats hearing him describe.

One friend, one question, four situations — the whole lesson: **the gap in interests sets how fine the words can be; if you can prove it you must, and not proving it is a confession; when the bias is modest, delegating beats hearing the report.**

## @misconceptions
- **“Words that cost nothing carry nothing.”** — This confuses credibility with cost. The signals of [[signaling-lemons|Stage 4.2]] are credible because of cost differences, but cheap talk is credible because of **overlapping interests**: as long as different types of speaker want to say different things, the words have content. With fully aligned interests (coordination), a costless “meet at the clock tower” solves the whole problem; with partly aligned interests (Crawford–Sobel), words credibly convey “which interval.” Only with fully opposed interests (zero-sum) are words truly worthless.
- **“If the bias \(b\) is greater than zero, the receiver should ignore everything.”** — Crawford–Sobel's result has a threshold: for \(b < 1/4\) an informative partition equilibrium exists; at \(b = 0.1\) two cells are credibly conveyed, at \(b = 0.05\) three. “Any bias means total distrust” is as wrong as “believe everything.” The right move is **to let the size of the bias set how coarse a message you accept** — and experiments (Cai–Wang 2006) show real people transmit even a bit more than the equilibrium predicts.
- **“He didn't say anything, so there's nothing to say.”** — The opposite. When good news **can be proven** (audits, bank statements, verified purchases), the Grossman–Milgrom unraveling logic says silence is read as the worst remaining grade, which forces everyone to disclose. In a verifiable world, “no comment” is an unambiguous piece of bad news. Only when disclosure is costly, or when the sender might genuinely be uninformed, does silence keep an innocent explanation.
- **“In the stag hunt, ‘I'll hunt stag’ must be credible, because everyone wants to hunt stag.”** — Aumann (1990) pointed out that even if I plan to hunt hare, I want you to hunt stag (I get 8 when you hunt stag versus 7 when you hunt hare), so I say it whatever I plan — the sentence fails the self-signaling test. Logically it should carry nothing; experimentally (Cooper et al. 1992, Charness 2000) it raises coordination dramatically. Remember both: the logical credibility test, and the fact that real people take words at face value more than the logic allows.
- **“Since reports can only carry coarse information, the boss should demand more detailed reports.”** — Dessein (2002) computed the reverse. At \(b = 0.1\), letting the informed subordinate decide costs the boss \(b^{2} = 0.01\); listening to a report and then deciding costs 0.0308. Whenever the bias is not too large (about \(b < 0.29\) in this model), **delegation beats communication**. Demanding more detail cannot make coarse talk fine — the number of cells is set by the bias, not by the report template. To get finer information, lower the bias, add verifiability, or hand over the decision.

## @quiz
1. In the Crawford–Sobel model with \(\theta\) uniform on \([0, 1]\) and sender bias \(b = 0.1\), how many cells does the most informative equilibrium have, and where is the breakpoint?
   - [ ] Three cells, breakpoints 0.133 and 0.467
   - [ ] One cell (babbling only)
   - [x] Two cells, breakpoint 0.3
   - [ ] Two cells, breakpoint 0.5
   > \(N(b) = \lceil -1/2 + \sqrt{1/4 + 1/(2b)} \rceil = \lceil -0.5 + \sqrt{5.25} \rceil = \lceil 1.79 \rceil =\) **2**. The breakpoint solves the indifference condition \(a_1 + b = (2a_1 + 1)/4\), giving \(a_1 = 1/2 - 2b =\) **0.3**. Three cells correspond to \(b = 0.05\); only \(b \ge 0.25\) leaves a single cell; 0.5 would be the two-cell breakpoint at \(b = 0\), where full revelation is actually possible.

2. In the \(b = 0.1\) two-cell equilibrium, the sender at \(\theta = 0.3\) is exactly indifferent between the actions 0.15 and 0.65. Why?
   - [x] His ideal action 0.4 is 0.25 away from both actions
   - [ ] 0.3 is the midpoint of the two actions
   - [ ] The receiver's loss is minimized at \(\theta = 0.3\)
   - [ ] Under a uniform distribution 0.3 is an arbitrary choice of breakpoint
   > The sender wants \(a = \theta + b = 0.4\); \(|0.4 - 0.15| = |0.4 - 0.65| =\) **0.25**, so both cells are equally good for him. That is the definition of a breakpoint: the type sitting exactly on it does not care which cell he reports, while types on either side have a strict preference. 0.3 is not the midpoint of the actions (that is 0.4), and the breakpoint is not arbitrary.

3. What is the key premise behind the Grossman–Milgrom unraveling result?
   - [ ] Sender and receiver have identical interests
   - [ ] The receiver can punish a sender who lies
   - [ ] There are enough distinct messages available
   - [x] The sender can prove his information at low cost, and the receiver knows he is informed
   > Unraveling runs on **verifiability**: good news can be proven, so silence is read as the worst remaining grade, the highest silent type always wants to step out and prove himself, and this continues until everyone discloses. Aligned interests and punishment for lying are not required (the sender may be biased and never lies — he only chooses whether to speak). Unraveling stops when disclosure is costly (threshold \(2c\)) or when the receiver is unsure the sender is informed.

4. Dessein's (2002) comparison at \(b = 0.1\): what are the boss's expected losses under “delegate the decision to the subordinate” and “listen to the subordinate's report, then decide,” and which is better?
   - [ ] Delegation 0.0308, communication 0.01 — communication is better
   - [x] Delegation 0.01, communication 0.0308 — delegation is better
   - [ ] Both 0.0833 — no difference
   - [ ] Delegation 0.1, communication 0.3 — delegation is better
   > Under delegation the subordinate picks \(a = \theta + b\), so the boss's loss is a constant \(b^{2} =\) **0.01**. Under communication the two-cell equilibrium gives \(1/(12\cdot 4) + 0.01\cdot 3/3 =\) **0.0308**. Delegation is about three times better. Dessein showed that in this model delegation beats communication whenever \(b\) is below roughly 0.29 — including every \(b < 1/4\) at which talk carries information.

5. A founder's true progress is \(\theta = 0.9\) and her bias is \(b = 0.1\). Comparing “cheap talk only” with “the investor can verify \(\theta\),” which statement is correct?
   - [ ] Under cheap talk the investor acts on 0.9, so verification adds nothing
   - [ ] Verification helps only the investor; the founder prefers to stay vague
   - [x] Under cheap talk she is pooled into “broadly on track,” the investor acts on 0.65 and her loss is 0.1225; with verification her loss is only 0.01 — so good founders want verifiability most
   - [ ] Under cheap talk the investor believes nothing and acts on 0.5
   > At \(b = 0.1\) the upper cell is \([0.3, 1]\) with action 0.65. The founder at \(\theta = 0.9\) wants 1.0, so her loss is \((0.65 - 1.0)^{2} =\) **0.1225**; with verification the investor acts on 0.9 and her loss is \(b^{2} =\) **0.01**. Cheap talk pools good companies with average ones, which is why **the better the founder, the more she wants audit rights, read-only data access and live dashboards** — and that starts the unraveling: not sharing data gets read as bad data.

## @further
- [Crawford & Sobel (1982), “Strategic Information Transmission,” Econometrica — the original partition-equilibrium paper and the bias threshold](https://www.jstor.org/stable/1913390)
- [Farrell & Rabin (1996), “Cheap Talk,” Journal of Economic Perspectives — self-committing, self-signaling, and the most readable survey](https://www.aeaweb.org/articles?id=10.1257/jep.10.3.103)
- [Milgrom (1981), “Good News and Bad News: Representation Theorems and Applications,” Bell Journal of Economics — verifiable disclosure and unraveling](https://www.jstor.org/stable/3003562)
- [Kamenica & Gentzkow (2011), “Bayesian Persuasion,” American Economic Review — the prosecutor example and persuasion with commitment](https://www.aeaweb.org/articles?id=10.1257/aer.101.6.2590)
- [Abeler, Nosenzo & Raymond (2019), “Preferences for Truth-Telling,” Econometrica — the meta-analysis of lying costs: people are more honest than the model](https://onlinelibrary.wiley.com/doi/10.3982/ECTA14673)
