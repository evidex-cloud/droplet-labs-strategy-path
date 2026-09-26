---
id: winners-curse
prereqs: four-auctions
demo: winners-curse-lab
---

# The Winner's Curse: Common Values & Learning You Overpaid by Winning

## @hook
An offshore oil lease is worth the same amount to every bidder — nobody just knows what that amount is. Five companies each send out geologists, and the highest bidder wins the tract. **The highest bidder is, almost by construction, the company whose geologists got it most wrong.** That is the winner's curse: when the object is worth the same to everyone and everyone holds only a noisy estimate, winning is itself bad news. This lesson works out the numbers (the most optimistic of five estimates runs roughly 1.16 standard deviations above the truth), gives the correct fix (**assume you have won before you decide what to bid**), and turns the lens on acquisitions, funding rounds, hiring and ad auctions — the bidding war you won may be exactly the one you got wrong.

## @intuition
In 1971 three petroleum engineers at Atlantic Richfield — Capen, Clapp and Campbell — published an odd paper in the Journal of Petroleum Technology. It was not about geology but about the **books**. Through the 1960s, in sealed-bid auctions for oil leases in the Gulf of Mexico, the companies that won leases had, on average, barely earned a return, and many had lost money. Not one unlucky firm — the whole industry, systematically, losing money by winning.

Their explanation became one of the most famous phrases in auction theory: the **winner's curse**.

Think about the tract. It is worth **the same amount to every company** — how much oil is down there, what it will sell for, what extraction costs — none of that depends much on who drills. Economists call this a **common value**: shared, but unknown. Each company can only send geologists to take a **noisy estimate**. Some come back high, some low; on average they are about right.

Now five companies bid what their geologists told them. Who wins? **The one whose estimate was highest.** But if the five are right on average, the highest is very probably an **overestimate**. Winning tells you that you were the most optimistic of the five — and “I was the most optimistic” is bad news, because it means the true value is probably below your estimate.

This is nothing like the private-value auctions of [[four-auctions|Stage 6.1]]. What a painting is worth on your wall is your business alone; others' estimates are irrelevant, and a win is a win. An oil tract is different: **the other bidders' estimates contain information about the true value**, and the moment you win is the first moment you learn that everyone else estimated lower — after the check has cleared.

The smart move is not to stay out. It is to **assume, before you bid, that you have already won**: if my estimate is the highest of five, what is the true value most likely to be? Use that as the ceiling on your bid. This “think as the winner” correction is the core contribution of Wilson (1969) and Milgrom–Weber (1982), and the central move of this lesson.

The lesson matters more for founders and investors than for oil companies. The acquirer who wins a bidding war estimated the synergies highest. The fund that leads a hot round estimated the startup's future highest. The company that “lands” the star engineer estimated her output highest. **Every bidding contest you win deserves the question: why was I the winner?** By [[compute-llm-auctions|Stage 19.3]] you will meet a new version: when every bidder runs the same large language model to value the asset, the curse comes back in a more disguised form.

**In this lesson we break it into six pieces:**

- **① Three kinds of value: a painting on your wall, an oil tract, and a startup's future**
- **② The mechanism in numbers: the most optimistic of five, and how to correct for it**
- **③ Equilibrium: with common values, more rivals means more shading — and the linkage principle**
- **④ Evidence: the lab, the oil fields, ballplayers, takeovers and IPOs**
- **⑤ Founders and investors: whoever wins the bidding war is whoever estimated highest**
- **⑥ Honest limits: when winning is not a curse**

## @mechanics
### ① Three kinds of value: a painting on your wall, an oil tract, and a startup's future

Auction theory sorts “what is it worth?” into three cases, and telling them apart is the first job of this lesson.

**Private values.** A painting, a concert ticket, an old hat. What it is worth to you depends only on your taste; other people's valuations are irrelevant to yours, and you know your own valuation exactly. Everything in [[four-auctions|Stage 6.1]] — the four formats and the revenue equivalence theorem — was proved in this world. There is no winner's curse here: if you value the painting at 100 and win at 80, you have gained 20, and nobody else's low valuation makes the painting uglier.

**Common values.** An oil tract, a jar of unopened old coins, a slice of a Treasury issue, the **future cash flows** of a takeover target. The object is worth **one and the same number** to every bidder, but nobody knows that number; each bidder holds a noisy estimate. Write the true value as \(V\) and bidder \(i\)'s signal as \(s(i) = V + \text{noise}\). Other people's signals carry information about \(V\) — which is why their behavior (bids, drop-outs) is useful to you.

