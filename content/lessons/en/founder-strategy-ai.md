---
id: founder-strategy-ai
prereqs: entrepreneur-as-designer, strategy-frameworks, theory-of-firm, ai-agents-players, platform-competition
demo: ai-era-strategy-map
---

# After Information Asymmetry Collapses: First-Principles Founder Strategy in the AI Era

## @hook
Many of the rents this course has examined — the middleman's spread, the expert's premium, the seller's edge over the buyer — are, at bottom, **information asymmetry** charging a fee. When cheap, capable AI sits on **both** sides of a transaction, one class of asymmetries collapses: search costs go to zero, comparison agents strip out behavioral pricing, due diligence becomes cheap. Another class does not collapse: private information about intentions and types, tacit situational knowledge, **verifiability**, and the **capacity to commit**. This capstone of the New-Economy tier does not forecast. It takes the course's own primitives — added value, envelopment, repeated games, the Coasean boundary, rent-seeking — and derives, step by step, what becomes cheap, what becomes scarce, and where moats regrow, then runs a legal-document startup's three possible plays through the numbers. Nothing here is investment or legal advice.

## @intuition
Start with an old story. How did a twentieth-century travel agent make money? By knowing what **you did not**: how many fares existed and which airline had seats. In the late 1990s the web laid the prices on the table, and most of that spread evaporated within a decade. A used-car dealer earned from your inability to spot a lemon ([[signaling-lemons|Stage 4.2]]); history reports and reviews thinned that rent too. Lawyers, accountants, brokers, recruiters — a meaningful share of their income is a fee for “you don't know and I do.”

Now push the logic one step further. Suppose both sides of a transaction have a cheap, capable, tireless AI agent that compares every quote, reads every contract and pulls every past dispute in a second. Then **any profit that exists because the other side had no time to check gets flattened.** [[oligopoly-models|Stage 11.1]] taught Bertrand competition: if buyers can compare at no cost, two sellers of the same thing are driven down to cost. What stood between the world and Bertrand was search cost — Diamond's 1971 paradox showed that even a tiny cost of “checking one more shop” can snap the price back to the monopoly level, because no buyer bothers. AI agents erase that tiny cost, and the paradox runs in reverse: **search costs fall to zero and Bertrand comes back.**

The job of this lesson is to **slow down and reason from the course's primitives.** First, not every asymmetry collapses. Harsanyi's types ([[bayesian-games|Stage 4.1]]) — whether the counterparty really wants to buy, what her reservation value is — are private information; an AI can infer, it cannot read minds. Hayek's situational knowledge ([[hayek-critique|Stage 13.3]]) — what your customer muttered in the hallway — is in no training set. Verifiability ([[cheap-talk|Stage 4.4]]) — an AI can **say** “our contracts are sound” on your behalf; it cannot **prove** it, and the cheaper saying gets, the more proving is worth. Commitment ([[chicken-commitment|Stage 2.3]]) — when everyone can generate a beautiful guarantee for free, only the people who can tie their own hands are believed. **What collapses is the rent on knowing. What remains is the rent on proving, committing and judging.**

Second, whatever becomes cheap becomes abundant and stops being worth much — the plainest supply and demand. Software, content and analysis got cheap, and every bid in the attention auction of [[attention-auctions|Stage 17.3]] is devalued; trust, distribution, proprietary data loops, regulatory permission and judgment under Knightian uncertainty become relatively scarcer because everything else got abundant.

Third, a moat is not a new word. It is the **added value** of [[strategy-frameworks|Stage 11.5]]: the total value at the table with you minus without you. The one genuinely new variable in the AI era is that **the foundation-model provider is both your supplier and your largest potential rival**, able to absorb the replicable part of your value (the envelopment of [[platform-competition|Stage 11.4]]). So moats must be re-derived component by component: which pieces of your value can the provider not replicate?

**In this lesson we break it into six pieces:**

- **① The thesis, stated carefully: which asymmetries collapse and which do not**
- **② What becomes cheap, what becomes scarce: reasoning from the course's primitives, not from headlines**
- **③ Moats re-derived: six kinds of added value and one counter-moat**
- **④ The games of the AI era, by relationship: customers, rivals, employees, investors, regulators**
- **⑤ A first-principles exercise: three plays for a legal-document startup**
- **⑥ Honest limits and the four-sentence spine when the players are machines**

## @mechanics
### ① The thesis, stated carefully: which asymmetries collapse and which do not

State the claim narrowly. [[bayesian-games|Stage 4]] showed how information asymmetry both creates rents and destroys markets: in Akerlof's 1970 market for lemons, buyers offer only the average price, good cars exit, and the market unravels. Goldfarb and Tucker's 2019 survey in the Journal of Economic Literature lists five costs digitization lowers — **search, replication, transportation, tracking and verification** — and generative AI pushes search, replication and part of verification much further.

