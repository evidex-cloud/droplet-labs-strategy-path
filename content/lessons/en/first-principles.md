---
id: first-principles
prereqs: interdependence
demo: assumption-stress-test
---

# First Principles for Founders: Assumptions, Models & the Discipline of Reasoning

## @hook
“First principles” gets said so often in startup circles that many people take it for a temperament: ignore advice, ignore peers, think everything through from scratch. It is not a temperament. It is a **discipline**: write down every assumption your reasoning leans on, derive a prediction from those assumptions, run the prediction into reality, and then revise the assumptions — not the reality. This lesson turns that discipline into a five-step loop you can actually run, demonstrates on a real pricing game how the answer flips when one assumption flips, and works through a SaaS company's choice between freemium and free trial with numbers, so you can see which assumption the answer is most sensitive to — and which one you never wrote down. It is the methodological floor under the whole course: game theory, mechanism design and behavioral economics are each first-principles disciplines that start from an assumption you can state.

## @intuition
Start with a cautionary tale. Around 2015, “surge pricing” became standard in ride-hailing: when demand spikes, the price rises automatically, and the higher price pulls more drivers onto the road. Founders everywhere copied it — food delivery, home services, parking, even a small-town school-shuttle app added “peak pricing.” Some of it worked. Some of it produced nothing but furious customers: prices went up, supply did not move an inch, because the drivers were salaried employees on fixed shifts, and a higher fare meant nothing to them.

The people who copied were not stupid. They were using a mode of reasoning: **analogy**. “Uber did this and won; our situation is similar; so we should do it too.” Analogical reasoning is cheap, fast, and frequently right — it is the main way humans compress other people's experience into their own decisions, and it is the entire content of what venture investors call “pattern matching.” But analogy has one blind spot: it copies the **visible practice**, not the **underlying structure** that makes the practice work. Surge pricing works only if drivers respond to price (supply is elastic). Without that premise it is just a price hike.

**First-principles reasoning is the habit of finding such premises, writing them down, and checking whether they hold in your case.** The phrase is Aristotle's: the Metaphysics calls wisdom the knowledge of “first causes and principles,” and the Posterior Analytics says genuine knowledge must start from premises that are true, primary, and not derivable from anything prior. Physicists turned it into an everyday habit — Feynman, in his 1974 Caltech commencement address, put it as “the first principle is that you must not fool yourself, and you are the easiest person to fool.” The founder version (Musk made it famous in interviews around 2012–2013) is: “don't reason by analogy; boil things down to the fundamental truths you know, and reason up from there.”

All three say the same thing, but what a founder needs is not the slogan “dig down” — it is the **discipline** of what to do once you have dug. Because when you reach the bottom, you discover that a good share of your “fundamental truths” are actually **assumptions**: “the rival won't follow,” “users will refer their friends,” “the cost is 10.” Assumptions are not the mistake; every model must simplify the world. The mistake is not knowing you are making them. The statistician George Box wrote a line that has been quoted for half a century: **all models are wrong, but some are useful.** Which ones are useful depends on whether you have marked where they are wrong.

So this lesson comes down to one action: **keep an assumption ledger.** Every time you analyze a situation — pricing, fundraising, entering a market, designing equity — write each assumption you are using as one line: Who are the players? What does each want? Are they rational? What do they know? Is this played once or repeatedly? Is the payoff money or something else? Then ask, line by line: if this one were flipped, would the answer change? By how much? You will find that most assumptions do not matter, and two or three decide everything — those are the ones to go verify next week. This is not academic fussiness; it is the cheapest risk management a founder has: **a wrong model whose assumptions you can list beats a right intuition you cannot explain**, because the first will tell you when it stops working and the second will not.

[[interdependence|Stage 0.1]] said strategic thinking begins by admitting that my best move depends on yours; [[three-lenses|Stage 0.2]] handed you three lenses; [[lineage-1944-2020|Stage 0.3]] told you who ground those lenses and when. This lesson answers a different question: **once the lenses are on, how do you make sure you are seeing what is there rather than what you hoped for?** Every later lesson uses this discipline: [[five-step-modeling|Stage 16.1]] expands it into a five-step modeling method, [[behavioral-pricing|Stage 17.5]] applies it to behavioral pricing, and [[founder-strategy-ai|Stage 19.6]] uses it to ask what is left for founders once AI flattens information asymmetries.

**In this lesson we break it into six pieces:**