**Affiliated values.** Milgrom and Weber (1982) built a more general framework that joins the two: each bidder's value has a private component and a common component, and everyone's signals are positively correlated (“affiliated”) — if you see high, others are more likely to see high too. Most real objects live here. A startup's future revenue is mostly common, but its strategic value to one particular acquirer (distribution, technical complementarity) is private. A house's resale value is common, but how comfortable you personally would be living in it is private.

The winner's curse comes from the **common component**. The larger the common share, the noisier the estimates and the more bidders there are, the heavier the curse.

Capen, Clapp and Campbell's 1971 observation was made in this pure-common-value world. Reviewing Gulf of Mexico lease data, they found winning bids often two or three times the runner-up's, and tracts that produced far less than winners expected. Their conclusion, in one sentence: **the winner of a lease tends to be the firm that overestimated the tract the most.** Note what this does not say: the geologists were not incompetent. Each firm's estimate was unbiased on its own; the trouble entered at the step “**pick the highest one**.”

### ② The mechanism in numbers: the most optimistic of five, and how to correct for it

Let's compute it. Let the true value be \(V = 100\), and let each of five bidders receive an unbiased estimate \(s(i) = 100 + \varepsilon(i)\), where the noise \(\varepsilon\) has standard deviation \(\sigma = 20\). Each estimate, taken on its own, is right: it averages 100, and it is as likely to be high as low.

But we do not care about “an estimate.” We care about the **highest of five**. Statisticians call this the maximum order statistic. For normal noise, the expected highest of \(n\) independent estimates is roughly \(V\) plus \(c(n)\) standard deviations, where \(c(n)\) grows slowly with \(n\) (figures below are approximate):

- \(n = 2\): \(c \approx 0.56\), highest estimate averages about 111
- \(n = 3\): \(c \approx 0.85\), about 117
- **\(n = 5\): \(c \approx 1.16\), about 123**
- \(n = 10\): \(c \approx 1.54\), about 131
- \(n = 20\): \(c \approx 1.87\), about 137

The intuition is plain. The chance that at least one of five people overestimates by more than a standard deviation (roughly 58%) is far larger than the chance that one person does (roughly 16%). The more people, the more optimistic the most optimistic one.

Now suppose everyone **naively bids their own estimate** in a first-price sealed-bid auction (the winner pays her own bid). The winner is the bidder with the highest estimate; she pays about 123 for an object worth 100, and **loses about 23 on average**. In a second-price auction she pays the second-highest estimate instead; the expected second-highest of five is about \(V + 0.5\sigma \approx 110\), so she still loses about 10. **Anyone who bids their estimate loses money by winning** — not through bad luck, but by the structure of the selection.

$$
\begin{aligned}
&E[\text{highest of 5 estimates}] \approx V + 1.16\sigma \approx 100 + 23 = 123\\
&\text{expected profit of the naive winner} \approx 100 - 123 = -23
\end{aligned}
$$

This is the **mechanism of the curse**: “highest bid” and “highest estimate” are the same event, and in the presence of noise “highest estimate” and “largest overestimate” are nearly the same event. Winning means you are very probably the person whose error was +23.

**The correction.** Wilson's answer in 1969, later generalized into a full theorem by Milgrom and Weber in 1982, fits in one sentence: **your bid should be based not on “my estimate is \(s\)” but on “my estimate is \(s\), and it is the highest of everyone's.”** Condition on the event of winning before you bid. In our example, “my estimate is the highest of five” implies that my estimate exceeds the true value by about \(1.16\sigma \approx 23\) on average, so the sensible estimate of \(V\) is not \(s\) but \(s - 23\). If I estimated 123, my corrected valuation is 100 — and that is the ceiling on my bid. (To earn a positive expected profit I must shade a little further still; see ③.)