One list — **the rents that get flattened**:

- **Search rents.** Diamond's 1971 paradox: as long as “checking one more seller” has a positive cost, sellers have an incentive to price at the monopoly level, because no buyer will search to save a little. Buyer-side agents drive that cost toward zero, Diamond's equilibrium dissolves, and the Bertrand pressure of [[oligopoly-models|Stage 11.1]] returns.
- **Appraisal rents.** The lemons problem of [[signaling-lemons|Stage 4.2]] rests on appraisal being expensive. When an agent can read and cross-check every contract and report, lemons become easier to detect — easier, not certain, because the forger's side has AI too.
- **Part of the expert rent.** [[human-ai-behavior|Stage 19.4]] introduced the “jagged frontier.” Inside the frontier, AI is at or above the average professional; Dell'Acqua and co-authors' 2023 field experiment at a consulting firm found consultants using GPT-4 produced roughly 40% higher-quality work on inside-frontier tasks and did worse on outside-frontier tasks. The part of the expert's premium that gets cut is the part for knowing the standard answer.
- **Behavioral rents.** The anchors, decoys, default renewals and drip pricing of [[behavioral-pricing|Stage 17.5]] monetize the framing effects of [[framing-mental-accounting|Stage 8.3]]. An agent buyer has no reference point to manipulate; it compares against the utility function you gave it. Behavioral pricing does not vanish entirely (humans still make the final call), but for the share of transactions completed through agents, it fails.

A second list — **what does not collapse**, each mapped to a structure from this course:

- **Intentions and types inside private information ([[bayesian-games|Stage 4.1]]).** The counterparty's reservation value, whether she really has an alternative, whether he will perform — these are Harsanyi types. An AI can estimate a distribution, which is not the same as knowing the type; in the bargaining of [[bargaining|Stage 2.5]], the information rent still belongs to the side that knows its own type.
- **Tacit and situational knowledge ([[hayek-critique|Stage 13.3]]).** Hayek's 1945 argument: the knowledge a society runs on is dispersed across particular people, times and places, and much of it cannot be articulated. The sentence your salesperson overheard in a customer's hallway — “what our boss is actually afraid of is…” — is not in any training set. AI makes codifiable knowledge cheap, which is exactly what raises the relative price of uncodifiable knowledge.
- **Verifiability ([[cheap-talk|Stage 4.4]]).** The cheap-talk theorem says that when talk is free, the more interests conflict, the less information can be transmitted. AI makes talk free to an extreme: a perfect compliance statement in a second. The signaling logic of [[signaling-lemons|Stage 4.2]] then demands **costlier signals**: auditable data, third-party attestation, deposits, liability insurance, on-chain records ([[token-governance|Stage 18.2]]).
- **Commitment ([[chicken-commitment|Stage 2.3]]).** Schelling's point was that commitment is valuable because it binds. When everyone can promise for free, the ability to actually tie one's hands — penalty clauses, public service-level agreements, compensation mechanisms, a regulated license — becomes a scarce asset.

So the precise thesis is: **AI flattens the rent on “I know and you don't” and raises the rent on “I can prove, I can commit, I can judge.”** The remaining question is which games can still be played in this environment.

### ② What becomes cheap, what becomes scarce: reasoning from the course's primitives, not from headlines

The discipline of [[first-principles|Stage 0.4]]: derive from primitives first, then check against the news. There are only two here. Whatever becomes more abundant becomes cheaper; and when something becomes cheaper, its **complements** become more valuable (the complementors of the [[strategy-frameworks|Stage 11.5]] value net).

**What becomes cheap:**

- **Undifferentiated software and content.** Near-zero production cost floods the all-pay contest of [[attention-auctions|Stage 17.3]]: the stock of attention is fixed, and the return per entrant falls.
- **Analysis and first-draft models.** The five-step method of [[five-step-modeling|Stage 16.1]] can be run with an LLM as co-author; what is scarce is no longer “being able to model” but “knowing where the model is wrong” ([[common-mistakes|Stage 16.5]]).

**What becomes scarce (each with its course coordinate):**