- **① What first principles are: Aristotle, Feynman and the founder version — with a fair hearing for analogy**
- **② Models are deliberate simplifications: Box's maxim, the assumption ledger, and a pricing game that flips**
- **③ The discipline is a loop: five steps, narrative reasoning and survivorship bias**
- **④ The three lenses as first-principles disciplines: which axiom each one starts from**
- **⑤ Working it through: freemium or free trial — which assumption the answer hangs on**
- **⑥ Intellectual honesty: how first-principles thinkers fail, and how this course guards against it**

## @mechanics
### ① What first principles are: Aristotle, Feynman and the founder version — with a fair hearing for analogy

Three sources, one core.

**Aristotle's** version is about the structure of knowledge. The Physics opens by saying that inquiry should proceed “from what is more knowable to us toward what is more knowable by nature” — what you see first are phenomena (a price war, churning users); what is more fundamental by nature are causes (payoff structures, incentives). The Posterior Analytics defines scientific knowledge as what is demonstrated from premises that are true, primary and in need of no further proof — the archai, the starting points. First principles are the points at which you **stop asking “why.”**

**Feynman's** version is about honesty. “You must not fool yourself, and you are the easiest person to fool” comes from his attack on “cargo cult science”: work that has the form of science — data, charts, vocabulary — but lacks the one essential thing, which is **volunteering everything that could make your conclusion wrong.** The physicist's habit is that a model must yield predictions that can fail; when they fail, you change the model, not the data.

**The founder's** version is about decisions. Its slogan — “reason from first principles, not by analogy” — usually comes with a story: why are rockets expensive? Break one down to materials, and the market price of the aluminum, titanium and carbon fiber is a small fraction of the sticker price. So the expense is not physics; it is the way rockets are built. Rebuild the way they are built. The structure of that story is: replace the **analogy** “what the industry charges” with an **estimate derived from the bottom**, “materials plus manufacturing.”

Now a fair word for analogy, because the rule of this course is **steelman first, critique second.**

Analogical reasoning has three genuine virtues. First, it is **cheap**: anyone who derived every decision from scratch would be bankrupt before lunch; “someone did this and it worked” compresses thousands of hours of trial and error into a sentence. Second, it is **often right**: industry practice is what survived, and it carries a great deal of knowledge you cannot see — much of what Hayek in 1945 called knowledge “dispersed among countless minds” exists precisely in the form of conventions ([[hayek-critique|Stage 13.3]] takes that argument seriously). Third, it is **the standard corrective for overconfidence**: Kahneman's “outside view” — look at the base rate for projects like yours instead of staring at your own — is analogical reasoning done rigorously. [[overconfidence|Stage 8.4]] shows that people who skip the outside view systematically underestimate timelines and overestimate their odds.

Analogy has exactly one failure mode, and it is lethal: **it copies the practice without the incentive structure that made the practice work.** Back to surge pricing. Its chain of reasoning is: demand spikes → price rises → drivers (independent contractors, paid per trip, free to log on and off) see the higher price → more drivers log on → supply rises → wait times fall. Every link is an assumption. Move it into a market where drivers draw a salary on fixed shifts and the third link breaks: drivers do not respond to price, and the hike is left with only one function, suppressing demand — which economists call rationing and customers call gouging. [[dynamic-pricing|Stage 17.2]] goes through the evidence on surge and the fairness backlash in detail; here the lesson is simply that **analogy supplies candidate answers, and first principles checks whether the candidate's premises hold in your case.** They are not rivals. They are two stations on one assembly line.

### ② Models are deliberate simplifications: Box's maxim, the assumption ledger, and a pricing game that flips

“All models are wrong, but some are useful.” George Box wrote the first half in the Journal of the American Statistical Association in 1976 and completed the sentence in 1979. It is often read as a put-down of models; it is actually a **definition** of them. A model is useful precisely because it deliberately throws most of the detail away. The map is not the territory, and nobody can use a map at full scale.

A strategic model has four parts:

$$
\text{model} = \text{players} + \text{assumptions} + \text{logic} \;\rightarrow\; \text{prediction}
$$

The players and what each wants ([[normal-form|Stage 1.1]] teaches you to write this as a table); the assumptions about how players think, what they know and how many times they play; the logic, which is usually “everyone best-responds to what they expect the others to do” (the Nash equilibrium of [[nash-equilibrium|Stage 1.3]]); and the prediction that falls out. **The part most often skipped, and most decisive, is the second.** Hence the ledger.

The **assumption ledger** has at least these lines, and for each you must say which side you picked:

- **Rational?** Will the other side compute a best response, or act on habit?
- **Common knowledge?** Does she know that I know that she knows… or are we each in the dark?
- **One-shot or repeated?** Do we meet once, or every quarter?
- **Who knows what?** The rival's cost, demand, intentions — how much of it can I see?
- **What is the payoff?** Money, or face, time, reputation, an investor's patience?

Now watch the ledger make one problem give different answers. You and a rival sell slightly differentiated products ([[oligopoly-models|Stage 11.1]] formally covers this “differentiated Bertrand” competition; here you only need to compute):

$$
\begin{aligned}
&\text{Your sales } Q_1 = 100 - 2P_1 + P_2,\quad \text{profit } \pi_1 = (P_1 - 10) \times Q_1\\
&\text{Differentiate in } P_1 \text{ and set to zero: your best response is}\\
&\qquad P_1 = 30 + P_2 / 4\\
&\text{The rival is symmetric. The two best-response lines cross at } P_1 = P_2 = 40;\\
&\text{each earns } (40 - 10) \times 60 = 1800
\end{aligned}
$$

That is the prediction under the default ledger: the rival best-responds, the game is played once, costs are known, both players are rational. Now flip the lines one at a time:

<table class="pm"><tr><th>Ledger line</th><th>Version A (default)</th><th>Version B</th><th>How the prediction moves</th></tr><tr><th>Does the rival react?</th><td>Best-responds → price 40, profit 1800</td><td>Passive, holds its list price of 50 → you price 42.5, profit 2112.5</td><td class="hl">+312.5, entirely a ghost of the assumption</td></tr><tr><th>One-shot or repeated?</th><td>One-shot → 40 / 1800</td><td>Repeated with δ ≥ 0.53 → tacit price of 55 holds, 2025 each</td><td class="hl">+225, from the shadow of the future</td></tr><tr><th>Is the rival's cost known?</th><td>Known = 10 → 40 / 1800</td><td>5 or 15, 50/50 → you still price 40, expected profit 1800, but it lands between 1725 and 1875</td><td>Mean unchanged; only the spread widens</td></tr><tr><th>Is the rival rational?</th><td>Fully rational → 40 / 1800</td><td>Sticky, moves only halfway to its best response each period → 41.3 / 1958</td><td>+158, between passive and rational</td></tr></table>