$$
\begin{aligned}
&\text{corrected valuation} \approx s - c(n)\cdot\sigma\\
&n = 5,\ \sigma = 20\text{: } 123 - 1.16 \times 20 \approx 100
\end{aligned}
$$

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Five noisy estimates: the winner lives in the right tail</text><defs><marker id="arrowWCEn" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--orange)"/></marker></defs><polygon points="413.3,126.2 425.0,136.0 436.7,145.5 448.3,154.5 460.0,162.8 471.7,170.3 483.3,176.9 495.0,182.6 506.7,187.4 518.3,191.4 530.0,194.7 541.7,197.3 553.3,199.3 565.0,200.9 576.7,202.0 588.3,202.9 600.0,203.6 600,205 413.3,205" fill="var(--red-soft)" stroke="none"/><polyline points="40.0,203.6 51.7,202.9 63.3,202.0 75.0,200.9 86.7,199.3 98.3,197.3 110.0,194.7 121.7,191.4 133.3,187.4 145.0,182.6 156.7,176.9 168.3,170.3 180.0,162.8 191.7,154.5 203.3,145.5 215.0,136.0 226.7,126.2 238.3,116.3 250.0,106.9 261.7,98.1 273.3,90.3 285.0,83.8 296.7,79.0 308.3,76.0 320.0,75.0 331.7,76.0 343.3,79.0 355.0,83.8 366.7,90.3 378.3,98.1 390.0,106.9 401.7,116.3 413.3,126.2 425.0,136.0 436.7,145.5 448.3,154.5 460.0,162.8 471.7,170.3 483.3,176.9 495.0,182.6 506.7,187.4 518.3,191.4 530.0,194.7 541.7,197.3 553.3,199.3 565.0,200.9 576.7,202.0 588.3,202.9 600.0,203.6" fill="none" stroke="var(--blue)" stroke-width="2"/><line x1="40" y1="205" x2="600" y2="205" stroke="var(--line)" stroke-width="1.5"/><text x="133.3" y="222" text-anchor="middle" font-size="10.5" fill="var(--muted)">60</text><text x="226.7" y="222" text-anchor="middle" font-size="10.5" fill="var(--muted)">80</text><text x="320" y="222" text-anchor="middle" font-size="10.5" fill="var(--muted)">100</text><text x="413.3" y="222" text-anchor="middle" font-size="10.5" fill="var(--muted)">120</text><text x="506.7" y="222" text-anchor="middle" font-size="10.5" fill="var(--muted)">140</text><line x1="320" y1="60" x2="320" y2="205" stroke="var(--green)" stroke-width="1.5" stroke-dasharray="5 4"/><text x="314" y="58" text-anchor="end" font-size="11" font-weight="700" fill="var(--green)">True value V = 100</text><line x1="427.3" y1="128" x2="427.3" y2="205" stroke="var(--red)" stroke-width="1.5" stroke-dasharray="3 3"/><text x="433" y="125" text-anchor="start" font-size="11" fill="var(--red)">E[highest estimate] ≈ V + 1.16σ ≈ 123</text><text x="433" y="140" text-anchor="start" font-size="10.5" fill="var(--muted)">(n = 5, σ = 20, approximate)</text><circle cx="245.3" cy="205" r="5" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/><circle cx="287.3" cy="205" r="5" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/><circle cx="324.7" cy="205" r="5" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/><circle cx="357.3" cy="205" r="5" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/><circle cx="427.3" cy="205" r="7" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2.5"/><text x="44" y="246" text-anchor="start" font-size="10.5" fill="var(--muted)">Blue dots: the five bidders' estimates (84, 93, 101, 108, 123)</text><text x="427.3" y="246" text-anchor="middle" font-size="11" font-weight="700" fill="var(--red)">Winner's estimate ≈ 123</text><path d="M427.3 266 L328 266" stroke="var(--orange)" stroke-width="2" marker-end="url(#arrowWCEn)"/><text x="378" y="288" text-anchor="middle" font-size="11" fill="var(--orange-ink)">Correct as the winner: 123 − 1.16σ ≈ 100</text></svg><figcaption>The bell curve is the distribution of a single estimate, centered on the true value 100. Of the five estimates (blue dots), the highest (red) almost always sits in the right tail — the winner is the most optimistic person in the room. The teal arrow is the correction: conditioning on “I won” pulls the estimate back by about 1.16σ, to the neighborhood of the true value.</figcaption></figure>

The mechanism reproduces in a classroom with a jar of coins. Bazerman and Samuelson (1983) had Boston University MBA students bid on jars holding exactly $8 in coins. The students' average estimate was about $5.10 — as a group they were **conservative**, not optimistic — yet the **winning bid** averaged about $10. Winners lost about $2 on average, in essentially every session. **Most people being careful does not stop the least careful person from winning** — the curse does not pick the average person; it picks the extreme one.