- **Trust and verified reputation ([[reputation-systems|Stage 17.1]], [[reputation|Stage 3.3]]).** Reputation is an asset of the repeated game: in Kreps and Wilson's 1982 model, even a small prior that you are a “genuinely honest” type makes a long-lived player behave honestly to preserve that belief. When imitation is free, reputation is one of the few things that cannot be copied in a second.
- **Distribution and installed bases ([[platform-competition|Stage 11.4]]).** Network effects still generate rents, with a discount: multi-homing agents weaken single-homing bottlenecks.
- **Proprietary data and feedback loops ([[mechanism-design-for-ai|Stage 19.2]]).** Steelman the “data moat” first. Data is genuinely a moat in two conditions: it is data **others cannot obtain** (the corrections your users generate inside your workflow), and the learning curve it feeds **does not saturate quickly.** Hagiu and Wright's 2020 analysis is that most data advantages decay. So “we have data” has to be unpacked into “how many corrections per week does our loop produce that nobody else can get, and which product metric do they keep improving.”
- **Compute and capital ([[compute-llm-auctions|Stage 19.3]]).** The foundation-model layer is an oligopoly; the application layer's problem is to be a complementor on top of it without being enveloped.
- **Regulatory permission ([[rent-seeking|Stage 12.4]]).** Licenses and compliance requirements are entry barriers that protect you and your rivals alike; a moat and a rent-seeking arena — see both faces.
- **Judgment under Knightian uncertainty ([[entrepreneur-as-designer|Stage 13.5]]).** Foss and Klein (2012) define the entrepreneur as the one who allocates resources when probabilities cannot be computed. AI is superb at risk (a distribution exists) and poor at uncertainty (none does); which market to enter remains the founder's judgment.
- **Commitment capacity.** See ①.

**Coase revisited ([[theory-of-firm|Stage 10.4]]).** Coase's 1937 question was why firms exist; the answer was that market transactions cost something. AI lowers a batch of those costs — search, drafting, monitoring — so by that logic firms shrink; hence the “one-person unicorn.” But the logic has a second half: if **the cost of trust and commitment rises** — deepfakes, impersonating agents — some transactions move back inside firms, where identity is certain. Both directions hold, and the net effect is an empirical question. Hold two **speculative** scenarios — the “one-person unicorn” (falling transaction costs dominate) and the “trust-heavy conglomerate” (rising verification costs dominate) — and ask which cost is moving faster in your industry.

### ③ Moats re-derived: six kinds of added value and one counter-moat

[[strategy-frameworks|Stage 11.5]] supplied the tool: your **added value** is the total value at the table with you minus the total without you. The AI era adds one variable: **the foundation-model provider can replicate part of your value.** Let your value consist of components \(v_1 \ldots v_n\) and let \(r_k\) be the share of component \(k\) the provider can replicate. Then

$$
\begin{aligned}
&\text{Added value under envelopment: } \mathrm{AV} = \sum_k v_k \cdot (1 - r_k)\\
&\text{Your moat} = \text{the components with small } r_k
\end{aligned}
$$

Six moats follow:

**(1) Network effects that agents do not dissolve.** Agents can multi-home, so “users are here because everyone is here” weakens. Two kinds survive: **identity-bound reputation** (your rating and your delivery record do not move with you — unless the law mandates portability) and **multi-sided liquidity in thin markets** ([[market-design-principles|Stage 7.4]]: no agent can conjure counterparties).

