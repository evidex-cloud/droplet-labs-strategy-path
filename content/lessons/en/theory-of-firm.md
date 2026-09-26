---
id: theory-of-firm
prereqs: incomplete-contracts, optimal-contracts
demo: make-or-buy
---

# The Boundaries of the Firm: Coase, Williamson & 'Why Not Outsource Everything'

## @hook
If markets are so good at coordinating, why do firms exist at all — these islands that run on commands instead of prices? Coase's 1937 answer: **using the market costs something.** Finding prices, negotiating, contracting and enforcing are all expensive, so a firm pulls a task inside when doing it internally is cheaper than buying it, and pushes it outside when the reverse holds. Williamson turned that intuition into a testable theory: **the more specific the asset, the harder quality is to measure, the more frequent the transaction and the more uncertain the future, the more the task belongs inside the firm.** This lesson compresses the decisions a founder makes every week — make or buy, build or outsource, hire or contract, acquire or partner — into one picture of three crossing cost curves, and is honest about where that picture lies to you.

## @intuition
In 1932 a 21-year-old LSE student on a travelling scholarship toured Ford and General Motors plants, asking managers a question his professors considered naive: **if markets are so good, why don't you buy every part on the market?** And the mirror image: if coordination inside a company works so well, why isn't the whole economy one giant company?

The student was Ronald Coase. Five years later he wrote the answer up as a short paper, “The Nature of the Firm” (1937), which almost nobody read at the time. In 1991 it earned him the Nobel Prize.

His answer sounds like common sense, and yet it opened a door: **using the price mechanism is itself costly.** You must find a seller, compare prices, haggle, write a contract, monitor delivery, and litigate when it fails. These costs later acquired a name: **transaction costs**. When buying something on the market costs more in transaction costs than organizing it inside by fiat — “the boss decides” — the company pulls the task in. When the internal costs (layers of reporting, blunted incentives, bureaucratic drift) exceed what the market would charge, it pushes the task out. **The boundary of the firm sits exactly where those two costs are equal.**

Picture an enterprise-software startup. Should it write its own database? No — rent managed Postgres, billed by the hour. Should it build its own sales team? Harder: channel partners are cheap, but they carry ten products at once, you can't tell whether they pitched yours, the customer relationships live in their CRM, and when they raise their commission you swallow it. Should it train its own language model? Three years ago: “call an API.” Today some companies train their own — because their data, prompts and evaluation sets have become so **specific** to one vendor's model that switching gets dearer every year.

