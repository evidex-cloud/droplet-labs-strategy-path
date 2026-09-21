export default {
  id: "five-step-modeling",
  stage: 16,
  order: 1,
  title: "The Five-Step Method: Turn Any Situation into a Game",
  difficulty: "mastery",
  prereqs: ["first-principles", "normal-form", "entrepreneur-as-designer"],

  oneLiner:
    "Fifteen stages have taught you dozens of games, mechanisms and biases. This lesson compresses them into **one procedure you can run in 30 minutes**: players → actions and timing → information → payoffs → solve and stress-test. The goal is not a precise number. It is to take a tangled situation — “should I match my rival's free tier?”, “how do my co-founder and I split the roles?” — and turn it into **a table you can see, question and rewrite**. The method's value is that it forces you to answer the questions intuition skips: who is actually choosing? What do they know? What do they really want? Which assumption is the answer hanging on? Run the five steps and what you usually get is not a decision but a better question — which is already the scarcest thing in most decisions.",

  intuition: `
A founder opens her phone on Monday morning and reads that her biggest rival has just made its core product “free forever.” The first reaction is almost physiological: **match it, today, or the customers walk.** Hidden inside that reaction are four unexamined assumptions: that customers really will walk (is their switching cost zero?); that the rival can afford free (how long is their runway?); that the only options are “match” and “don't” (what about differentiating?); and that this is a one-shot duel (won't we meet again next year?). If any one is wrong, “match immediately” may be the most expensive mistake she ever makes.

Stage 0.1 said that strategic thinking begins where your best move depends on someone else's. Stage 8.1 added that the human brain handles such interdependence with heuristics that are fast and *predictably* wrong: it projects (“the rival thinks like me”), it is myopic (“this move only” — Stage 8.5), it assumes others know what we know (the curse of knowledge), and it treats a repeated relationship as a single encounter. **Intuition does not fail at random; it fails systematically** — which is exactly why a checklist can catch it.

The checklist is the first sentence of this course: **any situation can be written as a game.** Stage 1.1 taught you to write a situation as a table — players, strategies, payoffs. This lesson expands that into a full procedure, adding the dimensions that arrived in Stage 4.1 and Stage 1.5 (information and timing) and one step the textbooks leave out: doubting your answer after you have it. **Players → actions and timing → information → payoffs → solve and stress-test.** Nothing in the five steps is new knowledge; they simply arrange the whole course into an *execution order* — and Stage 16.5 will show that the most common modeling accident is doing the steps out of order (computing an equilibrium, then discovering you left out a player).

The best evidence for a method is that it changes decisions. We run two founder situations through it end to end: a competitive one — the rival's free tier — where the model moves the decision from “match immediately” to “differentiate and wait”; and a cooperative one — two co-founders fighting over product direction — where the model reveals a coordination problem with a fairness constraint, not a prisoner's dilemma, and a completely different fix. Then the field guide, the errors the method catches, and a one-page 30-minute protocol. Stage 16.2 teaches solving by hand, Stage 16.4 testing with experiments, and the Stage ∞.3 capstone has you run the whole thing on a situation of your own.

**In this lesson we break it into six pieces:**

- **① Why a method: where intuition fails and what each step checks**
- **② Case A (competitive): the rival's free tier — all five steps in full**
- **③ Case B (cooperative): the co-founder role dispute — it is not a prisoner's dilemma**
- **④ The field guide: matching your model to the course's game types and levers**
- **⑤ Common modeling errors, and the critic who says reality is too messy to model**
- **⑥ The 30-minute protocol: a one-page template, the demo, and how to use an AI assistant**
`,

  mechanics: `
### ① Why a method: where intuition fails and what each step checks

Each systematic failure of intuition — projection, myopia, the missing player, “it's all about money,” solving too early — maps onto one of the five steps (part ⑤ pairs them off). Here are the operating definitions; every step has a **reverse question** designed to catch what you left out.

**Step 1: Players.** Whose choices affect my outcome, *and* who is themselves calculating? Usually 2–4. Reverse question: **who is not a player?** Anything that reacts by a fixed rule — a tax rate, a signed contract — is environment, not a player. Four kinds of player get left out constantly: “Nature” (uncertainty as a player who rolls dice by known probabilities — Harsanyi's move in Stage 4.1); your future self (Stage 8.5); complementors and ecosystem partners (Stage 11.5); and learning algorithms (Stage 19.1: a pricing algorithm is a player, not a tool).

**Step 2: Actions and timing.** What can each player do? Be disciplined: the 2–3 options each is really weighing, not everything conceivable. Then three questions. **Order** — who moves first, or is it simultaneous? (Stage 1.5: the first mover can commit, the second can observe.) **Observability** — can the other side see my move? Deterrence needs visibility. **Reversibility** — can a move be undone? (Stage 2.3: only the irreversible is a commitment.) Reverse question: **can a move that has already happened be taken back?** The rival announced free — is that a fact on the ground or a trial balloon that can quietly deflate?

**Step 3: Information.** Who knows what, and when? Three layers. **Types** — does the other side have private information I lack (costs, cash, intentions)? **Signals** — what can I observe that correlates with their type (Stage 4.2)? **Common knowledge** — what does everyone know that everyone knows (the focal points of Stage 2.2 depend on it)? Reverse question: **do they know what I know?** This is the antidote to the curse of knowledge.

**Step 4: Payoffs.** Rank first, in **ordinal** terms: each player orders every outcome from best to worst. Only add cardinal numbers when you need them (mixed strategies, expected values). Then ask where the payoff comes from: money, share, reputation, control, fairness, “not losing.” Finally classify the interests: **conflict** (zero-sum), **aligned** (pure coordination) or **mixed** (almost every real situation). Reverse question: **if this person is not chasing money, what are they chasing?**

**Step 5: Solve and stress-test.** Solving escalates through Stage 1.2 → 1.3 → 1.5 → 4.1: delete dominated strategies; find pure Nash equilibria; use backward induction if sequential; compute Bayesian best responses if there are types. Then — and this is where the method parts company with textbook exercises — **stress-test**: (a) put the assumptions the answer depends on into the assumption ledger of Stage 0.4 and mark the ones whose reversal flips the answer; (b) replace one player with a behavioral one (Stage 13.1, 13.2: a level-1 reasoner, a loss-averse player, a fairness-minded one) and see whether the equilibrium moves; (c) ask which lever could rewrite the game (Stage 5.1: repetition, commitment, menus, reserve prices, changing the players).

<figure><svg viewBox="0 0 640 206" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><defs><marker id="arrowFSMen" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--orange)"/></marker></defs><text x="320" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The five-step method: a pipeline, plus a loop back to whichever step was wrong</text><rect x="14" y="64" width="108" height="56" rx="8" fill="var(--orange-soft)" stroke="var(--orange-line)"/><text x="68" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="var(--orange-ink)">① Players</text><text x="68" y="104" text-anchor="middle" font-size="10" fill="var(--muted)">Who really chooses?</text><rect x="140" y="64" width="108" height="56" rx="8" fill="var(--surface-2)" stroke="var(--line)"/><text x="194" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">② Actions, timing</text><text x="194" y="104" text-anchor="middle" font-size="10" fill="var(--muted)">Options, order, reversible?</text><rect x="266" y="64" width="108" height="56" rx="8" fill="var(--surface-2)" stroke="var(--line)"/><text x="320" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">③ Information</text><text x="320" y="104" text-anchor="middle" font-size="10" fill="var(--muted)">Who knows what, when?</text><rect x="392" y="64" width="108" height="56" rx="8" fill="var(--surface-2)" stroke="var(--line)"/><text x="446" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">④ Payoffs</text><text x="446" y="104" text-anchor="middle" font-size="10" fill="var(--muted)">Rank first, then source</text><rect x="518" y="64" width="108" height="56" rx="8" fill="var(--blue-soft)" stroke="var(--blue)"/><text x="572" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="var(--blue)">⑤ Solve + stress-test</text><text x="572" y="104" text-anchor="middle" font-size="10" fill="var(--muted)">Which assumption holds it up?</text><path d="M122 92 L136 92" stroke="var(--orange)" stroke-width="2" marker-end="url(#arrowFSMen)"/><path d="M248 92 L262 92" stroke="var(--orange)" stroke-width="2" marker-end="url(#arrowFSMen)"/><path d="M374 92 L388 92" stroke="var(--orange)" stroke-width="2" marker-end="url(#arrowFSMen)"/><path d="M500 92 L514 92" stroke="var(--orange)" stroke-width="2" marker-end="url(#arrowFSMen)"/><path d="M572 120 L572 168 L68 168 L68 128" fill="none" stroke="var(--blue)" stroke-width="1.8" stroke-dasharray="6 4" marker-end="url(#arrowFSMen)"/><text x="320" y="190" text-anchor="middle" font-size="10.5" fill="var(--blue)">A stress test flipped the answer → go back to the step that holds the assumption (ledger, Stage 0.4)</text></svg><figcaption>The five steps form a pipeline, but not a one-way street: every “answer flip” in step ⑤ points back to an assumption made in an earlier step.</figcaption></figure>

### ② Case A (competitive): the rival's free tier — all five steps in full

**The situation.** You sell a SaaS tool for small teams: roughly 1,000 paying customers at 200 yuan a month. Monday morning your largest rival announces “basic tier free forever.” Your co-founder says: match it, today.

**Step 1: Players.** You, the rival, customers, investors. Customers choose (stay or switch) but do not scheme about your reaction — model them as Nature: the switching probability is a parameter driven by switching cost. Investors do not play this week's game, but they set the **time horizon of your payoffs** (see the stress test). So the core game is two-player: you and the rival. Reverse question: who is missing? If you depend on a distribution platform, it is a player and might use the war to change its take rate. Assume not, here.

**Step 2: Actions and timing.** Your options: **Match** (launch your own free tier), **Hold** (keep pricing), **Differentiate** (reposition the paid product around something a free tier cannot reach — compliance and audit, say). The rival's: **Keep** the free tier, **Roll back** (quietly add limits in a few months), **Escalate** (free plus subsidized marketing). Timing: the rival has already moved — but is it reversible? “Free forever” is on their homepage; rolling it back costs reputation, so the move is close to a **commitment** (Stage 2.3). Your move is observable and also nearly irreversible: the loss aversion of Stage 8.2 means users react violently to losing something free.

**Step 3: Information.** Does the rival know your unit costs? Probably not — they do not know your gross margin could fund a year of price war. Do you know their runway? No; that is the rival's **type**: “well funded and clearing the field” or “short on cash, pumping user numbers before a raise.” The hazard is the curse of knowledge: you know you can survive, so you assume the rival knows it too. **They don't** — so their expectation of your reaction may be wrong. Into the ledger.

**Step 4: Payoffs.** Ordinal first. For you: best is “rival rolls back, I never matched”; worst is “I match, rival escalates.” For the rival: best is “you hold, they escalate”; worst is likewise mutual escalation. High switching costs (data migration, team habits) make Hold less painful; low ones make it brutal. The table uses a profit index from −2 to 4 (roughly the change in gross profit over 12 months, in units of about a million yuan); the first number is yours:

<table class="pm"><tr><th></th><th>Rival: Keep free</th><th>Rival: Roll back</th><th>Rival: Escalate</th></tr><tr><th>You: Match</th><td>−1, −1</td><td>3, 0</td><td>−2, −2</td></tr><tr><th>You: Hold</th><td>0, 3</td><td>2, 2</td><td>−1, 4</td></tr><tr><th>You: Differentiate</th><td class="hl">3, 3</td><td>4, 2</td><td>2, 1</td></tr></table>

**Step 5: Solve.** Dominated strategies first (Stage 1.2). Differentiate against Match: 3 > −1, 4 > 3, 2 > −2 — better whatever the rival does. Against Hold: 3 > 0, 4 > 2, 2 > −1 — better again. **Differentiate is strictly dominant.** Delete the other two rows and the rival, in the Differentiate row, compares 3, 2, 1: its best response is Keep. The unique pure Nash equilibrium is (Differentiate, Keep) = (3, 3).

Now the interesting part. **Suppose you never thought of Differentiate** — the intuitive 2×2 (Match / Hold × Keep / Roll back). The four cells are (−1, −1), (3, 0), (0, 3), (2, 2). Your best response to Keep is Hold (0 > −1); to Roll back it is Match (3 > 2). The rival's best response to Match is Roll back (0 > −1); to Hold it is Keep (3 > 2). Two pure equilibria: (Match, Roll back) and (Hold, Keep). That is **chicken** (Stage 2.3), not a prisoner's dilemma: neither side wants to yield, but a head-on collision is worst for both. In chicken, whoever moves first and irreversibly wins — and **the rival has already thrown the steering wheel out the window.** Solve it sequentially: the rival has played Keep; your best response is to yield (0 > −1). Intuition says “match immediately”; the model says that in this 2×2, matching is driving into a collision with a rival who has committed not to swerve, and you end at (−1, −1). The third option is the way out.

**Stress tests.** Three:

- **The rival is a level-1 reasoner, not a Nash player** (Stage 9.3): it assumes you randomize uniformly over your three options and computes expected payoffs. Keep = (−1 + 3 + 3)/3 ≈ 1.67; Roll back = (0 + 2 + 2)/3 ≈ 1.33; Escalate = (−2 + 4 + 1)/3 = 1. It still keeps. **Answer unchanged.**
- **Customers are loss-averse about losing the free tier**: rolling back gets more expensive for the rival — subtract 1 from its payoff in every Roll back cell (0 → −1, 2 → 1, 2 → 1). The equilibrium does not move, but the hope that “they'll roll it back on their own” weakens. **Answer unchanged; the reason for waiting changes** — you wait to see whether they escalate, not whether they retreat.
- **Your investors have a short horizon**: differentiation takes two quarters to show up. If your investors only look at next round's monthly growth, Differentiate's payoffs must be discounted — say halved, to (1.5, 2, 1). Now in the Roll back column, Match's 3 beats Differentiate's 2, so **Differentiate is no longer strictly dominant**. Re-solve: (Differentiate, Keep) is still an equilibrium, but (Match, Roll back) = (3, 0) has become one too — the rival's best response to Match is Roll back (0 > −1 > −2) and your best response to Roll back is Match. The chicken game is back. The answer half-flips on the assumption “investor horizon.” Into the ledger, marked red.

**Conclusion.** The decision moves from “match immediately” to “**differentiate, and wait one quarter to see whether the rival escalates**” — and, in parallel, align time horizons with your investors, because the model says the real weakness is not on the rival's side but in your own capital structure. That is what the method produces: not just an action, but one assumption you must verify right now.

### ③ Case B (cooperative): the co-founder role dispute — it is not a prisoner's dilemma

**The situation.** Two co-founders, A and B, 50/50. The company is pivoting from a tool to a platform, and someone has to hold final say on product direction. Each believes they are the right person. Three conversations have gone nowhere and the team is starting to pick sides.

**Step 1: Players.** A, B, and the board (two investor representatives). Employees vote with their feet, but treat them as environment: the longer the deadlock, the more leave, and that shows up in the payoffs.

**Step 2: Actions and timing.** Each founder can **Claim** (insist on holding the decision) or **Defer**; either can also **Escalate** (to the board) or **bring in a mediator**. The decisive timing fact: **this is a repeated game** — the two make decisions together every week, and dozens of similar disputes lie ahead. Stage 3.1 says repetition changes everything.

**Step 3: Information.** Each has private beliefs about who contributes more. Stage 8.4 is the warning: people overestimate their own contribution — ask a couple what share of the housework each does and the percentages add to well over 100%. Neither founder is lying; each honestly believes they should decide.

**Step 4: Payoffs.** Control, equity, fairness. Ordinal first. For A: best is “A decides, B accepts”; second is “B decides, A accepts” (the company moves forward, just not on A's plan); third is “both defer” (nobody decides, a committee does); worst is “both claim” (deadlock, the team bleeds). B is symmetric. In utilities from 0 to 4:

<table class="pm"><tr><th></th><th>B: Defer</th><th>B: Claim</th></tr><tr><th>A: Claim</th><td class="hl">4, 3</td><td>0, 0</td></tr><tr><th>A: Defer</th><td>1, 1</td><td class="hl">3, 4</td></tr></table>

**Step 5: Solve.** This is not a prisoner's dilemma — nobody has a dominant strategy. Facing B Defer, A wants to Claim (4 > 1); facing B Claim, A wants to Defer (3 > 0). Two pure equilibria: (A claims, B defers) and (A defers, B claims). This is the **battle of the sexes** (Stage 2.2): a coordination game with a distributional edge. Both founders prefer *any* clear division of roles to deadlock; they disagree only about which one. In the mixed equilibrium each claims with probability 1/2 (making the other indifferent: 3p + 1(1 − p) = 4(1 − p) ⇒ p = 0.5), expected utility is only 2, and there is a **25% chance of landing in the (0, 0) deadlock** — which is the mathematical portrait of “three conversations that went nowhere.”

**Why does intuition call it a prisoner's dilemma?** Because Claim looks like Defect. But a dilemma requires defection to be dominant and the equilibrium inefficient; here Claim is not dominant and both equilibria are efficient. The problem is not “how do we get two people to cooperate” but “**how do we get two people onto the same equilibrium.**” The fix is completely different: a dilemma needs punishment; a coordination game needs a **focal point**. A third party — mediator or board — names a division of roles, and both founders have reason to accept, because once the other accepts, deferring is your best response. That is a mediator's entire economic function: not authority, but a focal point.

**The fairness constraint.** Now bring equity in. Suppose the decision right comes bundled with 10 extra points of equity (“the CEO should own more”). Use the Fehr–Schmidt model of Stage 9.1: the deferring founder's utility = 3 − α × (how much more the other gets). If role plus equity gives the other side 3 extra units, then at α = 1 the deferrer's utility is 0 — the same as deadlock; at α = 1.5 it is −1.5, **worse than deadlock**. Now (A claims, B defers) is no longer an equilibrium: B would rather stall. **A coordination game has been turned into a war of attrition by one bundled equity clause.** The method's output is a design recommendation: **unbundle** “who decides” from “who owns more,” so the roles question returns to being a coordination game; leave equity differentiation to the vesting schedules and milestones of Stage 10.5.

**Stress tests.** (a) **Present bias** (Stage 8.5): the classic coordination fix is rotation — “you decide this one, I decide the next.” A present-biased founder with β = 0.7 discounts “the next one” to 3 × 0.7 = 2.1, still above deadlock's 0, so rotation survives — but if the period is a year rather than a project, the discount deepens and the deal wobbles. **Shortening the rotation period is design for behavioral players.** (b) **Overconfidence** (Stage 8.4): if A believes her plan has an 80% chance of working and B's only 50%, deferring is worth to her not 3 but perhaps 1.5 — close to deadlock. Overconfidence **raises the opportunity cost of deferring**. The fix is to make beliefs testable: a two-week experiment on a small slice (Stage 16.4), letting data replace each founder's estimate.

### ④ The field guide: matching your model to the course's game types and levers

Once the model exists, **recognize the structure**. Every game type in this course comes with one diagnostic question and one canonical lever (the prisoner's dilemma is Stage 2.1; coordination, chicken, stag hunt and bargaining are Stages 2.2–2.5; signaling, screening and principal–agent are Stages 4.2–4.5; the rest live in Stages 6, 7, 10.2 and 12). This table is your field guide; Stage 16.6 expands it:

<table class="pm"><tr><th>Structure</th><th>Diagnostic question</th><th>Canonical lever</th></tr><tr><th>Prisoner's dilemma</th><td>Does each side's best move add up to something worse for both?</td><td>Repetition, commitment, enforcement, rewriting payoffs</td></tr><tr><th>Coordination / battle of the sexes</th><td>Both want to align, but disagree on where?</td><td>Focal point, first move, mediator</td></tr><tr><th>Chicken</th><td>Neither wants to yield, but mutual hardness is worst?</td><td>Credible commitment, irreversibility, first move</td></tr><tr><th>Stag hunt</th><td>Both prefer the same outcome but fear the other won't show up?</td><td>Assurance, communication, reducing risk</td></tr><tr><th>Bargaining</th><td>Splitting a pie, where deadlock costs both?</td><td>Outside options, patience, first offer</td></tr><tr><th>Signaling</th><td>The informed side wants to prove itself, and the cost separates good from bad?</td><td>Costly signals, single crossing</td></tr><tr><th>Screening</th><td>The uninformed side wants the other to reveal its type?</td><td>Menus, self-selection</td></tr><tr><th>Principal–agent</th><td>I can't see their effort, only the outcome?</td><td>Incentive contracts, informativeness principle</td></tr><tr><th>Auction</th><td>One seller, many buyers, private valuations?</td><td>Format, reserve price, information disclosure</td></tr><tr><th>Matching</th><td>Two sides choosing each other, and money can't or shouldn't clear it?</td><td>Deferred acceptance, thickness, congestion control</td></tr><tr><th>Public good / commons</th><td>Everyone benefits, everyone wants to free-ride?</td><td>Boundaries, monitoring, graduated sanctions</td></tr><tr><th>Contest / rent-seeking</th><td>Fixed prize, effort is wasted?</td><td>Limit entrants, restructure the prize</td></tr></table>

How to use it: take the Step 4 payoff table and ask the diagnostic questions row by row; the first “yes” is your structure, and the lever column is Step 5's default answer. Case A's intuitive version is chicken, whose lever is commitment — the rival used it first. Case B is coordination, whose lever is a focal point. **Misreading the structure costs more than miscalculating the numbers**: treating a coordination game as a prisoner's dilemma and reaching for punishment turns a disagreement one meeting could settle into a feud.

### ⑤ Common modeling errors, and the critic who says reality is too messy to model

Six accidents, each attached to one of the five steps:

1. **Missing players.** Most often the complementor or the regulator. A hardware company treated its accessory makers as supply-chain environment until they launched their own brand. The value net of Stage 11.5 is a checklist against this.
2. **Wrong payoffs.** You assume they want money; they want face, control, or “not to be embarrassed in front of the board.” The chain-store paradox of Stage 3.3 shows how reputation can make an “irrational” price war perfectly rational.
3. **Wrong information.** Assuming they know what you know (the curse of knowledge) — or the reverse. In Case A the rival's ignorance of your margin changed its expectation of your reaction.
4. **Wrong timing.** Treating a sequential game as simultaneous: in Case A the rival has already moved, and only one of the 2×2's equilibria survives. The mirror error is imagining a first-mover advantage you do not have.
5. **Solving too early.** Computing Nash before the information structure is set yields the equilibrium of a game that does not exist.
6. **Over-modeling.** A 5×5 matrix with 20 cells guessed. The rule: **a 2×2 you believe beats a 5×5 you don't** (Stage 16.5 expands).

Now the strongest version of the objection. Real decisions, the critic says, involve dozens of players, hundreds of options, payoffs nobody knows and information that changes daily; squeezing that into a table is self-deception. The Hayekian version (Stage 13.3) goes further: the knowledge that matters most is dispersed and tacit and fits in no cell. The critic is right — *if* the model's purpose is to **compute** an answer. But the method's purpose is **thinking**. The value of a 2×2 is not that it outputs (3, 3); it is that it forces you to say “I am assuming the rival does not know my margin,” at which point you notice the assumption can be checked. A model's output is very often an assumption you must go verify — Case A's “investor horizon,” Case B's “are equity and the decision right bundled?” **Modeling is the process of making tacit assumptions explicit.** Hayek objected to replacing markets with models, not to using a model to organize your own thinking. As for “too messy”: mess is the cost of *not* modeling — in the mess, intuition quietly picks a model for you (usually “they think like me”) and does not tell you.

### ⑥ The 30-minute protocol: a one-page template, the demo, and how to use an AI assistant

The template to copy onto a whiteboard. The budget totals 30 minutes; running over is itself a signal of over-modeling:

<table class="pm"><tr><th>Field</th><th>Time</th><th>Prompt</th></tr><tr><th>Players</th><td>3 min</td><td>2–4 people who calculate; who is Nature, who is environment; missing a complementor / regulator / algorithm?</td></tr><tr><th>Actions & timing</th><td>4 min</td><td>2–3 options each; who moves first; observable, reversible; one-shot or repeated?</td></tr><tr><th>Information</th><td>4 min</td><td>Their type; the signals I can see; do they know what I know?</td></tr><tr><th>Payoffs</th><td>6 min</td><td>Rank best to worst per player; money / reputation / control / fairness / reference point; conflict, aligned or mixed?</td></tr><tr><th>Solve</th><td>5 min</td><td>Delete dominated → pure Nash → backward induction → Bayesian; which field-guide row?</td></tr><tr><th>Levers</th><td>3 min</td><td>Repetition / commitment / menus / focal point / new players — which one can I actually pull?</td></tr><tr><th>Assumption ledger</th><td>3 min</td><td>The 3 assumptions the answer rests on; which one flips it; how to test each?</td></tr><tr><th>What would change my mind</th><td>2 min</td><td>One observable event (rival escalates, churn above 5%, investors refuse to extend the horizon)</td></tr></table>

Three companion tools. **This lesson's demo** (the situation modeler) turns the template into a wizard: enter players and actions, toggle timing and types, edit the matrix, solve and stress-test, export a one-page model. It computes for real up to 3×3; beyond that, back to the 2×2 you believe. **Stage 16.2** teaches best responses, game trees and mixed strategies by hand — ten minutes with pen and paper. **Stage 16.4** turns every line of the assumption ledger into a testable proposition.

**The AI-era version.** Using a large language model to **draft** the model is efficient: it is good at Steps 1 and 2 — listing players and options, reminding you about the regulator. It is bad at Steps 3 and 4 — it does not know your rival's runway or whether your co-founder cares more about face or equity, and, as Stage 19.4 warned, its confident numbers will anchor you. So: let the AI draft players and actions; fill in information and payoffs yourself; then use the AI as a **red team** (“which player am I missing?”, “which assumption is most suspicious?”) and re-solve with the demo or on paper. Stage 19.6 takes up what happens when the rival is also modeling with an AI: the Information row itself becomes a new game.

One closing reminder: the method is not investment or legal advice; it is a **discipline of thought**. The decision after five steps may be the one intuition offered — but you will know why it is right, which three assumptions hold it up, and what you would have to see to change your mind. Intuition gives you none of the three.
`,

  demo: "situation-modeler",

  analogy: `
Picture an emergency-room physician. A patient is wheeled in, pale, clutching his abdomen. Intuition says appendicitis — get him to surgery. But the ER runs on a **triage checklist**: vitals, history, medications, allergies, imaging. The checklist looks slow — an experienced doctor “sees” the first four items at a glance. Its value is not in the 90% of patients she reads correctly on sight but in the 10% who “look like appendicitis but are actually an ectopic pregnancy.” The checklist does not diagnose for her; it guarantees that before she diagnoses, she has asked the few questions intuition skips.

The five-step method is the triage checklist for strategic decisions. “The rival went free” is wheeled in and intuition says match. The checklist says: who is playing (players)? They already moved — can they undo it (timing)? Do they know you can outlast them (information)? Is it share you want, or margin (payoffs)? Compute it, then again with an impulsive rival in the other seat (stress test). You may still match — but more often you will find that this “appendicitis” is a game of chicken in which someone has already committed, and that you hold a third option nobody mentioned.

A good doctor is not one who skips the checklist, but one who runs it fast and knows which item is most likely to be the problem this time. Thirty minutes, one page, one better question.
`,

  misconceptions: [
    "**“Modeling means filling payoffs into a matrix and computing the equilibrium.”** — Filling the matrix is Step 4 and computing is the first half of Step 5. Before that, players, timing and information decide what the matrix looks like, whether a matrix is even the right object (sequential games need a tree), and whose payoff a number in a cell actually is. In Case A, leaving out the action “differentiate” turns the same numbers into the opposite conclusion. **Solving is the step least likely to go wrong; the four before it are where the accidents happen.**",
    "**“Payoffs have to be money, or you can't compute anything.”** — Solving for pure-strategy equilibria only needs an ordinal ranking: each player orders outcomes from best to worst, and that is enough. Cardinal numbers are needed only for mixed strategies or expected values. And real payoffs are frequently not money: control and fairness in Case B, reputation in Stage 3.3, the sting of “losing the free tier” in Stage 8.2 — each can move the equilibrium. Assuming money is the whole payoff is the commonest Step-4 accident.",
    "**“The rival already moved, so they have first-mover advantage and I just have to accept it.”** — Moving first is an advantage only when the move is irreversible (Stage 2.3). That is exactly what Step 2 asks: can they take it back? “Free forever” on the homepage is close to a commitment; a discount floated in one email is not. And first-mover advantage exists only in chicken-like structures; in a stag hunt or a coordination game, the first mover is supplying a focal point that helps both sides.",
    "**“The method is too slow — real decisions don't have time for five steps.”** — The template's budget is 30 minutes, most of it spent where intuition would spend it anyway (thinking of options, guessing what the other side does). The method's extra cost is a handful of reverse questions: who isn't a player, can they undo it, do they know what I know, is it money they want. What it saves is the most expensive kind of mistake — playing a 2×2 by gut when the real game has a third option. The ER does not skip triage because it is busy.",
    "**“A stress test flipped my answer, so the model is useless.”** — The opposite: a flip means you have found the assumption the answer depends on, which is the whole point of the assumption ledger (Stage 0.4). In Case A, flipping “investor horizon” changes the decision — so now you know what to verify first. A model that passes every stress test is the one to be suspicious of; it may simply never have been attacked properly. The method's output is often not a decision but an assumption you must go test.",
  ],

  quiz: [
    {
      q: "In Case A's 3×3 game, what is “Differentiate” for you?",
      options: [
        "A best response to “Keep free,” but not to “Roll back”",
        "A strictly dominant strategy: better than Match and Hold whatever the rival does",
        "One component of a mixed-strategy equilibrium",
        "Optimal only in the sequential version of the game",
      ],
      answer: 1,
      explain: "Compare column by column: against Keep, 3 > 0 > −1; against Roll back, 4 > 3 > 2; against Escalate, 2 > −1 > −2. **Differentiate is the maximum in every column**, so it is strictly dominant. Delete the other two rows and the rival's best response in the remaining row is Keep; the unique equilibrium is (3, 3).",
    },
    {
      q: "Reduce Case A to the intuitive 2×2 (Match / Hold × Keep / Roll back, payoffs (−1,−1), (3,0), (0,3), (2,2)). What structure is it, and why does that change the decision?",
      options: [
        "A prisoner's dilemma: Match is dominant and the equilibrium is inefficient",
        "A stag hunt: both want to match but fear the other won't",
        "Chicken: two equilibria, and the rival moved first and irreversibly, so you are pushed to yield",
        "A zero-sum game: one side's gain is the other's loss",
      ],
      answer: 2,
      explain: "Nobody has a dominant strategy (you Hold against Keep, Match against Roll back), the two pure equilibria sit on the off-diagonal, and mutual hardness (−1, −1) is worst for both — **chicken**. The rival's “free forever” on the homepage is close to an irreversible commitment, and sequential solving pushes you to Hold (0 > −1). “Match immediately” is driving into the collision.",
    },
    {
      q: "In Case B's mixed equilibrium each founder claims with probability 1/2. What is the chance of the (0, 0) deadlock, and what does it tell you?",
      options: [
        "50% — the dispute is almost bound to fail",
        "0% — mixed strategies guarantee coordination",
        "12.5% — deadlock is a rare event",
        "25% — without a focal point one dispute in four locks up, and a mediator's job is to supply the focal point",
      ],
      answer: 3,
      explain: "Independent claims at 0.5 each give 0.5 × 0.5 = **25%** for simultaneous claims. Expected utility is only 2, below the 3 or 4 of either pure equilibrium. This is a coordination game, not a prisoner's dilemma: the fix is not punishment but a third party naming a division — once the other accepts it, deferring is your best response.",
    },
    {
      q: "Which of the following is the modeling error that “Step 3: Information” is specifically designed to catch?",
      options: [
        "Treating the rival's “free forever” as a trial balloon that can be withdrawn at any time",
        "Assuming the rival knows your margin can fund a year of price war (the curse of knowledge)",
        "Forgetting that the accessory maker is a player who reacts",
        "Using a 5×5 matrix with 20 guessed cells",
      ],
      answer: 1,
      explain: "Step 3's reverse question is “do they know what I know?” You know your own costs and assume the rival does too — the **curse of knowledge**, an error in the information structure. A is a timing (reversibility) error, C is a missing player, D is over-modeling.",
    },
    {
      q: "What division of labor does the lesson recommend when using a large language model in the five-step method?",
      options: [
        "Let the AI produce the equilibrium and the decision; humans execute",
        "Use the AI only to write up the document, not to model",
        "Let the AI draft the player and action lists and red-team the model; fill in information and payoffs yourself, then re-solve",
        "Let the AI estimate the rival's payoff numbers, since it is more objective",
      ],
      answer: 2,
      explain: "The AI is good at listing players and options (Steps 1–2) and at red-team questions like “who am I missing?”; it does not know the rival's runway or what your co-founder really cares about (Steps 3–4), and its confident numbers anchor you (Stage 19.4). So **draft and red-team with the AI, fill in information and payoffs yourself, then re-solve.**",
    },
  ],

  further: [
    { label: "Avinash Dixit & Barry Nalebuff, The Art of Strategy (2008) — the classic popular treatment of game theory as a decision checklist", url: "https://wwnorton.com/books/9780393337174" },
    { label: "Thomas Schelling, The Strategy of Conflict (1960) — the original on commitment, focal points and whether moving first helps", url: "https://www.hup.harvard.edu/books/9780674840317" },
    { label: "Fehr & Schmidt (1999), “A Theory of Fairness, Competition, and Cooperation”, QJE — the inequity-aversion model used in Case B", url: "https://academic.oup.com/qje/article/114/3/817/1848113" },
    { label: "Stanford Encyclopedia of Philosophy: Game Theory — a rigorous survey of the game structures in the field guide", url: "https://plato.stanford.edu/entries/game-theory/" },
    { label: "Brandenburger & Nalebuff, Co-opetition (1996) — the value net: a player checklist that never forgets the complementor", url: "https://www.penguinrandomhouse.com/books/23384/co-opetition-by-adam-m-brandenburger-and-barry-j-nalebuff/" },
  ],
};