**(2) Switching costs rooted in data about you.** The preferences, history and corrections a customer accumulates with you make your product ever more accurate for her. Be honest, though: data-portability law (the EU's Digital Markets Act, as reported) is cutting against this item.

**(3) Regulatory and physical assets.** Licenses, certifications, physical locations, inventory — the provider's \(r\) for these is near zero, not because of technology but because of time and permission.

**(4) Brand as commitment and reputation.** When quality is verifiable and copying is instant, the repeated game with your customers ([[reputation|Stage 3.3]]) becomes the main asset. A brand is not awareness; it is a **promise to pay out** — and an anonymous wrapper does not pay out.

**(5) Speed of learning.** The evolutionary games of [[evolutionary-games|Stage 3.5]]: in an environment that mutates fast, the winner is not the currently optimal strategy but the **fastest selection environment.** A team that feeds user corrections back into the product every week is a faster selection environment.

**(6) Complementarity with the foundation-model layer.** This is the “wrapper” question. The complementor logic of [[strategy-frameworks|Stage 11.5]] says your added value comes from the customer relationship, the workflow, the data or the compliance — things the provider is **unwilling or unable** to do. It dies by the envelopment of [[platform-competition|Stage 11.4]]: the provider folds your feature into its own product and pushes \(r\) toward 1. The test is plain: **if the provider shipped your feature tomorrow, would your customers leave?**

**The counter-moat: open-weight models as the competitive fringe.** [[entry-deterrence|Stage 11.2]] introduced contestability: pricing is constrained by potential entrants, and open-weight models make that pool explode — anyone can build the same wrapper. So \(r\) is not only the provider's ability to replicate you but **anyone's**; wrapper margins go toward Bertrand, and profit goes to the components whose \(r\) is set by reputation and commitment.

### ④ The games of the AI era, by relationship: customers, rivals, employees, investors, regulators

The method of [[entrepreneur-as-designer|Stage 13.5]] writes the game relationship by relationship; each row asks what collapsed, what remains, where the lever is.

<table class="pm"><tr><th>Relationship</th><th>What collapsed</th><th>What remains</th><th>The lever</th></tr><tr><th>Customers</th><td>Framing, anchoring, search rents (Stages 17.5, 11.1)</td><td>Incentive-compatible menus (Stage 4.3), verifiable quality</td><td>Price for agent buyers: real version differences, auditable metrics</td></tr><tr><th>Rivals</th><td>Speed gaps and “knowing first”</td><td>Commitment, sunk investment (Stage 11.2), exposure to algorithmic collusion</td><td>Announce late, ship fast; write your pricing algorithm's retaliation logic into compliance</td></tr><tr><th>Model provider</th><td>Your rent on knowing</td><td>Your customer relationship, workflow, data, compliance</td><td>Compute added value under an envelopment scenario (Stage 11.5)</td></tr><tr><th>Employees</th><td>The premium on codifiable skill (Stage 19.4)</td><td>Judgment, relationships, accountability; the 1/n problem shrinks (Stage 10.5)</td><td>Smaller teams, more concentrated equity, pay for verifiable outcomes not volume</td></tr><tr><th>Investors</th><td>The signaling value of narrative (Stage 4.2)</td><td>Verifiable traction: revenue, retention, audited metrics</td><td>Replace cheap stories with costly proofs</td></tr><tr><th>Regulators</th><td>—</td><td>Licenses, compliance cost, data rules (Stages 12.4, 19.5)</td><td>Compliance is both a moat and a rent-seeking arena — price both faces</td></tr></table>

Four rows deserve expansion.

**Customers: your buyer is a bot.** When purchasing runs through agents, “search-engine optimization” becomes “agent optimization” — a new attention auction ([[attention-auctions|Stage 17.3]]) whose currency is machine-verifiable attributes. The screening menus of [[screening|Stage 4.3]] still work — an agent self-selects on real version differences — while the decoys and anchors of [[behavioral-pricing|Stage 17.5]] stop working. A computable example: you sell three tiers at 20 / 50 / 200, and the middle tier is a decoy that sells because it “looks like the deal.” Human buyers choose the middle tier 40% of the time; agent buyers choose by need and pick it 15% of the time — your average order value could fall from about 62 to about 48. The remedy is not a better decoy; it is to make the three tiers correspond to three genuinely different needs.

**Rivals: algorithmic pricing and collusion exposure.** [[dynamic-pricing|Stages 17.2]] and 19.1 covered Calvano and co-authors' 2020 finding that independent reinforcement-learning pricing algorithms learn tacit collusion. For a founder this cuts two ways: your algorithm may be colluding without your knowledge (legal exposure), and your rivals' may be too (your price environment). There is also the **commitment race on copying speed** ([[chicken-commitment|Stage 2.3]]): when a rival can replicate an announced feature in days, announcing first gives the first-mover advantage away — **announce late, ship fast.**

**Employees.** The \(1/n\) problem of [[startup-equity|Stage 10.5]] eases markedly when \(n\) falls from 40 to 8; but the multitask problem of [[optimal-contracts|Stage 10.1]] gets heavier — pay for volume and AI inflates the metric for free. By Holmström's informativeness principle, reward the signals **AI cannot cheaply inflate.**

**Investors: narrative is cheap, traction is dear.** Signaling ([[signaling-lemons|Stage 4.2]]) separates only when the signal is costlier for low types. A flawless AI-written narrative costs every type the same, so it stops separating; what separates is **costly proof** — audited revenue, retention curves, verifiable contracts, even on-chain data ([[token-governance|Stage 18.2]]).

### ⑤ A first-principles exercise: three plays for a legal-document startup

Now use every tool at once. A founder is building a legal-document product for small businesses. Three plays:

- **(a) Thin wrapper:** a contract-drafting interface on a frontier model.
- **(b) Vertical workflow + proprietary data + a verification layer:** embed in the customer's signing process, accumulate clause preferences and corrections, and provide review with real accountability (lawyer sign-off, liability insurance, an auditable change log).
- **(c) Marketplace:** match lawyers with clients who arrive with AI agents.

**Step one: write the value components.** Score each play on the same six components (value created per customer per year, illustrative units, pre-shock):

- (a) Information/expertise 70, workflow 20, data loop 5, verification and reputation 5, distribution/network 0, regulation 0. Total 100.
- (b) Information/expertise 45, workflow 25, data loop 25, verification and reputation 40, distribution/network 5, regulation 10. Total 150.
- (c) Information/expertise 10, workflow 15, data loop 10, verification and reputation 35, distribution/network 50, regulation 0. Total 120.

**Step two: the asymmetry-collapse shock.** Let customer-side agent adoption be \(a = 0.6\), and scale the information/expertise component by \((1 - 0.8a) = 0.52\) — the logic of ①: agents take the rent on knowing. The marketplace (c) takes a second cut: multi-homing agents scale its network component by \((1 - 0.5a) = 0.7\). Post-shock: (a) \(36.4 + 20 + 5 + 5 = 66.4\); (b) \(23.4 + 25 + 25 + 40 + 5 + 10 = 128.4\); (c) \(5.2 + 15 + 10 + 35 + 35 = 100.2\).

**Step three: added value under envelopment ([[strategy-frameworks|Stage 11.5]]).** The provider's replication shares by component: information 0.9, workflow 0.5, data 0.3, verification 0.2 (if the verification layer is a **genuine** commitment asset) or 0.7 (if it is a “reviewed” badge on the interface), network 0.4, regulation 0.1.

- (a) \(\mathrm{AV} = 36.4 \times 0.1 + 20 \times 0.5 + 5 \times 0.7 + 5 \times 0.3 = 3.6 + 10 + 3.5 + 1.5 =\) **18.6**. Add the counter-moat: five wrappers on the same model, and Bertrand pushes that 18.6 toward zero.
- (b) Genuine verification: \(\mathrm{AV} = 23.4 \times 0.1 + 25 \times 0.5 + 25 \times 0.7 + 40 \times 0.8 + 5 \times 0.6 + 10 \times 0.9 = 2.3 + 12.5 + 17.5 + 32 + 3 + 9 =\) **76.3**. Cosmetic verification (verification \(r = 0.7\), and a data loop without verification is also easier to copy, \(r = 0.6\)): \(2.3 + 12.5 + 10 + 12 + 3 + 9 =\) **48.8**; if the provider then partners with a law firm to launch a “legal mode” (workflow \(r = 0.8\)), it falls to **41.3**.
- (c) \(\mathrm{AV} = 5.2 \times 0.1 + 15 \times 0.5 + 10 \times 0.7 + 35 \times 0.8 + 35 \times 0.6 = 0.5 + 7.5 + 7 + 28 + 21 =\) **64.0**.

<figure><svg viewBox="0 0 640 282" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Three plays: post-shock value components (top) and added value under envelopment (bottom)</text><text x="320" y="46" text-anchor="middle" font-size="10.5" fill="var(--muted)">blue = info/expertise · grey = workflow · green = data loop · orange = verification/reputation · pale blue = network · pale red = regulation</text><text x="112" y="87" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--ink)">(a) Wrapper</text><rect x="120" y="72" width="101.9" height="22" fill="var(--blue)"/><rect x="221.9" y="72" width="56" height="22" fill="var(--muted)"/><rect x="277.9" y="72" width="14" height="22" fill="var(--green)"/><rect x="291.9" y="72" width="14" height="22" fill="var(--orange)"/><text x="312" y="87" font-size="10.5" fill="var(--muted)">66.4</text><rect x="120" y="98" width="52.1" height="9" fill="var(--orange)"/><text x="178" y="106" font-size="10.5" fill="var(--orange-ink)">AV 18.6 → then Bertrand among identical wrappers</text><text x="112" y="157" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--ink)">(b) Vertical</text><rect x="120" y="142" width="65.5" height="22" fill="var(--blue)"/><rect x="185.5" y="142" width="70" height="22" fill="var(--muted)"/><rect x="255.5" y="142" width="70" height="22" fill="var(--green)"/><rect x="325.5" y="142" width="112" height="22" fill="var(--orange)"/><rect x="437.5" y="142" width="14" height="22" fill="var(--blue-soft)" stroke="var(--blue)"/><rect x="451.5" y="142" width="28" height="22" fill="var(--red-soft)" stroke="var(--red)"/><text x="486" y="157" font-size="10.5" fill="var(--muted)">128.4</text><rect x="120" y="168" width="213.6" height="9" fill="var(--orange)"/><line x1="256.6" y1="165" x2="256.6" y2="180" stroke="var(--red)" stroke-width="1.5" stroke-dasharray="3 2"/><text x="340" y="176" font-size="10.5" fill="var(--orange-ink)">76.3; if verification is copyable → 48.8 (red line)</text><text x="112" y="227" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--ink)">(c) Marketplace</text><rect x="120" y="212" width="14.6" height="22" fill="var(--blue)"/><rect x="134.6" y="212" width="42" height="22" fill="var(--muted)"/><rect x="176.6" y="212" width="28" height="22" fill="var(--green)"/><rect x="204.6" y="212" width="98" height="22" fill="var(--orange)"/><rect x="302.6" y="212" width="98" height="22" fill="var(--blue-soft)" stroke="var(--blue)"/><text x="407" y="227" font-size="10.5" fill="var(--muted)">100.2</text><rect x="120" y="238" width="179.2" height="9" fill="var(--orange)"/><line x1="173.8" y1="235" x2="173.8" y2="250" stroke="var(--red)" stroke-width="1.5" stroke-dasharray="3 2"/><text x="306" y="246" font-size="10.5" fill="var(--orange-ink)">64.0; × probability of reaching thickness 0.3 → 19.2 (red line)</text><text x="330" y="272" text-anchor="middle" font-size="10" fill="var(--muted)">Horizontal axis: value created per customer per year (illustrative units, full width = 150)</text></svg><figcaption>The three plays in the same environment (agent adoption 0.6, provider replication shares as above). The wrapper's value is almost entirely replicable blue; 32 of the vertical play's added value comes from the orange verification-and-reputation component — and whether that is a moat depends on whether its replication share is 0.2 or 0.7, which is set by commitment and reputation, not by technology.</figcaption></figure>