### ③ Equilibrium: with common values, more rivals means more shading — and the linkage principle

Recall one result from [[four-auctions|Stage 6.1]]: in a private-value first-price auction, **the more rivals you face, the less you shade** — in a crowded field, winning requires bidding close to your valuation. Common values **reverse** that result.

The reason is the \(c(n)\) table. The more rivals, the larger the overestimate implied by “my estimate is the highest”: about \(1.16\sigma\) with five bidders, \(1.54\sigma\) with ten, \(1.87\sigma\) with twenty. So a correctly reasoning bidder **shades more, not less, as the field grows**. Wilson (1977) proved an elegant limit: as the number of bidders goes to infinity, the equilibrium price converges to the true value \(V\) — the market **aggregates** the scattered information — precisely because every bidder shades harder and harder according to \(c(n)\).

One confusion must be cleared up here: **the winner's curse is not an equilibrium phenomenon; it is a mistake made by naive bidders.** In the symmetric equilibrium of Milgrom and Weber (1982), every bidder's bid is already conditioned on winning, so the winner's **expected profit is non-negative** — equilibrium bidders do not lose money systematically. The word “curse” describes what happens to people who bid their raw estimates. That decides where the topic sits among the three lenses: game theory says “a rational bidder is never cursed,” behavioral economics says “real bidders are cursed again and again” (see ④), and mechanism design asks “given that, how should a seller write the rules?”

The third lens's answer is Milgrom and Weber's **linkage principle**: **any design that “links” the price to other people's information raises the seller's expected revenue.** The logic runs like this. Bidders shade because they fear they have overestimated; anything that shrinks that uncertainty lets them shade less and bid more. Hence —

- **English beats second-price sealed, and second-price beats first-price sealed** (under affiliated values). In an English auction you watch rivals drop out one by one, and each exit tells you “his estimate was no higher than this price.” Your uncertainty about \(V\) shrinks as the clock runs, and you can bid with more confidence.
- **Sellers who disclose raise revenue.** An independent geological survey, a due-diligence data room, a third-party appraisal — each pushes \(\sigma\) from 20 toward 10, the correction shrinks from about 23 to about 12, and every bidder can safely bid about 11 more. With the numbers from ②: with five bidders and \(\sigma = 20\), corrected bids cluster near 100; with \(\sigma = 10\), the same correction subtracts only about 12, and the price rises accordingly.

This contradicts many sellers' instincts: they imagine hiding information makes buyers “guess high.” Common-value theory says the opposite: **the more uncertainty a buyer faces, the harder she shades.** Milgrom turned this into a design rule in the FCC spectrum auctions of [[combinatorial-auctions|Stage 6.4]] and [[case-fcc-spectrum|Stage 15.2]]: open bidding, multiple rounds, prices announced every round — so that bidders can “see” one another. The market for lemons in [[signaling-lemons|Stage 4.2]] is the mirror image: the seller hides information, the buyer bids for the worst case, and the market shrinks.

### ④ Evidence: the lab, the oil fields, ballplayers, takeovers and IPOs

Equilibrium theory says rational bidders are never cursed. What about real ones?

**The laboratory.** Kagel and Levin (1986), in the American Economic Review, reported a series of common-value auction experiments. Three conclusions. First, **inexperienced subjects are systematically cursed**: winners lose money, and many go bankrupt and drop out. Second, experience helps — after dozens of rounds, subjects learn to shade — but **only partly**, and they keep losing when the field is large. Third, and most elegantly: **moving from 3–4 bidders to 6–7 made losses worse**, exactly the direction \(c(n)\) predicts — real people respond to more rivals by bidding higher, when theory says they should bid lower. On public information they found a telling split: for experienced bidders, seller disclosure raised revenue (the linkage principle held); for inexperienced bidders, disclosure **lowered** revenue, because it pulled them back from their overestimates. The linkage principle presupposes bidders who were already shading correctly.

**The oil fields.** Hendricks and Porter (1988) studied a special class of Gulf of Mexico leases — “drainage” tracts adjacent to fields already in production. Firms that owned the neighboring tract knew what was underground; other firms did not. The data: **informed firms earned positive profits on the leases they won; uninformed firms earned roughly zero** — they avoided losses only by bidding extremely conservatively, which is exactly what they did. This is the cleanest field evidence for the curse: against a rival who knows more than you, what you win is mostly what he did not want.

