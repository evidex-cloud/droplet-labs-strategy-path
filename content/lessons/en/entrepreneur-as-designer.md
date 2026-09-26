---
id: entrepreneur-as-designer
prereqs: three-lenses, hayek-critique, behavioral-mechanism-design, strategy-frameworks
demo: venture-game-designer
---

# The Entrepreneur as Game Designer: A First-Principles Synthesis of the Three Lenses

## @hook
Thirteen stages in, you can do three things: recognize which game you are in, rewrite its rules so the equilibrium lands where you want, and predict where real people will deviate from the rational script. This lesson twists those three skills into one job description. **An entrepreneur does not merely play the game the market hands her — she designs games for customers, employees, suppliers, investors and rivals to play, and she chooses which game to enter.** Game theory supplies structure, mechanism design supplies levers, behavioral economics supplies corrections: three lenses, one job. We turn the job into an eight-step design loop, run a B2B marketplace for freelance designers through all eight steps, hold Uber, Airbnb, Stripe, Costco, Tesla, AI APIs and Bitcoin up to the same light, and then say honestly what the lenses cannot do — and where the ethical line sits when you design games for people.

## @intuition
Go back to the metaphor of [[three-lenses|Stage 0.2]]: three pairs of glasses. Game theory sees **structure** (what game you are in, where its equilibrium sits). Mechanism design sees **levers** (which rule to change so the equilibrium moves). Behavioral economics sees **corrections** (where real people deviate, which rules survive them). Back then it was a slogan; after thirteen stages it can become a job description.

Take an ordinary founding decision: a platform matching freelance designers with small-business clients. That one sentence hides at least six games:

- **Client and designer**: after the first job they can swap phone numbers and route around your 15% fee. Every pair wants to leak; if enough do, the platform dies.
- **You and the designer**: you cannot see her real skill (the lemons market of [[signaling-lemons|Stage 4.2]]).
- **You and the client**: he cannot see her skill either, nor how strict your vetting is — he has to trust you first.
- **You and your staff**: you cannot fully observe how hard sales works (the moral hazard of [[moral-hazard|Stage 4.5]]).
- **You and your investors**: you know the company better than they do; they bet on your judgment ([[startup-equity|Stage 10.5]]).
- **You and your rivals**: if Upwork or Fiverr notices the niche, is a subsidy war just another prisoner's dilemma ([[prisoners-dilemma|Stage 2.1]])?

If you merely **play** these games — default rules, moves by feel — you are pulled in six directions and most likely die in the first: off-platform deals hollow you out. Recast yourself as **the designer of all six** and everything changes. You can make leaking unprofitable (escrow, arbitration, a fee that drops to 10% after ten jobs); make designers reveal their skill (portfolio review plus a tiered menu, [[screening|Stage 4.3]]); make a client's first job nearly riskless (a guaranteed refund); tie sales bonuses to signals you can observe ([[optimal-contracts|Stage 10.1]]). You did not play six games better. You **swapped in six different games**.

That is this lesson's claim, and it is where the course's third spine sentence — “rules can be designed in reverse” — lands on the founder. Restate all four, because you now hold far more tools than in [[interdependence|Stage 0]]:

1. **Any situation can be written as a game** — and you now know which players to write down (complementors, your own future self: [[strategy-frameworks|Stage 11.5]], [[present-bias|Stage 8.5]]) and which information structure ([[bayesian-games|Stage 4.1]]).
2. **Equilibrium is a self-consistent expectation** — and you now know real people rarely get there in one step ([[does-anyone-play-nash|Stage 13.1]]); equilibrium is a destination, sometimes only a direction.
3. **Rules can be designed in reverse** — and you now know a design leans on assumed distributions ([[hayek-critique|Stage 13.3]]), so prefer robust rules.
4. **Real people deviate systematically** — and you now know deviation is both lever and forbidden zone ([[nudges|Stage 9.4]], [[behavioral-mechanism-design|Stage 13.2]]), and that not every deviation replicates ([[replication-limits|Stage 9.5]]).

The lesson also says clearly **what the three lenses cannot do**: choose your market (discovery), size your bet (judgment under uncertainty), or predict what people will want tomorrow (the knowledge problem). They tell you how to **reason cleanly about whatever you find** — and judgment wearing glasses beats the naked eye.

**In this lesson we break it into six pieces:**

- **① The claim: an entrepreneur does not just play games, she designs them — three lenses, one job**
- **② The entrepreneur in the theories: Kirzner, Schumpeter, Knight, Hayek and the overconfident founder**
- **③ The design loop: eight steps, run end to end on a B2B marketplace for freelance designers**
- **④ Case sketches: Uber, Airbnb, Stripe, Costco, Tesla, AI APIs and Bitcoin**
- **⑤ The ethics of designing games for people: three questions, one repeated game, one outer game**
- **⑥ Where the glasses cannot see: discovery, judgment, the knowledge problem and the AI-era designer**