**Step four: cold-start and thickness tests ([[platforms-as-designers|Stage 7.5]], [[market-design-principles|Stage 7.4]]).** The marketplace's 64 is added value **after** liquidity is reached. A lawyer marketplace sliced by region × specialty needs enough of both sides in every slice — and client-side agents reduce the demand for lawyers. Give the probability of reaching thickness an illustrative 0.3, and expected added value becomes 19.2 — before the disintermediation [[platforms-as-designers|Stage 7.5]] warned about (lawyer and client route around the platform).

**Step five: the repeated game with customers ([[folk-theorem|Stage 3.1]]).** Play (b)'s verification layer is a repeated game: every error-free review raises the belief that you are the “genuinely honest” type; one major failure devalues the reputation asset sharply. Let \(V\) be the annual value of a renewing customer, \(q\) the probability that one failure loses her, \(C\) the annual cost of the verification layer. As long as \(C < q \cdot \delta \cdot V/(1 - \delta)\) (\(\delta\) the discount factor), investing in verification is equilibrium behavior. With \(V = 76\), \(q = 0.5\), \(\delta = 0.9\), the right-hand side is \(0.5 \times 0.9 \times 76/0.1 = 342\), far above any reasonable \(C\). That is why (b)'s \(r = 0.2\) is **self-sustaining**: the provider has never built a payout record in front of these customers.