**The players' market.** Cassing and Douglas (1980) analyzed contracts after baseball opened free agency in 1976: free agents were paid more than their later performance justified — several teams bid for one player, and the one that estimated him highest won.

**Takeovers.** Roll (1986) proposed the **hubris hypothesis**: acquirers pay premiums not necessarily because synergies exist, but because among several potential acquirers, the one that actually pulls the trigger is the one with the most optimistic synergy estimate. The hypothesis fits a large body of merger research: on announcement the target's stock rises, the acquirer's on average falls slightly or goes nowhere, and the combined gain is small. In the language of this lesson, **a large slice of the takeover premium is \(c(n)\cdot\sigma\).**

**IPOs.** Rock (1986) used the winner's curse to explain a recurring pattern: new issues close their first trading day above the offer price (in the U.S., roughly 15%–20% on average over the long run, with wide variation across periods). Why leave money on the table? Because subscribers include informed institutions and uninformed retail investors. The informed subscribe only to underpriced issues, so the uninformed **get crowded out of the good deals and fully allotted in the bad ones** — what they win is what the informed did not want. To keep the uninformed participating at all, offer prices must be systematically low, as compensation for the curse.

**The behavioral reading.** Why don't people learn? Overconfidence, [[overconfidence|Stage 8.4]], supplies half the answer: people believe their own estimates are more accurate than others', so the correction is something *other* people should apply. Level-k reasoning, [[level-k|Stage 9.3]], supplies the other half: a bidder who thinks only one step ahead (“I estimate 123, so I'll bid 120”) never adds the layer “my rivals' bids carry information.” Eyster and Rabin (2005) turned this intuition into a formal concept, **cursed equilibrium**: players underestimate the correlation between other players' actions and other players' private information. It explains the winner's curse and, at the same time, buyers' over-optimism about lemons in [[signaling-lemons|Stage 4.2]].

### ⑤ Founders and investors: whoever wins the bidding war is whoever estimated highest

The winner's curse is spread more widely across business than across oil fields. For each example below, ask the same question first: **how much of this thing's value is common?**

**The acquisition bidding war.** A target's standalone value is visible to everyone, say 100; the argument is about synergies. The true synergy is 30, but three potential buyers hold noisy estimates: 20, 35 and 55. If all three bid “100 plus my synergy estimate” in an English auction, the runner-up drops out at 135 and the winner pays about 135 for something worth 130 — **a loss of 5**. In a sealed-bid auction where the winner pays her own bid of 155, **the loss is 25**. Expand the field from three buyers to eight, and \(c(n)\) rises from about 0.85 to about 1.42: the most optimistic buyer is more wrong, and the loss is larger. This is the arithmetic behind Roll's hubris hypothesis: **the winner of a bidding war is not the buyer with the largest synergies but the buyer who believes in synergies the most.** What an acquirer can do: subtract \(c(n)\cdot\sigma\) from its estimate before bidding; set a walk-away price and actually walk; or — better — buy information rivals cannot get (exclusive diligence, a pilot) and become the **informed** bidder in the Hendricks–Porter sense.

**The hot funding round.** A funding round is, at bottom, a common-value auction on a startup's future: the company is worth roughly the same to every fund, and no fund knows what that is. Suppose six funds value it independently with noise of about 30% of true value. Then the lead — the fund that “wins” the round — pays a valuation roughly \(1.27 \times 30\% \approx 38\%\) above the consensus on average. The lead breaks even only if the company turns out **nearly forty percent better than the consensus**. That is not an argument against leading rounds; it is an argument for knowing what you are paying for: part company, part “I am the most optimistic person in the room.” For founders the implication is the mirror image: **the more bidders and the less information in a round, the larger the curse component in the highest valuation you receive** — collected later as a down round, when the liquidation preferences of [[startup-equity|Stage 10.5]] become the buyer's insurance.

**Hiring wars.** A candidate's output is mostly a common value (she would be roughly as productive anywhere); several companies compete, and the one that estimates her highest wins. The remedies are the oil field's: buy information — trial periods, paid test projects, deep references — to push \(\sigma\) down; or compete where you hold genuine private value (she fills exactly your gap, and that slice carries no curse).

**Ad auctions.** In the keyword auctions of [[ad-auctions|Stage 6.5]], click-value estimates come from limited data, so an advertiser bidding on them systematically wins **the impressions where it overestimated the click-through rate** — the statistician's name for this curse is **regression to the mean**. The remedy: shrink estimates toward the prior and shade more on keywords with few observations — “the correction \(c(n)\cdot\sigma\) grows with \(\sigma\),” implemented in code. [[attention-auctions|Stage 17.3]] and [[compute-llm-auctions|Stage 19.3]] return to this.

**Spectrum and houses.** The winners of Europe's 3G spectrum auctions in 2000 paid roughly a hundred billion euros in total, and telecom stocks fell hard afterwards — the winners were the most optimistic estimators of 3G's prospects ([[combinatorial-auctions|Stage 6.4]] and [[case-fcc-spectrum|Stage 15.2]] discuss the design factors). Houses are the everyday case: of ten sealed offers on a home, the winning one was very probably written by the person who overestimated its resale value the most — unless what she bought was the private value of living there.

**A checklist of remedies:**

- **Condition on winning.** Before bidding, ask: if mine is the highest estimate, how wrong am I most likely to be? Subtract that.
- **Cap the number of rivals.** More rivals means a bigger correction; prefer exclusive negotiation to open contests — or skip the fifteen-bidder contest altogether.
- **Buy information.** Every dollar of diligence pushes \(\sigma\) down; halve \(\sigma\) and you halve the correction.
- **Prefer formats that let you see others.** As a buyer, bid where you can watch rivals drop out; as a seller, apply the linkage principle — disclose, and use open bidding.
- **Know whether you are the informed bidder.** Hendricks–Porter's lesson: when an informed rival is present, what you win is what he rejected; when you are the informed one, that is the time to attack.

**The AI-era version.** Imagine that every buyer in the acquisition, the funding round and the hiring war runs the same large language model to produce its valuation. The classic curse comes from “independent estimates, pick the highest.” When everyone's estimates are **highly correlated** (same model, similar data), two things happen. First, rivals' bids carry almost no new information — the English-auction remedy of “watch others drop out” stops working, because what they saw is what you saw. Second, the model's common error is no longer averaged away by the market. Before, ten geologists erred independently; the highest was off by about \(1.5\sigma\), but the price still orbited \(V\). Now ten bidders err together, **the whole market over- or under-values in unison**, and nobody's “I won” signal can reveal it. In the notation of ②: split the noise into a common error and a private error — conditioning on winning corrects only the private part; the common part survives every correction. When [[ai-agents-players|Stage 19.1]] discusses AI agents bidding against one another, this will be one of the central difficulties; in [[compute-llm-auctions|Stage 19.3]], on compute and LLM ad auctions, it appears as “every advertiser's bidding model shares the same ancestry.”

(The financing, takeover and investment cases in this lesson are history and thinking frameworks, not investment advice.)

### ⑥ Honest limits: when winning is not a curse

The winner's curse is an unusually useful lens, and for that reason it gets overused. Four boundaries deserve stating.

**First, with a private component, the curse is partial.** If you hold a unique strategic value for this company — its technology is only worth much when plugged into your distribution — that slice needs no correction, because it is not what other bidders were estimating. Milgrom and Weber's affiliated-values framework exists for this: the correction applies to the common component only. An acquirer who merely separates “common” from “private” is already ahead of most of the field.

**Second, the equilibrium correction needs \(n\) and \(\sigma\), and you usually know neither.** The correction \(c(n)\cdot\sigma\) takes two inputs: how many rivals there are and how noisy the estimates are. In practice both are guesses. The rule of thumb is to lean conservative: if you do not know how many rivals there are, assume more than you think; if you do not know \(\sigma\), assume larger than you think — because [[overconfidence|Stage 8.4]] teaches that people's judgments of their own accuracy are themselves systematically overconfident.

**Third, winning something you privately treasure is not a curse.** A collector who pays the top price for a painting only he loves is paying private value and is cursed by nothing. Applying the winner's curse to a private-value auction will make you flinch exactly when you should strike. **Classify the value first; decide whether to correct second.**

**Fourth, the equilibrium theory has its own soft spots.** Milgrom–Weber equilibrium requires everyone to hold common knowledge of the noise structure and to perform the same elaborate conditional reasoning — precisely the kind of assumption [[does-anyone-play-nash|Stage 13.1]] questions. Kagel and Levin show real people get part of the way there; Eyster and Rabin's cursed equilibrium is an honest patch, at the price of one more free parameter. **Theory tells you the right direction (more rivals, more shading; less information, more shading); the experiments tell you how far real people fall short of walking it.** Used together, they are the complete version of this lesson.

## @analogy
Picture a flea market in a small town. A stallholder produces a sealed tin can and says it is full of coins; the highest bidder takes it home. No opening it — you may only heft it in your hand.

Ten people crowd round and heft the can. Each is a reasonable judge: one says 60, one 90, one 110, and most land near the true 80. But the auction does not choose “most people.” It chooses **one person** — the highest bidder. The person among the ten who guessed highest guessed 125. He wins. He pries the lid off, counts for a long time, and reaches 80.

He is no dumber than the others. He was simply the most optimistic person there that day — and the auction's rules are **built to pick out the most optimistic person and hand him the bill**. That is the winner's curse: not bad luck, but a selection effect built into the mechanism.

The next year he is wiser. He hefts the can, thinks 120, but does not bid 120. First he asks one question: **“If my bid turns out to be the highest of ten, what would that tell me?”** It would tell him that he is very probably the most optimistic of ten again — and the most optimistic of ten overestimates by about a standard deviation and a half on average. So he pulls 120 back a good distance and bids 85. He does not win. The winner is a newcomer who bids 118. The newcomer opens the can and counts 80.

The third year the stallholder is wiser too. Next to the can he props a card: “Weight 1.2 kg; coins are a mix of one-yuan and half-yuan.” The range of guesses collapses from “60 to 125” to “75 to 90.” Everyone bids more boldly, and the price ends up closer to the true value than in either previous year — and higher. **A seller who hides information imagines he is making buyers guess high; in fact he is only making careful buyers afraid to bid.** That is the linkage principle.

The tin can is the oil tract, the takeover target, the hot funding round and the star candidate. The rules are the same: nobody can see inside, everyone hefts it, and the most optimistic person pays. The only difference is that some people know “I won” is bad news, and some do not yet.

## @misconceptions
- **“The winner's curse means the highest bidder in an auction always loses money.”** — No. The curse arises only on the **common-value** component, and only when bidders **naively bid their estimates**. In a private-value auction ([[four-auctions|Stage 6.1]]) the winner wins on her own valuation and there is no curse; in a common-value auction, a bidder who correctly conditions on winning and shades accordingly earns a non-negative expected profit. The curse describes a mistake, not a fate.
- **“More rivals means I have to bid higher to win, so I should shade less.”** — That is the private-value intuition, and under common values it runs exactly backwards. More rivals means a larger overestimate implied by “my estimate is the highest” (about \(1.16\sigma\) with five, about \(1.87\sigma\) with twenty), so **the more bidders, the more you should shade**. Kagel and Levin (1986) found real people losing more with larger fields — precisely because they used the wrong intuition.
- **“A seller should reveal as little as possible; let the buyers guess, and if they guess high, I profit.”** — The linkage principle (Milgrom–Weber 1982) says the opposite: facing more uncertainty, rational buyers shade harder and the seller receives a lower price. Publishing an appraisal, opening a data room, and running an open English auction all **raise** expected revenue. The one exception is a field of naive bidders — disclosure does pull them back from their overestimates — but you should not build a business model on your counterparties' errors.
- **“The correction is easy: just take 20% off your estimate.”** — The size of the correction depends on two variables: the number of rivals \(n\) and the noise \(\sigma\). With five bidders and \(\sigma\) at 20% of value, the correction is about 23%; with two bidders and \(\sigma\) at 5%, it is about 3%. And it applies only to the **common component** — your unique strategic value needs no haircut. A fixed discount is too small when the field is crowded and noisy, and it forfeits deals when the field is small and the estimate precise.
- **“I did thorough diligence, my estimate is accurate, so the curse does not apply to me.”** — Diligence lowers your \(\sigma\), which does shrink the correction, but as long as \(\sigma\) is positive and you have more than zero rivals, the fact that you are the highest bidder remains bad news about the true value. More dangerous still, [[overconfidence|Stage 8.4]] shows that people's judgments of their own accuracy are themselves overconfident — “my estimate is accurate” is exactly the sentence cursed bidders say most often.

## @quiz
1. The true value is \(V = 100\). Five bidders each hold an unbiased estimate with noise \(\sigma = 20\). If everyone bids their own estimate in a first-price sealed-bid auction, the winner's expected profit is roughly:
   - [ ] About 0 (the estimates are unbiased, so on average nobody gains or loses)
   - [x] About −23 (the highest of five estimates averages about \(V + 1.16\sigma\))
   - [ ] About +23 (the winner receives an object worth 100)
   - [ ] About −10 (the winner pays the second-highest estimate)
   > The highest of five normal estimates averages about \(V + 1.16\sigma \approx 123\). In a first-price auction the winner pays her own bid of 123 for something worth 100: **an expected loss of about 23**. “Unbiased” holds for a single estimate; the highest of five is no longer unbiased. −10 is the second-price answer (paying the second-highest, about 110).

2. In a common-value auction, the number of bidders rises from 5 to 20. How should a correctly reasoning bidder adjust?
   - [ ] Shade less, because with more rivals you must bid higher to win
   - [ ] Not at all, because her own estimate has not changed
   - [x] Shade more, because “mine is the highest” now implies a larger overestimate
   - [ ] Leave the auction, because with many bidders losses are certain
   > Under common values, winning means “my estimate is the highest of \(n\),” and the expected overestimate implied by that event grows with \(n\) (about \(1.16\sigma\) with 5 bidders, about \(1.87\sigma\) with 20). So **more bidders, more shading** — the reverse of the private-value result in [[four-auctions|Stage 6.1]]. After correct shading, expected profit is non-negative, so there is no need to leave; “certain losses” apply only to naive bidders.

3. According to the Milgrom–Weber (1982) linkage principle, which of the following raises a seller's expected revenue in a common-value auction?
   - [ ] Replacing an open English auction with a first-price sealed-bid auction
   - [x] Publishing an independent appraisal before the auction
   - [ ] Preventing bidders from seeing who has dropped out
   - [ ] Cutting the number of bidders from 5 to 2
   > The linkage principle: any design that links the price to additional information — shrinking bidders' uncertainty about the true value — lets them shade less and bid more. **Publishing an appraisal** reduces \(\sigma\) and is exactly such a design. Sealing bids and hiding drop-outs go the other way; fewer bidders lowers the highest estimate and does not raise revenue.

4. A target's standalone value is 100 (known to all) and the true synergy is 30. Three buyers estimate the synergy at 20, 35 and 55. If each bids “100 plus my estimate” in an English auction, the winner's profit is:
   - [ ] −25
   - [ ] +30
   - [x] −5
   - [ ] 0
   > In the English auction the runner-up (estimate 35) drops out at 135, so the winner (estimate 55) pays about 135; the company is actually worth \(100 + 30 = 130\) to her, **a loss of 5**. In a sealed-bid auction where she pays her own 155, the loss is 25. In either format the winner is the buyer most optimistic about synergies — the arithmetic behind Roll's 1986 hubris hypothesis.

5. Which of the following does **not** fall within the scope of the winner's curse?
   - [x] A collector pays the top price for a painting that only he loves
   - [ ] Six funds compete to lead the same startup's funding round
   - [ ] Ten people bid on a sealed jar of coins
   - [ ] A firm with no neighboring tract bids on a “drainage” oil lease
   > A painting only he loves is **pure private value** — its worth to him depends on him alone, and other bidders' valuations carry no information about it, so winning is not bad news. The other three are dominated by common value: the startup's future, the coins in the jar and the oil underground are worth the same to everyone, so winning means you estimated highest. Classifying the value is the first step in applying this lesson.

## @further
- [Capen, Clapp & Campbell (1971), “Competitive Bidding in High-Risk Situations,” Journal of Petroleum Technology — the paper that named the winner's curse](https://doi.org/10.2118/2993-PA)
- [Milgrom & Weber (1982), “A Theory of Auctions and Competitive Bidding,” Econometrica — affiliated values, equilibrium bidding and the linkage principle](https://doi.org/10.2307/1911865)
- [Kagel & Levin (1986), “The Winner's Curse and Public Information in Common Value Auctions,” American Economic Review — the laboratory evidence](https://www.jstor.org/stable/1806069)
- [Thaler (1988), “Anomalies: The Winner's Curse,” Journal of Economic Perspectives — the most readable survey (oil, ballplayers, takeovers, IPOs)](https://www.aeaweb.org/articles?id=10.1257/jep.2.1.191)
- [The 2020 Nobel Prize in Economic Sciences (Milgrom & Wilson): official scientific background, including common values and the winner's curse](https://www.nobelprize.org/prizes/economic-sciences/2020/advanced-information/)