## @mechanics
### ① The claim: an entrepreneur does not just play games, she designs them — three lenses, one job

Most participants in a market economy are **players**: given the rules and everyone else's strategies, they pick a best response — consumers buy at the posted price, employees choose effort under the posted pay scheme, bidders bid under the posted rules.

The entrepreneur is different; she does three things players do not:

- **She chooses the game**: which market, against whom, when. [[entry-deterrence|Stage 11.2]] and [[strategy-frameworks|Stage 11.5]] treat this as analysis; here it is a choice.
- **She builds games**: a price menu for customers ([[price-discrimination|Stage 11.3]]), an incentive contract for employees ([[optimal-contracts|Stage 10.1]]), a supply contract ([[incomplete-contracts|Stage 10.3]]), a cap table ([[startup-equity|Stage 10.5]]), a two-sided marketplace ([[platforms-as-designers|Stage 7.5]]). Each is a mechanism.
- **She changes games**: when existing rules work against her, she changes the rules — lobbying regulators, inventing a category, making a rival's advantage irrelevant (Schumpeter's “creative destruction”).

The three lenses divide this job cleanly, and **in a fixed order**:

<table class="pm"><tr><th>Lens</th><th>Question it asks</th><th>What it delivers</th></tr><tr><th>Game theory (structure)</th><td>What game am I in? Where is the equilibrium?</td><td>A map of players, strategies, information, payoffs, timing (Stages 1–4, 11)</td></tr><tr><th>Mechanism design (levers)</th><td>Given self-interest, which rules move the equilibrium where I want it?</td><td>Commitments, information, incentives, rules, defaults (Stages 5–7, 10)</td></tr><tr><th>Behavioral economics (correction)</th><td>Where will real people deviate? Which rules survive them?</td><td>A list of where real people will break the design (Stages 8–9, 13.1–13.2)</td></tr></table>

Why is the order fixed? **Without structure there are no levers**: if you do not know you are in a prisoner's dilemma, you will not think to build a commitment; if you do not know you face a signaling game, you will not think to demand costly proof. **Levers without correction snap**: a mechanism that is incentive-compatible on paper but that real people misunderstand, resent, or discount into irrelevance is a panel of buttons nobody presses ([[behavioral-mechanism-design|Stage 13.2]]). And **correction without structure is confetti**: knowing “people are loss-averse” without knowing which equilibrium it shifts gets you a line of marketing copy, not a design.

A numerical example shows the layers stacking. After a first job, a designer can take the client private and dodge the fee. A job is 1,000; the fee is 15% = 150.

- **Structure**: one-shot or repeated? If the designer gets 8 jobs a year through you at 850 net each, staying is worth \(V \approx 6{,}800\) a year; leaking one job saves 150. By the arithmetic of [[folk-theorem|Stage 3.1]], she stays as long as the probability \(p\) of being caught satisfies \(p \times V > 150\) — that is, \(p > 150 / 6{,}800 \approx\) **2.2%**. **Conclusion: this is not an unsolvable prisoner's dilemma. It is a repeated game, solved as soon as the shadow of the future is heavy enough.**
- **Levers**: make the shadow heavier and the temptation smaller. Drop the fee to 10% after ten jobs (temptation falls from 150 to 100, and the more she does, the more she has to lose); escrow payments so a leaking client loses protection; make reputation non-portable ([[reputation-systems|Stage 17.1]]).
- **Correction**: real people do not compute \(p \times V\). She watches **whether others leak** (norms, [[reciprocity-trust|Stage 9.2]]), remembers **whether you backed her in the last dispute** (reciprocity), and is pulled along by the **progress bar** toward ten jobs (a reference point, [[prospect-theory|Stage 8.2]]). So make all three **visible**: publish “97% of this month's jobs completed on-platform,” make arbitration prominent, draw the bar.

Stack the three and you get not a cleverer way to play but **a game other people want to enter and do not want to leave** — which is what a product is.

### ② The entrepreneur in the theories: Kirzner, Schumpeter, Knight, Hayek and the overconfident founder

Economics uses “entrepreneur” in at least four ways, each mapping onto a blind spot of the three lenses. Here is the strongest version of each.

**Kirzner (Israel Kirzner, Competition and Entrepreneurship, 1973): the entrepreneur discovers the game.** Entrepreneurship is “alertness” — noticing a price gap, an unmet need, a misallocated resource nobody else has seen. All three lenses assume the game is already on the table; Kirzner reminds you that **putting it there is itself the scarce act**.

**Schumpeter (Joseph Schumpeter, The Theory of Economic Development, 1911/1934; Capitalism, Socialism and Democracy, 1942): the entrepreneur rewrites the industry's rules.** “Creative destruction” is not winning the existing game but voiding it — new products, processes, organizations, markets. Kodak did not lose the film game; the game disappeared. In [[institutions-equilibria|Stage 12.5]]'s language, institutions are equilibria and the entrepreneur is the shock that topples one.

