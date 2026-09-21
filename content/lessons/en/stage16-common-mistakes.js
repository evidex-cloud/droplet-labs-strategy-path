export default {
  id: "common-mistakes",
  stage: 16,
  order: 5,
  title: "Common Mistakes: Assuming Rationality, Ignoring Information Structure & Overfitting Anecdotes",
  difficulty: "mastery",
  prereqs: ["five-step-modeling", "does-anyone-play-nash", "replication-limits"],

  oneLiner:
    "Once you own the three lenses, the real danger is not failing to use them — it is **using them wrong with confidence**. Game-theory fans treat every rival as exactly as rational and as informed as themselves, and every negotiation as zero-sum. Mechanism-design fans build a “perfect” auction nobody enters and forget that one user can split into twenty Sybils. Behavioral-economics fans turn one 2010 paper into a law and explain any outcome with the nearest bias. This lesson is the course's self-critique: **two dozen realistic mistakes, each with a diagnostic question, a fix and the stage to reread**, plus three post-mortems and a symptom-to-mistake lookup table. The goal is not to make you afraid to model. It is to make you ask, after every model: what did I just assume?",

  intuition: `
A founder finishes a game-theory course, walks into Monday's meeting and says: “Our competitor cut prices. This is a prisoner's dilemma — if we don't match we're the sucker.” Three months later both companies are losing money. He did not miscalculate; he **put the situation into the wrong model**. The tool was right; what he loaded into it was wrong.

Stage 0.4 laid out the discipline of first principles: write your assumptions down, then reason. This lesson is its reverse engineering — **the mistakes people are most likely to make after finishing this course, laid out one by one**. It is in the spirit of Stage 9.5 and of Stage 13, where the three lenses pick at each other — except this time the target is **you**.

These are the mistakes of the **half-trained**, not of beginners. Someone with no theory just says “the other guy cut prices, what do we do?” Learning the models gives you a new power — sorting any situation into a category in seconds — and a new risk: sorting it into the wrong one while sounding professional. **A model is an amplifier. It amplifies correct reasoning and incorrect assumptions with equal fidelity.**

Each lens has its favorite errors. Game theory likes to assume the opponent is as clever and as informed as you, to treat “equilibrium” as “what will happen” or “what should happen,” and to play non-zero-sum negotiations as zero-sum. Mechanism design likes to build rules that are incentive-compatible on paper and empty in practice, to forget collusion and Sybil attacks, and — most expensively — to mistake the proxy for the goal. Behavioral economics likes to promote one experiment or one founder story to a law, and to explain everything after the fact with “bias bingo” — never wrong, never useful. A fourth family belongs to **reasoning itself**: assumptions treated as facts, base rates ignored, history read through hindsight.

I know one reaction: “I don't have time for models. I run on instinct.” Take that seriously — Stage 9.5 showed that ecological rationality is real. But most mistakes here are **exactly the mistakes unchecked instinct makes**. The antidote is not more theory but Stage 16.1's 30-minute protocol: write down players, strategies, information, payoffs, timing — then look for the cell you *feel* rather than *know*.

**In this lesson we break it into six pieces:**

- **① Eight game-theory mistakes: assuming the other side is rational and knows what you know**
- **② Nine mechanism-design mistakes: forgetting participation, Sybils and Goodhart**
- **③ Seven behavioral mistakes: overfitting anecdotes, bias bingo and forgetting markets**
- **④ Cross-cutting reasoning errors: assumptions as facts, base rates, hindsight and the Lucas critique**
- **⑤ The diagnostic table and three post-mortems: symptom → mistake → question**
- **⑥ How to keep improving: decision journals, pre-mortems, red teams and AI as adversary**
`,

  mechanics: `
### ① Eight game-theory mistakes: assuming the other side is rational and knows what you know

**Mistake 1: assuming the other side is rational — and knows what you know.** A SaaS founder quoting an enterprise account reasons: “They've compared three vendors and know our technology is best, so 20% above market will be accepted.” The procurement manager has looked at one vendor. The founder has fallen into the **curse of knowledge**: Camerer, Loewenstein and Weber showed in 1989 that people who hold information systematically overestimate how widely it is shared. Stage 13.1's evidence is that real people reason one or two steps deep (the level-k models of Stage 9.3). **Diagnostic**: what does the other side know, and how do I know that? **Fix**: write the information structure explicitly (the types and beliefs of Stage 4.1), and treat the opponent's depth of reasoning as a parameter to estimate.

**Mistake 2: treating a non-zero-sum situation as zero-sum.** A founder fights for an extra 2% of equity and loses the one investor she wanted — whose network was worth 20% of the valuation. Stage 2.5 showed that nearly every real negotiation has a pie that can be expanded — payment timing, exclusivity, a board seat, milestone terms — because each item is valued differently by the two sides. **Diagnostic**: is there a term we value three times differently? Then it is not zero-sum.

**Mistake 3: confusing “equilibrium” with “good” or “inevitable.”** “The equilibrium is winner-take-all, so we have to burn cash to be first.” But Stage 2.2 showed that coordination games typically have several equilibria, selected by focal points, history and expectations. Equilibrium says only “once here, nobody wants to leave” — not “we will get here,” and not “here is good”; the prisoner's dilemma equilibrium is bad. **Diagnostic**: how many equilibria? Why this one?

**Mistake 4: empty threats and cheap commitments.** “If you enter our market we'll price at zero.” Stage 1.5's backward induction dismantles it in one question: can *you* survive at zero? The mirror image — “we promise never to raise prices” — is cheap talk (Stage 4.4) unless it is written into a contract, backed by collateral or public enough that reversing it costs face. **Diagnostic**: if it came to that, would I actually do it? At what cost?

**Mistake 5: ignoring the repeated game.** You squeeze a supplier below cost in round one; next year its capacity goes to your rival. Stage 3.1's condition for cooperation is δ ≥ (T − R)/(T − P), i.e. δ ≥ 0.5 with the 5/3/1/0 payoffs. Whenever you will meet the same party again, a one-shot “win” is almost always a loss. **Diagnostic**: will this counterparty be back? How many times?

**Mistake 6: modeling the wrong game.** The commonest version is mistaking a **coordination problem** for a **prisoner's dilemma**. A team never writes documentation; management diagnoses free riding and adds metrics and penalties. In fact it is the stag hunt of Stage 2.4: everyone will write docs if they believe the others will — what is missing is confidence, not punishment. Treat it as a dilemma and you over-invest in enforcement and burn the trust you needed. The second version — mistaking chicken for a dilemma — is post-mortem one in part ⑤. **Diagnostic**: if the other side cooperates, is cooperating my best response? If yes, it is not a prisoner's dilemma.

**Mistake 7: precision theater.** A 5×5 payoff matrix with 25 invented numbers, fed into a solver that returns “enter with probability 0.37.” Stage 16.1's rule: **the precision of your numbers cannot exceed the precision of your assumptions.** Two rows, two columns and a defensible ordering of payoffs is usually enough. **Diagnostic**: for how many numbers here can I name a source?

**Mistake 8: the reverse error — refusing to model because “people aren't rational.”** Stage 13.1's verdict was that Nash equilibrium is not a precise prediction of human behavior but the **benchmark**: it tells you the direction of incentives, where the stable points are, and what deviating costs. You correct it with level-k, quantal response or social preferences — you do not discard it. People who refuse to model are still using a model; they just cannot see it.

### ② Nine mechanism-design mistakes: forgetting participation, Sybils and Goodhart

**Mistake 1: forgetting the participation constraint.** A flawless auction nobody bids in; a platform with a 30% take rate whose sellers migrate to their own storefronts. Stage 5.5's Myerson–Satterthwaite theorem says that once participation is voluntary, efficiency takes a hit — a theorem, not a design flaw. In the two-sided markets of Stage 11.4, every extra point of take rate tests each seller's outside option. **Diagnostic**: for each participant type, where do they go if not here? Do they get more here than there?

**Mistake 2: assuming participants find the equilibrium.** “Second-price auctions are truthful, so our sellers will bid their values.” Stage 13.2 covered Shengwu Li's 2017 result: in sealed-bid second-price auctions, where truth-telling is dominant, subjects err constantly; in the strategically equivalent ascending-clock auction, which is **obviously strategy-proof**, they almost never do. **Diagnostic**: can a participant who has never heard of game theory get this right by common sense? If not, the mechanism is correct on paper and broken in practice.

**Mistake 3: ignoring collusion and Sybils.** VCG (Stage 5.3) is incentive-compatible for an individual; two bidders coordinating, or one using two identities, can hollow it out. A referral program paying “20 dollars per new user” is incentive-compatible under **one person, one identity**. Drop that and one user split into 20 fake accounts collects 400 dollars. Stage 18.4 made the point: without identity, any mechanism that pays per head is a Sybil's ATM — which is why the quadratic funding of Stage 18.2 needs identity verification. **Diagnostic**: if one participant can become two for free, does the mechanism still work?

**Mistake 4: optimizing against a distribution you don't know.** Myerson's optimal auction (Stage 6.3) requires knowing the value distribution F to solve for the reserve price from r − (1 − F(r))/f(r) = 0. Most founders do not know F and “optimize” against a guess. Two correctives: the **Wilson doctrine** of Stage 13.2 — a mechanism should not depend on beliefs the designer does not possess — and Bulow and Klemperer's 1996 theorem: **one more bidder** is worth more than an optimal reserve — with symmetric independent private values and a regular distribution, an English auction with n + 1 bidders and no reserve earns at least as much as the optimal mechanism with n bidders. **Diagnostic**: which detail of F is my design sensitive to? Would widening participation be safer?

**Mistake 5: Goodhart — measure the proxy, get the proxy.** Score support agents on call time and you get agents who hang up fastest; score sales on contracts signed and you get customers who churn in three months. Stage 10.1's Holmström–Milgrom 1991 multitask model gives the mechanism: when effort is spread across several tasks and only one is measurable, **strong incentives pull effort away from the unmeasured tasks**. **Diagnostic**: if this metric rises, must the thing I care about rise? Is there a path where the metric goes up and the goal goes down?

**Mistake 6: the hold-up you designed in.** You require a supplier to build a dedicated line, or a developer to integrate deeply with your API — and offer no protection. Stage 10.3 showed that once a specific investment is made, the investor is held up; a rational counterparty foresees this and **does not invest**. You thought you were designing loyalty; you designed distrust. **Diagnostic**: after they invest, can I change the terms unilaterally? Then why would they invest?

**Mistake 7: complexity that outruns computation or comprehension.** Winner determination in combinatorial auctions (Stage 6.4) is NP-hard; a five-tier membership with ten point rules is one nobody can evaluate. Complexity is a cost paid by participants, and the bill reaches you. **Diagnostic**: how many minutes does a participant need to work out what to do?

**Mistake 8: designing for the average participant and harming the tail.** Default auto-renewal is convenient for most users and a trap for the 5% who forget to cancel (Stage 9.4). **Diagnostic**: what does this default mean for the most vulnerable 5%?

**Mistake 9 (the Hayekian one): believing you have the knowledge to design at all.** Stage 13.3 covered Hayek's critique: the local, ever-changing knowledge scattered across countless minds is not available to the designer. The best designers admit this — Stage 7.4's market-design principles build a place where knowledge can surface rather than computing everyone's answer. **Diagnostic**: what does my mechanism require me to know? Do I know it, or assume it?

<figure><svg viewBox="0 0 640 290" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">One price cut, two tables (profit, thousands per month)</text><text x="145" y="46" text-anchor="middle" font-size="12" font-weight="700" fill="var(--red)">Assumed: prisoner's dilemma</text><text x="485" y="46" text-anchor="middle" font-size="12" font-weight="700" fill="var(--green)">Actual: chicken</text><rect x="180" y="126" width="90" height="44" fill="var(--red-soft)"/><rect x="520" y="82" width="90" height="44" fill="var(--green-soft)"/><rect x="430" y="126" width="90" height="44" fill="var(--green-soft)"/><path d="M20 56 H270 V170 H20 Z M90 56 V170 M180 56 V170 M20 82 H270 M20 126 H270 M360 56 H610 V170 H360 Z M430 56 V170 M520 56 V170 M360 82 H610 M360 126 H610" fill="none" stroke="var(--line)"/><rect x="180" y="126" width="90" height="44" fill="none" stroke="var(--red)" stroke-width="2"/><rect x="520" y="82" width="90" height="44" fill="none" stroke="var(--green)" stroke-width="2"/><rect x="430" y="126" width="90" height="44" fill="none" stroke="var(--green)" stroke-width="2"/><g font-size="11" text-anchor="middle"><g fill="var(--blue)"><text x="135" y="73">Rival: hold</text><text x="225" y="73">Rival: cut</text><text x="475" y="73">Rival: hold</text><text x="565" y="73">Rival: cut</text></g><g fill="var(--orange-ink)"><text x="55" y="108">Me: hold</text><text x="55" y="152">Me: cut</text><text x="395" y="108">Me: hold</text><text x="395" y="152">Me: cut</text></g><g fill="var(--ink)"><text x="135" y="108">200, 200</text><text x="225" y="108">20, 300</text><text x="135" y="152">300, 20</text><text x="225" y="152" font-weight="700">60, 60</text><text x="475" y="108">200, 200</text><text x="565" y="108" font-weight="700">120, 260</text><text x="475" y="152" font-weight="700">260, 120</text><text x="565" y="152">−60, −60</text></g></g><g fill="var(--blue)"><circle cx="98" cy="162" r="3.5"/><circle cx="188" cy="162" r="3.5"/><circle cx="528" cy="118" r="3.5"/><circle cx="438" cy="162" r="3.5"/></g><g fill="var(--red)"><circle cx="262" cy="90" r="3.5"/><circle cx="262" cy="134" r="3.5"/><circle cx="602" cy="90" r="3.5"/><circle cx="512" cy="134" r="3.5"/></g><defs><marker id="arrowCMen" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--orange)"/></marker></defs><path d="M225 176 V200 M565 176 V200" stroke="var(--orange)" stroke-width="2" marker-end="url(#arrowCMen)"/><g font-size="11" text-anchor="middle"><text x="145" y="226" fill="var(--red)">Rival cuts → cut (60 > 20)</text><text x="485" y="226" fill="var(--green)">Rival cuts → hold (120 > −60)</text><text x="320" y="276" fill="var(--orange-ink)">The question that catches it: “If I match, is my profit positive or negative?”</text></g></svg><figcaption>Post-mortem one from part ⑤. The founder read the rival's price cut as a prisoner's dilemma (left) and concluded he “had to match.” The real payoffs (right) form a chicken game: matching means both firms lose money, the rival has already moved, and the best response is to hold. Blue dots: my best responses; red dots: the rival's; framed cells: pure Nash equilibria. The two tables differ in the sign of one cell.</figcaption></figure>

### ③ Seven behavioral mistakes: overfitting anecdotes, bias bingo and forgetting markets

**Mistake 1: overfitting anecdotes.** A 2010 paper says loss framing lifted conversion 15%; a founder's memoir credits “scarcity” — and now you have two “laws.” Stage 9.5 covered the replication crisis: the Open Science Collaboration's 2015 rerun of 100 psychology studies reproduced a significant result in only about 36%, and Camerer and colleagues' 2018 rerun of 21 *Nature* and *Science* experiments found effect sizes roughly halved. Stage 0.4 covered survivorship: the founder story you heard is told by the founder who survived. **Diagnostic**: how many independent replications? How big an effect? In my population?

**Mistake 2: forgetting markets and learning.** John List found in 2003 that experienced sports-card traders no longer show the endowment effect; Stage 13.4 presented this as one of the Chicago school's strongest rejoinders. Stage 1.4 showed professional penalty-takers mixing close to equilibrium. Biases are real, but **competition and repetition erode some of them**; applying novices' one-shot results to daily professionals overstates your leverage. **Diagnostic**: how often have they done this? Does anyone make money correcting their bias?

**Mistake 3: bias bingo.** Users didn't convert — “loss aversion.” Converted — “scarcity.” Churned — “the endowment effect wore off.” Any outcome can be matched to a bias after the fact, and such an explanation is **never wrong and therefore never useful**: it cannot be falsified and cannot predict. Stage 8.2's prospect theory is science because it has a computable function (v(x) = x^0.88, losses weighted 2.25×). **Fix**: every behavioral explanation must be written as a prediction in advance, with a statement of what result would refute it.

**Mistake 4: mistaking a framing effect for a preference — or a preference for a bias.** Users choose differently under “save 100” and “lose 100” (Stage 8.3). That shows a framing effect; it does not tell you which option users “really” prefer. Conversely, reluctance to move savings into your high-risk product may not be “loss-aversion bias” — users may know their own cash flow better than you do. **Diagnostic**: when I call this a bias, what “correct” standard am I comparing to, and who set it?

**Mistake 5: nudging without measuring, or measuring with n = 50.** No control group, conversion went up, credit the nudge — when it could have been seasonality or a rival's price rise. Or an A/B test with 50 users per arm, 5 conversions versus 8, announced as “up 60%.” Stage 16.4 did the arithmetic: at a 4% baseline, detecting a 10% relative lift (4% → 4.4%) at 5% significance and 80% power needs roughly **39,000 users per arm**; with n = 50 you can reliably detect only effects that more than double conversion. **Diagnostic**: where is the control group? What is the minimum detectable effect?

**Mistake 6: ethics drift.** From “help users do what they already want” (a default savings rate) to “exploit their present bias” (a cancel button five menus deep) there is no single step — only a series of “conversion is up again.” Stage 9.4's boundary is whether users would thank you in a cool moment; Stage 19.5's hypernudges make it harder to hold. **Diagnostic**: if users read this design doc, would they feel helped or played?

**Mistake 7: assuming you are the rational one in the room.** You spot everyone else's overconfidence and believe your own fundraising timeline. Stage 8.4 showed the planning fallacy holds for experts: Kahneman's own textbook project was planned for two years and took eight. **Diagnostic**: when did a prediction of mine last come true? Do I have a record?

### ④ Cross-cutting reasoning errors: assumptions as facts, base rates, hindsight and the Lucas critique

These errors are the negative image of the reasoning hygiene of Stage 0.4.

**Treating a model's assumption as a fact.** “Rational agents,” “common knowledge,” “independent private values,” “one-shot game” are simplifications that make a problem solvable. The error is not using them but **forgetting you did**: three months later, “the rival will rationally exit” has become intelligence rather than an algebraic convenience. Fix: Stage 16.1's assumption ledger, with a note beside each entry — “if this is wrong, how does the conclusion change?”

**Ignoring the base rate.** Stage 8.1 covered Kahneman and Tversky's 1974 representativeness heuristic: a candidate who interviews exactly like a top salesperson makes you forget that top salespeople are 5% of candidates. Fix: first ask “what usually happens with things like this?”, only then “what is different here?”

**Narrative fallacy and hindsight.** Stage 15.1's Cuban missile crisis is written up as the triumph of brinkmanship, but it happened once, and declassified records show several moments that nearly slipped out of control. The test for reading a case: “had the outcome been the opposite, would I explain it with the same model?” If yes, the model explains nothing.

**The Lucas critique on your dashboard.** Lucas argued in 1976 that macro-model parameters are estimated under the old policy and shift when the policy changes. Likewise: you observe that “coupon recipients repurchase 20% more often” and send everyone a coupon — but that 20% was estimated when few had one. Once everyone has a coupon, it stops being a signal and the parameter moves — which is why behavioral interventions so often “work the first time and fail the second.”

**Mistaking correlation for mechanism.** The dashboard says “users of feature X retain twice as well,” so you push X on everyone — but X's users were already your heaviest. Fix: ask “what makes X work?” and run the experiment of Stage 16.4.

**Citing authority instead of argument.** “Thaler says nudges work.” “Becker says people are rational.” Stage 13.4 showed they argued for thirty years. An authority can tell you an argument deserves a look; it cannot look for you.

**A steelman for the practitioner who says “I don't have time for models.”** An operator making twenty decisions a day cannot draw a game tree for each. She is right. The answer is **layering**: everyday decisions run on intuition; the three to five decisions a quarter where “the other side will respond” get Stage 16.1's 30-minute protocol; only mechanism-design decisions (pricing structure, equity, platform rules) deserve an afternoon.

### ⑤ The diagnostic table and three post-mortems: symptom → mistake → question

Recognize the symptom, name the mistake, ask the question, revisit the stage.

<table class="pm"><tr><th>Symptom</th><th>Likely mistake</th><th>Question to ask</th><th>Revisit</th></tr><tr><td>“They will surely…”</td><td>Assumed rationality, curse of knowledge</td><td>What do they know? How do I know?</td><td>13.1 · 9.3 · 4.1</td></tr><tr><td>Fighting for every inch</td><td>Non-zero-sum as zero-sum</td><td>Which term do we value 3× differently?</td><td>2.5</td></tr><tr><td>“The equilibrium is X, so…”</td><td>Equilibrium = inevitable / good</td><td>How many equilibria? Why this one?</td><td>2.2 · 1.3</td></tr><tr><td>Partner leaves next year</td><td>Ignored the repeated game</td><td>Will I meet them again?</td><td>3.1 · 3.3</td></tr><tr><td>Added penalties, cooperation worsened</td><td>Stag hunt as dilemma</td><td>If they cooperate, is cooperating my best response?</td><td>2.4</td></tr><tr><td>Matched a price cut, both losing</td><td>Chicken as dilemma</td><td>Is my profit positive if I match?</td><td>2.3 · 2.1</td></tr><tr><td>Nobody enters</td><td>Forgot participation</td><td>Where do they go if not here?</td><td>5.5 · 11.4</td></tr><tr><td>Participants “bid wrong”</td><td>Assumed they find equilibrium</td><td>Can common sense get it right?</td><td>13.2 · 6.5</td></tr><tr><td>Rewards drained</td><td>Ignored Sybils / collusion</td><td>Does it hold if one person becomes two?</td><td>18.4 · 5.3</td></tr><tr><td>“Optimal” reserve, item unsold</td><td>Optimized an unknown distribution</td><td>Is one more bidder worth more?</td><td>6.3 · 13.2</td></tr><tr><td>Metric up, business down</td><td>Goodhart</td><td>Must the goal rise if the metric does?</td><td>10.1</td></tr><tr><td>“A study shows…”</td><td>Overfitted anecdote</td><td>Replicated how often? Effect size?</td><td>9.5 · 0.4</td></tr><tr><td>Lever worked once, then failed</td><td>Forgot learning + Lucas</td><td>How often have they done this? Did the parameter move?</td><td>13.4 · 1.4</td></tr><tr><td>Any outcome gets explained</td><td>Bias bingo</td><td>What result would refute it?</td><td>8.2 · 9.3</td></tr><tr><td>“Up 60%” (n = 50)</td><td>Unmeasured / underpowered</td><td>Control group? Minimum detectable effect?</td><td>16.4</td></tr></table>

**Post-mortem one: the company that matched the price cut.** Two grocery-delivery startups compete in one city, each earning 200 thousand a month. The rival cuts prices 20%. The founder reasons: prisoner's dilemma, don't be the sucker. Three months after matching, each is losing 60 thousand a month. The five-step method would have stopped him at step four (payoffs): filling in the “both cut” cell means computing unit margin — average order 100, gross margin 25, after a 20% cut the margin is 5, minus an 8-per-order delivery subsidy: **minus 3 per order**. That cell is negative, so the game is chicken (the figure above). The rival has already gone “straight”; the best response is to hold, accept losing 30% of customers, still earn 120 thousand, and wait for the rival's cash to run out.

**Post-mortem two: the referral program that got Sybil-attacked.** A resale marketplace launches “refer a new user and you both get 20 dollars,” which the founder calls incentive-compatible. Three weeks later, roughly 40% of “new users” trace to a handful of devices. Step one (players) would have asked: is the player a person or an account? A virtual phone number costs about 0.5 dollars; one user split into 20 accounts spends 10 and collects 400, netting 390. To make Sybils unprofitable, pay on behavior (only after a genuine purchase above 50 dollars, and in platform credit rather than cash) or pay on identity (one verification per person). Without identity there is no per-head incentive compatibility.

**Post-mortem three: the loss-framed paywall from a blog post.** A product team reads “changing ‘upgrade to unlock’ to ‘don't lose access’ raised conversion 15%” and ships it to everyone. Two weeks later conversion is flat and cancellation complaints are up. Step four asks: where does the payoff estimate come from? A blog post summarizing a study of a different product in a different country, never replicated here. The right move is Stage 16.4: estimate the minimum detectable effect, compute the sample size (4% baseline, 10% relative lift, about 39,000 per arm), run one A/B — and if you lack the traffic, you cannot know whether it works, so do not bet the whole user base.

### ⑥ How to keep improving: decision journals, pre-mortems, red teams and AI as adversary

Every mistake above shares one root: **the reasoning left no trace, so it could not be checked.** Five habits, each leaving a trace.

**A decision journal.** For every important decision, three lines: what I predict, how confident I am (a percentage), and the three assumptions it rests on. Stage 8.4 covered calibration: if the things you call “80% sure” come true half the time, discount your confidence by 30%.

**Pre-mortems.** Gary Klein's 2007 method: before deciding, assume “a year from now, this has failed” and have everyone write the most likely reason. It converts “will this fail?” into “how did it fail?”; for many teams it is the first moment anyone says aloud “the rival might match.”

**Red teams.** Assign one person to argue the counterparty's case: how the investor pushes the price down, how the competitor responds, how a Sybil drains the program. It is the most direct antidote to “assuming the other side thinks like you.”

**Revisit the assumption ledger after every surprise.** A surprise signals that an assumption was wrong. Find it, change it, see how the conclusion moves — rather than patching the conclusion.

**Reread this list quarterly.** Fundraising season breeds the planning fallacy, expansion season Goodhart, competitive season chicken-mistaken-for-dilemma.

**An AI-era addendum.** Large language models reproduce every mistake in this lesson **fluently**: ask why users churn and you get three biases; ask what the rival will do and it assumes the rival is rational; hand it a 5×5 matrix and it returns 0.37. Stage 19.4 covered automation bias — fluency misread as correctness. Use it as **adversary, not oracle**: have it play the other side, attack your assumption ledger, list the ways your referral program can be drained, compute your A/B sample size — then judge for yourself. In Stage 19.1, once AI agents are themselves players, “assuming the other side is rational” returns in a new form.
`,

  demo: "mistake-detector",

  analogy: `
Picture a newly licensed driver. He has learned every rule: yielding, following distance, turn signals. In his first year he has more accidents, not fewer — because he has started to **trust the rules to watch the road for him**. The car ahead signals right; he concludes it is turning and accelerates to pass. The car ahead had simply forgotten to cancel its signal. He broke no rule. He mistook a signal for a fact.

Everyone who finishes this course is that new driver: a negotiation is a “bargaining problem,” a platform a “two-sided market,” a lapsed subscriber “present bias.” The labels turn chaos into structure. But a label can also stop you looking: the moment you say “prisoner's dilemma,” you stop asking “if I match, how much do I actually make?”

What distinguishes the experienced driver is not that she has forgotten the rules but that she adds one question after each: “but this time?” The car is signaling — but this time, is it slowing? This is a prisoner's dilemma — but this time, is the “both cut” cell positive or negative? They will respond rationally — but this time, do they know what I know? Loss framing works — but this time, has it replicated on my users?

The two dozen mistakes in this lesson are one mistake in different shapes: **using the model instead of looking, rather than using the model to organize what you look at.** The antidote has one shape too: write the assumptions down where they can be checked, challenged and changed. Decision journal, pre-mortem, red team, assumption ledger — all the same thing: a rear-view mirror for your reasoning.
`,

  misconceptions: [
    "**“So the lesson is: models are unreliable, trust experience.”** — The opposite. Almost every mistake here comes from **not finishing the model**: the payoff cell that was never computed, the information structure never written, the participation constraint never checked, the sample size never estimated. People who “trust experience” are running a model they cannot see and therefore cannot check. The five habits in part ⑥ all exist to make the reasoning visible.",
    "**“If opponents aren't rational, game theory is useless.”** — Stage 13.1's verdict: Nash equilibrium is a benchmark, not a forecast. It tells you the direction of incentives and where the stable points are; when opponents deviate, you correct with level-k, quantal response or social preferences instead of discarding the model. Refusing to model is the mirror image of assuming rationality — and it will lead you to match a price cut in a chicken game just the same.",
    "**“A mechanism just has to be incentive-compatible.”** — IC is only the first line of the Stage 16.3 checklist. An IC mechanism can attract nobody (participation), be hollowed out by two colluders (VCG), be drained by one person posing as twenty (Sybils), require participants to find an equilibrium they cannot compute (GSP), or depend on a distribution you do not know. The referral program in post-mortem two is perfectly IC under one-person-one-identity.",
    "**“Behavioral effects are all real, just a bit smaller than reported.”** — The replication record is more uneven than that. Loss aversion, present bias and default effects replicate robustly; ego depletion, social priming and some framing effects have largely failed to replicate. Effect sizes also shrink with experience (List 2003). The right stance is neither “believe all” nor “believe none,” but to ask of each effect separately: replicated how often, on whom, how large?",
    "**“We ran an A/B test, so mistake 5 doesn't apply.”** — A/B testing solves “is there a control group?”; it does not solve sample size. At a 4% baseline, 50 users per arm cannot reliably detect any realistic effect, yet has a meaningful chance of producing a “significant” false positive. Stage 16.4's minimum-detectable-effect and power calculations are a prerequisite of an A/B test, not an option.",
  ],

  quiz: [
    {
      q: "A rival announces a 20% price cut. You compute: hold and you earn 120; match and you lose 60. If you hold, the rival earns 260; if you match, the rival loses 60. What game is this, and what is your best response?",
      options: [
        "Prisoner's dilemma; matching is the dominant strategy",
        "Chicken; the rival has moved first and your best response is to hold",
        "Stag hunt; you should coordinate with the rival to both hold",
        "Zero-sum; the rival's gain is your loss, so you must match",
      ],
      answer: 1,
      explain: "The “both cut” cell is negative (−60, −60) and the two pure equilibria are off-diagonal — that is **chicken**. The rival has already taken the “straight” position, so your best response is to “swerve”: hold and earn 120 rather than match and lose 60. Reading it as a prisoner's dilemma is the mistake in post-mortem one.",
    },
    {
      q: "A referral program pays 20 dollars per new user. A fake account costs about 0.5 dollars. Which change most directly closes the Sybil attack?",
      options: [
        "Raise the reward from 20 to 30 dollars to attract more genuine referrals",
        "Pay the reward only to the referred user, not the referrer",
        "Add a line reading “please do not cheat” to the referral page",
        "Pay only after the new account completes a genuine purchase above 50 dollars, and pay in platform credit",
      ],
      answer: 3,
      explain: "A Sybil attack works when the cost of faking a participant is below the reward. Paying on behavior (a genuine purchase) raises the cost of faking; paying in credit lowers the cash-out value; together they make splitting accounts unprofitable. Raising the reward makes the attack more lucrative; the warning is cheap talk (Stage 4.4); paying the referred user does not change the payoff to one person running many accounts.",
    },
    {
      q: "What does Bulow and Klemperer's 1996 result say about the mistake of optimizing against an unknown distribution?",
      options: [
        "With symmetric independent private values, an English auction with one more bidder and no reserve earns at least as much as the optimal mechanism with one fewer bidder — widening participation beats fine-tuning",
        "As long as values are normally distributed, the optimal reserve can always be computed",
        "All auctions are revenue-equivalent, so optimization is unnecessary",
        "The reserve price should be set at half the highest valuation",
      ],
      answer: 0,
      explain: "Bulow–Klemperer: with n + 1 bidders, a no-reserve English auction yields expected revenue at least that of the optimal mechanism with n bidders (regular distributions, symmetric IPV). Its practical meaning agrees with the Wilson doctrine: rather than compute a reserve from a distribution F you do not know, spend the effort **finding one more buyer**.",
    },
    {
      q: "Which of these behavioral explanations commits “bias bingo”?",
      options: [
        "“We predict loss framing will lift conversion 5%–10%; a lift below 2% or negative means it does not hold for this product.”",
        "“The prospect-theory value function is about 2.25 times steeper for losses than for gains.”",
        "“Users who didn't convert were loss-averse; those who did responded to scarcity; those who cancelled lost the endowment effect.”",
        "“Professional penalty-takers' kick distribution is close to the mixed-strategy equilibrium.”",
      ],
      answer: 2,
      explain: "The third explanation attaches a bias to any outcome after the fact — **it cannot be falsified and cannot predict**. That is bias bingo. The first writes a prediction and a refutation condition in advance; the second and fourth are concrete, testable model statements with numbers.",
    },
    {
      q: "You observe that “users who received a coupon repurchase 20% more often,” send a coupon to everyone, and repurchase rates do not move. The best diagnosis?",
      options: [
        "Users are irrational, so behavioral interventions do not work",
        "The sample was too small; the 20% was noise",
        "The Lucas critique: the 20% was estimated when few users had coupons; once everyone has one, the coupon stops being a signal and the parameter changes — and coupon recipients were probably already heavy repurchasers (correlation mistaken for mechanism)",
        "The coupon was not large enough",
      ],
      answer: 2,
      explain: "Two errors stacked: **correlation mistaken for mechanism** — recipients may already have been heavy users — and the **Lucas critique** — acting on a parameter changed the parameter, because something everyone has creates no difference. The fix is the randomized experiment of Stage 16.4, not a bigger coupon.",
    },
  ],

  further: [
    { label: "Open Science Collaboration (2015), “Estimating the reproducibility of psychological science,” Science — the large-scale replication of 100 studies", url: "https://www.science.org/doi/10.1126/science.aac4716" },
    { label: "Shengwu Li (2017), “Obviously Strategy-Proof Mechanisms,” AER — why truthful-dominant mechanisms still fail in human hands", url: "https://www.aeaweb.org/articles?id=10.1257/aer.20160425" },
    { label: "Paul Klemperer's homepage — includes Bulow & Klemperer (1996), “Auctions versus Negotiations,” and his essays on auction design in practice", url: "https://www.nuffield.ox.ac.uk/users/klemperer/" },
    { label: "Gary Klein (2007), “Performing a Project Premortem,” Harvard Business Review — the original pre-mortem method", url: "https://hbr.org/2007/09/performing-a-project-premortem" },
    { label: "Stanford Encyclopedia of Philosophy: Game Theory — including a serious treatment of the rationality assumption and equilibrium selection", url: "https://plato.stanford.edu/entries/game-theory/" },
  ],
};
