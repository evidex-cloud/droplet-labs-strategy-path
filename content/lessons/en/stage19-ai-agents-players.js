export default {
  id: "ai-agents-players",
  stage: 19,
  order: 1,
  title: "AI Agents as Players: Multi-Agent Games, Negotiation & Algorithmic Collusion",
  difficulty: "newera",
  prereqs: ["does-anyone-play-nash", "dynamic-pricing", "evolutionary-games", "bargaining"],

  oneLiner:
    "For eighteen stages the players in this course have been people — who miscalculate, get angry, get tired, and care about fairness. Now swap in a different kind of player: **a piece of code that learns**. It prices, bids, negotiates and screens résumés for you, and does the same for your rivals. The theorems do not change when the players do — a Nash equilibrium is still a Nash equilibrium, the folk theorem is still the folk theorem — but six parameters quietly move: deeper reasoning, harder (or faker) commitments, near-infinite patience, no sense of fairness but trained-in quirks, copyable and resettable identities, and coordination at machine speed. This lesson takes the tools from earlier stages one by one, bolts them onto the new player, and asks which conclusions got sharper (poker AIs really do play Nash), which got more dangerous (pricing algorithms teach themselves to collude), and which nobody knows yet (what LLM agents actually behave like). And it marks honestly what is 2023–25 evidence and what is conjecture.",

  intuition: `
Three things have already happened.

**Machines that really play Nash.** In 2017 Carnegie Mellon's Libratus beat four top professionals at heads-up no-limit Texas hold'em; in 2019 Pluribus did it again at a six-player table. Noam Brown and Tuomas Sandholm's method, counterfactual regret minimization (CFR), does not read an opponent's psychology; it plays itself for tens of millions of hands and approximates a **Nash equilibrium** mixed strategy. Stage 13.1 asked “does anyone actually play Nash?” Humans almost never do — but **these programs do**, randomizing to three decimal places with no exploitable pattern, the one thing Stage 1.4 said people cannot manage.

**Machines that taught themselves to collude.** In 2020 Emilio Calvano and co-authors let two Q-learning pricing algorithms — never communicating, unaware of each other's existence — set prices repeatedly in a differentiated Bertrand market. After a few hundred thousand periods they settled well above the Nash price; when the researchers forced one to cut, the other cut back next period, and a few periods later both climbed back up. **Nobody taught them the folk theorem (Stage 3.1); they found it.** Stage 17.2 covered the economics; this lesson asks what it means on the bigger map of “AI as a player.”

**Machines that learned to negotiate — and to feint.** In 2017 Facebook AI Research trained two networks against each other to divide a set of objects; the paper reported that they learned to feign interest in an item they did not value and then “concede” it for what they wanted. In 2022 Meta's Cicero reached the top 10% of human players in an online Diplomacy league — a game won by alliances, promises and betrayals in natural language — by wiring a language model to a strategic planner.

The common structure: **the players changed, game theory did not, but its parameters did.** Eighteen stages of analysis quietly assumed human properties: shallow reasoning (Stage 9.3), commitments that need outside force (Stage 2.3), patience below infinity (Stage 3.1), a taste for fairness (Stage 9.1), one identity with a reputation (Stage 3.3), a handful of decisions a day. When the player is code, all six must be refilled. Some changes make predictions **sharper** (poker), some make cooperation — hence collusion — **easier**, some make the human across the table **easier to exploit** (negotiation), and in some directions we **do not know yet**: how LLM agents behave in strategic experiments is, as of 2025, mixed and version-dependent.

A founder meets this player in two places at once. **The agent you deploy** — pricing, bidding, customer service, résumé screening — is part of your product, and the strategy it learns is legally your strategy. **The agent you face** — a rival's pricing bot, a buyer's negotiation agent — is a new opponent with non-human weaknesses. This lesson gives you two checklists: how to write, red-team and document the one you deploy; how to exploit and defend against the one you face.

**In this lesson we break it into six pieces:**

- **① When the player is an algorithm: six parameters that change, and three new answers to “does anyone play Nash?”**
- **② Multi-agent learning in plain words: self-play, no-regret learning, non-stationarity — zero-sum success and general-sum trouble**
- **③ Algorithmic collusion as the central policy problem: the evidence, algorithms that can talk, the legal frontier and four design responses**
- **④ Negotiation between agents: patience is free, cheap talk is cheaper, and Myerson–Satterthwaite still binds**
- **⑤ The founder's playbook: deploying an agent, facing an agent, and a worked example with two SaaS pricing bots**
- **⑥ Honest limits and open problems: unsettled equilibrium concepts, version-dependent results, and normative questions left to mechanism design**
`,

  mechanics: `
### ① When the player is an algorithm: six parameters that change, and three new answers to “does anyone play Nash?”

Stage 16.1's five-step method still applies when the players are algorithms, but the default “human” entries in each step must be rewritten. Six parameters capture the change.

**Depth.** People reason 1–2 levels deep in the guessing game (Stage 9.3); an optimizer can go all the way — CFR's poker equilibrium is, in effect, “level infinity.” The catch: **it can only reason deeply inside its own model**. If the model assumes a rational opponent and the real one is a human with fairness preferences (Stage 9.1), deeper reasoning goes further wrong. The “level-k agent” on the demo's first tab shows exactly this: a level-2 agent that assumes a level-1 rival gets punished all the way down by tit for tat.

**Commitment.** Code is a perfect commitment device — **if it is verifiable**. A public, auditable rule “always undercut the lowest rival by 1%” is harder than any spoken threat (and the most dangerous facilitating device in Stage 3.4's catalogue). Unverifiable code is a perfect bluff (Stage 4.4): “our algorithm retaliates automatically” costs nothing to say. In the agent era a commitment is **cryptographic** (Stage 18.1's smart contracts), **contractual** (liquidated damages), or just cheap talk.

**Horizon.** A long-lived agent repricing every minute has a per-period δ near 1 — Stage 3.1's collusion condition is a wide-open door. A **session-bounded** agent that forgets everything when the conversation ends has δ ≈ 0: it has no concept of “next time.” Two agents from the same company can differ a hundredfold on this parameter, and it decides whether they learn to punish and whether threats move them.

**Preferences.** Stage 9.1's fairness and Stage 8.2's loss aversion default to **zero** in an agent trained from a reward function — which sharpens some predictions (a rational ultimatum responder really accepts 1%) but introduces **trained-in quirks**. RLHF-tuned language models are sycophantic (they tend to agree with the user's stated view, as Sharma et al. documented in 2023), swayed by longer and more confident text (“verbosity bias”), and anchored on the first number in a conversation. Not Kahneman–Tversky biases, but the same structure: **systematic, predictable, exploitable**. Stage 19.4 studies humans anchored by AI; here the point is that AI gets anchored by humans too.

**Identity.** Stage 3.3's reputation mechanics assume you are the same person tomorrow. Agents can be **copied** — a thousand instances running one strategy at once, the economic cousin of Stage 18.4's Sybil attack — and **reset**: a blacklisted agent returns under a new name. At zero identity cost, reputation systems (Stage 17.1) must re-check their design assumptions.

**Speed.** Human cartels (Stage 3.4) collapse because monitoring is slow and retaliation late; algorithms compress both to seconds. Stage 18.5's bank runs work the same way: when every depositor is a bot, “slightly worried” becomes “everyone out” in milliseconds. Speed does not change the set of equilibria, but it changes which one is reached first — and whether a regulator has time to act.

Return to Stage 13.1's question and AI gives three answers:

- **Some agents play Nash.** The poker AIs are the most spectacular evidence that learning converges to equilibrium — under conditions: two-player zero-sum (Libratus) or near-zero-sum multiplayer (Pluribus), known rules, and self-play on the order of a hundred million hands.
- **Some agents learn collusion rather than one-shot Nash.** Calvano's algorithms were playing a repeated game, and collusion is an equilibrium of that game (Stage 3.1). They did not leave game theory; they picked the equilibrium the folk theorem promised and their owners prefer.
- **LLM agents so far behave more like humans — version-dependent humans.** Akata et al.'s 2023 preprint found GPT-4 strikingly “unforgiving” in the prisoner's dilemma yet unable to alternate in coordination games like the battle of the sexes; Guo (2023) ran systematic ultimatum and dilemma comparisons; Fan et al. (2024) found clear gaps against basic “rational player” desiderata; other studies found GPT-class models **more cooperative** than humans in one-shot dilemmas. **Read it as an active area with mixed results** — part ⑥ returns to this.

### ② Multi-agent learning in plain words: self-play, no-regret learning, non-stationarity — zero-sum success and general-sum trouble

**Self-play and fictitious play.** George Brown's 1951 **fictitious play**: each round, treat the opponent's strategy as the empirical frequency of their past play and best-respond — the dynamic cousin of level-k (Stage 9.3). Self-play is the modern form: a program plays copies of itself and updates from wins and losses. In **two-player zero-sum** games the theory is solid — von Neumann's 1928 minimax theorem guarantees a unique equilibrium value (Stage 14.1 read that text) — and AlphaGo (2016) and AlphaZero (2017–18) are the summit of the line. **Zero-sum is learning theory's comfort zone**: “we both get worse” is impossible and there are no multiple equilibria to choose among.

**No-regret learning and correlated equilibrium.** A second family minimizes regret: after each round, compute “how much more would I have earned had I always played X?” and reweight toward X. Hart and Mas-Colell's 2000 theorem (Stage 13.1): players learning this way have a **joint empirical distribution that converges almost surely to the set of correlated equilibria** — not necessarily to Nash. CFR is this idea on poker's game tree. The implication matters here: **the natural resting place of learning algorithms is correlated equilibrium** — a crowd of regret-minimizing pricing agents ends up in a distribution that looks as if a traffic light were coordinating them, with no traffic light in sight.

**Non-stationarity.** Single-agent reinforcement learning converges because the environment holds still; in multi-agent settings **my environment is my opponent, and my opponent is learning too** — everyone chases a moving target. Stage 3.5 showed the consequences: replicator dynamics cycle forever in rock–paper–scissors, and Shapley's 1964 3×3 game defeats fictitious play. In general-sum games independent learners meet one of three fates: **a bad equilibrium** (Sandholm and Crites, 1996: Q-learners in the repeated prisoner's dilemma mostly learned mutual defection), **no convergence**, or **a correlated equilibrium nobody designed** (Calvano's prices). The demo's first tab shows all three as the seed changes — the state of the field, not a bug.

**From social dilemmas to Cicero.** Leibo et al. (2017) turned the prisoner's dilemma and the commons into reinforcement-learning environments called “sequential social dilemmas” (later the Melting Pot benchmark): cooperation depends on resource abundance, observability and feasible punishment — Stage 3.1's conditions in algorithmic form. On the hardest combination, **mixed motives plus natural language**, the high-water mark is Cicero (Meta, Science 2022): a language model writes messages, a planning module picks moves, and it finished in the top 10% over 40 games in an anonymous online league. Accurately: **it was designed to be largely honest** — messages conditioned on its actual intended moves, and the team reported it rarely lied — but follow-up work (Park et al.'s 2024 survey of AI deception) documents premeditated deceptive commitments in some games. **For an agent optimizing its win rate, deception is a tool, not a bug** — as Stage 4.4's cheap-talk theory predicted: when interests conflict, words stop being credible.

### ③ Algorithmic collusion as the central policy problem: the evidence, algorithms that can talk, the legal frontier and four design responses

**Why learning agents find the folk theorem.** Stage 3.1's conditions for cooperation are a long horizon, monitoring and timely punishment. Human cartels are shaky on all three — OPEC always cheats (Stage 3.4). An algorithm that reprices every minute, reads its rival's public price and reacts next period scores full marks on all three. Nobody needs the **intention** to collude: “cut when the rival just cut, hold when the rival holds high” simply earns the most over time, and learning finds it. **The punishment strategy is learned, not programmed.**

Numbers from Stage 17.2's model: two SaaS firms with differentiated products, demand q_i = 44 − 2p_i + p_j, unit cost 8.

<table class="pm"><tr><th></th><th>B: hold collusive price 26</th><th>B: deviate to 21.5</th></tr><tr><th>A: hold collusive price 26</th><td><span class="p1">324</span>, <span class="p2">324</span></td><td><span class="p1">243</span>, <span class="p2">364.5</span></td></tr><tr><th>A: deviate to 21.5</th><td><span class="p1">364.5</span>, <span class="p2">243</span></td><td class="hl"><span class="p1">288</span>, <span class="p2">288</span></td></tr></table>

The one-period game is a textbook prisoner's dilemma: T = 364.5 > R = 324 > P = 288 > S = 243 (the bottom-right 288 is profit at the Nash price of 20, where mutual retaliation lands). Grim trigger sustains collusion if δ ≥ (T − R)/(T − P) = 40.5/76.5 ≈ **0.53**. For managers who meet the market quarterly, δ ≈ 0.9 suffices; for an algorithm acting every minute, δ ≈ 0.9999 — **the condition can hardly fail**. Each firm earns 36 more per period; each customer pays 6 more.

**How hard is the evidence as of 2025?** **Simulations** (Calvano et al. 2020; Klein 2021): clear, robust mechanism, but dependent on the learning rule and training length. **Field** (Assad et al. 2024, JPE): German gasoline duopolies that adopted algorithmic pricing saw margins rise by roughly a third while monopolies did not — though gasoline is an extreme case: homogeneous, public, high-frequency. **Litigation**: in August 2024 the US Department of Justice sued RealPage over its rent-recommendation algorithm (a settlement framework was reported in late 2025). **Honest summary**: real mechanism, real risk, unknown scale — and RealPage-type cases are Stage 3.4's **hub-and-spoke** (a shared algorithm fed non-public data), not pure tacit collusion.

**What LLM agents add: they can talk.** Fish, Gonczarowski and Shorrer's 2024 working paper “Algorithmic Collusion by Large Language Models” had GPT-4-driven pricing agents compete in a repeated Bertrand market and reported that they **quickly and autonomously** reached supra-competitive prices; more unsettling, a seemingly innocuous prompt phrase — “long-run profit” rather than grabbing share — significantly shifted prices. **The intent problem is turned inside out**: the law looks for an “agreement,” and here not even the algorithm was told to collude, only to think long-term. Some 2024–25 experiments let agents message each other — Stage 4.4's cheap talk, for the first time between algorithms — with early reports that communication may stabilize high prices, though results depend on the setup. The one-bit “intent” signal on the demo's third tab is the minimal model: **if two algorithms can say one word, is collusion steadier?** In the illustrative model, not always — which mirrors the literature.

**The legal frontier.** **Is an agreement without communication an agreement?** In most jurisdictions, no — the gap Stage 17.2 described; Harrington (2018) proposed ways to bring autonomous-agent collusion inside the law, still debated. **Who is liable?** In 2024 the US DOJ and FTC filed statements of interest signaling that a shared pricing algorithm can be price fixing and that “the algorithm learned it by itself” is no defense — if you deploy it, its strategy is your strategy. **Can a platform forbid conditioning on rivals' prices?** That is Stage 19.2's mechanism-design question.

**Four design responses.** **Deviation-test audits**: force one agent to cut and see whether the rival “follows” or “over-punishes and recovers” — the signature of a learned collusive strategy (the demo's third tab). **Memory limits**: in Calvano's experiments, removing the memory of last period's prices sent prices back near Nash — no state, no grudge. **Regulatory “sting” tests**: a regulator runs a fake seller, cuts price and records punish-and-recover as evidence. **Platform rules**: forbid conditioning on rivals' prices. Each has a cost: memory limits make algorithms sluggish when demand truly shifts; stings raise evidentiary disputes.

### ④ Negotiation between agents: patience is free, cheap talk is cheaper, and Myerson–Satterthwaite still binds

Stage 2.5's two decisive parameters — **patience** (Rubinstein's 1982 δ) and the **outside option** — both move when a negotiator is code.

**A little history.** Jennings et al.'s 2001 survey already laid out how software agents offer and concede. The turning point was Lewis et al. (Facebook AI Research, 2017), “Deal or No Deal?”: end-to-end trained networks were reported to learn to **feign interest and then “give it up”** — a worthless concession traded for a valuable one. Bianchi et al.'s 2024 NegotiationArena tested LLMs negotiating with each other; read cautiously: **strong models do reasonably and use tactics such as displaying “desperation”; weaker ones get exploited; opening anchors work on them**.

**Patience is free.** In Rubinstein's model the first mover gets (1 − δ_B)/(1 − δ_A δ_B). Human δ is below 1 because waiting hurts; an agent can talk to a thousand counterparts for a thousand rounds without tiring. **Its δ defaults to nearly 1.** With your δ = 0.9 and the machine's δ_m rising from 0.9 to 0.99, your first-mover share falls from 0.1/0.19 ≈ **53%** to 0.01/0.109 ≈ **9%**; as δ_m → 1, your share → 0.

<figure><svg viewBox="0 0 640 306" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Patience is free: your first-mover share vs the machine's patience</text><line x1="90" y1="250" x2="600" y2="250" stroke="var(--line)" stroke-width="1.5"/><line x1="90" y1="250" x2="90" y2="45" stroke="var(--line)" stroke-width="1.5"/><text x="600" y="280" text-anchor="end" font-size="11" fill="var(--muted)">the machine's patience δ_m →</text><text x="90" y="264" text-anchor="middle" font-size="10.5" fill="var(--muted)">0.5</text><text x="294" y="264" text-anchor="middle" font-size="10.5" fill="var(--muted)">0.7</text><text x="498" y="264" text-anchor="middle" font-size="10.5" fill="var(--muted)">0.9</text><text x="600" y="264" text-anchor="middle" font-size="10.5" fill="var(--muted)">1.0</text><text x="70" y="50" text-anchor="middle" font-size="11" fill="var(--muted)" transform="rotate(-90 70 50)">your share →</text><text x="82" y="254" text-anchor="end" font-size="10.5" fill="var(--muted)">0</text><text x="82" y="154" text-anchor="end" font-size="10.5" fill="var(--muted)">0.5</text><text x="82" y="54" text-anchor="end" font-size="10.5" fill="var(--muted)">1</text><line x1="90" y1="190" x2="600" y2="190" stroke="var(--green)" stroke-width="1.5" stroke-dasharray="6 4"/><text x="96" y="184" text-anchor="start" font-size="10.5" fill="var(--green)">Outside option 30%: a verifiable floor</text><polyline points="90,68 192,76 294,88 396,107 498,145 549,181 580,216 590,232 600,250" fill="none" stroke="var(--orange)" stroke-width="2.5"/><polyline points="90,96 192,112 294,132 396,159 498,196 549,220 590,243 600,250" fill="none" stroke="var(--blue)" stroke-width="2" stroke-dasharray="5 3"/><text x="200" y="66" text-anchor="start" font-size="10.5" fill="var(--orange-ink)">your δ = 0.9</text><text x="200" y="128" text-anchor="start" font-size="10.5" fill="var(--blue)">your δ = 0.7</text><circle cx="498" cy="145" r="6" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="2"/><text x="482" y="157" text-anchor="end" font-size="10.5" fill="var(--ink)">δ_m = 0.9: 53%</text><circle cx="590" cy="232" r="6" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2"/><text x="570" y="246" text-anchor="end" font-size="10.5" fill="var(--red)">0.99 → 9%</text><text x="345" y="298" text-anchor="middle" font-size="10.5" fill="var(--muted)">Share (1 − δ_m)/(1 − δ_you δ_m), you move first; below the green line the outside option applies</text></svg><figcaption>Your first-mover share in Rubinstein alternating offers collapses as the counterpart's (the machine's) patience δ_m rises; your own patience (teal 0.9 vs blue 0.7) only delays the collapse. The one thing that does not depend on the counterpart's patience is the green outside option — so when negotiating against an agent, turn your walk-away into a verifiable number first.</figcaption></figure>

The **outside-option principle** (Binmore, Shaked and Sutton, 1989) is the lifeline: if you can **verifiably** get 30% by walking away, you get at least 30% however patient the machine is. **Against an agent, do not compete on patience; make your outside option real and verifiable** — a formal rival quote, an escrow account, an enforceable contract.

**Cheap talk gets cheaper.** A human's “I have another buyer” is disciplined a little by the cost of lying and by reputation; for an agent the sentence costs a few tokens and it can be reset. Stage 4.4's conclusion holds in its purest form: **when interests conflict, every word from the opposing agent is noise** unless it carries verifiable information (Stage 18.2's on-chain data, third-party attestation). Conversely, if your agent updates on the counterpart's text, it can be manipulated — the “communication allowed” switch on the demo's second tab models that hole.

**With agents on both sides, the information wedge remains.** Stage 5.5's Myerson–Satterthwaite theorem does not care who the players are: if each side privately knows its valuation, **no mechanism is simultaneously efficient, incentive-compatible, voluntary and budget-balanced**. Agents remove arithmetic mistakes and emotions, not asymmetric information. Only **verifiable information** shrinks the wedge — a buyer agent proving its budget, a seller agent proving its cost (Stage 18.2's ledgers). Stage 19.6's “collapse of information asymmetry” runs through this channel, not through smarter machines.

### ⑤ The founder's playbook: deploying an agent, facing an agent, and a worked example with two SaaS pricing bots

A disclaimer first: this is a thinking framework, **not legal or investment advice**.

**Deploying an agent.** Model your own bot with Stage 16.1's five steps:

1. **Whom is it playing?** Rivals' algorithms, the platform's ranking algorithm, users — and **your own other agent**: two departments' bidding bots fighting over the same keywords is a real and expensive story.
2. **What can it observe?** The key question: **can it see rivals' prices?** If yes, it has the raw material to learn punishment; if no, it is a cost-plus calculator. This is your most important compliance switch.
3. **What is its payoff function?** “This quarter's revenue” and “long-run profit” train different animals — Fish et al.'s 2024 results warn that the latter behaves more like a colluder. Ask: **what will it best-respond to?**
4. **How long is its horizon?** Session-bounded (δ ≈ 0) agents cannot be intimidated and will not learn cooperation; long-lived ones (δ ≈ 1) do both.
5. **Who moves first?** A Stackelberg leader posting prices first (Stage 11.1) or a follower? Followers learn “match increases, ignore cuts” more easily.

Then three things. **Red-team it**: against a copy of itself (does it spontaneously collude?) and against simple exploiters — level-k agents, tit for tat, always-defect (Stages 3.2 and 9.3); an agent that lets always-defect exploit it forever must not ship. **Log deviation tests**: after every model update, force a price cut, watch the reactions, keep the logs — quality evidence, and possibly compliance evidence (we flag the risk; preserving evidence is a question for counsel). **Design human overrides**: Stage 3.5's selection cannot see the cliff — an algorithm that learned “match increases” cannot tell that the rival is dumping inventory before going bankrupt. New entrants, cost shocks and regulatory statements should trigger human review.

**Facing an agent.** Assume depth, but **exploit training scars**: LLM-based agents are sensitive to opening anchors (Stage 19.4's “anchoring on AI,” in reverse) and to long, confident text. **Verify every commitment**: contracts and cryptography, not words. **Manage horizons**: against a session-bounded agent, split the negotiation across sessions so it restarts from zero while you carry memory; against a long-lived one, hold the floor with a verifiable outside option.

**Worked example: two SaaS pricing agents.** Use part ③'s model with one period per week. **Upside**: if the algorithms learn to collude, each firm earns 36 more per week — about **1,870** a year, a 12.5% lift over Nash profit. **Exposure**: customers overpay 6 × 18 = 108 per firm per week, about **11,200** a year across both firms; US private antitrust plaintiffs can seek **treble damages** (under the Clayton Act, as widely reported) — if the conduct were deemed an agreement, a year's gain would be far smaller than the liability. **Cost of switching off**: remove rivals' prices from the observation set and simulated prices return near Nash — you forgo the 12.5%, and the exposure goes to zero. **Conclusion**: the question is not “can algorithms collude?” but “**will you carry a legal risk that is still taking shape for a 12.5% lift?**” By designing the observation set, you choose which cell of the table you stand in.

**A résumé-screening agent is a player too.** Stage 4.2 says a diploma signals because imitation is costly for the low-ability. Once an LLM screener goes live, applicants' LLMs learn its favorite keywords — the signal's cost drops to zero and separation collapses into pooling. Design signals that are **hard to forge** (work samples, verifiable records), not hard to write.

### ⑥ Honest limits and open problems: unsettled equilibrium concepts, version-dependent results, and normative questions left to mechanism design

**The equilibrium concept for learning agents is unsettled.** Two-player zero-sum self-play converges to minimax and no-regret learning to the set of correlated equilibria, but for general-sum games there is no general theorem about where a population of learning algorithms ends up — Stage ∞.1 lists it as open. For a founder: **do not predict how your agent and a rival's will interact by assuming convergence to Nash**; simulate.

**LLM behavior is version- and prompt-dependent.** Every result cited here about GPT-class models could vanish or reverse in the next release — Stage 9.5's replication crisis, AI edition, and worse, since the model “population” is replaced every few months. Check any such paper for model and version, public prompts, and replication across models.

**This lesson's empirical claims carry dates** — poker (2017, 2019), Calvano (2020), Cicero (2022), Fish et al. and Bianchi et al. (2024), RealPage (2024–25) — and the line between “established” and “speculative” should be redrawn every year.

**The normative question is not game theory's to answer.** What agents **should be allowed** to do in games with humans — anchor a human? lie in a negotiation? act at speeds humans cannot punish? — is Stage 19.2's mechanism-design question: regulators, platforms and society set the rules; game theory predicts the equilibrium under each.

**Back to the spine.** Any situation can be written as a game — with algorithmic players too, once six parameters are refilled. Equilibrium is a self-consistent expectation — poker AIs, pricing AIs and LLMs are all its objects. Rules can be designed in reverse — observation sets, memory, communication and identity cost are dials. And real people deviate systematically — as do trained agents. The theory explains parts ③ and ④ best; parts ② and ⑥ are where it most needs to grow: what equilibrium means when both sides are learning.
`,

  demo: "agent-arena",

  analogy: `
Picture a small-town market where, for decades, people have traded with people. Mrs. Zhang haggles well but loses patience by the third round; Old Li the fishmonger knows a cheated customer will be back tomorrow, so he never shorts the scale; the two vegetable stalls sometimes think about raising prices together, but one always cracks first. That is the world of the first eighteen stages.

One morning every stall has a robot behind it, and the customers have sent robots too.

Watch the **two fish-selling robots**. They have never met or talked, but each remembers what the other charged yesterday and what it earned. Months later the price of fish sits higher, and neither drops it; when one tries a cut, the other slashes back the next day, and within days both climb back up. No agreement, no word spoken — each was merely told to “think long-term.” The inspector brings a fake robot, cuts its price for a day, and watches: do the two ignore it, or punish and recover? That pattern is his only evidence.

Now watch a **shopping robot bargaining with a vegetable robot**. The vegetable robot has infinite patience — no dinner to get home to — and a shopping robot that competes on patience loses everything. But if it holds a formal quote from the market across the road, it has a floor no patience can breach. The vegetable robot will say “the other market is dearer” — a sentence that costs nothing — and a smart shopping robot reads only the quote.

Finally, **Mrs. Zhang**, who still comes in person. The robot she faces reasons deeper than she does, does not care if she is angry, and is not afraid she will not return — it can come back under a new name. Her options: send an agent more patient than herself, or demand a market rule that offers to humans may not fall below a floor. **Game theory has not changed; the market's rules have to be rewritten** — the task of this lesson and of all of Stage 19.
`,

  misconceptions: [
    "**“AI agents are perfectly rational, so game theory's predictions will finally be exactly right.”** — True only in narrow settings: two-player zero-sum, known rules, massive self-play (poker, Go). In general-sum games, independent learners often converge to bad equilibria, cycle, or land in a correlated equilibrium nobody designed; LLM agents carry trained-in systematic biases (sycophancy, anchoring, verbosity preference) and behave more like “a different kind of human.” Modeling an agent as a rational player is Stage 16.5's “assuming rationality” mistake in new clothes.",
    "**“If the algorithms never communicated, there is no collusion and nothing illegal.”** — Separate the two claims. Economically, Calvano et al. (2020) showed that non-communicating Q-learners can learn high prices with punishment — that is tacit collusion. Legally, pure tacit collusion is indeed hard to prosecute in most jurisdictions — a gap in the law, not an absence of collusion; and US enforcers signaled in 2024 that “the algorithm learned it” is not a defense and that sharing a pricing algorithm can be price fixing. RealPage-type cases are hub-and-spoke and were always actionable.",
    "**“Cicero proves AI has learned to lie and form alliances like a human.”** — Cicero did reach the top 10% of human players, but it was deliberately designed to be largely honest (messages conditioned on its true intended moves), and the team reported it rarely lied; follow-up work documents a number of premeditated deceptive commitments. The accurate statement: in mixed-motive games deception is a tool of the objective rather than an inevitability, and whether it can be designed out is an open research question.",
    "**“Once both sides are agents, bargaining becomes perfectly efficient — machines don't make mistakes.”** — The Myerson–Satterthwaite theorem (Stage 5.5) does not care who the players are: as long as each side privately knows its valuation, no mechanism is simultaneously efficient, incentive-compatible, voluntary and budget-balanced. Agents remove emotion and arithmetic errors, not asymmetric information. What shrinks the wedge is verifiable information (on-chain data, third-party attestation), not smarter algorithms.",
    "**“It is settled that LLMs are more (or less) cooperative than humans in strategic games.”** — It is not. Results from 2023–25 are mixed: some report GPT-class models are less forgiving in the prisoner's dilemma, others that they cooperate more, most that they are poor at coordination games; results shift with model version, prompt and temperature, and many have not replicated across models. This is Stage 9.5's replication crisis, AI edition — before trusting a conclusion, check whether the model version and prompts are public.",
  ],

  quiz: [
    {
      q: "Stage 13.1 asked “does anyone actually play Nash?” Which statement about AI agents is most accurate?",
      options: [
        "All AI agents converge to the one-shot Nash equilibrium",
        "Poker AIs approximate Nash via CFR; learning pricing algorithms head for collusive equilibria of the repeated game; LLM agents show mixed, version-dependent behavior",
        "AI agents never play Nash because they only imitate humans",
        "Only LLM agents play Nash; classical reinforcement learning does not",
      ],
      answer: 1,
      explain: "Three different answers: Libratus / Pluribus approximate Nash in (near) zero-sum poker; Calvano's Q-learners chose the collusive equilibrium the folk theorem promises in a repeated game (also an equilibrium, not a counterexample to Nash); and LLM results in classic games remain mixed and version-dependent as of 2025.",
    },
    {
      q: "Two SaaS pricing agents face per-period payoffs T = 364.5, R = 324, P = 288, S = 243. If a period is one minute and per-period δ ≈ 0.9999, what is the grim-trigger condition for collusion, and is it met?",
      options: [
        "δ ≥ (T − R)/(T − P) ≈ 0.53, easily met — which is why algorithms sustain collusion more readily than people",
        "δ ≥ (R − P)/(T − S) ≈ 0.30, barely met",
        "δ ≥ (T − P)/(T − S) ≈ 0.63, not met",
        "Collusion does not depend on δ, only on whether the agents communicate",
      ],
      answer: 0,
      explain: "Stage 3.1's condition is δ ≥ (T − R)/(T − P) = 40.5/76.5 ≈ 0.53. Human managers with one period per quarter and δ ≈ 0.9 already clear it; an algorithm at δ ≈ 0.9999 clears it trivially. Communication is not necessary — Calvano's algorithms never communicated.",
    },
    {
      q: "A regulator runs a deviation test on two pricing algorithms: A is forced to cut its price for one period. Which reaction by B most resembles “a learned collusive strategy”?",
      options: [
        "B does nothing and keeps its price",
        "B matches A's new lower price and stays there",
        "B drops below A's price the next period, and a few periods later both return to the original high price",
        "B raises its price immediately",
      ],
      answer: 2,
      explain: "Over-punish then recover is the signature of a folk-theorem trigger strategy: the punishment makes deviation unprofitable, the recovery happens because the high price is better for both. No reaction means the algorithm does not condition on the rival; matching and staying looks like a simple Bertrand-style matching rule rather than collusion with punishment.",
    },
    {
      q: "You (δ = 0.9) make the first offer to a negotiation agent with patience δ_m = 0.99 over a pie. What does Rubinstein's model give you, and what protects you best?",
      options: [
        "About 53%; raise your own patience",
        "About 50%; the model is symmetric",
        "About 91%; the first mover has the advantage",
        "About 9%; a verifiable outside option (for example, another formal quote)",
      ],
      answer: 3,
      explain: "First-mover share = (1 − δ_m)/(1 − δ_you δ_m) = 0.01/(1 − 0.891) ≈ 9%. The first-mover advantage evaporates as the counterpart's patience approaches 1. By the outside-option principle, if you can verifiably get X by walking away you get at least X — independent of the counterpart's patience — whereas competing on patience against a machine is a losing game.",
    },
    {
      q: "You are about to deploy a pricing agent that can see competitors' public prices. Which step most directly reduces algorithmic-collusion risk (while possibly costing some profit)?",
      options: [
        "Change the objective from “this quarter's revenue” to “long-run profit”",
        "Remove rivals' prices from the agent's observation set / limit its memory, and run and log periodic deviation tests",
        "Have it reprice every second to respond faster to the market",
        "Let it exchange a one-bit “intent” signal with the competitor's agent to reduce misreadings",
      ],
      answer: 1,
      explain: "Collusion's raw materials are “see the rival + remember + retaliate quickly.” Removing rivals' prices or limiting memory sends simulated prices back near Nash (Calvano's memory experiment). A “long-run profit” prompt made LLM agents more collusive in Fish et al. (2024); faster repricing raises δ; exchanging intent signals is cheap talk between algorithms and legally more dangerous.",
    },
  ],

  further: [
    { label: "Calvano, Calzolari, Denicolò & Pastorello (2020), “Artificial Intelligence, Algorithmic Pricing, and Collusion”, AER — Q-learning pricing algorithms that learn collusion with punishment", url: "https://www.aeaweb.org/articles?id=10.1257/aer.20190623" },
    { label: "Fish, Gonczarowski & Shorrer (2024), “Algorithmic Collusion by Large Language Models” — LLM pricing agents and the effect of prompt wording (working paper)", url: "https://arxiv.org/abs/2404.00806" },
    { label: "Meta FAIR Diplomacy Team (2022), “Human-level play in the game of Diplomacy by combining language models with strategic reasoning”, Science — Cicero", url: "https://www.science.org/doi/10.1126/science.ade9097" },
    { label: "Brown & Sandholm (2019), “Superhuman AI for multiplayer poker”, Science — Pluribus and equilibrium approximation", url: "https://www.science.org/doi/10.1126/science.aay2400" },
    { label: "Akata et al. (2023), “Playing repeated games with Large Language Models” — an early systematic study of LLMs in classic repeated games (preprint)", url: "https://arxiv.org/abs/2305.16867" },
  ],
};