**Knight (Frank Knight, Risk, Uncertainty and Profit, 1921): the entrepreneur bears risk when nobody knows the odds.** Risk (known odds, insurable) differs from uncertainty (unknown odds, uninsurable); profit rewards bearing the latter. Foss and Klein (Organizing Entrepreneurial Judgment, 2012) connect this to the firm: the entrepreneur's core capacity is **judgment** — allocating resources where no distribution exists — and the firm is judgment's vehicle. This lands a heavy blow on mechanism design: **Myerson's optimal auction needs the distribution of valuations** ([[optimal-auctions|Stage 6.3]]), while the games founders face have payoffs even the founder does not know.

**Hayek ([[hayek-critique|Stage 13.3]]): the entrepreneur creates the type space the designer assumes.** Mechanism design starts from given types — buyers' valuations uniform on [0, 100]. But who defined “buyer”? Before the iPhone, nobody had a valuation for “a touchscreen phone,” because that type space did not exist. The entrepreneur **brings the distribution into being**; only then does mechanism design have anything to compute. So in a founding context the Hayekian critique does not reject design; it **sequences** it: discovery first, design second.

Mechanism design has its own entrepreneur theory — the firm as a **nexus of contracts** (Alchian and Demsetz 1972, Jensen and Meckling 1976): equity, options, supply and employment contracts, each a mechanism for some principal–agent problem ([[optimal-contracts|Stage 10]]), with the entrepreneur as chief designer of the bundle. Behavioral economics' portrait is more awkward: **founders are systematically overconfident** ([[overconfidence|Stage 8.4]]). But Bernardo and Welch (2001) supply an elegant reversal: **overconfidence is costly for the individual and useful for the group**. Exploration produces information, information is a public good, rational agents free-ride on it ([[public-goods|Stage 12.1]]) — so a society of rational people under-explores. Overconfident founders are society's scouts; their failures inform everyone else. “Be more rational” may be right for the person and wrong for the society.

Together the four give this lesson an honest frame: **the three lenses handle the reasoning after discovery and inside judgment**.

### ③ The design loop: eight steps, run end to end on a B2B marketplace for freelance designers

Now turn the job description into a method — this course's method. [[five-step-modeling|Stage 16]] breaks it into tools; the [[capstone|Stage ∞.3]] capstone has you run it yourself.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><defs><marker id="arrEADen" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--muted)"/></marker><marker id="arrEADoEn" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--orange)"/></marker></defs><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The entrepreneur's design loop: eight steps, three lenses</text><text x="320" y="40" text-anchor="middle" font-size="10.5" fill="var(--muted)">blue = game theory · structure   teal = mechanism design · levers   green = behavioral economics · correction</text><g font-size="11.5" font-weight="700" fill="var(--ink)" text-anchor="middle" stroke-width="1.5"><rect x="20" y="62" width="135" height="58" rx="8" fill="var(--blue-soft)" stroke="var(--blue)"/><text x="87" y="84">① Players and payoffs</text><rect x="175" y="62" width="135" height="58" rx="8" fill="var(--blue-soft)" stroke="var(--blue)"/><text x="242" y="84">② Type each relationship</text><rect x="330" y="62" width="135" height="58" rx="8" fill="var(--blue-soft)" stroke="var(--blue)"/><text x="397" y="84">③ Find the equilibrium</text><rect x="485" y="62" width="135" height="58" rx="8" fill="var(--orange-soft)" stroke="var(--orange)"/><text x="552" y="84">④ Design levers</text><rect x="20" y="180" width="135" height="58" rx="8" fill="var(--green-soft)" stroke="var(--green)"/><text x="87" y="202">⑤ Behavioral check</text><rect x="175" y="180" width="135" height="58" rx="8" fill="var(--surface-2)" stroke="var(--orange)" stroke-dasharray="4 3"/><text x="242" y="202">⑥ Robustness</text><rect x="330" y="180" width="135" height="58" rx="8" fill="var(--green-soft)" stroke="var(--green)"/><text x="397" y="202">⑦ Test</text><rect x="485" y="180" width="135" height="58" rx="8" fill="var(--blue-soft)" stroke="var(--blue)"/><text x="552" y="202">⑧ Iterate</text></g><g font-size="10" fill="var(--muted)" text-anchor="middle"><text x="87" y="102">incl. complementors, future self</text><text x="242" y="102">PD / coordination / signaling…</text><text x="397" y="102">is it the one you want?</text><text x="552" y="102">commit · inform · pay · rule · default</text><text x="87" y="220">depth · experience · fairness · now · obvious</text><text x="242" y="220">unknown priors · collusion · Sybil · learning</text><text x="397" y="220">data instead of assumptions</text><text x="552" y="220">players learn, the game moves</text></g><g stroke="var(--muted)" stroke-width="1.5" fill="none" marker-end="url(#arrEADen)"><path d="M155 91 L173 91"/><path d="M310 91 L328 91"/><path d="M465 91 L483 91"/><path d="M155 209 L173 209"/><path d="M310 209 L328 209"/><path d="M465 209 L483 209"/><path d="M552 120 L552 150 L87 150 L87 176"/></g><path d="M552 238 L552 272 L10 272 L10 91 L16 91" fill="none" stroke="var(--orange)" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#arrEADoEn)"/><text x="320" y="292" text-anchor="middle" font-size="10.5" fill="var(--orange-ink)">Back to ①: players learn, the game changes, redraw the map (Stage 3.5)</text></svg><figcaption>The eight-step design loop. Blue steps are game theory (structure), teal is mechanism design (levers), green is behavioral economics (correction and testing); the dashed robustness box uses both the lever and the correction lens. The dashed teal return path is the point: players learn, so a design is never finished.</figcaption></figure>