Three different-looking decisions share one question: **which features of this transaction decide whether it belongs on the market, in a long-term contract, or inside my company?** Oliver Williamson (Nobel 2009) gave three dimensions: **asset specificity** (once you invest for this particular partner, how much is the investment worth with anyone else?), **uncertainty** (how much of the future can't be written into a contract?), and **frequency** (how many times a year does this transaction recur?). Add two assumptions — people are boundedly rational, so contracts are incomplete ([[incomplete-contracts|Stage 10.3]]), and opportunistic, so they exploit gaps — and you can sort any transaction into market, hybrid or hierarchy.

Where this sits among its neighbours: [[optimal-contracts|Stage 10.1]] asked how to write incentive contracts **inside** a firm; [[incomplete-contracts|Stage 10.3]] asked how **asset ownership** decides bargaining power when contracts can't be complete. This lesson steps back to the most basic question — **why is there an inside and an outside at all, and where should the line go?** — and lays the foundation for [[startup-equity|Stage 10.5]]: whether you bring someone inside or contract with them determines which incentive tools you can use. Looking forward, [[gig-incentives|Stage 17.4]]'s gig platforms are firms dancing on the legal boundary, “employing” millions without employing anyone; and [[founder-strategy-ai|Stage 19.6]] asks the newest version of Coase's question: if AI agents push transaction costs toward zero, does the firm shrink to a core of pure judgment?

**In this lesson we break it into six pieces:**

- **① Coase's question: why firms exist — and why not one giant firm**
- **② Williamson's three dimensions: specificity, uncertainty, frequency and the fundamental transformation**
- **③ The property-rights synthesis and its correction: integration relocates incentives, it doesn't remove them**
- **④ Modern boundaries: outsourcing, platforms, open source, modularity and the cloud**
- **⑤ The founder's make-or-buy arithmetic: a scoring model and three worked cases**
- **⑥ Honest limits: can transaction costs explain anything after the fact?**

## @mechanics
### ① Coase's question: why firms exist — and why not one giant firm

Coase's argument has three steps.

**Step one: markets are not free.** In standard price theory prices are costless signals; Coase pointed out that every real use of the market has friction: **discovering prices** (who sells this, and for how much), **negotiating and contracting** (every deal renegotiated from scratch), and **enforcement** (what happens when the other side reneges). For some transactions these frictions are negligible (buying a bottle of water); for others they are so large the market barely functions (hiring an engineer “by the hour, on demand” to build a system only you will ever use).

**Step two: the firm is an alternative way around those costs.** Inside a firm, coordination runs on **authority** rather than prices: the boss says what to do today, with no fresh contract every morning. Coase described employment as the worker agreeing, “within certain limits,” to obey the employer — and that phrase is precisely the part of the contract left blank for authority to fill. What [[incomplete-contracts|Stage 10.3]] treated as a problem, the incompleteness of contracts, is in Coase's picture a feature: contracts can't be completed, so somebody has to be empowered to decide.

**Step three: the boundary is set at the margin.** A firm expands until organizing one more transaction internally costs as much as carrying it out on the market. In numbers: in-house costs 100; buying costs 90 plus 20 in negotiation, monitoring and default risk — 110 — so you make. If buying costs 90 plus 5, you buy. **The boundary of the firm is not fixed by technology; it is fixed by which side is cheaper.**

Now the mirror question: if authority is so handy, why not run the whole economy as one company? Coase gave half an answer — managerial attention is limited, and decisions degrade as the span widens. Armen Alchian and Harold Demsetz (“Production, Information Costs, and Economic Organization,” 1972) supplied the other half: in **team production**, individual contributions are hard to measure separately, so everyone has an incentive to free-ride ([[public-goods|Stage 12.1]]). Somebody must monitor the team — and the monitor needs an incentive too, so the monitor gets the residual income: that is what an “owner” is. The bigger the firm, the longer the chain of monitors, and the more diluted the incentives become. Michael Jensen and William Meckling (1976) went further: the firm is not a “person” at all but a **nexus of contracts** among shareholders, managers, employees, suppliers and creditors. Inside and outside differ not in kind but in contractual form.

Coase's framework has a soft spot: it says compare the costs on both sides without saying **what makes those costs high or low.** That question waited nearly forty years.

### ② Williamson's three dimensions: specificity, uncertainty, frequency and the fundamental transformation

Oliver Williamson, in Markets and Hierarchies (1975) and The Economic Institutions of Capitalism (1985), turned Coase's intuition into an operating machine. Two behavioral assumptions first: **bounded rationality** (Herbert Simon of [[bounded-rationality|Stage 8.1]] was his teacher, so contracts are necessarily incomplete) and **opportunism** — “self-interest seeking with guile,” including distorting information and reneging. Then three dimensions for every transaction:

**Asset specificity** is the heart of it. If an investment is worth 100 when serving this particular partner and only 30 with anyone else, the 70 is a **quasi-rent** — value locked into the relationship. It comes in several flavours: site (a power plant at the mouth of a coal mine), physical asset (a die that only stamps your car door), human asset (an engineer who spent two years learning your legacy system), dedicated assets (capacity built for one customer), plus brand and timing.

**Uncertainty** determines how many holes the contract has: the harder the future is to foresee, the more often the parties hit a situation the contract didn't anticipate — and every such situation is a renegotiation.

**Frequency** determines whether a governance structure's fixed cost can be spread. A dedicated department for a transaction that happens once is wasteful; for one that happens fifty times a year, it pays.

Turn those dials and Williamson's key insight appears — the **fundamental transformation**: **competition before the contract, bilateral monopoly after it.** Put a job out to tender and ten suppliers compete; the price is fair. Once you choose one and both sides sink specific investments, the other nine are no longer real substitutes — switching writes off the investment. Now the supplier can say: “Costs went up, it's 15% more, or we walk.” This is the **hold-up problem** of [[incomplete-contracts|Stage 10.3]], and Williamson put it at the centre of the theory. A party who foresees being held up under-invests, and efficiency is lost.

So governance should be **matched** to transaction attributes:

- Low specificity, easily measured quality → **market** (spot purchases, competitive bids, pay-per-use).
- Medium specificity, frequent → **hybrid** (long-term contracts, exclusivity, joint ventures, franchising, relational contracts).
- High specificity, high uncertainty, frequent → **hierarchy** (bring it inside; settle disputes by authority).

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Williamson's picture: three governance costs rise at different rates with asset specificity</text><line x1="70" y1="250" x2="612" y2="250" stroke="var(--line)" stroke-width="1.5"/><line x1="70" y1="250" x2="70" y2="40" stroke="var(--line)" stroke-width="1.5"/><text x="612" y="270" text-anchor="end" font-size="11" fill="var(--muted)">asset specificity k →</text><text x="48" y="60" text-anchor="middle" font-size="11" fill="var(--muted)" transform="rotate(-90 48 60)">governance cost →</text><line x1="229" y1="250" x2="229" y2="50" stroke="var(--line)" stroke-width="1" stroke-dasharray="4 4"/><line x1="394" y1="250" x2="394" y2="50" stroke="var(--line)" stroke-width="1" stroke-dasharray="4 4"/><text x="229" y="268" text-anchor="middle" font-size="11" fill="var(--muted)">k₁</text><text x="394" y="268" text-anchor="middle" font-size="11" fill="var(--muted)">k₂</text><text x="150" y="52" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--orange-ink)">market cheapest</text><text x="311" y="52" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--blue)">hybrid (long-term contract) cheapest</text><text x="503" y="52" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--green)">hierarchy (make) cheapest</text><line x1="70" y1="215" x2="612" y2="59" stroke="var(--orange)" stroke-width="2.5"/><line x1="70" y1="190" x2="612" y2="120" stroke="var(--blue)" stroke-width="2.5"/><line x1="70" y1="160" x2="612" y2="140" stroke="var(--green)" stroke-width="2.5"/><text x="560" y="78" text-anchor="end" font-size="11" fill="var(--orange-ink)">market: hold-up loss climbs steeply with k</text><text x="560" y="112" text-anchor="end" font-size="11" fill="var(--blue)">hybrid: the contract damps part of the hold-up</text><text x="560" y="160" text-anchor="end" font-size="11" fill="var(--green)">hierarchy: high fixed bureaucracy, almost flat in k</text><circle cx="229" cy="169" r="6" fill="var(--surface-2)" stroke="var(--ink)" stroke-width="2"/><circle cx="394" cy="148" r="6" fill="var(--surface-2)" stroke="var(--ink)" stroke-width="2"/><text x="96" y="232" text-anchor="start" font-size="10.5" fill="var(--muted)">low k: cheap search, no hold-up</text><text x="300" y="232" text-anchor="middle" font-size="10.5" fill="var(--muted)">mid k: sign long, build the relationship</text><text x="503" y="232" text-anchor="middle" font-size="10.5" fill="var(--muted)">high k: bring it inside</text></svg><figcaption>Asset specificity k on the horizontal axis, governance cost on the vertical. The market has the lowest fixed cost but the steepest slope (hold-up losses climb with k); hierarchy has the highest fixed cost but is nearly flat; hybrids sit between. The two crossing points k₁ and k₂ cut the axis into three regions — that is the entire make-or-buy theory in one picture. The demo lets you drag these lines around.</figcaption></figure>

The picture carries solid evidence. **Monteverde and Teece (1982)** studied 133 automotive components at GM and Ford: the more engineering effort a component required (higher human-asset specificity), the more likely it was made in-house. **Joskow (1985, 1987)** studied US coal and power: “mine-mouth” plants built beside a mine (site specificity) almost always bought coal under 20- to 50-year contracts rather than on the spot market, with more elaborate price-adjustment clauses the longer the contract. **Masten (1984)** studied 1,887 components at an aerospace contractor: the more specialized and complex the design, the more likely the part was made internally. Three industries, three methods, one direction — specificity pulls the boundary inward.

### ③ The property-rights synthesis and its correction: integration relocates incentives, it doesn't remove them

The Grossman–Hart–Moore (GHM) model of [[incomplete-contracts|Stage 10.3]] supplied the mathematics Williamson lacked: **what exactly does integration change?** The answer: **residual control rights** — the right to decide whatever the contract left unsaid. After you acquire your supplier, hold-up doesn't vanish; it changes direction. Before, the supplier's manager could threaten to stop shipping. Now he is your employee and can't walk off with the assets — but he no longer owns the full return on his effort, so his incentive to invest **falls**. GHM's conclusion: **give the asset to whichever party's investment matters more**; integration's price is the blunted incentives of the acquired side.

Founders know this cost as the acquired founder who coasts: money in hand, control gone, out the door the day the lock-up expires, leaving the acquirer with a shell. Not a character flaw — the equilibrium once residual control changes hands.

Bengt Holmström and John Roberts (“The Boundaries of the Firm Revisited,” 1998) argued that treating the firm merely as a hold-up-solving device is too narrow. Three things it cannot explain:

- **Firms deliberately use low-powered incentives.** [[optimal-contracts|Stage 10.1]] showed that under multitasking, high-powered incentives push people toward whatever is measurable. Firms hire employees rather than contractors often precisely to **switch off** high-powered incentives — so an engineer will help a colleague, write documentation, or maintain the old system nobody looks at. Markets deliver high-powered incentives; firms provide an environment where people can afford not to keep score.
- **Knowledge and routines can't be priced.** Toyota's supplier network and Japanese keiretsu are long-term, deep “hybrids” with engineers seconded both ways; Nike owns almost no factories yet tightly controls design and brand. These boundaries are stable because of reputation ([[reputation|Stage 3.3]]) and repeated play ([[folk-theorem|Stage 3.1]]), not ownership. Bruce Kogut and Udo Zander's knowledge-based view (1992) says firms exist because **tacit knowledge** — unarticulable, uncontractible, transferable only by working together — has no market price. Hayek (1945) showed prices carry dispersed knowledge ([[hayek-critique|Stage 13.3]]); firms carry the part prices can't.
- **Integration changes several things at once** — who holds residual control, who sees which information, whose reputation is on the line, which incentive instruments are available. Make-or-buy is never a single-axis comparison.

For founders: **acquiring a supplier or complementor is a boundary move.** Worth it when hold-up genuinely threatens your core (they can cut off a critical input at will); value-destroying when what you are really buying is the drive of a few key people, and the acquisition is precisely what switches it off.

### ④ Modern boundaries: outsourcing, platforms, open source, modularity and the cloud

Every big boundary shift of the past three decades reads through this lens.

**The 1990s outsourcing and offshoring wave.** Falling communication costs, standardized processes and measurable quality (yields, delivery times) lowered both the intercept and the slope of the market line. Apple and Foxconn are the textbook case: Apple keeps design, software, brand and retail (highest specificity, hardest to measure) and hands assembly (medium specificity, highly measurable, enormous volume) to a long-term, deeply bound partner. **Not a spot market, not its own factories — a hybrid**: Apple pays for specialized equipment on Foxconn's lines and stations engineers there, a thicket of “quasi-integration” devices that hold the hold-up risk down.

**Platforms: employers that don't employ.** Uber and delivery platforms “employ” millions without an employer's obligations: the algorithm is the authority (dispatching, rating, pricing) while assets (cars, phones) and risk stay outside. That is a new hybrid — and a legal boundary fight: courts and legislatures arguing whether drivers are employees or contractors are, at bottom, arguing where Coase's line should go. [[gig-incentives|Stage 17.4]] shows how platforms use bonuses, rankings and algorithmic management to get hierarchy-like control without an employment contract.

**Open source and the commons: a third mode.** Yochai Benkler's “Coase's Penguin” (2002) argued that Linux and Wikipedia are neither market (no prices) nor hierarchy (no boss) but **commons-based peer production**: people self-select tasks and enforce norms through reputation. Where tasks are modular, contributors many and motivations diverse, it beats both — the digital sibling of Ostrom's commons governance in [[commons-ostrom|Stage 12.2]].

**Modular versus integrated architectures.** Carliss Baldwin and Kim Clark's Design Rules (2000): once a product's interfaces are standardized (the PC bus, USB, HTTP), **specificity at the interface drops to zero**, and markets can replace hierarchy on either side. That is why the IBM-compatible PC broke a vertically integrated industry into horizontal layers — chips, operating systems, drives, assembly — each competing separately. Clayton Christensen described a cycle: when performance isn't good enough, integrated architectures win (every layer must be tuned to the limit); once performance overshoots, modularity wins and value flows to the scarcest layer; then a new bottleneck appears and integration returns. Apple — loser of the modular PC era, winner of the custom-silicon era — has walked the whole loop.

**Cloud and APIs: the collapse of specificity and the birth of new specificity.** Cloud services crushed the specificity of “running your own data centre” to nearly zero: standard interfaces (S3, Postgres, Kubernetes) make switching cheap, so nearly every company pushed infrastructure outside the boundary. But new specificity is growing: **where your data lives**, **switching costs** (proprietary services, egress fees), and the difficulty of **multi-homing** ([[platform-competition|Stage 11.4]]'s two-sided-market language). Vendors are deliberately re-specializing the standard interface — which is why “portability” has become a core procurement clause: it is your future self lowering the slope of the market line.

### ⑤ The founder's make-or-buy arithmetic: a scoring model and three worked cases

Compress the theory into a table you can fill with numbers. Six questions:

1. **Asset specificity** (0–1): if I invest for this partner, what is it worth with anyone else?
2. **Quality measurability** (0–1): at acceptance, can I tell whether they cut corners?
3. **Frequency** (times per year).
4. **Uncertainty** (0–1): how much of next year can I write into a contract today?
5. **Strategic importance** (0–1): is this my moat?
6. **Scale**: the annual cost magnitude (decides whether internal fixed costs can be spread).

Then estimate annual cost under three governance modes (the demo uses exactly these formulas, every coefficient editable):

$$
\begin{aligned}
\text{Market} &= \text{vendor price} + \text{search and negotiation } (\propto \text{frequency})\\
&\quad + \text{expected hold-up loss } (\propto \text{specificity} \times \text{uncertainty})\\
&\quad + \text{quality risk } (\propto \text{unmeasurability} \times \text{strategic importance})\\
&\quad + \text{capability leakage}\\[4pt]
\text{Hybrid} &= \text{slightly higher contract price}\\
&\quad + \text{fixed cost of setting up and maintaining the contract}\\
&\quad + \text{damped hold-up}\\
&\quad + \text{renegotiation risk } (\propto \text{uncertainty} \times \text{specificity})\\
&\quad + \text{damped quality risk}\\[4pt]
\text{In-house} &= \text{management overhead}\\
&\quad + \text{wage bill (no vendor scale advantage)}\\
&\quad + \text{incentive-dilution cost (rising with scale)}\\
&\quad + \text{residual hold-up and quality risk}
\end{aligned}
$$

**Case one: in-house sales team versus channel partners.** An enterprise-software company whose sales capacity costs about 300 a year (thousands of dollars, say). A channel partner spreads its cost across several products, so its price is roughly 228; but fifty big deals a year are each negotiated separately (roughly 75), the customer relationships sit in the partner's hands (specificity 0.55, uncertainty 0.5, expected hold-up roughly 86), you can't see whether they pitched your product (measurability 0.5, strategic importance 0.8, quality risk roughly 81), plus roughly 29 of capability leakage (you never learn what customers think). Total: about **499**. A three-year exclusive channel agreement (hybrid): contract price 243, set-up and maintenance 40, hold-up damped to 30, renegotiation risk 12, quality risk 41, leakage 14 — about **380**. Build the team: overhead 10, wages 300, incentive dilution 27 (small scale, so limited), residual hold-up 8, quality 8 — about **353**. Verdict: **build** — but by only about 27, hardly a landslide.

Now pull the “standardize the interface” lever: write the playbook, demo script, price sheet and deal criteria so anyone can execute them (specificity 0.55 → about 0.22; measurability 0.5 → about 0.65). Recompute: market about 423, hybrid about 343, in-house about 346 — **the boundary has moved to hybrid**. That is the economics of the standard SaaS sequence: build sales in-house to discover the playbook, then hand the standardized part to channels.

**Case two: language model via API or in-house.** Start: you call a general-purpose API, data not yet accumulated, prompts improvised (specificity 0.3, measurability 0.8, contract renegotiated four times a year, uncertainty 0.5, importance 0.4, small scale). The three modes come out at roughly 107 (market), 113 (hybrid), 119 (in-house) — **call the API**. Two years later your evaluation sets, fine-tuning data and prompt engineering are bound to this vendor's model behaviour (specificity 0.8) and model quality is your core differentiator (importance 0.8). Recompute: market about 140 (every model update forces a rework and you have no leverage on price), hybrid about 129, in-house about 122 — **the boundary has moved inward**. The lesson is not “always build your own”; it is that **specificity grows over time**, so today's cheapest option gets expensive without your noticing. Hold specificity down from day one — an abstraction layer, multi-vendor evaluations, portable data formats — a small spend that buys future bargaining power.

**Case three: hire or contract.** Same logic, applied to people. Measurable, one-off, no secrets → contractor (market). Ongoing, requiring your specific systems and network (high human-asset specificity), output not inspectable item by item → employee (hierarchy). The middle — outsourcing partners, retainers — is hybrid. [[startup-equity|Stage 10.5]] shows that once someone is inside, your toolkit becomes equity, vesting and promotion rather than piece rates.

One famous attempt to push market logic **inside** the hierarchy: as widely reported, around 2002 Jeff Bezos required all Amazon teams to exchange data and functionality only through standardized, externalizable APIs — no back doors — with teams capped at a size “two pizzas can feed.” That is **deliberately lowering specificity between modules inside the firm**, so every team can be replaced, measured, even sold to outsiders (AWS grew out of this). The cost, already named: once interfaces harden, deep cross-team collaboration gets harder.

On acquisitions once more: buying a supplier or complementor, ask first whether hold-up truly threatens your core (can they cut you off?), then whether you are buying assets or people's drive — integration preserves the former and erodes the latter. This lesson discusses frameworks and historical cases only; **it is not investment or legal advice.**

**The AI-era question.** If AI agents take on task after task with near-zero search, negotiation and execution costs, the **intercept** of the market line falls sharply, and Coase's logic runs in reverse: what is left for the firm? One candidate answer — **judgment**, **accountability**, and **quality that can't be measured**. The cost of an AI contractor is not the prompt; it is **verification**. If verifying an output costs more than doing the job yourself, the boundary doesn't move outward. [[founder-strategy-ai|Stage 19.6]] pushes this to the limit: as information asymmetry collapses, a startup's boundary may shrink to a tiny “judgment core,” with prompt-and-verify cost as the new transaction cost. [[ai-agents-players|Stage 19.1]] asks the complement: when AI agents become players themselves, contracting with each other, how should Williamson's opportunism assumption be rewritten?

### ⑥ Honest limits: can transaction costs explain anything after the fact?

The critics first, in their strongest form.

**Simon's challenge (“Organizations and Markets,” 1991).** A Martian looking at Earth's economy through a telescope would see vast green areas (organizations) connected by thin red lines (market transactions). Most economic activity happens **inside** organizations, not between them; explaining the firm as a patch for market failure casts the lead actor as an extra. Worse, what actually makes organizations work is **authority, identification and loyalty**: people obey and exert effort mostly not because they ran a cost–benefit calculation but because “this is who we are.” Transaction-cost theory has almost nothing to say about that engine.

**Ghoshal and Moran's warning (1996).** Assume people are opportunistic and design the firm accordingly — surveillance, safeguards, high-powered incentives — and you tell employees the company doesn't trust them; opportunism becomes a **self-fulfilling prophecy** ([[reciprocity-trust|Stage 9.2]] showed the effect in trust games). Management theories are dangerous, they argued, because they get believed, and belief makes them true.

**The falsifiability problem.** “Transaction costs” are hard to measure directly, so any arrangement can be rationalized after the fact as “the one that minimized them.” A theory that explains everything explains nothing. The remedy is what Monteverde–Teece and Joskow did: **observable proxies** (engineering effort, distance, complexity), predictions **in advance**, then data — the “operationalization” Williamson himself insisted on.

**The firm is also a legal and social entity.** Limited liability, legal personhood, the ability to sue and be sued — these let a firm own assets, sign long contracts and outlive generations of members, and none of it follows from three dimensions. David Kreps's “Corporate Culture and Economic Theory” (1990) builds a bridge: where contracts are silent, culture acts as a **focal point** ([[coordination-focal|Stage 2.2]]) — “here is what we usually do when the contract doesn't say” — which lets the long-run reputation game run. Culture is a coordination device, not decoration. [[institutions-equilibria|Stage 12.5]] takes the “institutions as equilibria” view to a larger scale.

The answer: transaction-cost economics doesn't have to explain everything. It is best at **questions at the margin** — holding all else fixed, which way do rising specificity and falling measurability push the boundary? There its predictions have been confirmed again and again. On “why do people inside organizations work hard,” it needs [[optimal-contracts|Stage 10.1]]'s contract theory, [[fairness|Stage 9]]'s social preferences and Simon-style organizational behaviour to fill the gap. **Three lenses correcting one another** — which is what this course said on day one.

## @analogy
Imagine you run a small restaurant. Rice, oil, vegetables — you buy them at the market, whoever's cheapest; switching stalls tomorrow costs nothing: **market**. The sauce for your signature dish — a small workshop makes it to your recipe; they modified their equipment for it, and you don't want to explain the recipe to a new supplier every week, so you signed a one-year contract with a locked price and a confidentiality clause: **hybrid**. The head chef — you can't “hire someone by the hour who knows your signature dish” every morning; that skill was built in your kitchen and is worth much less anywhere else, and you can't tell by looking whether he skimped on an ingredient today. So the chef is your employee, on salary and profit share: **hierarchy**.

Three arrangements for the same broad job — turning food into dishes — because **specificity**, **measurability** and **frequency** differ. Then one day the sauce workshop says: “Ingredients went up, thirty percent more or we stop shipping,” and you discover you've been held up — the equipment is theirs, and your recipe can't be made without it. Three exits: swallow it (stay on the market and bleed), sign a tighter contract that spells out who owns the equipment (a firmer hybrid), or buy the workshop (hierarchy). Once you buy it, the owner becomes your employee and never again stays up late improving the sauce — because if it gets better, the gain is yours. You solved the hold-up and lost a person's drive.

That is the whole drama of the firm's boundary: **every line is drawn between the risk of being held up and the cost of switching off someone else's motivation.** Coase asked the question, Williamson taught you to compute it, Hart reminded you not to forget that person's motivation, and Simon reminded you not to treat everyone in the restaurant as a calculating machine.

## @misconceptions
- **“Firms exist because they are more efficient than markets.”** — Coase's claim is **conditional**: firms beat markets on some transactions (high specificity, hard to measure, frequent) and markets beat firms on others (standardized, measurable, occasional). The boundary sits where the two costs are equal. “Firms are always more efficient” and “markets are always more efficient” both mistake a marginal proposition for an absolute one.
- **“Outsourcing means shedding cost.”** — Outsourcing swaps production cost for transaction cost: search, negotiation, monitoring, hold-up risk, quality risk. When asset specificity is high (they invested specifically for you, or you for them) and quality can't be inspected at acceptance, those costs can dwarf the wages you saved. The wave of 1990s outsourcing later brought back in-house is largely the story of underestimating that line item.
- **“Acquiring the supplier eliminates the hold-up problem.”** — Integration only **relocates** hold-up. The acquired manager can no longer threaten to stop shipping, but he also no longer owns the full return on his effort, so his investment incentive falls (Grossman–Hart–Moore, [[incomplete-contracts|Stage 10.3]]). The acquired founder who leaves the day the lock-up expires is this mechanism's most common face. Integration preserves assets; it erodes people's drive.
- **“Of Williamson's three dimensions, only specificity matters.”** — Specificity is the core, but **measurability** pushes the boundary independently: even at near-zero specificity, if you can't tell good work from bad at acceptance (brand representation, customer service, research), the firm tends to bring the task inside and replace pay-for-results with observation and authority. Holmström–Roberts (1998) stress that a major function of the firm is precisely to provide an environment of **low-powered incentives**. Lower measurability in the demo and watch it happen.
- **“Transaction-cost theory has been proven right.”** — Its directional prediction (specificity up → boundary inward) has strong evidence (Monteverde–Teece 1982, Joskow 1985, Masten 1984), but “transaction costs” themselves resist direct measurement, so the theory can rationalize almost any arrangement after the fact; Simon (1991) noted it says almost nothing about authority, identification and loyalty inside organizations; Ghoshal–Moran (1996) argued the opportunism assumption can be self-fulfilling. The honest use is as one lens, not the whole truth.

## @quiz
1. What is Coase's (1937) core answer to “why do firms exist”?
   - [ ] Firms can exploit economies of scale and markets cannot
   - [ ] People inside firms are more honest than people on markets
   - [x] Using the price mechanism is itself costly (finding prices, negotiating, contracting, enforcing); when organizing a transaction internally is cheaper than doing it on the market, the firm brings it inside
   - [ ] Governments force people into firms by law
   > Coase's argument is about **transaction costs**: the market is not free. The boundary of the firm lies where “the marginal cost of organizing one more transaction internally equals the cost of doing it on the market.” Economies of scale belong to production technology, not Coase's argument; honesty and legal compulsion are not his answer.

2. What does Williamson mean by the “fundamental transformation”?
   - [x] Many competitors before the contract; after specific investments are sunk, a bilateral monopoly — and hence hold-up risk
   - [ ] Firms turn from market-like into hierarchical organizations as they grow
   - [ ] Opportunists gradually become cooperators in long-term relationships
   - [ ] Technical progress pushes all transactions toward the market
   > **Competition ex ante, bilateral monopoly ex post**: once both sides have sunk assets valuable only to each other, the other bidders are no longer real substitutes and either side can threaten renegotiation — the hold-up problem of [[incomplete-contracts|Stage 10.3]]. It is the mechanism by which specificity pulls the boundary inward.

3. Which empirical finding most directly supports “higher asset specificity → more in-house production”?
   - [ ] Tobacco profits rose after the 1971 TV advertising ban
   - [ ] Tit for tat won Axelrod's tournament
   - [ ] Low offers are frequently rejected in laboratory ultimatum games
   - [x] Monteverde and Teece (1982) found that GM and Ford components requiring more engineering effort were more often made in-house
   > Monteverde–Teece used **engineering effort** as a proxy for human-asset specificity and found it strongly predicts making over buying; Joskow (1985/1987, mine-mouth coal contracts) and Masten (1984, aerospace parts) point the same way. The other three belong to the prisoner's dilemma, repeated games and fairness preferences respectively.

4. A startup considers acquiring its critical component supplier. According to Grossman–Hart–Moore and Holmström–Roberts, what is the most likely **cost** of the acquisition?
   - [ ] The supplier's assets will depreciate
   - [x] The acquired side (the supplier's managers and team) loses its claim on residual returns, so its incentives to invest and exert effort fall
   - [ ] Search and negotiation costs rise
   - [ ] Hold-up risk rises
   > Integration transfers residual control to the acquirer and lowers hold-up risk, but the acquired side no longer owns the full return on its effort, so **incentives blunt** — “integration relocates incentives, it doesn't remove them.” It preserves assets and tends to lose people's drive.

5. A SaaS company standardizes its sales playbook, demo script and price sheet; recomputing with this lesson's model, the boundary moves from “build the sales team” to “channel partners.” What is the essence of that change?
   - [ ] Higher frequency raised the market's cost
   - [ ] Higher uncertainty made contracts more incomplete
   - [x] Standardization lowered asset specificity and raised quality measurability, shifting the market/hybrid cost lines down
   - [ ] Larger scale lowered internal incentive-dilution cost
   > This is the micro version of Baldwin–Clark's “standardized interfaces let markets replace hierarchy at the interface”: a standardized playbook lets any channel execute (specificity down) and deal criteria let you inspect results (measurability up), so market and hybrid costs fall and the boundary moves outward. Bezos's API mandate does the same thing, only inside the firm.

## @further
- [Ronald H. Coase (1937), “The Nature of the Firm”, Economica — where it all begins](https://onlinelibrary.wiley.com/doi/10.1111/j.1468-0335.1937.tb00002.x)
- [Nobel Prize in Economic Sciences 2009: Oliver E. Williamson (shared with Elinor Ostrom) — official page and background](https://www.nobelprize.org/prizes/economic-sciences/2009/williamson/facts/)
- [Bengt Holmström & John Roberts (1998), “The Boundaries of the Firm Revisited”, JEP — the correction: low-powered incentives, knowledge and reputation](https://www.aeaweb.org/articles?id=10.1257/jep.12.4.73)
- [Herbert A. Simon (1991), “Organizations and Markets”, JEP — the strongest critique: the Martian sees organizations, not markets](https://www.aeaweb.org/articles?id=10.1257/jep.5.2.25)
- [Carliss Baldwin & Kim Clark (2000), Design Rules: The Power of Modularity, MIT Press — how modularity lets markets replace hierarchy](https://mitpress.mit.edu/9780262024662/design-rules/)