**Step six: the Coasean boundary ([[theory-of-firm|Stage 10.4]]).** Does the verification layer live inside the firm or at an outside law firm? Williamson's three dimensions — high asset specificity (your clause library), high uncertainty (liability), high frequency — say internalize. But that turns “eight people and a wrapper” into “a thirty-person services-and-software company.” That is the “trust-heavy conglomerate” scenario of ② in miniature.

**Step seven: the regulatory game ([[rent-seeking|Stage 12.4]]).** Unauthorized-practice-of-law rules restrict who may give legal advice: a threat to (a), a barrier-and-permit for (b) (licensed review makes it compliant), a natural ally for (c). And see the rent-seeking: incumbent law firms will lobby to bring AI drafting inside the prohibition.

**Conclusion.** Under these illustrative numbers (b) has the highest added value — but its 27.5 edge over the cosmetic version (\(76.3 - 48.8\)) **comes entirely from the verification layer's replication share.** The condition for (b) to work is not “our AI is more accurate” — the blue will be replicated by everyone — but “we bear responsibility for errors, and customers believe it”: a **commitment and reputation asset**, accumulated in the repeated game, not a technology asset. The question to ask is not “is our model better?” but “would the provider pay out on our customers' contracts?”

### ⑥ Honest limits and the four-sentence spine when the players are machines

**Limit one: forecasting AI is the planning fallacy's habitat.** [[overconfidence|Stage 8.4]] introduced Kahneman and Lovallo's 1993 “outside view”: do not reason from this case's details; look first at the base rate of the reference class. The reference class is the web, search and mobile: each compressed a batch of rents — travel agents, classified ads — and created another — platform take rates, ad auctions, app stores. The 1999 prediction of “frictionless commerce” (Brynjolfsson and Smith's 2000 study found online price dispersion did not disappear) and the 2010 prediction of the “death of the middleman” were mostly wrong about **time scale** and about **the shape of the new rents.** So read every “collapses / survives” judgment here as **structural reasoning**, not a timetable; the scenarios in ② are speculation.