Run the **B2B marketplace for freelance designers** through all eight. Setup: a 15% fee; small-business clients; freelance designers.

**Step 1: list players and payoffs.** Clients, designers, you, staff, investors, rivals (Upwork, Fiverr, local agencies), **complementors** (Figma-like tools, invoicing and tax services — [[strategy-frameworks|Stage 11.5]]'s value net says they are part of your game), and **users' future selves** ([[present-bias|Stage 8.5]]: will today's sign-up abandon her half-finished portfolio in three months?).

**Step 2: type each relationship.** Not every relationship is a prisoner's dilemma; four questions sort them (types from [[prisoners-dilemma|Stage 2]] and [[bayesian-games|Stage 4]]): repeated? private information? conflict? small numbers?

<table class="pm"><tr><th>Relationship</th><th>Repeated</th><th>Private info</th><th>Conflict</th><th>Game type</th></tr><tr><th>Client ↔ designer (going off-platform)</th><td>yes</td><td>no</td><td>with you</td><td>prisoner's dilemma (for the platform)</td></tr><tr><th>You ↔ designer (skill)</th><td>yes</td><td>hers</td><td>partly</td><td>signaling / screening</td></tr><tr><th>You ↔ client (trust)</th><td>yes</td><td>yours</td><td>partly</td><td>signaling (you send)</td></tr><tr><th>You ↔ staff (sales)</th><td>yes</td><td>effort</td><td>yes</td><td>principal–agent</td></tr><tr><th>You ↔ investors</th><td>yes</td><td>yours</td><td>partly</td><td>bargaining + signaling</td></tr><tr><th>You ↔ rivals</th><td>yes</td><td>no</td><td>yes</td><td>chicken (who subsidizes first)</td></tr><tr><th>Both sides ↔ platform (cold start)</th><td>—</td><td>—</td><td>no</td><td>coordination</td></tr></table>

**Step 3: find the equilibrium.** The cold start has two equilibria — “everyone comes” and “nobody comes” ([[stag-hunt-trust|Stage 2.4]]'s stag hunt) — and defaults to the second. Off-platform dealing settles on “everyone leaks” unless the shadow of the future is heavy. The subsidy war is chicken's “one side yields” — unless both commit not to.

**Step 4: design the levers.** Cold start: subsidize supply first ([[platform-competition|Stage 11.4]]'s two-sided pricing — make free the side that brings the other side) and guarantee the first 200 designers a minimum volume, rewriting the stag hunt's risk-dominant equilibrium. Off-platform dealing: escrow, a stepped fee, non-portable reputation. Skill: portfolio review plus a three-tier price menu so designers self-select ([[screening|Stage 4.3]]). Sales: bonus on the observable “first-job completion rate,” not “sign-ups” ([[optimal-contracts|Stage 10.1]]'s informativeness principle — otherwise sales farms sign-ups). Investors: vesting and milestone rounds ([[startup-equity|Stage 10.5]]).

**Step 5: behavioral check.** Run the five tests of [[behavioral-mechanism-design|Stage 13.2]]. **Depth** (can a designer grasp the stepped fee at a glance? three tiers, yes; seven, no). **Experience** (a first-time client does not know what escrow is — make it the default). **Fairness** (will 15% read as exploitation? publish what the fee pays for — [[fairness|Stage 9.1]]). **Present bias** (a small reward for finishing the portfolio within three days, because “later” means never — [[present-bias|Stage 8.5]]). **Obviousness** (the most important rule should be obviously dominant, not something users must reason their way to).

**Step 6: robustness.** You do not know the distribution of designers' prices ([[hayek-critique|Stage 13.3]]) — so use a percentage fee, not a fixed amount. Collusion: could designers coordinate to raise prices? With many, hard ([[collusion-cartels|Stage 3.4]]). Sybils: one person with five accounts writing five-star reviews ([[dao-sybil|Stage 18.4]]) — verify identity, allow only post-transaction reviews. Learning: designers will learn “first job on-platform, then private” — so the stepped fee must reward staying **from job two**.

**Step 7: test.** Do not guess whether the stepped fee works: randomize it across half of new designers and compare three-month retention and off-platform reports ([[experiments-ab|Stage 16.4]]).

**Step 8: iterate.** A year in, your best designers have their own client books and the platform is worth less to them — the game has moved. You need new levers (team features, enterprise clients, insurance), not complaints.

What the loop does is plain: **it turns “what should I do?” into “what game is this, where is its equilibrium, which rule do I change, how will real people break it, and how will I know?”** It hands you not answers but the right order of questions.

### ④ Case sketches: Uber, Airbnb, Stripe, Costco, Tesla, AI APIs and Bitcoin

**Uber: dispatch, surge, ratings and behavioral driver incentives.** Structurally it solved a two-sided coordination problem ([[platforms-as-designers|Stage 7.5]]); its levers were surge pricing to pull supply toward demand ([[dynamic-pricing|Stage 17.2]]) and two-way ratings to manufacture reputation ([[reputation-systems|Stage 17.1]]). On the correction side — as Noam Scheiber reported in The New York Times in 2017 — it steered drivers with behavioral levers: “you're X dollars from your goal” prompts, the next ride queued before the current one ends, badges and streaks ([[gig-incentives|Stage 17.4]]). **What was missed**: once drivers notice the nudging, the trust cost bites back in the repeated game ([[reputation|Stage 3.3]]); and the regulatory layer — are drivers employees? — nearly decides the business model on its own.

**Airbnb: trust engineering.** Structurally a lemons market: strangers handing homes to strangers. The levers were a stack of signals and guarantees: free professional photography for hosts from 2009 (a costly, verifiable signal), the host guarantee from 2011 (a commitment device), double-blind reviews from 2014 (killing the retaliation equilibrium, [[reputation-systems|Stage 17.1]]). **What was missed**: rating inflation collapsed the signal toward a pooling equilibrium ([[signaling-lemons|Stage 4.2]]), and the city-level regulatory game over short-term rentals ([[rent-seeking|Stage 12.4]]).

**Stripe: removing hold-up for developers.** Before 2010 a developer accepting payments signed separately with a bank, an acquirer and a gateway, each of which could raise its price once you depended on it — the hold-up problem of [[incomplete-contracts|Stage 10.3]]. Stripe's “seven lines of code” was not only convenience; it was a **commitment**: transparent pricing, no negotiation, leave whenever you like, so developers' specific investments were no longer hostages. **What was missed**: Stripe is now the layer everyone depends on, and its commitment stays credible only through its reputational asset ([[reputation|Stage 3.3]]).

**Costco: membership as commitment and screening.** The annual fee does three things at once. It **screens** (fee-payers are high-frequency, price-sensitive households willing to drive for savings — [[screening|Stage 4.3]]). It **commits**: membership fees supply most of operating income, so Costco can credibly promise razor-thin product margins ([[chicken-commitment|Stage 2.3]]'s steering wheel out the window). And it sets a **reference point**: having paid, you “lose” by not buying enough ([[prospect-theory|Stage 8.2]]). **What was missed**: screening out low-frequency shoppers may become a liability once e-commerce makes frequent shopping un-scarce.

**Tesla direct sales: changing the rules through regulatory entrepreneurship.** Dealer-franchise laws in most US states bar manufacturers from selling directly — an equilibrium built by decades of dealer rent-seeking ([[rent-seeking|Stage 12.4]]). Tesla declined to play; it lobbied, litigated and opened “galleries that do not sell cars” state by state, rewriting the rule itself. **What was missed**: changing rules is enormously expensive, and once changed, rivals can use them too — rules are public goods ([[public-goods|Stage 12.1]]).

**OpenAI and Anthropic API pricing: platform pricing under uncertainty.** Per-token pricing is multi-sided pricing ([[platform-competition|Stage 11.4]]) across developers, end users and compute suppliers. With demand unknown and cost curves shifting twice a year, simple linear pricing is the **robust** choice ([[hayek-critique|Stage 13.3]]'s Wilson doctrine: unknown priors, simple rules); [[compute-llm-auctions|Stage 19.3]] shows how compute auctions and LLM advertising complicate it. **What was missed**: end-user behavior ([[human-ai-behavior|Stage 19.4]]) and the regulatory game have no stable equilibrium yet.

**Bitcoin: Nakamoto as the purest game designer.** The 2008 white paper has no company, employees or support desk — only rules under which anonymous, mutually distrustful, self-interested miners maintain an honest ledger in equilibrium ([[consensus-as-game|Stage 18.1]]): goal = trustless consensus; rules = proof of work, longest chain, block reward. **What was missed**: mining-pool concentration (collusion in practice, [[case-cartels|Stage 15.6]]), user behavior (lost keys, buying tops and selling bottoms), the energy layer of the outer game — the purest designer left the correction lens at home.

The pattern: **every successful design is unusually strong through one lens, and its later trouble comes from what the other two missed.**

### ⑤ The ethics of designing games for people: three questions, one repeated game, one outer game

Behavioral economics hands the entrepreneur levers that move real people — defaults, reference points, progress bars, scarcity cues. **Where is the line between aligning incentives and exploiting biases?** [[nudges|Stage 9.4]] covered the critics of nudging, [[behavioral-mechanism-design|Stage 13.2]] the limits of designing for real people, [[ai-debias-hypernudge|Stage 19.5]] will ask where AI pushes the line. An operational test, in three questions:

1. **Informed endorsement**: if the player fully understood the rule's mechanism and purpose, would he still agree? Default retirement enrollment passes. Pre-ticked renewal with cancellation buried three menus deep fails.
2. **Welfare**: does the rule serve the player's welfare or only yours? Uber's “X dollars from your goal” passes if it helps a driver hit his own target, fails if it pushes him past hours he would have chosen.
3. **Reversibility**: once the player notices, can he exit cheaply? One-click cancellation passes. “Call us, weekday mornings only” fails.

Pass all three and you are aligning; fail one and you are exploiting. The line has a game-theoretic rationale, not just a moral one: **your relationship with users is a repeated game** ([[folk-theorem|Stage 3.1]]), and exploiting a bias is a one-shot strategy. A dark pattern adds 5% a year; the annual chance of exposure is 20%; exposure collapses trust and costs you 30% of users. Year-one expected return \(= 5\% - 0.2 \times 30\% =\) **−1%**, and every later year is worse, because users tell each other and regulators start watching. **In a repeated game the expected value of exploiting a bias is almost always negative** — unless you intend a one-shot business.

One layer out sits the **outer game of regulation** ([[rent-seeking|Stage 12.4]]). Every widely exploited bias eventually becomes law: the EU's dark-pattern bans, the FTC's click-to-cancel rule, auto-renewal reminder duties. Stopping before the law arrives is not only ethics but a first-mover advantage: **once the rule lands, early compliers have near-zero switching costs, while those who depended on the loophole must rebuild their business model.**

Last is the founder's own **reputation** ([[reputation|Stage 3.3]]). The entire design loop rests on one belief: that the games you design are fair to the people in them. That belief is a Kreps–Wilson (1982) type reputation; it makes your commitments credible and your levers effective, and lets employees and investors hand you residual control under incomplete contracts ([[incomplete-contracts|Stage 10.3]]). One publicly confirmed exploitation destroys the credibility of every lever at once. So ethics is not an appendix; it is **part of the Step 6 robustness check**: a design that fails the three questions is not robust in a repeated game.

### ⑥ Where the glasses cannot see: discovery, judgment, the knowledge problem and the AI-era designer

Close honestly. The three lenses give you the **discipline of reasoning**, not answers. Three things they cannot do:

- **Which market to enter.** That is Kirzner's discovery. But the glasses make you **see faster**: once you habitually ask “is there asymmetric information here, someone held up, a coordination failure nobody will move first on?”, you see markets where others see complaints.
- **How much to bet.** That is Knight's judgment. You fill in the matrix, and founders face games whose numbers nobody knows. The glasses turn judgment into **stated assumptions** ([[first-principles|Stage 0.4]]): “this works if designers average 8 jobs a year, detection runs above 2%, and 15% survives the fairness test” — then Step 7 verifies each.
- **What people will want tomorrow.** That is Hayek's knowledge problem ([[hayek-critique|Stage 13.3]]). The glasses help you **pick rules that do not depend on knowing the answer**: robust, simple, letting users bring the information in.

Those three are **where judgment lives**. The lenses do not replace it; they give it a shape that can be written down, tested and argued with.

Finally, the AI-era version ([[founder-strategy-ai|Stage 19.6]] develops it). When your competitors are pricing algorithms ([[ai-agents-players|Stage 19.1]]), your customers are price-comparing agents, and half your staff is automated, the entrepreneur becomes a **designer of games for mixed populations**: humans, who deviate, learn and resent unfairness; and algorithms, which feel no unfairness but enumerate your rules' loopholes to a depth no level-k reasoner reaches ([[mechanism-design-for-ai|Stage 19.2]]). The three lenses **generalize rather than expire**: game theory still gives structure (one more player type); mechanism design still gives levers (for algorithmic players, hold incentive compatibility to the dominant-strategy standard, because they really do compute — [[revelation-principle|Stage 5.2]]); behavioral economics still gives correction (now for human–machine behavior, [[human-ai-behavior|Stage 19.4]]). The three ethical questions need not change a word: a rule answerable to people is equally answerable to the algorithms acting for them.

**The entrepreneur's job has never changed: see a game nobody else sees, design rules others want to play by, bear risk whose odds nobody knows, and redesign before the players learn.** The three lenses only make that job teachable.

## @analogy
Imagine hosting a neighborhood board-game night. You can be a player: sit down, play by the rules, try to win. Or you can be **the one who designs the game** — and then the questions are entirely different.

Structure first (game theory). Friends or strangers? Friends can play trust-based cooperative games, because they meet again next week; strangers need games whose rules enforce themselves, or someone flips the table. Does anyone know the rules better than the rest? That is asymmetric information — level it, or make it part of the game.

Then levers (mechanism design). You want everyone to have fun and come back, so the rules must make “play seriously” each person's best response: eliminated players do not sit idle (a participation constraint), cheaters are not invited next time (the shadow of the future), the prize is not so big that cheating tempts (push \(T\) down).

Then corrections (behavioral economics). One page of rules (depth), a beginners' round for first-timers (experience), prizes that do not look rigged (fairness), a sign-up deadline of tomorrow rather than next month (present bias).

Finally, ask yourself: if the guests fully understood why you designed it this way, would they still come? If yes, you are a good host. If no, you are merely a calculating one — and a game night is a repeated game; the second time, nobody shows.

Founding a company is a game night where you write the rules, pay for the venue and do not know how many will come. The lenses will not pick the theme; they make sure the rules are thought through before you open the door.

## @misconceptions
- **“The entrepreneur is a mechanism designer, so founding a company is designing a good rule set.”** — Half right. Mechanism design starts from given players and a given type space, while a core part of the entrepreneur's job is to **create** that type space (Kirzner's discovery, Hayek's knowledge problem, [[hayek-critique|Stage 13.3]]) and to bet where no probability distribution exists (Knight; Foss & Klein 2012). Design is the reasoning that comes after discovery and inside judgment. Compressing founding into “designing rules” drops the two hardest and most valuable steps.
- **“More behavioral levers make a better product — users won't do the math anyway.”** — Users do not compute, but they **learn**, tell each other, and vote with their feet, and your relationship with them is a repeated game ([[folk-theorem|Stage 3.1]]). Exploiting a bias is a one-shot strategy: a little more each period, an accumulating chance of exposure, and a trust collapse when it comes. The three questions (informed endorsement, welfare, reversibility) separate alignment from exploitation; levers that fail them are not robust in a repeated game and eventually become law ([[rent-seeking|Stage 12.4]]).
- **“Find the prisoner's dilemma, then solve it — every relationship is a dilemma.”** — No. The cold start is a coordination game (needs focal points and subsidies, [[coordination-focal|Stage 2.2]], [[platforms-as-designers|Stage 7.5]]); opaque skill is a signaling or screening game (needs costly proof, [[signaling-lemons|Stage 4.2–4.3]]); employee effort is principal–agent (needs a contract tied to observable signals, [[optimal-contracts|Stage 10.1]]); only the subsidy war is chicken or a dilemma. **Type first, then choose levers** — a commitment device for a coordination game, or a subsidy for a signaling game, is wasted money.
- **“If the mechanism is incentive-compatible in theory, users who don't get it are their own problem.”** — A mechanism real people misunderstand, resent, or discount is, in practice, a button nobody presses ([[behavioral-mechanism-design|Stage 13.2]]). The five checks of Step 5 (depth, experience, fairness, present bias, obviousness) are not polish; they are the conditions under which the theoretical equilibrium can be realized by real people. Airbnb made escrow and double-blind reviews **defaults** rather than options precisely because inexperienced users do not pick the right option unprompted.
- **“Overconfident founders should be talked out of it; only rational people should found companies.”** — At the individual level overconfidence is indeed costly ([[overconfidence|Stage 8.4]]). But Bernardo & Welch (2001) show that a society of rational agents under-explores: the information exploration produces is a public good, and rational agents free-ride on it ([[public-goods|Stage 12.1]]). Overconfident founders are society's scouts; their failures inform everyone else. Advice to the person and the verdict for society can point in opposite directions. This course's approach: admit the bias, then use Step 7 experiments to turn “confidence” into “testable hypotheses.”

## @quiz
1. A freelance-design platform charges a 15% fee. A designer earns 1,000 per job, so leaking a job off-platform saves 150; staying is worth about 8 jobs a year at 850 net (roughly 6,800). Being caught means a ban. By the shadow-of-the-future logic, how high must the detection probability be for her not to leak?
   - [x] About 2.2%
   - [ ] About 15%
   - [ ] About 50%
   - [ ] It must be 100%; otherwise she always leaks
   > The condition is \(p \times V >\) temptation: \(p \times 6{,}800 > 150\), so \(p > 150 / 6{,}800 \approx\) **2.2%**. Off-platform leakage is not an unsolvable prisoner's dilemma but a repeated game solved once the shadow of the future is heavy enough ([[folk-theorem|Stage 3.1]]). The designer's job is to raise \(V\) (stepped fees, non-portable reputation), lower the 150, and make \(p\) visible.

2. Which of the following is something the three lenses **cannot** do, so that it must come from the entrepreneur's own judgment?
   - [ ] Decide whether a subsidy war is chicken or a prisoner's dilemma
   - [ ] Design a screening menu for a relationship with private information
   - [x] Decide which market to enter, how much to bet, and what people will want tomorrow
   - [ ] Check whether a rule will be broken by present bias
   > The other three are the ordinary work of game theory (structure), mechanism design (levers) and behavioral economics (correction). **Which market is discovery (Kirzner), how much to bet is judgment under uncertainty (Knight), what people will want is the knowledge problem (Hayek, [[hayek-critique|Stage 13.3]])** — the lenses handle the reasoning after discovery and inside judgment; they do not replace judgment itself.

3. In this lesson's framework, Costco's annual membership fee does which three things at once?
   - [ ] Price discrimination, surge pricing, anchoring
   - [x] Screens for high-frequency shoppers, makes the low-margin promise credible, and sets a “you lose if you don't buy enough” reference point
   - [ ] Network effects, cold-start subsidy, double-blind reviews
   - [ ] Signaling, tournament incentives, quadratic voting
   > The fee **screens** for high-frequency households willing to pay to save ([[screening|Stage 4.3]]); because membership fees supply most of operating income, Costco can **credibly commit** to razor-thin product margins ([[chicken-commitment|Stage 2.3]]'s steering wheel out the window); and once paid, not buying enough feels like a loss — a **reference point** in the sense of [[prospect-theory|Stage 8.2]]. One job for each lens.

4. A dark pattern adds 5% a year. The annual probability of exposure is 20%, and exposure costs 30% of users. By this lesson's repeated-game arithmetic, what is the year-one expected return?
   - [ ] +5%
   - [ ] +1%
   - [x] About −1%, and worse every year after
   - [ ] Exactly 0 — it breaks even
   > Expected return \(= 5\% - 0.2 \times 30\% =\) **−1%**. And the exposure probability accumulates over time (users talk, regulators watch), so later years are worse. That is why exploiting a bias is a one-shot strategy: in the repeated game with your users ([[folk-theorem|Stage 3.1]]) its expected value is almost always negative. The three questions (informed endorsement, welfare, reversibility) are the tool for drawing that line.

5. [[hayek-critique|Stage 13.3]]'s Hayekian critique says mechanism design depends on knowledge it cannot have. Applied to founding a company, this lesson's conclusion is:
   - [ ] Mechanism design is useless to founders; rely on intuition
   - [ ] Founders should collect enough data to estimate the distribution before designing anything
   - [ ] Mechanism design applies only where players are fixed, such as auctions and matching
   - [x] Discovery precedes design: the entrepreneur creates the type space the designer assumes, then chooses robust rules that do not depend on precise distributions
   > In a founding context the Hayekian critique does not reject mechanism design; it **sequences** it. First the entrepreneur discovers and creates the type space (nobody had a valuation for a touchscreen phone before the iPhone); then, with distributions unknown, she uses robust, simple rules that let users bring the information in themselves (the Wilson doctrine). Linear per-token API pricing is one example.

## @further
- [Frank H. Knight, Risk, Uncertainty and Profit (1921) — entrepreneurial profit as the reward for bearing uncertainty (full text at Econlib)](https://www.econlib.org/library/Knight/knRUP.html)
- [Econlib Concise Encyclopedia: Entrepreneurship — a compact survey of the Kirznerian, Schumpeterian and Knightian entrepreneur](https://www.econlib.org/library/Enc/Entrepreneurship.html)
- [Bernardo & Welch (2001), “On the Evolution of Overconfidence and Entrepreneurs”, Journal of Economics & Management Strategy — why overconfidence is useful at the group level](https://onlinelibrary.wiley.com/doi/10.1111/j.1430-9134.2001.00301.x)
- [Brandenburger & Nalebuff (1995), “The Right Game: Use Game Theory to Shape Strategy”, Harvard Business Review — changing the game rather than merely playing it](https://hbr.org/1995/07/the-right-game-use-game-theory-to-shape-strategy)
- [Noam Scheiber (2017), “How Uber Uses Psychological Tricks to Push Its Drivers' Buttons”, The New York Times — behavioral levers on a gig platform, as reported](https://www.nytimes.com/interactive/2017/04/02/technology/uber-drivers-psychological-tricks.html)
