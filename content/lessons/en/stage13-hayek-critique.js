export default {
  id: "hayek-critique",
  stage: 13,
  order: 3,
  title: "The Hayekian Critique of Mechanism Design: The Knowledge Problem & the Limits of Computation",
  difficulty: "systems",
  prereqs: ["what-is-mechanism-design", "institutions-equilibria", "commons-ostrom"],

  oneLiner:
    "Mechanism design begins with a designer who knows the game form, knows everyone's type space, often knows the distribution of types, and then computes an outcome function. Hayek's 1945 question is blunt: **how do you know any of that?** The economic problem, he argued, is not allocating known resources; it is using knowledge that exists only in dispersed, tacit, local form inside millions of heads — and that changes every day. The price system is powerful not because it is clever but because it lets everyone **know almost nothing**. This lesson first states mechanism design at its strongest (it is precisely a theory of eliciting dispersed information, and Hurwicz walked out of the calculation debate to build it), then splits Hayek's critique into four questions — knowledge, computation, innovation, and the designer — and shows where the two camps shake hands. Finally it turns the modern question, “can big data and AI central-plan?”, into a mechanism-design problem you can actually compute.",

  intuition: `
Go back to the scene in Stage 5.1. You are the designer, facing a crowd of self-interested players; you want some outcome — an efficient allocation, maximal revenue, a stable matching — so you write rules, a message space and an outcome function, such that in equilibrium the players “play out” exactly what you wanted. The revelation principle (Stage 5.2) says just ask everyone to report their type. VCG (Stage 5.3) even makes honesty a dominant strategy.

It is beautiful machinery, and it quietly assumes three things: **you know the game form** (who is present, what they can do); **you know the type space** (everyone's private information can be written as a number, a vector, a function); and **you can compute** (feed in the reports, get an answer).

In 1945 Friedrich Hayek published “The Use of Knowledge in Society” in the American Economic Review. His target was not mechanism design — the field was fifteen years away — but the “market socialism” of the 1930s: Oskar Lange had argued that a planning board could simulate a market — post prices, observe shortages and surpluses, adjust, like the Walrasian auctioneer. Hayek's reply: **you have misunderstood what the economic problem is.** If all relevant information were laid out before one mind, allocation would be a mathematics problem and it would not matter who solved it. The real problem is that **the relevant knowledge never exists in that form.** It is scattered across countless people as “knowledge of the particular circumstances of time and place”: which machine is about to fail, which customer will double their order, which supplier has become unreliable, which road is jammed today. Most of it **cannot be articulated** (it is tacit), much of it is **discovered only in action**, and all of it **keeps changing**.

Then the tin example. Somewhere the demand for tin rises — or a mine is exhausted; the cause does not matter. The price goes up. Tens of thousands of tin users, none of whom knows why, all receive the same message: **economize.** Some switch to substitutes, some postpone purchases, some recycle. The system behaves like a vast telecommunications network that transmits to each person only **the little they need to know**: one number. “The most significant fact about this system,” Hayek wrote, “is the economy of knowledge with which it operates.”

A student of mechanism design should feel indignant here. Mechanism design is *precisely* a theory about dispersed private information: types are private, the designer does not know them, and that is the whole reason incentive compatibility exists. Leonid Hurwicz — the field's founder — attended Hayek's lectures at the London School of Economics in 1938, and his foundational papers of 1960 and 1972 are written in Hayek's vocabulary: he defined “informational efficiency” and asked **how much information an allocation process must transmit, and who has to know what.** Mechanism design was born as a response to the knowledge problem, not an oversight of it.

So what is left of Hayek's critique for a designer today? This lesson's answer: **a great deal — but not “don't design.”** The critique lands in four places: whether types can be written down, whether outcomes can be computed, whether the options are given, and whether the designer can be trusted. The two camps also meet in four places, from the revelation principle to Roth and Ostrom. Then the modern test case: can big data and AI central-plan? Walmart is a planned economy inside; every DeFi mechanism is fed prices by an oracle. For founders it compresses into a “designer's humility checklist”: **what does the rule you are about to write assume you know — and if you don't know it, who would find out?**

**In this lesson we break it into six pieces:**

- **① The 1945 problem: knowledge is dispersed, tacit and changing — and prices are a telegraph that sends only what is needed**
- **② The four-part critique: types you can't write, outcomes you can't compute, options that aren't given, and a designer who is also a player**
- **③ Where the camps shake hands: the reverse price system, engineering inside markets, polycentric design, and approximate honesty in large markets**
- **④ The modern test case: can big data and AI central-plan? Walmart, oracles, and models that can ask**
- **⑤ The founder's humility checklist: when to use prices and when to use rules — dispatch algorithm vs bid board, with numbers**
- **⑥ Limits of the critique: Hayekian laziness, the documented failures of markets, and the record of market design**
`,

  mechanics: `
### ① The 1945 problem: knowledge is dispersed, tacit and changing — and prices are a telegraph that sends only what is needed

In 1920 Ludwig von Mises published “Economic Calculation in the Socialist Commonwealth”: without private ownership of the means of production there is no market for them, hence no prices, hence no way to compare whether 1,000 tons of steel are worth more as a bridge or as machine tools. The problem is not motivation — it is the **absence of a unit of calculation.** In 1936–37 Lange answered: a planning board can post “shadow prices,” observe surpluses and shortages, and adjust like an auctioneer until markets clear. Hayek's “Economics and Knowledge” (1937) and “The Use of Knowledge in Society” (1945) replied by changing the battlefield: **the argument is not whether you can compute, but what there is to compute.**

Hayek's argument has three layers.

- **Knowledge is dispersed.** Any one person — or computer — holds a sliver of society's knowledge. Scientific knowledge can be centralized; “knowledge of the particular circumstances of time and place” cannot, because its value lies in being local and immediate.
- **Knowledge is tacit.** Michael Polanyi (1966): “we know more than we can tell.” The veteran machinist knows when a machine is about to fail, but hand him a form and he cannot fill it in. A purchasing manager knows which suppliers are reliable, but that is not a number she can report.
- **Knowledge changes.** The economic problem is *caused* by change. If nothing changed, a plan computed once could run forever. Because something always changes, the central question is who can use new knowledge **fastest.**

Then prices. Hayek called the price system a “mechanism for communicating information.” Prices **compress** information (not why, only how much) and **economize** on it: each person needs only the handful of prices relevant to them, not the entire input–output table. In the language of Stage 5.1: an allocation process has a **message space** (what each participant can say) and an **outcome function**. Central planning's message space is everyone's **entire** local knowledge — unwritable. The price system's message space is a **price vector**; each participant merely feeds in an action (how much to buy or sell).

Now the steelman of mechanism design. Hurwicz's 1960 paper is “Optimality and Informational Efficiency in Resource Allocation Processes”; his 1972 paper is “On Informationally Decentralized Systems.” His question is the mathematical version of Hayek's: **given a target outcome (say Pareto optimality), what is the smallest message space that achieves it?** Mount and Reiter (1974) and Jordan (1982) proved that in exchange economies **the competitive mechanism — Walrasian prices — is informationally minimal among mechanisms that realize Pareto-optimal allocations**. That is the rigorous version of “prices economize on knowledge,” proved by mechanism designers. **Mechanism design is not the enemy of the knowledge problem; it is the knowledge problem formalized.** Types are private; the designer never pretends to know them; incentive compatibility is simply the condition under which people hand their knowledge over.

### ② The four-part critique: types you can't write, outcomes you can't compute, options that aren't given, and a designer who is also a player

**Critique one — the knowledge problem: types must be writable and reportable.** A type θ carries two hidden assumptions: its holder **knows** it, and it can be **described** as a message. Tacit knowledge fails both. The machinist's “knowing” wakes only when he hears the wrong noise; the purchasing manager's judgment is a continuously updated impression, not a distribution that fits in a form. Israel Kirzner (1973) added a layer: the entrepreneur's defining ability is **alertness** — noticing what nobody else has noticed — and that knowledge **does not exist** before it is discovered, so no message space can be reserved for it. Ludwig Lachmann went further: the future is *radically* uncertain — the list of possible outcomes itself is unknown.

Put a number on the cost. A product has 20 suppliers with true costs between 20 and 80, but each cost contains a ±15 “tacit component” — felt only while producing, unreportable on any form. The planner sorts the reports and picks the 10 cheapest. If true cost = report + hidden component, roughly 2–3 of the 10 chosen will actually be more expensive than some supplier left out. Each misallocation costs about 10–15 units; the total per period is around 30 — roughly 10% of total surplus. Under a price mechanism a supplier produces only when “price ≥ my true cost,” so the hidden component enters the decision **automatically** and is never reported. The demo's “tacit knowledge” toggle does exactly this.

**Critique two — the computation problem: even with the reports in hand, you may not be able to compute.** Even with truthful, writable types, the outcome function still has to be evaluated. Nisan and Ronen's “Algorithmic Mechanism Design” (1999) brought complexity formally into the field: winner determination in combinatorial auctions (Stage 6.4) is NP-hard, and VCG's truthfulness **depends on exact optimization** — use an approximation and the dominant strategy disappears. Cockshott and Cottrell (1993) answered the Austrians that modern computers solve linear programs with millions of variables; the Austrian reply is that you are solving a program **already written** — the problem is writing it. Complexity is the one critique of the four most easily eroded by Moore's law.

**Critique three — the incentive-to-innovate problem: mechanisms allocate given options; markets generate new ones.** An auction gives a known object to the highest bidder; a match assigns known students to known schools. But the Schumpeterian entrepreneur does not choose among options; she **creates a new one** — a product, a process, a market. Who prices it? Before it exists nobody knew to design a message space for it. The market's answer is crude and effective: whoever builds it quotes a price, and it is in the system the next morning. Stage 13.5 pushes this all the way: **the entrepreneur is the source of the type space itself.**

**Critique four — the designer is also a player.** The “designer” is usually modeled as a benevolent planner with no interests and unlimited knowledge. Public choice (Stage 12.4) says otherwise: regulators get captured, rules attract rent-seeking. Rizzo and Whitman's *Escaping Paternalism* (2020) aims this at the nudge designer (Stage 9.4): how does the nudger know your “true” preferences? Inside companies too, the executive designing incentives has her own KPIs.

<figure><svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><defs><marker id="arrowHKen" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--muted)"/></marker><marker id="arrowHKoen" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--orange)"/></marker></defs><g font-size="13" font-weight="700" fill="var(--ink)" text-anchor="middle"><text x="170" y="22">Designed mechanism: report → compute → allocate</text><text x="510" y="22">Price system: price ↔ action</text></g><line x1="340" y1="35" x2="340" y2="315" stroke="var(--line)" stroke-dasharray="4 4"/><g fill="var(--blue-soft)" stroke="var(--blue)"><rect x="30" y="50" width="60" height="30" rx="6"/><rect x="140" y="50" width="60" height="30" rx="6"/><rect x="250" y="50" width="60" height="30" rx="6"/><rect x="380" y="55" width="70" height="30" rx="6"/><rect x="580" y="55" width="70" height="30" rx="6"/><rect x="380" y="255" width="70" height="30" rx="6"/><rect x="580" y="255" width="70" height="30" rx="6"/></g><g font-size="11" fill="var(--ink)" text-anchor="middle"><text x="60" y="69">Player 1</text><text x="170" y="69">Player 2</text><text x="280" y="69">Player N</text><text x="415" y="74">Producer A</text><text x="615" y="74">Consumer B</text><text x="415" y="274">Producer C</text><text x="615" y="274">Entrant D</text><text x="170" y="259">Allocation + payments</text></g><g stroke="var(--muted)" stroke-width="1.5" marker-end="url(#arrowHKen)"><path d="M60 80 L150 150"/><path d="M170 80 L170 150"/><path d="M280 80 L190 150"/></g><g font-size="10" fill="var(--blue)"><text x="80" y="120" text-anchor="middle">report θ₁</text><text x="262" y="125">θ₂ … θ_N</text></g><rect x="70" y="155" width="200" height="46" rx="8" fill="var(--orange-soft)" stroke="var(--orange-line)"/><text x="170" y="174" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--orange-ink)">Designer computes f(θ₁…θ_N)</text><text x="170" y="191" text-anchor="middle" font-size="10" fill="var(--muted)">needs: type space, distribution, compute</text><rect x="110" y="240" width="120" height="30" rx="6" fill="var(--surface-2)" stroke="var(--line)"/><g stroke="var(--orange)" stroke-width="1.5" marker-end="url(#arrowHKoen)"><path d="M170 201 L170 235"/><path d="M430 88 L488 145"/><path d="M488 195 L430 252"/><path d="M532 145 L592 88"/><path d="M592 252 L532 195"/></g><circle cx="510" cy="170" r="34" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="2"/><text x="510" y="166" text-anchor="middle" font-size="12" font-weight="700" fill="var(--orange-ink)">price p</text><text x="510" y="181" text-anchor="middle" font-size="9.5" fill="var(--muted)">one number</text><g font-size="10" fill="var(--muted)"><text x="440" y="122" text-anchor="end">supplies if c_A ≤ p</text><text x="440" y="230" text-anchor="end">c_C includes tacit cost</text><text x="580" y="122">buys if v_B ≥ p</text><text x="580" y="230">new product just quotes</text></g><g font-size="10.5" text-anchor="middle"><text x="170" y="295" fill="var(--red)">Breaks: tacit θ unreportable · f intractable</text><text x="170" y="311" fill="var(--red)">· new option not in θ · the designer has a type too</text><text x="510" y="295" fill="var(--green)">Nobody reports; each knows only their own c or v, and p</text><text x="510" y="311" fill="var(--red)">Breaks: public goods · lemons · coordination · thin markets</text></g></svg><figcaption>Left: the mechanism of Stage 5.1 — type reports flow to a designer, who computes the allocation. Right: Hayek's telegraph — one price connects everyone both ways, and tacit costs and new products enter decisions without being reported. Each side has its breaking points; this whole lesson is those two red lines.</figcaption></figure>

### ③ Where the camps shake hands: the reverse price system, engineering inside markets, polycentric design, and approximate honesty in large markets

**Meeting point one: the revelation principle is the price system in reverse.** The price system turns private information into **actions** (buy or don't); the revelation principle turns it into **reports**. Both elicit dispersed information; the difference is the boundary of the problem. A mechanism is designed for a **fixed** problem — known goods, players and type space. The price system faces an **open-ended** one — tomorrow's goods and players need not be known in advance. Mechanisms are more precise on bounded problems, prices more robust on fuzzy ones.

**Meeting point two: Roth's market design is engineering inside markets.** Stage 7.4 gave Roth's three diagnostics — **thickness**, **congestion**, **safety** — and not one is “replace prices.” The residency match (Roth 1984) fixed a coordination failure where prices were **not allowed**; kidney exchange (Roth, Sönmez and Ünver 2004) fixed a market where money is banned. Roth's 2002 “The Economist as Engineer” is Hayekian in attitude: see what the market grew into, find where it broke, repair that spot.

**Meeting point three: Ostrom's polycentric governance is Hayek-compatible design.** Of the eight principles in Stage 12.2, the first is “clearly defined boundaries,” the third “those affected by the rules help change them,” the eighth “nested governance.” Translated: **let the people who hold local knowledge write the local rules.** Ostrom's irrigation systems and fisheries run on designed rules — but the designers are the users, so their knowledge problem is as small as it can be.

**Meeting point four: in large markets the price mechanism is itself approximately strategy-proof.** A common misconception: “markets have no incentive problems; only mechanisms do.” Wrong. With two traders both shade their offers — the setting of the Myerson–Satterthwaite theorem (Stage 5.5): bilateral trade cannot be simultaneously efficient, incentive compatible, budget balanced and individually rational. But Roberts and Postlewaite (1976) showed that as traders multiply, each one's gain from manipulating prices goes to zero, and Rustichini, Satterthwaite and Williams (1994 — the RSW of Stage 5.5) showed that in a simple double auction the inefficiency vanishes at roughly 1/n². **The market is a mechanism nobody designed that becomes approximately honest on its own once enough people show up.** In numbers: a double auction with 2 traders can lose over 20% of total surplus; with 20 traders, under about 1%. So Hayek's argument is strongest in **thick** markets and weakest in **thin** ones — exactly where mechanism design earns its keep.

The honest reconciliation fits in one sentence: **markets are a mechanism nobody designed; designed mechanisms are most useful when the problem is well-defined, the types are elicitable, and the alternative is a worse mechanism, not “the market.”** Spectrum auctions (Stage 15.2) replaced hearings and lotteries, not a market; the residency match replaced chaotic early signing. Mechanism design's successes lie almost entirely where no good market existed.

### ④ The modern test case: can big data and AI central-plan? Walmart, oracles, and models that can ask

The calculation debate revived in the 2010s. Phillips and Rozworski's *The People's Republic of Walmart* (2019) makes a pointed observation: **Walmart and Amazon are planned economies on the inside** — hundreds of thousands of products and over a million employees, all scheduled by algorithms with no internal prices. If one firm can plan an economy larger than many countries', why can't a country?

State this side at its strongest: **it is a powerful answer to critique two (computation).** Computation is no longer the bottleneck, and planning inside a hierarchy can be extraordinarily efficient. Now the Austrian reply at its strongest: **data is not knowledge.** Hayek's argument was never about bandwidth. It was that (1) tacit knowledge lives in no database; (2) new knowledge is created and discovered **in action** — entrepreneurs experiment, prices record the results; and (3) a system without prices has no **unit of calculation** (Mises) and cannot judge whether an innovation is worth it — it knows what consumers bought yesterday, not what they would pay for something that does not yet exist.

Now write it as a Stage 5.1 mechanism-design problem and the debate clears up: **what would a central planning mechanism's message space have to contain, and who has an incentive to fill it truthfully?** Walmart's answer is that its message space **is not closed.** Every day it reads tens of thousands of prices from outside markets — supplier quotes, competitors' shelf prices, wages. It is an island of planning in a sea of markets — Coase's 1937 answer (Stage 10.4): the firm is where command replaces price, its boundary set by transaction costs. Remove the outside prices and the algorithms have no inputs. DeFi is the extreme version (Stage 18.3): AMMs, lending protocols and liquidation engines are meticulously designed mechanisms, but every one is fed prices by an **oracle** from outside markets. The knowledge problem walks back in through the oracle's door — and oracle manipulation is among DeFi's costliest attacks.

Then three new things AI brings. **First, an LLM is an elicitation device that can ask.** Part of tacit knowledge is “can't be said”; another part is merely “nobody asked.” A model that talks to the machinist for twenty minutes and asks “what happened after the last strange noise?” might turn some tacit knowledge into reportable knowledge. That erodes critique one — but only partially: what it elicits is still **yesterday's** knowledge. **Second, AI is a planner inside firms.** The firm boundary of Stage 10.4 will move as internal planning gets cheaper — but what moves is the boundary, not the dichotomy between plan and price. **Third, algorithmic pricing is a market–mechanism hybrid** (Stage 17.2, Stage 19.1): surge pricing transmits information through a price but lets a designer choose the formula — and Calvano et al. (2020) remind you that such hybrids can learn to raise prices together.

There is no settled answer. The strongest versions of both sides stand: **computation is no longer the problem; creation and discovery still are.** Stage 19.2 asks the further question: when the players are AI agents, can their “types” simply be read out — and if so, does critique one dissolve?

### ⑤ The founder's humility checklist: when to use prices and when to use rules — dispatch algorithm vs bid board, with numbers

Founders design rules every day: pricing algorithms, allocation policies, budgets, commissions. Hayek does not say “don't design”; he says ask four questions before every rule — **the designer's humility checklist**:

- **What does this rule assume I know?** (Everyone's costs? Demand? Who is best suited to the task?)
- **If I don't know it, who would discover it?** (Do they have a reason to tell me? Will it still be true when they do?)
- **Does this rule leave a door open for new options?** (Can an unanticipated product, customer or way of working get in?)
- **What is my own stake in this rule?**

**Prices vs rules.** When should a company use **internal prices** (transfer pricing, compute markets, budget auctions) and when **rules** (quotas, approvals, priorities)? According to public reports, Google and other large tech firms have experimented with internal auctions for computing quotas: teams bid “budget” for compute instead of a platform group allocating it by rule. The logic is pure Hayek — the platform group does not know which team's next experiment is worth more; the teams do, and a price turns that knowledge into action. The failures are textbook too: play-money budgets, hoarding, “unprofitable” infrastructure that cannot outbid anyone (the public-goods problem of Stage 12.1); so most companies land on a **hybrid** — a base quota by rule, the surplus by price. Stage 19.3 pushes the same question to auctions for LLM inference capacity.

**A/B testing is a borrowed market.** Seen from this lesson, the A/B test of Stage 16.4 is a company's answer to the knowledge problem: **you don't know which version is better, nobody can report it to you, so let action speak.** Like the price system it is a “discovery procedure” (Hayek's 1968 phrase), moved inside the firm.

**Compute it: dispatch algorithm vs bid board.** A delivery platform gets 100 jobs an hour with 300 couriers online. Two designs:

- **Design A, algorithmic dispatch (a mechanism):** the platform assigns each job by distance and estimated time; couriers cannot refuse. Information needed each cycle: each courier's location, status and estimated cost — about 300 × 3 = 900 numbers every 30 seconds — plus a cost model. What it **cannot learn**: the courier has a school pickup at 3, knows a lane that never jams, has a sore knee today. So the nearest courier is not the cheapest. Suppose a courier's true opportunity cost per job is uniform between 4 and 12 yuan; distance-based dispatch selects couriers averaging about 8. The platform pays 9 per job, leaving roughly 1 — about 100 per hour.
- **Design B, a bid board (a market):** jobs are posted with a price and couriers take them voluntarily; untaken jobs rise in price every 30 seconds. Information needed: **one price per job** plus one bit per courier (take it or not). The lowest-true-cost couriers grab jobs first: takers average about 5–6, surplus about 3–4 per job, roughly 300–400 per hour — about three times design A. But it too has things it **cannot learn**: outlying jobs find no takers until the price hits 20, and the customer pays only 12 — the thin corners get dropped, perhaps 10–15% of jobs; price discovery takes a few rounds; and in the rush hour the congestion of Stage 7.4 leaves couriers no time to compare.

So large platforms run a hybrid: **bidding (or surge pricing) in the dense core, dispatch plus subsidies in the thin zones** — a split drawn along “who knows what, and when.” (Illustrative numbers, not any platform's statistics.)

**The crypto version.** The AMM of Stage 18.3 is elegant mechanism design: a constant-product formula, no reports, no matching. But where does its price come from? From arbitrageurs — from outside markets. The AMM does not discover prices; it **follows** them. Before designing an on-chain mechanism, ask: **the price this mechanism needs — who discovers it, where, and with what knowledge?**

The discussion of internal markets and platform strategy above is an analytical framework, not investment or business advice.

### ⑥ Limits of the critique: Hayekian laziness, the documented failures of markets, and the record of market design

**First, Hayek's argument can excuse any absence of design.** “You cannot possibly know enough” can be said of any rule. Pushed to the limit it abolishes firms, contracts and law — yet Hayek spent hundreds of pages in *The Constitution of Liberty* (1960) and *Law, Legislation and Liberty* (1973) on **which rules ought to be designed.** The knowledge problem constrains the **content** of design (don't pretend to know specific costs and preferences), not its **existence**.

**Second, markets fail in documented ways, and mechanisms fix them.** Public goods (Stage 12.1): prices cannot make anyone pay for a lighthouse, because free-riding is dominant; VCG and quadratic funding exist for exactly this. Asymmetric information (Stage 4.2): in a lemons market the price system transmits the *wrong* signal and drives the good cars out; screening, certification and warranties are designed patches. Coordination failure (Stage 2.2): with multiple equilibria a price does not say which one to go to; focal points have to be made. Each failure is a short circuit in the telegraph; each repair is mechanism design.

**Third, market design's record is real — precisely because designers stayed close to the knowledge they had.** The residency match has run since 1952; spectrum auctions (Stage 15.2) have raised hundreds of billions of dollars worldwide since 1994; kidney exchange enables hundreds of otherwise impossible transplants a year in the United States. None looks like a planning board: designers set rules, never guess valuations, guarantee that honesty does not hurt, start small, keep revising. **That is treating Hayek's critique as a design constraint, not a design prohibition.**

**Fourth, markets are themselves designed.** Property rights, contract law, exchange rules, antitrust — Hayek's price system runs on a rulebook people wrote (Stage 12.5). “Markets vs design” is a false opposition; the real question is **at which layer to design, by whom, and how much.**

In one line: **before writing a rule, compute what it requires you to know. If the answer is “everyone's costs,” use a price; if the answer is “the rule itself,” design it.** Stage 13.5 turns that line into the entrepreneur's full method.
`,

  demo: "planner-vs-market",

  analogy: `
Imagine a university canteen deciding how much of each dish to cook. **Plan one: a survey.** Every Monday students fill in a form — what they want next week and what they'd pay — and the facilities office sets the menu from the tally. Trouble starts at once. Monday's answers have changed by Thursday (it's raining; they want soup). Some preferences can't be written down (“I know it when I smell it”). Some students inflate their votes so their favorite gets cooked in bulk (strategic reporting). And the new Sichuan chef has invented a dish that isn't on the form, so it can't appear until next week's survey.

**Plan two: stalls at posted prices.** Each stall posts a price, nudges it up when it sells out and down when food is left over. Students fill in nothing: they smell, glance at the price, pay or walk on. Cooks report no costs; they cook if “I'm willing at this price.” The new dish goes on sale today.

Plan two seems to win — but only when the canteen is large enough. With three stalls and twenty students, stalls under-cook to push prices up (thin markets, Stage 5.5); nobody offers the free broth (a public good); on the first day nobody knows what's good (asymmetric information). The facilities office should then not return to the survey but **repair that one spot**: guarantee a minimum supply, post ratings, subsidize new stalls — Roth's three diagnostics.

What Hayek says to the mechanism designer is as plain as this canteen: **don't imagine your survey can replace smelling the food.** The designer's reply is just as plain: **smelling the food won't make anyone pay for the broth.** Both are right, and both say the same thing — work out who knows what, then decide whether this spot runs on a price or on you.
`,

  misconceptions: [
    "**“Hayek proved mechanism design is wrong, because no designer can know all the information.”** — Mechanism design never assumes the designer knows the types; it assumes types **can be reported** and outcomes **can be computed**. Hurwicz defined informational efficiency starting from Hayek's question, and the Mount–Reiter and Jordan results that the competitive mechanism is informationally minimal are Hayek's argument formalized. The critique lands on four specific spots — unwritable types, intractable outcomes, options that aren't given, and a designer with interests — not on the premise of dispersed information.",
    "**“With big data and AI, the knowledge problem disappears and central planning becomes feasible.”** — Computing power weakens the computation problem (critique two), not the knowledge problem (one) or the innovation problem (three). Tacit knowledge lives in no database; the valuation of a new product does not exist before the product does; and an “internal planned economy” like Walmart reads tens of thousands of outside market prices every day as inputs — remove them and the algorithms have nothing to compute with. DeFi oracles are the crypto version of the same dependence.",
    "**“Markets have no incentive problems; only mechanisms have to worry about truth-telling.”** — With two traders both shade strategically; that is the Myerson–Satterthwaite setting. Markets are “approximately honest” only because they are thick: Roberts–Postlewaite 1976 and RSW 1994 show the gain from manipulation vanishes quickly as the number of traders grows. So Hayek's argument is strongest in thick markets and weakest in thin ones — precisely where mechanism design is most useful.",
    "**“Market design (Roth) means replacing markets with algorithms.”** — Roth's three diagnostics are thickness, congestion and safety; none is “replace prices.” The residency match and kidney exchange repair markets where prices are legally forbidden; spectrum auctions replaced hearings and lotteries, not a market. Market design's successes are almost all in places that had no good market to begin with, and the designers set rules without guessing valuations.",
    "**“The knowledge problem means companies should use markets everywhere internally.”** — Coase's 1937 answer: firms exist precisely because for some transactions command is cheaper than price. Internal compute auctions are worth trying, but their failures are textbook too — play-money budgets, hoarding, infrastructure that can't outbid anyone (public goods) — so most companies land on a hybrid: base quota by rule, surplus by price. The question is never “prices or rules” but “at this spot, who knows what.”",
  ],

  quiz: [
    {
      q: "What property of the price system is Hayek's 1945 tin example meant to illustrate?",
      options: [
        "Prices transmit only what each person needs to know, so most knowledge never has to be transmitted at all",
        "Prices tell every user why tin became more expensive",
        "Prices guarantee that tin ends up with the user who values it most",
        "A central planning board can set prices and thereby simulate a market",
      ],
      answer: 0,
      explain: "Not one tin user knows the cause, yet all adjust in the right direction. Hayek's point is that prices **economize** on knowledge — “the economy of knowledge with which it operates.” Efficiency guarantees belong to the welfare theorems, not to this argument, and board-set prices are Lange's proposal — the one Hayek was arguing against.",
    },
    {
      q: "Which statement best describes the relationship between Hurwicz and Hayek?",
      options: [
        "Hurwicz refuted Hayek by using mechanism design to prove that central planning can reach efficiency",
        "Hurwicz formalized Hayek's question by defining informational efficiency, and later work showed the competitive mechanism is informationally minimal in exchange economies",
        "Their work is unrelated: one studied knowledge, the other studied incentives",
        "Hurwicz proved the revelation principle, showing that dispersed knowledge can be fully centralized",
      ],
      answer: 1,
      explain: "Hurwicz attended Hayek's LSE lectures in 1938; his 1960/1972 papers restate the knowledge problem as “how large a message space does an allocation process need?” Mount–Reiter (1974) and Jordan (1982) proved the competitive mechanism is informationally minimal for Pareto-optimal allocation. Mechanism design is the knowledge problem formalized, not its opposite.",
    },
    {
      q: "The People's Republic of Walmart argues: big firms are planned economies inside, so a country could be too. Which reply from this lesson is the strongest?",
      options: [
        "Walmart's algorithms lack the computing power to scale to a national economy",
        "Walmart's employees report strategically, so its internal planning actually fails",
        "Walmart is an island of planning embedded in markets: it reads tens of thousands of outside prices every day as inputs, and without them its algorithms have nothing to compute with",
        "Walmart's success shows that big data has solved the knowledge problem",
      ],
      answer: 2,
      explain: "This is Coase's 1937 answer: the firm replaces price with command, but its boundary is set by transaction costs and its planning relies on outside prices as the unit of calculation (Mises). DeFi oracles have the same structure. Option A only addresses the computation problem, the weakest of the four critiques.",
    },
    {
      q: "A delivery platform is choosing between algorithmic dispatch and a bid board. According to this lesson, where is the bid board most likely to lose?",
      options: [
        "In the dense city core, where couriers are many and the market is thick",
        "When couriers carry large tacit costs the platform cannot observe (school pickups, sore knees, back-lane shortcuts)",
        "In the rush hour when hourly volume doubles",
        "In outlying areas where jobs are scarce, the market is thin, and the price must rise above what the customer will pay before anyone takes the job",
      ],
      answer: 3,
      explain: "The bid board wins on tacit costs (couriers know them and never report them) and in thick markets (approximate honesty). It loses in **thin corners** — the price must reach 20 while the customer pays only 12, so roughly 10–15% of such jobs are dropped. That is why big platforms bid (or surge) in the core and dispatch-plus-subsidize in thin zones.",
    },
    {
      q: "Which of the following is NOT one of the four Hayekian critiques of mechanism design?",
      options: [
        "Tacit and not-yet-discovered knowledge cannot be written into a type space",
        "Even with truthful reports, the outcome function may be intractable (NP-hard)",
        "In markets with many traders, each trader's gain from manipulating prices goes to zero",
        "The designer herself has interests and limited knowledge",
      ],
      answer: 2,
      explain: "Option C is the Roberts–Postlewaite (1976) and RSW (1994) result showing that **markets** become approximately strategy-proof when thick — a meeting point of the two camps, not a critique of mechanism design. The four critiques are knowledge (A), computation (B), innovation (mechanisms allocate given options while markets generate new ones), and the designer (D).",
    },
  ],

  further: [
    { label: "F. A. Hayek (1945), “The Use of Knowledge in Society”, American Economic Review — full text at Econlib", url: "https://www.econlib.org/library/Essays/hykKnw.html" },
    { label: "Stanford Encyclopedia of Philosophy: Friedrich Hayek — the knowledge problem and spontaneous order", url: "https://plato.stanford.edu/entries/friedrich-hayek/" },
    { label: "Nobel Prize 2007: Leonid Hurwicz — mechanism design and informationally decentralized systems", url: "https://www.nobelprize.org/prizes/economic-sciences/2007/hurwicz/facts/" },
    { label: "Nisan & Ronen (2001), “Algorithmic Mechanism Design”, Games and Economic Behavior — complexity enters mechanism design", url: "https://doi.org/10.1006/game.1999.0790" },
    { label: "Alvin Roth (2002), “The Economist as Engineer”, Econometrica — the methodology of engineering inside markets", url: "https://doi.org/10.1111/1468-0262.00335" },
  ],
};