**Limit two: the lenses do not tell you which market.** As [[entrepreneur-as-designer|Stage 13.5]] said, the lenses can check a design — equilibrium, incentive compatibility, correction for real humans — but cannot **discover** the opportunity. Kirzner's alertness and Knight's judgment remain yours; AI makes checking cheaper, which makes discovering relatively dearer.

**Limit three: the theory itself must develop.** Screening agent buyers, reputation systems where agents rate agents, the multi-agent equilibria of [[ai-agents-players|Stage 19.1]] — all young, and all on the open-problems list of [[open-problems|Stage ∞.1]].

**The four-sentence spine still holds with machines at the table:**

1. **Any situation can be written as a game.** The players now include agents and model providers — write down whose agent knows what.
2. **Equilibrium is a self-consistent expectation.** Agents bringing back Bertrand is an equilibrium; a reputation asset sustaining itself is one too.
3. **Rules can be designed in reverse.** Price lists for agents, payout mechanisms for a verification layer — the founder is still a mechanism designer.
4. **Real people deviate systematically — including you.** Some transactions are still completed by humans ([[ai-debias-hypernudge|Stage 19.5]]); and your likeliest error about AI is overconfidence.

Next stop is [[open-problems|Stage ∞]]: the open problems of [[open-problems|Stage ∞.1]], your opportunities in [[your-opportunities|Stage ∞.2]], and a design of your own in [[capstone|Stage ∞.3]]. The exercise in this lesson is a template for that capstone.

## @analogy
Picture an old town's market square. For centuries the richest stallholders were not those with the best goods but those with the **best information**: they knew the price of rice over the mountain, which bolt of cloth was seconds, who needed to sell in a hurry. Buyers did not know, so the stallholders earned the spread.

One day everyone in town hires a small clerk who never sleeps and can read every ledger. The buyer's clerk runs the square before breakfast and reports: “Cheapest rice is the third stall east, best cloth is the one west, and the ‘silk’ is linen.” The sellers' clerks do the same. Overnight the stallholders who lived on being well-informed have no customers, and price tags designed to look like bargains stop working, because a clerk reads the ledger, not the tag.

But the market does not disappear; it changes how money is made. Three kinds of stallholders thrive. The one who **can pay out** — “ten times your money back if it makes you ill,” and the town remembers that he has paid. The one who **holds something nobody else can get** — a well in his yard, a permit from the magistrate. And the one who **can decide** — whether to plant rice or flax next year; a clerk can compute the accounts, not the case with no precedent.

The clerks made knowing worthless and proving, committing and judging worth more. Before you open a stall, ask: does my business rest on knowing more, or on paying out? If the former, the day the clerks arrive is your last; if the latter, the more clerks, the brighter your sign.

## @misconceptions
- **“AI will eliminate all information asymmetry; every intermediary dies.”** — What collapses is the rent on “I know and you don't”: search, appraisal, codifiable expertise. Intentions and types inside private information ([[bayesian-games|Stage 4.1]]), tacit knowledge ([[hayek-critique|Stage 13.3]]), verifiability ([[cheap-talk|Stage 4.4]]) and commitment ([[chicken-commitment|Stage 2.3]]) do not collapse; they become more valuable precisely because talk got free. The last information revolution did not eliminate intermediaries either — it replaced one set with another.
- **“We have data, therefore we have a moat.”** — Data is a moat only under two conditions: others cannot obtain it, and the learning curve it feeds does not saturate quickly. Hagiu and Wright showed that most data advantages decay. The right question is “how many corrections per week does our loop produce that nobody else can get, and which metric do they keep improving?” The moat is speed of learning ([[evolutionary-games|Stage 3.5]]), not the stock of data.
- **“A wrapper on a frontier model has no value.”** — A wrapper's added value ([[strategy-frameworks|Stage 11.5]]) is not zero; its \(r\) is just high. The customer relationship, workflow and compliance are things the provider is unwilling or unable to do. The test is “if the provider shipped your feature tomorrow, would customers leave?” The issue is not wrapping as such but how much of the wrapper's value is replicable — and how many identical wrappers open-weight models let in ([[entry-deterrence|Stage 11.2]]).
- **“Transaction costs are falling, so firms must shrink; the one-person unicorn is inevitable.”** — Coase's logic ([[theory-of-firm|Stage 10.4]]) has a second half: if trust and verification costs rise (deepfakes, impersonating agents), some transactions move back inside firms. Both directions hold; the net effect is empirical. “One-person unicorn” and “trust-heavy conglomerate” are both speculative scenarios, not conclusions.
- **“This lesson's conclusions are predictions about the AI era.”** — Every judgment here is structural reasoning, not a timetable. The outside view of [[overconfidence|Stage 8.4]] is a reminder that the 1999 “frictionless commerce” and 2010 “death of the middleman” forecasts were mostly wrong about time scale and about the shape of the new rents. Treat the conclusions as hypotheses to test — move the demo's assumptions and watch where they flip — not as answers.

