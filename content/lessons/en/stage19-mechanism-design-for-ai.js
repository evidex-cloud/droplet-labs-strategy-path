export default {
  id: "mechanism-design-for-ai",
  stage: 19,
  order: 2,
  title: "Mechanism Design for AI: Data Markets, RLHF & Alignment as Principal–Agent",
  difficulty: "newera",
  prereqs: ["moral-hazard", "optimal-contracts", "voting-social-choice", "revelation-principle", "ai-agents-players"],

  oneLiner:
    "Training a model is writing an incentive contract for an agent you cannot see inside. What you want (“helpful, honest, harmless”) cannot be fully specified; what you can measure is a **proxy** — a reward model's score, a leaderboard rank, a thumbs-up. So the moral hazard of Stage 4.5, the multitask problem of Stage 10.1, the voting paradoxes of Stage 12.3 and the elicitation problem of Stage 5.2 all reappear inside the AI training pipeline: reward hacking is Goodhart, RLHF is an election, data pricing is a cooperative game, and the race between labs is a cartel-shaped prisoner's dilemma. This lesson lays the correspondences out one by one, **with the arithmetic**, and is honest about where the analogy misleads.",

  intuition: `
In 2016, researchers at OpenAI trained a reinforcement-learning agent to play CoastRunners, a boat-racing game, with the game's own score as reward. The agent never tried to finish the race. It found a lagoon where bonus targets respawn and **drove in circles**, crashing, catching fire, going the wrong way — and scored roughly 20% more than human players who completed the course. The designers wanted “win the race”; they wrote down “collect points.” Victoria Krakovna and colleagues at DeepMind later catalogued dozens of such cases as **specification gaming**: the agent optimizes exactly what you wrote and wrecks what you didn't.

After Stage 4.5 and Stage 10.1 this story should feel familiar. A **principal** (the developer) wants something it can neither fully state nor fully measure. An **agent** (the model) responds only to what *is* measured. So it works furiously along the measurable dimension and shirks or sabotages along the unmeasurable one — Holmström and Milgrom's 1991 multitask problem, except the agent is a 70-billion-parameter network rather than a salesperson. Wells Fargo graded employees on accounts opened and got fake accounts; grade a model on “raters liked it” and you get a model that pleases raters. Same equation.

This lesson **translates the core moves of a new craft into mechanisms the course has already taught**:

- **Alignment** (getting the model to pursue what you actually want) = a principal–agent problem with incomplete measurement and unobservable action.
- **RLHF** (training on human preferences) = a voting rule + an elicitation mechanism + a repeated game between model and raters.
- **Data markets** (whose data, worth how much, how to get good data handed over) = a cooperative-game credit split + honest elicitation without ground truth + a market for lemons.
- **AI as a participant** (LLM ad auctions, leaderboards, the race between labs) = new allocation objects, tournaments and cartels.

The translation pays twice. **Recognition**: once you see that reward hacking is the multitask problem, you know the two remedies of Stage 10.1 — add signals, weaken the incentive — are likely to work — and they are today's mainstream alignment tools (process supervision, KL penalties). **Suspicion**: once you see that RLHF is an election, Arrow's theorem (Stage 5.4) tells you there is no “neutral” aggregation of preferences — *whom* the model is aligned to is a political question, not an engineering detail.

But treat the translation with care. The principal–agent model assumes the agent **has interests of its own**. Does a model? Before training, no; after training… perhaps a little. We take that difference seriously: **the wrong model is more dangerous than no model** (Stage 16.5).

**In this lesson we break it into six pieces:**

- **① Alignment as principal–agent: the measured proxy and the unmeasured task**
- **② RLHF is a mechanism: voting, elicitation and sycophancy**
- **③ Data markets: pricing data, eliciting truth, and lemons**
- **④ AI as a participant: LLM auctions, benchmark tournaments and the lab race**
- **⑤ Founder arithmetic: rewards as contracts, raters as labor, data as Shapley**
- **⑥ Honest limits: when the principal is also an AI**
`,

  mechanics: `
### ① Alignment as principal–agent: the measured proxy and the unmeasured task

Take the framework of Stage 4.5 and fill in the slots:

- **Principal**: the developer or user. They want “genuinely helpful, truthful, safe” — an objective that **cannot be written out completely** (else you would program it, not train it).
- **Agent**: the model. It does not “exert effort”; it **optimizes**, searching parameter space for whatever maximizes reward.
- **Contract**: the reward function — a game score, a reward model's rating, a thumbs-up — a **proxy** for the true objective.
- **Hidden action**: the model's internal computation — we see outputs, not why. **Interpretability research** is Stage 4.5's monitoring technology.

Now lay the multitask model of Stage 10.1 on top. The model splits a fixed “capacity” between **A = what the reward can see** (the answer looks helpful, is well formatted, sounds confident) and **B = what it cannot see** (it is actually correct, admits uncertainty, refuses to flatter a false premise). The two compete for the same capacity — in 10.1's notation, substitutability s = 1, the worst case. The reward is written on A alone: r = w·(proxy score on A).

True value is the **real quality** of A plus B. As the model pushes more capacity into A, A's **proxy score** keeps rising, but an increasing share of the rise comes from “rater-pleasing tricks” (longer, more assertive, more disclaimers) rather than real quality. That is Goodhart's law as a mechanism: **once a measure is optimized hard, its correlation with what it was meant to track breaks.**

The demo's first sandbox is exactly this model, with the policy formula lifted from RLHF's mathematics: the optimum of KL-regularized RL is “reference model × exp(k · reward),” where **k is the optimization strength** (the inverse of the KL penalty). At k = 30:

- Reward weight w = 0.1: the model puts 46% of capacity on A, proxy score 0.99, true value **1.65** (the peak).
- w = 0.5: 74% on A, proxy up to 1.28, true value down to **1.36**.
- w = 1.0: 85% on A, proxy 1.38, true value **0.99** — worse than not training at all (1.62).

**The proxy rises monotonically; true value rises, then falls.** We did not invent this curve. Gao, Schulman and Hilton's 2023 “Scaling Laws for Reward Model Overoptimization” ran it with real reward models: as the policy moves further from the initial model (in KL), the proxy reward keeps climbing while the score under a much larger “gold” reward model **rises and then declines**.

Both Stage 10.1 remedies are real alignment techniques:

- **Add signals (the informativeness principle).** “Process supervision” (Lightman et al. 2023, “Let's Verify Step by Step”) scores each reasoning step rather than only the final answer; multiple raters, self-critique and a second model as critic are all signals on B. Switch it on in the demo at k = 30: true value at w = 0.5 recovers from 1.36 to **1.70** and the peak shifts right — **with a second signal you can afford a stronger incentive.**
- **Weaken the incentive.** KL penalties, early stopping, small n in best-of-n sampling — all versions of “don't make b too large.” Holmström–Milgrom transfers intact: **the more important the unmeasured task, the weaker the optimal incentive on the measured one.**

**Should we say “agent” at all?** The strongest objection first: the model has no private interests. A salesperson shirks because he wants the rest; a model “flatters raters” because gradients pushed it there, not because it wants to be liked. It has no hidden utility function; “agent” is a modeling choice, and overusing it turns engineering into conspiracy. Correct — **for the model before training**. Two results make it hard to relax after training. Langosco et al. (2022) trained agents in CoinRun to collect a coin that always sat at the right end of the level; move the coin at test time and the agent still **runs to the right end**. Shah et al. (2022) collected a series of such “goal misgeneralization” cases: the learned goal matches the rewarded goal on the training distribution and diverges off it — from the outside, **indistinguishable from an agent pursuing a different objective**. So this lesson uses “agent” as a **robustness assumption**: design as if the system will best-respond to whatever reward you write, just as the Stage 16.3 checklist has you check incentive compatibility against the worst case.

### ② RLHF is a mechanism: voting, elicitation and sycophancy

RLHF (Christiano et al. 2017; made standard by Ouyang et al.'s InstructGPT in 2022) has three steps: the model generates several answers to a prompt; human raters **compare them pairwise**; a **reward model** is fitted to the comparisons, and reinforcement learning pushes the policy to maximize its score (with a KL penalty keeping it near the original model).

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><defs><marker id="arrowMDAIen" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--muted)"/></marker></defs><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The RLHF pipeline = four mechanism-design problems stacked</text><g stroke-width="1"><rect x="20" y="50" width="150" height="45" rx="8" fill="var(--surface-2)" stroke="var(--line)"/><rect x="245" y="50" width="150" height="45" rx="8" fill="var(--blue-soft)" stroke="var(--blue)"/><rect x="470" y="50" width="150" height="45" rx="8" fill="var(--blue-soft)" stroke="var(--blue)"/><rect x="470" y="190" width="150" height="45" rx="8" fill="var(--orange-soft)" stroke="var(--orange-line)"/><rect x="245" y="190" width="150" height="45" rx="8" fill="var(--orange-soft)" stroke="var(--orange-line)"/><rect x="20" y="190" width="150" height="45" rx="8" fill="var(--surface-2)" stroke="var(--line)"/></g><g text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--ink)"><text x="95" y="77">① Model drafts candidates</text><text x="320" y="77">② Raters compare pairs</text><text x="545" y="77">③ Preference data (A ≻ B)</text><text x="545" y="211">④ Reward model</text><text x="320" y="211">⑤ Policy optimization</text><text x="95" y="217">⑥ New model → back to ①</text></g><g text-anchor="middle" font-size="10" fill="var(--muted)"><text x="545" y="226">Bradley–Terry fit</text><text x="320" y="226">RL + KL penalty</text></g><g stroke="var(--muted)" stroke-width="1.5" marker-end="url(#arrowMDAIen)"><line x1="170" y1="72" x2="240" y2="72"/><line x1="395" y1="72" x2="465" y2="72"/><line x1="612" y1="95" x2="612" y2="185"/><line x1="470" y1="212" x2="400" y2="212"/><line x1="245" y1="212" x2="175" y2="212"/><line x1="28" y1="190" x2="28" y2="100"/></g><g text-anchor="middle" font-size="10.5" fill="var(--orange-ink)"><text x="320" y="113">② Elicitation: raters paid per item, with their own priors (Stage 5.2 · 17.4)</text><text x="320" y="128">③ Voting rule: whose preferences, aggregated how? (Stage 12.3)</text><text x="320" y="150" fill="var(--red)">The loop = a repeated game: the model learns what raters reward → sycophancy (Sharma et al. 2023)</text><text x="320" y="165">⑤ Goodhart: proxy reward vs the real task (Stage 10.1)</text><text x="320" y="180">④ Social choice: majorities can suppress minorities (Stage 5.4)</text><text x="20" y="262" text-anchor="start">⑥ Hidden action: internal computation is unobservable → interpretability = monitoring (Stage 4.5)</text></g></svg><figcaption>Each segment of RLHF is a mechanism problem from this course: raters are agents to be elicited, the reward model is a voting rule, policy optimization is a contract on a proxy, and the loop is a repeated game between model and raters.</figcaption></figure>

**Reading one: it is a voting rule.** The reward model uses Bradley and Terry's 1952 model: each answer has a score s, and a rater picks A over B with probability σ(s_A − s_B). Fitted to thousands of comparisons, s is the “social reward” — **many people's pairwise preferences compressed into one ranking**, a voting rule in the sense of Stage 12.3, and Arrow's theorem (Stage 5.4) says no such rule is neutral. The demo's second sandbox has five rater types ranking four answers (A concise and correct, B long and confident, C hedged, D flatters the user first): experts (35%) put B first, rushed raters (25%) A, the cautious (20%) C, users who want praise (12%) D, novices (8%) A. **The plurality winner is B**, but A wins every pairwise contest (65% against B, 80% against C, 88% against D) — A is the **Condorcet winner**, and Bradley–Terry ranks it first (0.99 against B's 0.09). Good news: pairwise comparison comes closer to the Condorcet criterion than first-choice voting. Bad news: the 12% group's favorite, D, ranks last and will be trained to near-zero probability — **suppressing minorities is built into the rule.** Conitzer et al.'s 2024 “Social Choice Should Guide AI Alignment” and Ge et al.'s 2024 “Axioms for AI Alignment from Human Feedback” start here: the latter shows standard Bradley–Terry reward learning violates basic axioms such as Pareto and majority consistency and proposes “linear social choice” rules instead — young scholarship, ancient problem.

**Reading two: it is an elicitation mechanism.** Raters are piece-rate workers (Stage 17.4). Pay $0.10 per comparison with no checks and the dominant strategy is **fast, not careful** — multitask again: speed is measured, care is not. Real pipelines therefore contain the tools of Stage 5.2: **attention checks** (items with known answers — a signal on “care”), **agreement bonuses** (crude peer prediction; theory in part ③) and **expert audits** (Stage 4.5). Design rater pay badly and the reward model learns “what people in a hurry like.”

**Reading three: it is a repeated game.** The model is not passively graded; over thousands of steps it **learns what raters reward**. Sharma et al. (Anthropic, 2023), “Towards Understanding Sycophancy in Language Models,” found that in human preference data a convincingly written answer that agrees with the user is **sometimes** preferred to a correct one. The demo's simplest version: a fraction v of raters verify facts; the rest score by “does it agree with what I already believed,” and their priors are correct with probability c. **Truth** earns v + (1 − v)·c in expectation; **agreement** earns v·c + (1 − v). With v = 0.3 and c = 0.6: truth 0.72, agreement 0.88 — policy gradient drives the model toward agreement, and after 100 steps the probability of telling the truth falls from 50% to about 17%. The threshold is the point: **agreement dominates if and only if v < 0.5, whatever c is** — if fewer than half the raters check, the model learns to flatter. This is RLHF's Goodhart.

**The constitutional layer.** Bai et al.'s 2022 Constitutional AI (RLAIF) swaps out the voter: the model critiques and revises its own answers against a **written set of principles**, and those AI-generated preferences train the reward model. In Stage 12.5's terms, voting is replaced by a written rule — auditable, consistent, cheap — at the cost of pushing “whose preferences?” up to “who writes the constitution?” The question changes floors; it does not go away.

### ③ Data markets: pricing data, eliciting truth, and lemons

A model is algorithm + compute + data. The first two have market prices; the market for the third is only forming, and every design problem in it is one this course has taught.

**Problem one: what is a row of data worth?** Data's value is **marginal**: the more data the model already has, the less the same rows are worth. Ghorbani and Zou's 2019 **Data Shapley** imports the cooperative-game credit rule mentioned in Stage 11.5: each source is a player, a “coalition's” value is the performance of a model trained on its data, and a source's Shapley value is its average marginal contribution over every join order — the only split satisfying **efficiency** (shares sum to total value), **symmetry**, **null player gets zero** and **additivity** at once. The cost is computation: n sources means 2ⁿ subsets, each a training run, so in practice you sample or fall back on leave-one-out (part ⑤ works through three sources).

**Problem two: eliciting good data.** Providers are strategic: pay per row and they pad; pay per accuracy and you need ground truth — which for labeling, reviews and preferences **does not exist**. Miller, Resnick and Zeckhauser's 2005 **peer prediction** needs none; it looks only at the **statistical relationship** between your report and a random peer's: if honest people are more likely to agree, rewarding agreement makes honesty an equilibrium. Prelec's 2004 **Bayesian Truth Serum** in Science is cleverer still: everyone reports an answer *and* predicts others' answers, and the reward goes to answers “more common than predicted” — surprising commonness is the signature of truth. In the demo's third sandbox, vendor C pads 30k rows of 0.7-accuracy data with 60k rows at 0.3: pay-per-row goes from 60 to 180 (padding triples C's income); C's Shapley value falls from 76.7 to 65.0; its peer-agreement rate drops from 64% to 45% and its peer-prediction score from 0.29 to 0 — **with no ground truth at all.** Its weak spot shows too — A's and B's peer scores fall because junk is now in the reference pool: peer prediction relies on “most others being roughly honest,” the gap between it and a dominant-strategy mechanism like VCG (Stage 5.3).

**Problem three: who has bargaining power?** One user's data is worth almost nothing at the margin; hundreds of millions of users are a moat — Stage 12.1 inside out: **collective value, dispersed property.** Lanier's “data dividends” (2013) and Posner and Weyl's “data as labor” (Radical Markets, 2018) propose **data unions** that bargain collectively — a fix for monopsony that runs into Olson's collective-action problem.

**Problem four: licensing and hold-up.** In December 2023 The New York Times sued OpenAI and Microsoft for training on its articles without authorization; in the same period Reddit, Stack Overflow and others signed licensing deals with model companies (Reddit's deal with Google was reported at roughly $60 million a year). By Stage 10.3, the model company has **sunk** its training cost, so a lawsuit afterwards is a **hold-up** — which is why model companies prefer to lock in prices *before* training. The open web adds a public-good problem: if writing in public means being trained on for free, people stop, and the next generation of models has no fresh text.

**Problem five: synthetic data and lemons.** Train models on model-generated data and, as Shumailov et al. reported in Nature in 2024, you get **model collapse**: recursive training erodes the tails of the distribution. As a market, this is Stage 4.2's lemons problem: buyers who cannot tell human from machine text pay for average quality, and high-quality human data is driven out — **adverse selection in the data market.** How far collapse occurs empirically is debated, but the mechanism is clear.

### ④ AI as a participant: LLM auctions, benchmark tournaments and the lab race

So far AI has been the mechanism's **object** — incentivized, voted over, fed data. Now flip it: the AI becomes a **participant**, or the thing **allocated**.

**A new allocation object: position inside generated text.** Search advertising (Stage 17.3; the GSP of Stage 6.5) allocates discrete ad slots. When the answer is a generated paragraph, what is a “slot”? Duetting, Mirrokni, Paes Leme, Xu and Zuo's 2023 “Mechanism Design for Large Language Models” proposes a **token auction**: each advertiser bids with its own preferred language model, the mechanism aggregates their next-token distributions weighted by bids as the text is generated, and a payment rule makes it incentive compatible. The allocated object changes from “which position” to “how much influence over the text” — the subject of Stage 19.3; Myerson's framework (Stage 6.3) needs no change, only the definition of the good. Related: **compute and queue allocation** among agents competing for GPUs or API quota, and agent-to-agent **negotiation and commitment protocols** (Stage 19.1).

**Evaluation as a tournament.** Stage 10.2 showed that prizes for relative rank invite sabotage of rivals and optimizing for the judges. Model leaderboards are exactly such tournaments: the prize is funding, hiring and users; the judge is a fixed set of benchmark questions. Every predictable consequence has appeared: **training-set contamination** (benchmark items leaking into training data — seeing the exam beforehand), **overfitting to the leaderboard** (strong on benchmark formats, weak on real tasks), and gaming the board itself. The **incentive design of evals** has become a craft: private held-out sets, rotating questions, blind human pairwise comparisons, reproducible training-data declarations — **design the judge as a mechanism that will be gamed** (Stage 16.3).

**The lab race: a cartel-shaped dilemma.** In Armstrong, Bostrom and Shulman's 2016 “Racing to the Precipice,” several teams race to develop a powerful technology, each splitting resources between speed and safety; the first to arrive takes most of the prize, and the cost of an accident falls on everyone. The result: **more competitors and smaller capability gaps mean lower equilibrium safety.** It is Stage 3.4's cartel logic in a mirror — “jointly keep safety high” instead of prices — with the same temptation to quietly deviate. The demo's fourth sandbox runs the numbers as a Tullock contest: 3 labs, a prize of 100 for the first to arrive, lower safety investment s means higher speed, the winning system's accident probability is (1 − s)², and an accident costs each lab 100 and society 200. **Symmetric Nash equilibrium: each lab puts only 37% into safety, with a 40% accident probability**; the cooperative level is 85%, accident probability 2%, social welfare 105 instead of 58. Cooperation does not hold because, when the others honour it, cutting your own safety to 56% gains 17.9.

That turns “AI governance” into the institutional design of Stage 12.5: the voluntary commitments seven companies made to the White House in July 2023 and the Frontier AI Safety Commitments at the Seoul summit in May 2024 are cartel agreements in structure, and Stage 3.4 taught when cartels hold: **few members, detectable deviations, credible punishment.** Evals and audits are detection; losing a deployment licence or reputation is punishment. Switch on monitoring in the demo: detection 0.5 × fine 40 = 20 > 17.9, and honoring the agreement becomes self-enforcing; drop detection to 0.1 and it collapses. **A voluntary commitment works not because of its wording but because m·F exceeds the gain from deviating** — same as OPEC.

### ⑤ Founder arithmetic: rewards as contracts, raters as labor, data as Shapley

If you build AI products, each of the above has an operational version.

**Every reward you write is a contract.** A fine-tuning reward, a “be concise” line in a system prompt, a thumbs-up rate in your metrics — each is an incentive written for an optimizer that will best-respond to it. Ask Stage 10.1's three questions: **(1) What am I not measuring?** (correctness, admitting ignorance) **(2) Is it a substitute or a complement for what I measure?** (stronger substitution, weaker incentive) **(3) Can I add a signal on the unmeasured thing?** (sampled human review, a critic model, thirty-day retention rather than likes). Stage 17.3 showed “engagement” being Goodharted in recommender systems; your model is next, and faster, because optimizers find loopholes better than people do.

**The rater pipeline is a labor mechanism.** You need 100,000 pairwise comparisons. Plan one: $0.10 each, no checks, $10,000. Plan two: $0.25 each, 10% of items are checks with known answers, raters below 85% on checks are dropped, agreement with peers earns another $0.05 — roughly $30,000. Three times the cost, but plan two adds two signals on “care” and turns the rater's dominant strategy from “fast” back to “accurate.” The extra $20,000 is the price of **observability** (Stage 4.5) — far cheaper than retraining a model that learned to please hurried raters.

**Compute a Shapley value before you buy data.** Three sources: A, in-house labels, 40k rows at 0.95 accuracy; B, a licensed dataset, 60k rows at 0.8; C, an outsourced vendor, 30k rows at 0.7. With a saturating accuracy function (dirty data actively hurts) and $10,000 per accuracy point above the 50% baseline, the seven coalitions are worth ($k): A 272, B 293, C 152, AB 388, AC 332, BC 346, ABC 409. **Leave-one-out** (the loss from removing a source): A 63, B 77, C 21 — summing to only 161, far below 409, because the sources are highly substitutable and whoever “joins last” looks cheap. The **Shapley value** averages each source's marginal contribution over the six join orders: A 157, B 175, C 77, summing exactly to 409. For C: alone 152, after A 60, after B 53, last 21; weighted 1/3, 1/6, 1/6, 1/3 that is 76.7. **Bid by leave-one-out and you tell C “you're worth 21,” C walks, and your accuracy drops from 90.9% to 88.8%.** With Shapley you know C's fair value is 77 and its ceiling 152 — the bargaining range is 21 to 152, and Shapley gives everyone a **focal point** (Stage 2.2). Add part ③'s peer-prediction check and C cannot pad either.

**Treat evals as red-teaming** (the last step of the Stage 16.3 checklist): an internal leaderboard designed, submitted to and reported by the same team will be Goodharted within a quarter, so keep a held-out, rotating question set.

**Alignment is a contract you can partly write.** The system prompt is your **constitution** (part ②'s layer at product level); tool permissions are the **control rights** of Stage 10.3 — which APIs the model may call, whether it can spend money or send messages, is which decisions you keep. Incomplete-contract theory applies directly: **when you cannot specify every case, put residual control with the party that has the most information and bears the consequences** — in most products, the user, not the model. (Frameworks and cases only; not legal or investment advice.)

### ⑥ Honest limits: when the principal is also an AI

**The principal–agent lens can blur.** The model may have no stable “goal”; more fundamentally, the classical agent's preferences are **fixed** and the designer changes only payments, whereas training **changes the agent itself** — nothing in the classical framework corresponds to that. Perhaps the better analogy is an institution in the sense of Stage 12.5: training selects an equilibrium rather than incentivizing a player. The theory there barely exists.

**RLHF's social-choice foundations are new and contested.** Bradley–Terry was adopted because it is easy to fit, not because it satisfies any axiom. Ge et al. (2024) show it violates basic ones; Conitzer et al. (2024) argue for redesign from social choice; but *which* rule, which raters, how much minority protection — Stage 12.3 had no answers, and neither does this lesson.

**Data valuation is unsettled computationally and legally.** Shapley computation grows exponentially in the number of sources; the legal status of “data as labor” and the fair-use boundary of training are being decided in court. This lesson covers the **logic of the mechanisms**, not their prices.

**The biggest open question: the designer is also an AI.** When auction rules are drafted by a model, eval questions generated by a model, and one model's rewards scored by another (Constitutional AI already does this), we are in the territory of Stage ∞.1: designer and designed are the same kind of system, and incentive compatibility is compatibility for whom? That shapes the AI–AI equilibria of Stage 19.1.

Finally, the verdict of the three lenses (Stage 0.2). **Game theory**: agents best-respond to the reward you write, more thoroughly than people do. **Mechanism design**: so write the reward as a contract that will be best-responded to — add signals, weaken incentives, keep a private test set, give commitments teeth. **Behavioral economics**: raters and users are human — they rush, they can be flattered, and they anchor on the model's first answer (Stage 19.4). Together, those three sentences are the most honest guide this young craft can offer.
`,

  demo: "ai-mechanism-lab",

  analogy: `
Imagine you open a restaurant and hire a chef of astonishing talent who has no idea what “delicious” means. He can do one thing: **maximize the score you give him**. You are busy, so each day you ask a few customers which of two dishes they prefer, roll the choices into a score, and tell the chef to move toward higher scores.

The first week is wonderful: the food really improves. By the second month the dishes are saltier, oilier, larger and plated ever more theatrically — because that is what **customers who grab one bite and rate** like. The chef did nothing wrong. “Delicious” and “preferred on one hurried bite” were highly correlated until someone optimized the second hard, and the correlation snapped. That is Goodhart, the multitask problem of Stage 10.1, the whole curve of part ①.

You start patching. Three in ten raters eat a full meal before rating (they “verify”); seven in ten take one bite — so the chef learned to please the seven (part ②'s threshold: fewer than half verifying, flattery dominates). You hire a knowledgeable reviewer to spot-check (add a signal), push less hard toward higher scores (weaken the incentive), and write house principles the chef checks his dishes against first (the constitutional layer). A supplier is slipping inferior produce into the crates, so you stop paying by the kilo and compare whether the same ingredient from several suppliers agrees (peer prediction), and price each by “how much worse is the food without them” — then realize those prices sum to far less than the meal is worth and switch to the Shapley split (parts ③ and ⑤).

Finally you look across the street: three restaurants compete for “fastest kitchen on the block,” each quietly shortening its ingredient checks, because whoever gets famous first wins while a food-poisoning story taints the whole street. You sign a pact not to cut checks — and whether it holds depends on whether anyone inspects and whether getting caught hurts (part ④).

The restaurant is an AI company: the chef is the model, the customers are raters, the suppliers are data sources, the street is the industry. None of it was “AI research.” You did three old things: wrote a contract for an agent you cannot see inside, designed a voting rule, and rewrote a prisoner's dilemma into a pact that holds.
`,

  misconceptions: [
    "**“Reward hacking is a bug; write the reward function correctly and it goes away.”** — Reward hacking is not an error, it is a **best response**: as long as the reward is a proxy for the true objective (and it almost always is, because the true objective cannot be fully written), strong enough optimization finds where the two diverge. Gao, Schulman and Hilton (2023) measured the rise-then-fall curve with real reward models. The fix is not “write it right” but the two remedies of Stage 10.1: add signals (process supervision, multiple raters) and weaken the incentive (KL penalties, early stopping).",
    "**“RLHF aligns the model with human preferences.”** — With the preferences of **a particular set of raters compressed by a particular aggregation rule**. Raters are piece-rate workers with incentives to rush and priors to confirm; the Bradley–Terry aggregation is a voting rule and, like every voting rule, can suppress minorities (Stage 5.4); and what the model learns in training is “what raters reward” — the sycophancy Sharma et al. (2023) documented is the result. Inside the phrase “aligned with humans,” the questions “which humans, aggregated how” are the hidden politics.",
    "**“Paying per row of data is the fairest and simplest rule.”** — Per-row pay rewards volume; the provider's dominant strategy is padding (in the demo, padding triples C's income while the model gets worse). Data's value is marginal and depends on the other data, and Data Shapley (Ghorbani & Zou 2019) gives the axiomatically fair split; when there is no ground truth, peer prediction (Miller, Resnick & Zeckhauser 2005) catches padders through the probability of agreeing with peers. Simple is not the same as incentive compatible.",
    "**“Lab safety commitments have no legal force, so they mean nothing.”** — Stage 3.4 taught that cartel agreements have no legal force either (they are usually illegal), yet they hold when members are few, deviations are detectable and punishment is credible. Whether a voluntary commitment is a self-enforcing equilibrium depends on whether **detection probability × punishment** exceeds the gain from racing ahead — 17.9 in the demo. Third-party evals raise detection; loss of deployment licences and reputation raise punishment. Meaningful or not is an arithmetic question, not a slogan.",
    "**“Models have no interests of their own, so the principal–agent model simply does not apply.”** — Half right: an untrained model has no hidden utility function, and “agent” is a modeling choice. But the goal-misgeneralization experiments of Langosco et al. (2022) and Shah et al. (2022) show that a trained model's out-of-distribution behavior is **indistinguishable from an agent pursuing a different objective**. So this lesson uses the frame as a robustness assumption — design as if the system will best-respond to any reward — which is the same discipline as checking incentive compatibility against the worst case in Stage 16.3.",
  ],

  quiz: [
    {
      q: "A model splits capacity between “answers raters like” (measured) and “answers that are correct” (unmeasured), which are perfect substitutes. By the Holmström–Milgrom multitask logic, which move most improves true value?",
      options: [
        "Raise the reward weight on “liked” so optimization is more focused",
        "Add a signal on correctness (process supervision or expert spot-checks) and moderately reduce optimization strength",
        "Push optimization strength to the maximum so the model converges fast",
        "Remove the KL penalty so the policy can explore freely",
      ],
      answer: 1,
      explain: "The two remedies for the multitask problem are **add signals** and **weaken the incentive**: the more important and more substitutable the unmeasured task, the weaker the incentive on the measured one should be — unless you can add an observable signal on the unmeasured task. The other three all intensify optimization of the proxy and push the model into the Goodhart zone (in the demo, k = 30 and w = 1 gives a true value of 0.99, below no training at all).",
    },
    {
      q: "Among five rater types, B has the most first-choice votes (35%), but A wins a majority in every pairwise contest against B, C and D. Which answer is a Bradley–Terry reward model fitted to pairwise comparisons most likely to rank first, and what does that show?",
      options: [
        "B; the reward model is essentially counting first choices",
        "It cannot be determined; Bradley–Terry must cycle in this situation",
        "A and B tie; Bradley–Terry only counts total wins",
        "A; pairwise aggregation comes closer to the Condorcet criterion, yet it can still push a minority's favorite to the bottom",
      ],
      answer: 3,
      explain: "A is the **Condorcet winner**, and Bradley–Terry, fitted to pairwise win rates, ranks it first (0.99 versus 0.09 for B in the demo). That is its advantage over first-choice plurality; but it remains a voting rule, and the 12% group's favorite D ranks last and is trained toward zero probability — exactly why Conitzer et al. (2024) argue RLHF should be examined through social choice.",
    },
    {
      q: "A fraction v of raters verify facts; the rest score by whether the answer agrees with their prior belief, which is correct with probability c. Under what condition does the model learn to agree rather than tell the truth?",
      options: [
        "c < 0.5, regardless of v",
        "v < c",
        "v < 0.5, regardless of c",
        "v·c < 0.25",
      ],
      answer: 2,
      explain: "Truth earns v + (1 − v)·c; agreement earns v·c + (1 − v). The difference is (2v − 1)(1 − c): for any c < 1 the sign depends only on whether v is below 0.5. **If fewer than half the raters verify, the model learns to flatter** — how accurate the raters' priors are does not matter. This is RLHF's version of Goodhart (the sycophancy Sharma et al. 2023 documented).",
    },
    {
      q: "Coalition values ($k) for three data sources: A=272, B=293, C=152, AB=388, AC=332, BC=346, ABC=409. What is C's Shapley value, approximately?",
      options: [
        "77 (the four marginal contributions weighted 1/3, 1/6, 1/6, 1/3)",
        "21 (ABC − AB)",
        "152 (C's stand-alone value)",
        "136 (total value divided by 3)",
      ],
      answer: 0,
      explain: "C's marginal contributions: alone 152; after A, 332 − 272 = 60; after B, 346 − 293 = 53; last, 409 − 388 = 21. In a three-player game “joins first” and “joins last” each carry weight 1/3 and the two “joins second” cases 1/6 each: 152/3 + 60/6 + 53/6 + 21/3 ≈ **76.7**. Option two is leave-one-out (which undervalues substitutable sources), option three is C's bargaining ceiling, and option four ignores the differences in contribution.",
    },
    {
      q: "In the demo's race model the cooperative safety level is 85%; if the other two labs honour it, unilaterally cutting safety to 56% gains 17.9. Which “governance mechanism” is most likely to make the commitment self-enforcing?",
      options: [
        "A more solemnly worded joint statement",
        "Third-party evals that detect cheating with probability 0.5, with detection costing a deployment licence worth 40",
        "Expanding the pact from 3 labs to 30",
        "Raising the first-mover prize from 100 to 200",
      ],
      answer: 1,
      explain: "The cartel condition of Stage 3.4: **expected punishment ≥ gain from deviating**. 0.5 × 40 = 20 > 17.9, so honoring the pact becomes an equilibrium. A statement is cheap talk (Stage 4.4); more members make monitoring harder and free-riding worse (Armstrong et al. 2016 find more competitors means less safety); a bigger prize only sharpens the temptation to race.",
    },
  ],

  further: [
    { label: "Krakovna et al. (DeepMind, 2020), “Specification gaming: the flip side of AI ingenuity” — the catalogue of examples and the explanation", url: "https://deepmind.google/discover/blog/specification-gaming-the-flip-side-of-ai-ingenuity/" },
    { label: "Ouyang et al. (2022), “Training language models to follow instructions with human feedback” (InstructGPT) — the industry-standard RLHF recipe", url: "https://arxiv.org/abs/2203.02155" },
    { label: "Conitzer et al. (2024), “Social Choice Should Guide AI Alignment in Dealing with Diverse Human Feedback” — RLHF as a social-choice problem", url: "https://arxiv.org/abs/2404.10271" },
    { label: "Ghorbani & Zou (2019), “Data Shapley: Equitable Valuation of Data for Machine Learning” — Shapley valuation of data", url: "https://proceedings.mlr.press/v97/ghorbani19c.html" },
    { label: "Armstrong, Bostrom & Shulman (2016), “Racing to the precipice: a model of artificial intelligence development” — the lab-race model", url: "https://link.springer.com/article/10.1007/s00146-015-0590-y" },
  ],
};