A few details worth staring at. Row one: assume the rival does not react and 312.5 of profit appears from nowhere — **the most profitable forecast is usually just the laziest assumption.** Row two: change “played once” to “played every quarter” and the price jumps from 40 to 55, because the temptation to undercut (a one-time gain of \(2278 - 2025 = 253\)) is held down by the retaliation that follows (225 less every period after); the critical discount factor is \(\delta^{*} = 253 / (253 + 225) \approx 0.53\). [[folk-theorem|Stage 3.1]] derives that formula, and the prisoner's dilemma of [[prisoners-dilemma|Stage 2.1]] is its prototype. Row three is the most instructive: uncertainty about the rival's cost **does not change expected profit at all** in the one-shot game — an accident of a linear model (your profit is linear in the rival's price, so best-responding to the expectation equals the expectation of best-responding) — yet in the repeated game it becomes decisive: a low-cost rival has more to gain from cheating, so holding the tacit price needs \(\delta \ge 0.70\) rather than 0.53. **The same assumption is irrelevant in one setting and make-or-break in another** — and until you compute, you do not know which.

That is what this lesson's demo asks you to do by hand: four switches, one ledger, and a record of how far the answer moved with each flip. The point was never these particular numbers. The point is that **the answer depends on a list you can write out.**

### ③ The discipline is a loop: five steps, narrative reasoning and survivorship bias

Put the ledger inside a loop and you have the complete first-principles workflow:

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><defs><marker id="arrowFPEn" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--orange)"/></marker><marker id="arrowFPEnRed" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--red)"/></marker></defs><text x="320" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The first-principles loop: when prediction meets data, revise the model — not the data</text><rect x="12" y="70" width="114" height="50" rx="8" fill="var(--surface-2)" stroke="var(--line)"/><text x="69" y="90" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">① Players & goals</text><text x="69" y="107" text-anchor="middle" font-size="10" fill="var(--muted)">who wants what</text><rect x="140" y="70" width="114" height="50" rx="8" fill="var(--orange-soft)" stroke="var(--orange-line)"/><text x="197" y="90" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--orange-ink)">② Assumptions</text><text x="197" y="107" text-anchor="middle" font-size="10" fill="var(--muted)">rational? repeated?</text><rect x="268" y="70" width="114" height="50" rx="8" fill="var(--surface-2)" stroke="var(--line)"/><text x="325" y="90" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">③ Prediction</text><text x="325" y="107" text-anchor="middle" font-size="10" fill="var(--muted)">the equilibrium</text><rect x="396" y="70" width="114" height="50" rx="8" fill="var(--blue-soft)" stroke="var(--blue)"/><text x="453" y="90" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">④ Confront data</text><text x="453" y="107" text-anchor="middle" font-size="10" fill="var(--muted)">right? by how much?</text><rect x="524" y="70" width="114" height="50" rx="8" fill="var(--green-soft)" stroke="var(--green)"/><text x="581" y="90" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">⑤ Revise model</text><text x="581" y="107" text-anchor="middle" font-size="10" fill="var(--muted)">flip one ledger line</text><path d="M126 95 L136 95" stroke="var(--orange)" stroke-width="2" marker-end="url(#arrowFPEn)"/><path d="M254 95 L264 95" stroke="var(--orange)" stroke-width="2" marker-end="url(#arrowFPEn)"/><path d="M382 95 L392 95" stroke="var(--orange)" stroke-width="2" marker-end="url(#arrowFPEn)"/><path d="M510 95 L520 95" stroke="var(--orange)" stroke-width="2" marker-end="url(#arrowFPEn)"/><path d="M581 120 L581 165 L197 165 L197 126" fill="none" stroke="var(--orange)" stroke-width="2" marker-end="url(#arrowFPEn)"/><text x="210" y="184" text-anchor="start" font-size="10.5" fill="var(--orange-ink)">back to the ledger:</text><text x="210" y="199" text-anchor="start" font-size="10.5" fill="var(--orange-ink)">flip the most suspect line, derive again</text><path d="M453 120 L453 226" stroke="var(--red)" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#arrowFPEnRed)"/><rect x="319" y="232" width="268" height="48" rx="8" fill="var(--red-soft)" stroke="var(--red)"/><text x="453" y="252" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--red)">✗ Narrative reasoning: invent a reason afterward</text><text x="453" y="269" text-anchor="middle" font-size="10" fill="var(--muted)">“they won because they went all in” — never saw the ones who lost</text><text x="30" y="252" text-anchor="start" font-size="10.5" fill="var(--muted)">Kahneman's “outside view”</text><text x="30" y="268" text-anchor="start" font-size="10.5" fill="var(--muted)">enters at step ④: base rates first</text></svg><figcaption>The five-step loop: define players and goals → write the assumptions → derive a prediction → confront it with data → revise the model (back to the ledger). The red dashed line is the most common wrong turn: when the prediction fails, keep the model and invent a story for the outcome instead.</figcaption></figure>

The five steps:

**(1) Define the players and what each wants.** Not “the market” — specific people: the rival's head of pricing, your largest customer, the lead investor in the next round. What does each maximize? Profit, share, a KPI, face?

**(2) Write down the assumptions.** That is the ledger of part ②. Writing them down is not for memory; it is to **make them refutable**. An assumption you never wrote down can never be wrong, because it is never checked.

**(3) Derive the prediction.** Push the logic from (1) and (2) all the way through. In strategic problems this step is usually finding the equilibrium: given that everyone best-responds to everyone else, what outcome is stable? The prediction must be specific enough **to be wrong** — “the price will settle around 40” can fail; “the market will be competitive” cannot.

**(4) Run the prediction into the data.** Did the rival actually cut? To what? Was conversion 4% or 2%?

**(5) Revise the model, not the data.** When the prediction fails, go back to the ledger, find the line most likely to be wrong, flip it, and derive again. This step is the entire difficulty of the discipline, because human beings naturally take the other road —

That road is **narrative reasoning**: wait for the outcome, then fit a reason to it. “They won because they dared to go all in.” “They lost because they lacked focus.” The problem is not that the reasons are implausible; it is that they **run from outcome back to cause**, and the outcomes have been filtered: you only see the companies that survived. “Founders who bet everything won” leaves out the large crowd who bet everything and vanished. The statistician Abraham Wald, working in Columbia's Statistical Research Group during the Second World War, produced an analysis that has been retold ever since: returning bombers showed bullet holes concentrated on the wings and fuselage, and engineers proposed armoring those areas; Wald pointed out that the armor belonged where the holes were **fewest** — the engines — because planes hit there had not come back. That is **survivorship bias**. Most startup “success literature” is built entirely on the planes that returned.

Kahneman named the two habits the **inside view** and the **outside view** (Kahneman and Lovallo's 1993 paper, and the famous curriculum story in Thinking, Fast and Slow: a team estimated from the inside that their textbook would take two years; the base rate for comparable projects said seven to ten; it took eight). The inside view looks at the particulars of your one project; the outside view looks at the distribution of projects like it. First-principles reasoning is not “inside view only” — that is its most common abuse (part ⑥) — but **model with the inside view, correct with the outside view.** At step (4), the outside view is the cheapest data available: before you have your own numbers, the base rate for companies like yours is your first data point. [[overconfidence|Stage 8.4]] covers the planning fallacy and overconfidence in full.

### ④ The three lenses as first-principles disciplines: which axiom each one starts from

[[three-lenses|Stage 0.2]] said the three lenses correct one another. Here is another angle on them: **each is a first-principles discipline; they just start from different places.**

**Game theory starts from one behavioral axiom: each player best-responds to what she believes the others will do.** Nash's two-page 1950 paper (read closely in [[read-vnm-nash|Stage 14.1]]) derives from it that every finite game has at least one equilibrium, possibly in mixed strategies. Almost every later result — dominant strategies, backward induction, the folk theorem — is that axiom plus a different ledger. That is why game-theoretic predictions are always conditional: change one ledger line (information, repetition, timing) and the conclusion changes. Its soft spot lives in the same place: equilibria are often multiple, and the assumption that “everyone is rational and this is common knowledge” is routinely violated in the lab ([[does-anyone-play-nash|Stage 13.1]]).

**Mechanism design starts from a goal and runs the other way: fix what you want, then derive the rules.** Hurwicz formalized this in work from 1960 and 1972 by treating the rules themselves as the variable and asking which rules, given self-interested players, have an equilibrium that is exactly the outcome you wanted. Myerson's 1981 optimal auction is a pure derivation: given a distribution of buyers' values, the seller's revenue-maximization goal yields “how high the reserve price should be.” Founders do this instinctively — equity, pricing, referral bonuses and platform rules are all mechanisms ([[what-is-mechanism-design|Stage 5.1]]). Its soft spot is its dependence on ledger lines like “the value distribution” and “people are rational”: guess the distribution wrong and the optimal mechanism is wrong (the knowledge problem of [[hayek-critique|Stage 13.3]]).

**Behavioral economics starts not from an axiom but from measurement.** Its first principles are **deviations that show up again and again in experiments**: a loss hurts roughly twice as much as an equal gain (Tversky and Kahneman's 1992 estimate of the loss-aversion coefficient was about 2.25); people weight the present out of proportion (present bias); the reference point determines how an outcome feels. Kahneman and Tversky's 1979 prospect theory was not derived from how people ought to behave but fitted to how they do. That makes it closer to real people than the other two lenses, and its soft spot equally clear: **a measured regularity need not be stable** — which biases replicate under which conditions is the replication crisis that [[replication-limits|Stage 9.5]] faces honestly.

Once you see the three starting points, you can see what “logic-based reasoning” actually buys a founder: **knowing why a strategy works is what tells you when it will stop working.** Surge pricing works because supply is elastic; referral bonuses work because an existing user's social cost of recommending is lower than the bonus; a subscription's default renewal works because people are inert and present-biased ([[behavioral-pricing|Stage 17.5]]). Every “because” is a line in the ledger, and when it flips the strategy fails before your intuition notices — only someone who wrote the ledger sees it in time.

### ⑤ Working it through: freemium or free trial — which assumption the answer hangs on

A SaaS company must choose: do new users get a 14-day free trial, or a permanently free basic tier (freemium)? Write the ledger first:

- **A1 Traffic**: 10,000 organic sign-ups per month (the same under either plan).
- **A2 Conversion**: 12% of trial users convert to paid; only 4% of free-tier users ever upgrade (people for whom free is enough are in no hurry).
- **A3 Referrals**: each trial user brings on average 0.2 new sign-ups; free-tier users stick around and keep sharing, bringing 0.8. Referred users refer in turn, so total sign-ups \(= 10{,}000 / (1 - k)\).
- **A4 Price**: a paying user is worth $30 per month.
- **A5 Cost of free users**: each free-tier user costs roughly $0.25 per month in hosting and support; trial users expire after 14 days, so their cost is ignored.
- **A6 The rival**: the rival currently offers a free trial; assume it will **not** respond if you switch to freemium.

Derive. **Free trial**: total sign-ups \(10{,}000 / (1 - 0.2) = 12{,}500\); paying users \(12{,}500 \times 12\% = 1{,}500\); new monthly revenue \(1{,}500 \times \$30 = \textbf{\$45,000}\). **Freemium**: total sign-ups \(10{,}000 / (1 - 0.8) = 50{,}000\); paying users \(50{,}000 \times 4\% = 2{,}000\) → $60,000; free-user cost \(48{,}000 \times \$0.25 = \$12{,}000\); net **$48,000**. Freemium wins by a slim $3,000.

At this point the narrative reasoner is already writing the slide deck. The first-principles reasoner runs a sensitivity check before step five: **move each assumption by 10% — how far does the answer move?**

- **A3, referral coefficient \(k\) from 0.8 to 0.72**: sign-ups 35,714, paying 1,429 → \(\$42{,}857 - \$8{,}571 = \$34{,}286\). **Down $13,700 (−29%); freemium now loses to the trial by more than $10,000.**
- **A2, conversion from 4% to 3.6%**: paying 1,800 → \(\$54{,}000 - \$12{,}050 = \$41{,}950\). Down $6,000 (−13%); also flips the answer.
- **A4, price from $30 to $27**: both plans shrink in the same proportion, so **the ranking does not change** — price is not a decisive assumption here.
- **A5, free-user cost up 10%**: down only $1,200 (−2.5%).
- **A6, the rival goes freemium too**: word of mouth gets split; your \(k\) falls from 0.8 to 0.6 → sign-ups 25,000, paying 1,000 → \(\$30{,}000 - \$6{,}000 = \textbf{\$24,000}\). **Cut in half.**

The ranking emerges: **rival response > referral coefficient > conversion > free-user cost > price.** Two observations. First, the answer is wildly sensitive to the referral coefficient, because \(1 / (1 - k)\) explodes as \(k\) approaches 1 — and \(k = 0.8\) is, in all likelihood, a number you got from a blog post. That line deserves a month spent running a real referral experiment ([[experiments-ab|Stage 16.4]]). Second, **the line that moves the answer most is the one you were least likely to write down**: whether the rival reacts. It was the same line in the pricing game of part ②. That is no coincidence — a strategic problem is by definition one where my best choice depends on yours ([[interdependence|Stage 0.1]]), and the thing people most reliably forget while doing their own arithmetic is that the other side is doing arithmetic too.

One more line is missing from this ledger: the model only counts new monthly revenue and ignores churn and lifetime value. Freemium's paying users may stay longer (they upgraded after learning the product); trial converts may churn faster. If that line matters, the conclusion moves again. **The ledger is never finished, but every line you write is a question you can go test, and every line you leave out is a surprise waiting for you.** [[five-step-modeling|Stage 16.1]] expands this into the full five-step modeling method, and [[behavioral-pricing|Stage 17.5]] revisits freemium through the behavioral lens — how defaults, anchors and decoys move that 4% in A2.

### ⑥ Intellectual honesty: how first-principles thinkers fail, and how this course guards against it

By the rule of this course, the last section turns the camera on itself. First-principles reasoning has three characteristic ways of destroying its owner.

**One: overconfidence in a clean model.** The prettier the model, the easier it is to forget it is wrong. You derive the Nash equilibrium price of 40, so you charge 40 — while the rival is not best-responding at all; he is selling off last year's price list. The “sticky” line in part ② exists for exactly this case. The antidote is step (4): **the prediction must meet data**, and it must meet it before you bet. [[overconfidence|Stage 8.4]] presents the experimental evidence on overconfidence — experts' confidence intervals in their own fields hit far less often than the 90% they claim.

**Two: ignoring institutional knowledge.** Chesterton, in 1929, described a fence: you find a fence across a field with no visible purpose; the reformer says “I see no use for it, clear it away”; the wiser reformer says “go and find out why it is there, then decide.” Industry practice is that fence. People who “reason from scratch” routinely misread “I don't know why this rule exists” as “this rule has no reason to exist.” Hayek's 1945 argument goes further: much knowledge is dispersed across countless people's practice and cannot be written as a premise by anyone — so it cannot enter your ledger, yet it is real ([[hayek-critique|Stage 13.3]]). The antidote is to invite the outside view and analogy back in: **the fact that everyone in the industry does something is itself a data point that needs explaining.**

**Three: “not invented here.”** People addicted to deriving from scratch develop an allergy to ready-made answers — including answers that have survived eighty years of testing. Every theorem in this course was derived by someone else. First principles does not ask you to re-derive Nash's 1950 proof; it asks you to know which assumptions it stands on.

How does the course guard against these three? Three things run through every lesson. **Steelmanning**: before criticizing any side, state it in its strongest form — part ① did exactly that for analogy. **Empirical checks**: [[replication-limits|Stage 9.5]] on the replication crisis in behavioral economics and [[does-anyone-play-nash|Stage 13.1]] on “does anyone actually play Nash?” are whole lessons devoted to running theory into data. **Misconception sections**: the “common misconceptions” at the end of every lesson are the lines of that lesson's ledger most often flipped the wrong way.

A closing reminder: this lesson, and the later ones touching investment and startup decisions, teach frameworks and historical cases and do not constitute investment or legal advice. The one thing first principles forbids above all is treating a course's framework as a “stop asking why” premise in your own ledger.

## @analogy
Picture yourself as the navigator on an old sailing ship. No GPS; you rely on dead reckoning: from a known starting point, heading, speed and elapsed time, you compute where you are now. That is a model — the players are the ship and the sea; the assumptions are “speed is steady,” “no cross-current,” “the compass is true”; the logic is geometry; the prediction is a dot on the chart.

A poor navigator treats the dot as a fact. A good navigator keeps a ledger beside the chart: **“I assumed no cross-current; I assumed 8 knots; I assumed no compass error.”** Every day at noon he shoots the sun with a sextant — that is step (4), running the prediction into data. If the fix comes out 10 miles east of the dot, he does not say “the sun was measured wrong” (revising the data) or “we've been unlucky” (narrative reasoning). He goes back to the ledger: which line is most likely to be responsible for 10 miles east? Probably the current. So he changes “no cross-current” to “half a knot setting east” and recomputes tomorrow's position.

Notice that he does not need the full physics of ocean currents, and he does not reinvent navigation — the charts, the sextant and the compass are centuries of other people's “institutional knowledge.” His first principles show up in one small thing only: **he knows which assumptions every dot on his chart was derived from, so when the ocean and the chart disagree, he knows which line to change.** A founder's pricing, growth and fundraising projections are all dead reckoning. The one who keeps the ledger notices at 10 miles off course; the one who doesn't notices at the reef.

## @misconceptions
- **“First principles means never reasoning by analogy — think everything through yourself.”** — Analogy is cheap, frequently right, and the vehicle for the outside view (base rates); anyone who derived every decision from scratch would be bankrupt by lunch. The job of first principles is not to replace analogy but to **check whether the analogy's premises hold in your case**: surge pricing presumes elastic supply, and without that premise it is just a price hike. They are two stations on one assembly line.
- **“Modeling means getting the assumptions right; if an assumption is wrong, the model is useless.”** — All models are wrong (Box). A model's value lies not in every assumption being true but in the assumptions being **written down**, so you know where the prediction came from and when it will fail. A wrong model whose assumptions you can list beats a right intuition you cannot explain — when the world changes, the first one raises an alarm and the second does not.
- **“If the prediction failed, the reasoning was wrong — trust experience and gut instead.”** — A failed prediction is the most valuable step in the loop: it tells you a line in the ledger is flipped the wrong way. The right response is to find that line, flip it, and derive again (revise the model), not to revise the data or invent a story for the outcome. Gut feeling is also a model — one with an unwritten ledger, so when it fails you cannot tell where.
- **“Uncertainty about the rival's cost is the crucial assumption — nail that down first.”** — You cannot know until you compute. In this lesson's pricing game, cost uncertainty leaves expected profit **exactly unchanged** in the one-shot game (an accident of a linear model) but raises the discount factor needed to hold the tacit price from 0.53 to 0.70 in the repeated game. The same assumption matters enormously in one setting and not at all in another — sensitivity analysis exists to turn “crucial” from a feeling into a number.
- **“Successful founders all went all in, so you have to be bold.”** — This reasons from outcome back to cause, and the outcomes are filtered: you only see the planes that came back. Wald's analysis put the armor where the bullet holes were fewest, because planes hit there never returned. Whether going all in raises the odds of success requires counting the crowd who went all in and vanished — that is a base rate from the outside view, not a survivor's story.

## @quiz
1. A food-delivery platform copies ride-hailing's “peak pricing.” Prices rise, the number of couriers stays flat, and complaints explode. In this lesson's terms, the most accurate description of the failure is:
   - [ ] Analogical reasoning is an invalid way to reason
   - [x] It copied the practice without the premise that makes it work — couriers do not respond to price (supply is inelastic)
   - [ ] The logic of the pricing model was derived incorrectly
   - [ ] Not enough user interviews were conducted
   > One link in surge pricing's chain is “the supply side responds to price.” If couriers draw a salary on fixed shifts, that link breaks and the hike is left only with the job of suppressing demand. Analogy supplies candidate answers; **first principles checks the candidate's premises** — the failure was not the analogy but the unchecked premise.

2. In this lesson's pricing game (\(Q_1 = 100 - 2P_1 + P_2\), cost 10), switching from “the rival passively holds its price of 50” to “the rival best-responds” changes your predicted profit how?
   - [x] From 2112.5 down to 1800 — the extra 312.5 was a ghost of the assumption
   - [ ] From 1800 up to 2025
   - [ ] Not at all, since the rival's behavior does not affect your best response
   - [ ] From 1800 down to 1725
   > Against a passive rival you best-respond to 50: \(P_1 = 30 + 50/4 = 42.5\), profit \(32.5 \times 65 = 2112.5\). When the rival also best-responds, the two reaction lines cross at 40 and profit is \(30 \times 60 = 1800\). **The most profitable forecast is usually just the laziest assumption.** 2025 is the profit when the repeated game holds the tacit price of 55; 1725 is the realized profit when the rival's cost turns out to be 5.

3. Step five, “revise the model, not the data,” is aimed most directly at which habit of mind?
   - [ ] Over-reliance on mathematical formulas
   - [ ] Ignoring the institutional knowledge embedded in industry practice
   - [ ] Taking only the inside view and ignoring base rates
   - [x] Narrative reasoning: fitting a reason to the outcome after the fact
   > When prediction and data disagree, narrative reasoning invents a story for the outcome (“they won because they were bold”) so the original model can be kept; first principles goes back to the ledger, finds the flipped line, and derives again. Ignoring base rates and ignoring institutional knowledge are the other two failure modes (the outside view and Chesterton's fence), but step five targets **reasoning from outcome back to cause**.

4. In the SaaS example, freemium's net monthly revenue of $48,000 narrowly beats the free trial's $45,000. Flipping which assumption moves the answer the most?
   - [ ] Price per paying user falls from $30 to $27
   - [ ] The cost of a free user rises by 10%
   - [x] The rival goes freemium too, cutting your referral coefficient from 0.8 to 0.6
   - [ ] Conversion falls from 4% to 3.6%
   > A rival response cuts total sign-ups from 50,000 to 25,000 and net revenue from $48,000 to $24,000 — half. The conversion drop costs $6,000, the free-user cost rise only $1,200, and the price change scales both plans equally without changing the ranking. **The line that moves the answer most is usually the one hardest to remember to write: whether the rival reacts.**

5. Which of the following is one of the “failure modes of first-principles thinkers themselves” described in this lesson?
   - [ ] Stating an opponent's position in its strongest form before criticizing it
   - [ ] Consulting the base rate for comparable projects before you have your own data
   - [x] Seeing an industry convention with no obvious purpose and concluding it has no reason to exist
   - [ ] Writing every assumption down and running a sensitivity analysis
   > This is Chesterton's fence: “I don't know why it is there” is not “there is no reason for it to be there.” Industry conventions often carry dispersed knowledge nobody can write as a premise (Hayek). The other three options are disciplines the lesson recommends: steelmanning, the outside view, and the assumption ledger.

## @further
- [Stanford Encyclopedia of Philosophy: Aristotle's Metaphysics (first causes and principles — the origin of the phrase)](https://plato.stanford.edu/entries/aristotle-metaphysics/)
- [Richard Feynman, “Cargo Cult Science” (1974 Caltech commencement address) — “the first principle is that you must not fool yourself”](https://calteches.library.caltech.edu/51/2/CargoCult.htm)
- [George E. P. Box (1976), “Science and Statistics,” JASA — the source of “all models are wrong”](https://www.tandfonline.com/doi/abs/10.1080/01621459.1976.10480949)
- [Daniel Kahneman & Dan Lovallo (1993), “Timid Choices and Bold Forecasts,” Management Science — the inside and outside views](https://pubsonline.informs.org/doi/10.1287/mnsc.39.1.17)
- [Nobel Prize 2002: Daniel Kahneman (bringing psychological measurement into economics as a first principle)](https://www.nobelprize.org/prizes/economic-sciences/2002/kahneman/facts/)