## @quiz
1. After buyers widely adopt comparison agents, which of these rents is most likely to be flattened?
   - [ ] The information rent on the counterparty's reservation value
   - [x] The search rent sustained by “checking one more seller isn't worth it” (Diamond's paradox)
   - [ ] The entry-barrier rent from licenses and compliance
   - [ ] The reputation rent of a brand with a payout record
   > Diamond's 1971 paradox depends on a positive search cost; agents push it toward zero and the Bertrand pressure of [[oligopoly-models|Stage 11.1]] returns. Reservation values are Harsanyi types ([[bayesian-games|Stage 4.1]]), licenses are regulatory permission, and reputation is a repeated-game asset — all three sit on the “does not collapse” list in ①.

2. Using the formula from ③, \(\mathrm{AV} = \sum v_k(1 - r_k)\), a company's value is: information 60 (\(r = 0.9\)), workflow 20 (\(r = 0.5\)), verification and reputation 20 (\(r = 0.2\)). What is its added value under envelopment?
   - [ ] 100
   - [ ] 16
   - [x] 32
   - [ ] 48
   > \(60 \times 0.1 + 20 \times 0.5 + 20 \times 0.8 = 6 + 10 + 16 =\) **32**. Note that the 20-unit verification component contributes 16 while the 60-unit information component contributes only 6 — the moat lives in the components with small \(r\), not the ones with large \(v\).

3. When every founder can generate a flawless fundraising narrative with AI, where does investor screening shift, by the signaling logic of [[signaling-lemons|Stage 4.2]]?
   - [ ] Longer business plans
   - [x] Signals that are costlier for low-type founders: audited revenue, retention curves, verifiable contracts
   - [ ] Founders' academic credentials
   - [ ] More rounds of interviews
   > A separating equilibrium requires the signal to be costlier for low types. When narrative costs nothing, it is equally cheap for every type and stops separating; separation shifts to **costly proof**. Credentials are a Spence-style signal but weakly correlated with founder type; longer plans and more interviews cost high and low types roughly the same.

4. In the exercise of ⑤, where does play (b)'s extra added value over the “cosmetic verification” version come from?
   - [ ] A stronger model
   - [ ] A larger market
   - [x] The verification-and-reputation component's replication share falling from 0.7 to 0.2 — a commitment asset built in the repeated game
   - [ ] Regulatory permission
   > Model, market and regulation are identical in both versions; the only difference is whether the provider can replicate “we pay out on errors and customers believe it.” That is set by the reputation of [[reputation|Stage 3.3]] and the commitment of [[chicken-commitment|Stage 2.3]], not by technology — which is the lesson's central conclusion.

5. What does the “outside view” of [[overconfidence|Stage 8.4]] imply for this lesson's conclusions?
   - [x] They should be read as structural reasoning that stays humble about time scales and the shape of new rents, not as forecasts
   - [ ] AI's impact will be smaller than expected and can be ignored
   - [ ] Past information revolutions are irrelevant to AI
   - [ ] Industry experts' forecasts should be trusted fully
   > The outside view starts from the base rate of the reference class: the web, search and mobile each compressed some rents and created others, and most confident forecasts were wrong about timing and about the form of the new rents. So the conclusions are structural “collapses / survives” judgments, not a timetable — hypotheses to test.

## @further
- [Goldfarb & Tucker (2019), “Digital Economics”, Journal of Economic Literature — the five costs digitization lowers: search, replication, transportation, tracking, verification](https://www.aeaweb.org/articles?id=10.1257/jel.20171452)
- [Hayek (1945), “The Use of Knowledge in Society” — why dispersed, tacit, situational knowledge resists centralized computation](https://www.econlib.org/library/Essays/hykKnw.html)
- [Varian (2018), “Artificial Intelligence, Economics, and Industrial Organization”, NBER — diminishing returns to data, scale and industrial organization in the AI era](https://www.nber.org/papers/w24839)
- [Dell'Acqua et al. (2023), “Navigating the Jagged Technological Frontier” — field evidence on AI and professional work quality inside and outside the frontier](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4573321)
- [Coase (1937), “The Nature of the Firm” — the original statement of transaction costs and firm boundaries](https://onlinelibrary.wiley.com/doi/10.1111/j.1468-0335.1937.tb00002.x)
