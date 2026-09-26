---
id: strategy-frameworks
prereqs: oligopoly-models, entry-deterrence, bargaining
demo: value-net-analyzer
---

# Strategy through Game Theory: Porter's Five Forces, the Value Net & Co-opetition

## @hook
The strategy frameworks taught in business school — Porter's five forces, Brandenburger and Nalebuff's value net, the resource-based view — look like checklists, but every line of them translates into a game you have already solved. The five “forces” are an oligopoly game, an entry game, two bargaining problems and a cross-elasticity of demand; the value net's extra player, the **complementor**, is a player in a cooperative game; and what each player can walk away with is capped by its **added value** — the pie with them in it minus the pie without them. This lesson takes the frameworks apart into their game-theoretic components, works a one-buyer-two-suppliers example that shows **why a single duplicate supplier drives bargaining power to zero**, and ends with a six-step game-theoretic strategy sheet for founders.

## @intuition
In 1980 Michael Porter, a Harvard Business School professor with a Harvard economics PhD, published Competitive Strategy and compressed industrial-organization economics into a one-page picture managers could use: the **five forces**. An industry's profit is pulled apart by rivalry among existing competitors, the threat of new entrants, the bargaining power of suppliers, the bargaining power of buyers, and the threat of substitutes. Wherever a force is strong, profit leaks out. Porter's advice followed: **pick an industry where the five forces are weak, then build walls.**

Sixteen years later two game theorists — Adam Brandenburger at Harvard and Barry Nalebuff at Yale — wrote Co-opetition (1996) and added the character Porter had left out: the **complementor**. Intel and Microsoft are neither rivals nor supplier and buyer, yet the better one is, the more the other is worth; more apps make a phone more valuable, more chargers make an electric car more valuable. They also gave a definition you can compute: a player's **added value** is what the whole game can create with that player minus what it can create without them — the ceiling on what the player can take at the bargaining table.

Both frameworks tend to be taught as lists to memorize. This lesson does something more useful: **it translates each line back into a game you already know.**

- Porter's “rivalry” is the Cournot and Bertrand game of [[oligopoly-models|Stage 11.1]]: how many players, how similar the products, whether they compete on price or quantity — that is what determines how far profit is squeezed.
- The “threat of entry” is the entry game of [[entry-deterrence|Stage 11.2]]: a barrier is not a wall, it is a **commitment** that makes an entrant expect to lose money.
- “Supplier and buyer power” is the bargaining problem of [[bargaining|Stage 2.5]]: whoever has the better **outside option**, whoever has more alternatives, takes the larger slice.
- “Substitutes” are the cross-elasticity of demand — the thing that caps how high your price can go.

Once translated, Porter and Brandenburger are saying the two halves of one sentence: **strategy is choosing which game to play, and then, inside that game, making your own added value large and everyone else's small.** Price wars, patent walls, ecosystem alliances, open source, rationing supply — these apparently unrelated moves are all edits to a game's players, rules or payoffs: the mechanism-design mindset of [[what-is-mechanism-design|Stage 5.1]] with a company as the designer.

Why should a founder care? Because the two most common ways startups die are two miscalculations. One is building a product customers love and never making money — **creating value without added value**, because a substitute always exists. The other is fighting an incumbent in a war that could not be won, when the startup could have been its complementor. The AI era puts this in front of every founder: the foundation-model company is both your supplier and your potential competitor, so what, exactly, is the added value of your application? [[founder-strategy-ai|Stage 19.6]] devotes a lesson to that; this one sharpens the tools first.

**In this lesson we break it into six pieces:**

- **① Five forces as five games: why structure determines profit**
- **② The value net and added value: the core, the Shapley value, and “one duplicate and you're at zero”**
- **③ Creating vs capturing value: the wedge, isolating mechanisms, and the game-theoretic critique of the resource-based view**
- **④ Co-opetition patterns with numbers: the join-or-fight 2×2 against an incumbent**
- **⑤ The founder's game-theoretic strategy sheet: six steps on a B2B SaaS case**
- **⑥ Honest limits: frameworks are checklists, not theories**

## @mechanics
### ① Five forces as five games: why structure determines profit

Start with the strongest version of Porter. His central claim: **industry structure explains persistent differences in profitability.** Equally clever managers earn wildly different returns in airlines and in software — not because of who they are but because of where they are. There is evidence: McGahan and Porter (1997) decomposed the variance of U.S. business-unit profitability and found industry effects of roughly 19% and business-unit effects of roughly 32% (approximate; Rumelt's 1991 estimate on other data put the industry share nearer 8%). So **the industry matters, but who you are matters more** — we return to that in part ③.

**Force 1: rivalry = the oligopoly game.** [[oligopoly-models|Stage 11.1]] did the arithmetic. With \(n\) identical Cournot firms, demand \(P = a - bQ\) and marginal cost \(c\), each firm earns

$$
\pi = \dfrac{(a - c)^{2}}{b\,(n + 1)^{2}}
$$

Monopoly (\(n = 1\)) earns \((a - c)^{2}/(4b)\); \(n = 2\) cuts that by 56%; \(n = 4\) leaves 16% of it. With homogeneous products and price competition (Bertrand), two firms drive price to cost. Porter's “number of competitors,” “differentiation,” “fixed-cost share” are parameters of these models: \(n\), the elasticity of substitution, and whether \(n\) firms can play as one through the tacit collusion of [[collusion-cartels|Stage 3.4]].

**Force 2: threat of entry = the entry game.** From [[entry-deterrence|Stage 11.2]]: entry costs a sunk \(F\) and earns \(\pi(n+1)\); the entrant stays out when \(\pi(n+1) < F\), so the sustainable number of firms \(n^{*}\) satisfies \(\pi(n^{*}) \ge F > \pi(n^{*}+1)\). With \((a - c)^{2}/b = 900\) and \(F = 40\): at \(n = 3\), \(\pi = 900/16 \approx 56 > 40\); at \(n = 4\), \(\pi = 36 < 40\). The market holds three firms. Porter's “scale, patents, distribution, brand, switching costs” are **commitments** that raise \(F\) or lower \(\pi(n+1)\) — and, as in [[chicken-commitment|Stage 2.3]], only credible ones count. “We will fight a price war” is not a barrier; a plant with excess capacity already built is.

**Forces 3 and 4: supplier and buyer power = bargaining.** [[bargaining|Stage 2.5]]'s result: each side gets its **outside option** plus half of what remains (the Nash bargaining solution). A “strong” supplier has a good outside option (other buyers waiting) while yours is bad (no other supplier). Porter's “supplier concentration,” “switching costs,” “threat of forward integration” all describe **the number and closeness of substitutes** — which part ②'s added value makes exact.

**Force 5: substitutes = the cross-elasticity of demand.** Substitutes sit outside your industry but set how steep your demand is: Coca-Cola's ceiling is set not only by Pepsi but by coffee and tea. In the model they lower \(a\) and raise \(b\), shrinking \((a - c)^{2}/b\).

Translated, Porter's “pick a well-structured industry and build barriers” becomes: **choose which game to enter, and invest in changing its parameters (\(n\), \(F\), outside options, cross-elasticity).** The demo's second tab is exactly those five parameters and a profit index.

### ② The value net and added value: the core, the Shapley value, and “one duplicate and you're at zero”

Brandenburger and Nalebuff's **value net** is a cross: you in the middle, customers above, suppliers below, competitors left, **complementors** right. Their definition: a player is your complementor if customers value your product more when they also have the other player's. Hardware and software, consoles and games, electric cars and chargers, foundation models and applications. Porter's picture has no such role because in the five-forces world everyone else is taking profit from you; in the value-net world some players **make the pie bigger.**

Their second contribution was to make “who can take how much” a number, using **cooperative game theory** — in the lineage of [[lineage-1944-2020|Stage 0.3]] but rarely developed in the main course. Let \(N\) be the set of all players and \(V(S)\) the most value the members of a subset \(S\) can create trading only among themselves. Player \(i\)'s **added value** is

$$
\mathrm{AV}(i) = V(N) - V(N \setminus \{i\})
$$

— the pie with you minus the pie without you. The **core** (Gillies, 1959) is the set of allocations in which every subset receives at least what it could create alone. Brandenburger and Stuart's 1996 “Value-Based Business Strategy” proved: **in the core, no player can receive more than its added value** (otherwise the others do better by cutting it out). Added value is the ceiling; how much you actually get is bargaining — [[bargaining|Stage 2.5]] again.

The smallest example. One buyer with willingness-to-pay 100; one supplier A with cost 60.

- \(V(\{\text{buyer}, A\}) = 100 - 60 = 40\); \(V(\{\text{buyer}\}) = 0\); \(V(\{A\}) = 0\).
- \(\mathrm{AV}(\text{buyer}) = 40 - 0 = 40\); \(\mathrm{AV}(A) = 40 - 0 = 40\).

Their added values sum to 80 while the pie is only 40 — **neither can get its full added value**; the price lands between 60 and 100 depending on patience and bargaining.

Now add supplier B, also at cost 60.

- \(V(\{\text{buyer}, A, B\}) = 40\) (the buyer wants one unit; a second supplier creates no extra value).
- \(V(\{\text{buyer}, B\}) = 40\), so \(\mathrm{AV}(A) = 40 - 40 =\) **0**; likewise \(\mathrm{AV}(B) = 0\).
- \(V(\{A, B\}) = 0\), so \(\mathrm{AV}(\text{buyer}) = 40 - 0 = 40\).

**A's added value fell from 40 to 0 without any change to its product or cost.** The only core allocation gives the buyer the whole 40: price \(= 60\). This is the cooperative-game version of [[oligopoly-models|Stage 11.1]]'s Bertrand result, viewpoint flipped: not “competition lowers prices” but “**your bargaining power is the degree to which others cannot do without you.**” If B's cost were 70, \(V(\{\text{buyer}, B\}) = 30\) and \(\mathrm{AV}(A) = 40 - 30 = 10\): A captures at most 10 and the price tops out at 70 — A's ceiling is exactly how much cheaper it is than its nearest substitute.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The value net (left) and computing added value (right): one duplicate supplier, and A's ceiling is zero</text><line x1="160" y1="78" x2="160" y2="146" stroke="var(--line)"/><line x1="160" y1="174" x2="160" y2="242" stroke="var(--line)"/><line x1="92" y1="160" x2="118" y2="160" stroke="var(--line)"/><line x1="202" y1="160" x2="228" y2="160" stroke="var(--line)"/><rect x="118" y="50" width="84" height="28" rx="6" fill="var(--green-soft)" stroke="var(--green)"/><text x="160" y="69" text-anchor="middle" font-size="11.5" fill="var(--ink)">Customers</text><rect x="118" y="242" width="84" height="28" rx="6" fill="var(--green-soft)" stroke="var(--green)"/><text x="160" y="261" text-anchor="middle" font-size="11.5" fill="var(--ink)">Suppliers</text><rect x="8" y="146" width="84" height="28" rx="6" fill="var(--red-soft)" stroke="var(--red)"/><text x="50" y="165" text-anchor="middle" font-size="11.5" fill="var(--ink)">Competitors</text><rect x="228" y="146" width="84" height="28" rx="6" fill="var(--blue-soft)" stroke="var(--blue)"/><text x="270" y="165" text-anchor="middle" font-size="11" fill="var(--ink)">Complementors</text><rect x="118" y="146" width="84" height="28" rx="6" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="2"/><text x="160" y="165" text-anchor="middle" font-size="12" font-weight="700" fill="var(--orange-ink)">You</text><line x1="330" y1="40" x2="330" y2="280" stroke="var(--line)" stroke-dasharray="3 3"/><text x="350" y="60" font-size="11" font-weight="600" fill="var(--ink)">Case 1: buyer WTP 100, supplier A cost 60 → pie 40</text><text x="350" y="88" font-size="11" fill="var(--muted)">Buyer</text><rect x="430" y="76" width="190" height="18" rx="4" fill="var(--green)"/><text x="626" y="90" text-anchor="end" font-size="11" font-weight="700" fill="var(--ink)">40</text><text x="350" y="113" font-size="11" fill="var(--muted)">Supplier A</text><rect x="430" y="101" width="190" height="18" rx="4" fill="var(--orange)"/><text x="626" y="115" text-anchor="end" font-size="11" font-weight="700" fill="var(--ink)">40</text><text x="350" y="158" font-size="11" font-weight="600" fill="var(--ink)">Case 2: add supplier B, cost 60 → pie still 40</text><text x="350" y="186" font-size="11" fill="var(--muted)">Buyer</text><rect x="430" y="174" width="190" height="18" rx="4" fill="var(--green)"/><text x="626" y="188" text-anchor="end" font-size="11" font-weight="700" fill="var(--ink)">40</text><text x="350" y="211" font-size="11" fill="var(--muted)">Supplier A</text><rect x="430" y="199" width="3" height="18" rx="1" fill="var(--red)"/><text x="440" y="213" font-size="11" font-weight="700" fill="var(--red)">0 (V without A is still 40)</text><text x="350" y="236" font-size="11" fill="var(--muted)">Supplier B</text><rect x="430" y="224" width="3" height="18" rx="1" fill="var(--red)"/><text x="440" y="238" font-size="11" font-weight="700" fill="var(--red)">0</text></svg><figcaption>Left: the value net — competitors split the pie, complementors grow it. Right: added values for one buyer and two suppliers. The moment B arrives, A's added value drops from 40 to 0 because “the pie without A” no longer shrinks — bargaining power is the degree to which others cannot do without you.</figcaption></figure>

The **Shapley value** (Shapley, 1953) splits differently: average each player's marginal contribution over every order of arrival. In case 1 the buyer and A get 20 each; in case 2 the buyer gets 26.7 and A and B 6.7 each. It is gentler than the core because it credits “happening to arrive first.” **The core answers “which allocations are stable”; the Shapley value answers “which is fair”** — the gap between strategy and ethics.

The complementor's effect computes the same way. The buyer's WTP for your product is 100, or 130 if a complement (cost 10) is also available; your cost is 60. Without the complementor your added value is 40. With it, \(V(\text{all}) = 130 - 60 - 10 = 60\), and without you the complement is worth nothing, so \(V = 0\) and your added value is **60** — **your product did not change and your added value rose 50%.** The complementor's own added value is \(60 - 40 = 20\). This is why platforms give developers free tools and carmakers subsidize chargers ([[platform-competition|Stage 11.4]]'s two-sided markets are the formal version).

The most famous case in Co-opetition is Nintendo in the late 1980s (as the book tells it): it deliberately limited cartridge supply so that big retailers were **always short.** When cartridges are plentiful, Nintendo needs the retailers and their added value is high; when they are scarce and customers chase them, Nintendo can do without any one retailer — **retailers' added value is pushed toward zero and the profit stays with Nintendo.** The book also offers PARTS, five levers for changing a game: Players, Added value, Rules, Tactics (perceptions), Scope — each a dial on [[what-is-mechanism-design|Stage 5.1]]'s “design the game” panel. Brandenburger and Stuart (2007) formalized the approach as the **biform game**: in stage one, players non-cooperatively choose actions (build a plant, form an alliance, set a standard) that shape the stage-two cooperative game; in stage two the pie is divided by added value. **Compete to shape the game, then bargain over the pie** — strategy in two moves.

### ③ Creating vs capturing value: the wedge, isolating mechanisms, and the game-theoretic critique of the resource-based view

Every strategy must answer two questions: **how much value does it create, and how much does it capture?** Separating them is the most important cut in the field.

The value created is the **wedge**: willingness-to-pay minus opportunity cost, \(\text{WTP} - c\) — in the example, \(100 - 60 = 40\). It is split three ways: the buyer gets \(\text{WTP} - P\) (consumer surplus), you get \(P - w\) (profit), the supplier gets \(w - c\), where \(P\) is your price and \(w\) your input price. **Widening the wedge** is product (raise WTP) and operations (lower \(c\)); **taking a bigger slice** is bargaining power — your added value relative to the nearest substitute.

A company can widen the wedge and keep none of it: with two equally good substitutes, \(P\) falls to cost and everything flows to buyers. That is the airline industry's century-long tragedy — enormous value for passengers, little profit in most years, because seats are homogeneous, entrants keep coming, and suppliers (Boeing and Airbus, airports, unions) have high added value. Conversely the only gas station in a small town creates a small wedge and keeps most of it.

So the second question becomes: **what keeps your added value from eroding?** Several lines converge:

- **Ghemawat, Commitment (1991)**: sustained advantage comes from irreversible investments — anything reversible, rivals can do too. [[chicken-commitment|Stage 2.3]]'s commitment, corporate edition: a sunk cost is not a regret, it is a signal.
- **Rumelt's isolating mechanisms (1984)**: what stops others from copying you — scale economies, switching costs, network effects, and “causal ambiguity” (even you cannot say why it works).
- **Barney's resource-based view (1991)**: advantage comes from resources that are valuable, rare, inimitable and non-substitutable (VRIN).

Read through game theory, all three say one thing: **the sustainability of added value is the speed at which substitutes appear.** Isolating mechanisms push \(V(N \setminus \{\text{you}\})\) down and keep it down — network effects most of all: the more users you have, the less the “world without you” is worth ([[platform-competition|Stage 11.4]]). It is also what Buffett and Munger's “moat” means in game terms: **a moat is not a list of assets; it is a set of commitments that make an entrant lose money even after entering.**

That is where game theory criticizes RBV. RBV tends to make lists: “we have brand, patents, talent.” But whether a resource earns rents depends on an **equilibrium**: if every rival can hire the same talent within two years, it is not a source of rent; if the patent has a work-around, its added value is zero. **Rents are equilibrium outcomes, not properties of assets.** RBV's defenders fairly reply that a game can only be solved once payoffs are known — and judging what is hard to copy is exactly how payoffs get assigned. The two views complete each other.

### ④ Co-opetition patterns with numbers: the join-or-fight 2×2 against an incumbent

“Co-opetition” admits that **you can compete and cooperate with the same company at once.** Samsung supplies Apple with screens and chips while fighting it in handsets; airlines code-share on routes where they also compete. Not schizophrenia — both directions of the value net hold at the same time. Some recurring patterns, each a game you already know:

- **Standards coalitions** (VHS versus Betamax) are [[coordination-focal|Stage 2.2]]'s coordination game plus complementors: whoever attracts more content owners and hardware makers has the more valuable standard. Sony had the better technology and lost, because JVC licensed VHS openly to more manufacturers — **lowering its own added value in exchange for the coalition's.**
- **Open source** (IBM, Intel, Google and Microsoft jointly maintaining the Linux kernel) is a cooperative game among competitors: make the base layer a public good ([[public-goods|Stage 12.1]]) and push competition upward — each firm's added value at the base goes to zero, but the cost saved exceeds the loss.
- **Shared infrastructure, competing services**: telecoms co-building towers, banks sharing ATM networks — merging the homogeneous layer into one player (dissolving [[prisoners-dilemma|Stage 2.1]]'s prisoner's dilemma) while competing where products differ.
- **Judo strategy** ([[entry-deterrence|Stage 11.2]]): a small entrant stays deliberately small so retaliation is not worth it — **designing the other player's best response.**

Put the last one into numbers. A startup facing a platform incumbent can **complement** (build inside its ecosystem) or **compete** (build a substitute); the incumbent can **welcome** (open APIs, send traffic) or **retaliate** (close APIs, clone, cut price). Payoffs (startup, incumbent):

<table class="pm"><tr><th></th><th>Incumbent: Welcome</th><th>Incumbent: Retaliate</th></tr><tr><th>Startup: Complement</th><td class="hl"><span class="p1">6</span>, <span class="p2">10</span></td><td><span class="p1">2</span>, <span class="p2">7</span></td></tr><tr><th>Startup: Compete</th><td><span class="p1">5</span>, <span class="p2">4</span></td><td><span class="p1">−2</span>, <span class="p2">3</span></td></tr></table>

The incumbent's best responses first. If the startup complements: welcome 10 versus retaliate 7 — welcome; punishing a complementor damages your own ecosystem. If the startup competes: tolerate 4 versus retaliate 3 — **still welcome**, because a price war or API shutdown hurts the incumbent more — the “when the moment comes, you don't want to fight” logic of [[reputation|Stage 3.3]]'s chain-store paradox. Now the startup: against Welcome, complement \(6 >\) compete 5; against Retaliate, complement \(2 >\) compete \(-2\). **Complementing is dominant**; the equilibrium is (Complement, Welcome).

Change two numbers and the conclusion flips. First, if competing while tolerated pays 8 (a huge market, a genuinely better substitute), the startup competes against Welcome and the equilibrium becomes (Compete, Welcome) — judo: **because retaliation is not credible, you can compete safely.** Second, if the incumbent faces many entrants and retaliating builds a reputation ([[reputation|Stage 3.3]]) so that Compete–Retaliate pays it 6 rather than 3, retaliation becomes credible and the startup returns to complementing. **Join or fight depends on two numbers: your ceiling as a competitor, and the credibility of retaliation.** The demo's third tab lets you edit all four cells.

### ⑤ The founder's game-theoretic strategy sheet: six steps on a B2B SaaS case

Compress everything above into a sheet a founder can fill in:

1. **List all the players** — customers, suppliers, competitors, **complementors**, and **future entrants who do not exist yet** ([[entry-deterrence|Stage 11.2]]).
2. **Compute each player's added value, including your own.**
3. **Name the game type for each relationship**: prisoner's dilemma (price war), chicken (standards fight), coordination (ecosystem choice), bargaining (supply contract).
4. **Find the commitments and rules that change the game** ([[chicken-commitment|Stage 2.3]], [[what-is-mechanism-design|Stage 5.1]]): exclusives, open APIs, long contracts, rationed supply.
5. **Check sustainability**: how much added value is left in three years? How fast do substitutes appear?
6. **Plan for the repeated game** ([[folk-theorem|Stage 3.1]]): which relationships recur, and where is reputation worth money?

Now a case. You build a B2B SaaS product for mid-sized companies (say, contract management). The market has one incumbent, two integration partners (a CRM and an e-signature provider), and a cloud supplier.

**Steps 1–2: players and added values.** A typical customer's WTP for the incumbent is 100 per seat per year (it already integrates with the CRM; the 100 includes the CRM's 10), incumbent cost 20, wedge 80. Your product alone: WTP 90, cost 15, wedge 75; with both integrations, WTP 110, wedge 95 (each partner adds 10). The cloud's cost of 5 sits inside those costs, and three interchangeable clouds exist.

- \(V(\text{all}) = 95\) (the customer buys from you with both integrations).
- \(V(\text{without you}) = 80\). **Your added value \(= 15\).**
- \(V(\text{without the incumbent}) = 95\). **The incumbent's added value \(= 0\)** — as long as you exist, this customer does not need it. That is why it will fight: it must widen its own wedge or shrink yours ([[entry-deterrence|Stage 11.2]]'s limit pricing).
- \(V(\text{without the CRM partner}) = 85\). **Each integration partner's added value \(= 10\).**
- The cloud has three identical substitutes: **added value \(\approx 0\)**, price \(\approx\) cost. Startups barely negotiate with clouds not because they are strong but because clouds substitute for each other.

**Step 3: game types.** With the incumbent: a Bertrand price war (prisoner's dilemma) to be converted through differentiation into [[oligopoly-models|Stage 11.1]]'s differentiated oligopoly. With the partners: bargaining — their added values are 10 each, yours 15, so together they are more indispensable than you; if each demands an access fee of 8, you are left with \(15 - 16 < 0\) and the deal breaks. With the cloud: nothing to negotiate. With customers: screening ([[screening|Stage 4.3]]) through versioning.

**Step 4: change the game.** Three moves, one parameter each. (a) Build a lightweight e-signature feature, pushing that partner's added value from 10 to 3 — “manufacturing a substitute.” (b) Sign an exclusive with the CRM so it drops the incumbent: \(V(\text{without you})\) falls to 70 and your added value rises to 25. (c) Open your API to many small integrators, driving each one's added value toward zero while the total wedge grows — Nintendo's move in reverse.

**Step 5: sustainability.** Your \(15 =\) the 5 your product adds over the incumbent's (\(75 - 70\), stripping out the incumbent's CRM contribution) \(+\) the 10 from the e-signature integration. The incumbent can copy both: wire in e-signature and its wedge becomes 90, knocking your added value to 5; cut price and it goes to zero. The real question: **which part can it not copy?** Data network effects ([[platform-competition|Stage 11.4]]), switching costs, causally ambiguous know-how in one vertical — that is where Barney's VRIN belongs in the game.

**Step 6: the repeated game.** Partners and large customers recur year after year; squeeze them to the floor this year and they integrate with the incumbent next year. [[folk-theorem|Stage 3.1]] says that in a relationship with a future, leaving the other side something above its floor is an equilibrium, not charity.

**The same sheet in the AI era.** Foundation-model companies are at once **suppliers** to every AI application company (you pay for tokens) and **potential competitors** (they can build your feature into their product at any time). Run the “GPT wrapper” question through added value: if your application is a thin interface over the model, \(V(\text{without you}) \approx V(\text{all})\) — users go straight to the model or to another wrapper — and your added value \(\approx 0\), while the model company's is high because substitutes for it are few. Positive added value needs something the model company cannot or will not copy: proprietary data, workflow embedding, distribution and compliance in a vertical, switchable multi-model support (**manufacturing substitutes for your supplier**, pushing its added value down). [[founder-strategy-ai|Stage 19.6]] expands this sheet into a whole lesson.

### ⑥ Honest limits: frameworks are checklists, not theories

**Frameworks are checklists, not theories.** The five forces tell you where to look, not what will happen; a game model solves for an equilibrium, but only after you have written down players, strategies and payoffs. A checklist's value is **preventing omissions**, not prediction. [[five-step-modeling|Stage 16.1]]'s five-step method and this lesson's six-step sheet are the same kind of thing: they help you write the situation as a game, and then you still have to solve it.

**Five forces miss cooperation and dynamics.** Every arrow in Porter's diagram points at you, so suppliers and buyers look like adversaries. The value net corrects that but is itself static: it computes added value **now**, while the strategic question is how added value **changes over time** — which needs [[entry-deterrence|Stage 11.2]]'s dynamic entry and [[folk-theorem|Stage 3.1]]'s repeated games.

**Added value is hard to compute outside toy models.** In reality “the world without you” has many forms: the customer might build in-house, do nothing, or wait three years. \(V(N \setminus \{i\})\) is a counterfactual, and counterfactuals need judgement. Brandenburger himself has described added value as a **discipline of thought** — forcing the question “what can others not do without me?” — rather than a calculator.

**The evidence base is mostly cases.** Variance decompositions say “industry matters,” not “five-forces analysis makes you money”; Nintendo and VHS are stories told after the fact, exposed to [[bounded-rationality|Stage 8.1]]'s survivorship bias. The strongest defence: in complex games that cannot be solved, cases train **pattern recognition** — after ten stories of added value collapsing, you recognize the eleventh in your own company. Worth something, provided you remember it is not proof.

**Multiple equilibria and rationality** ([[does-anyone-play-nash|Stage 13.1]]) are present too: joining and fighting an incumbent are often both equilibria, and which one you land in depends on focal points, first moves and beliefs. No framework can make the judgement for you — it can only make sure the judgement rests on the right numbers.

## @analogy
Picture a wedding in a small town with a single florist, Chen. The bride would pay 400 more for a wedding with flowers than without; Chen's flowers cost him 100. The transaction creates 300 of value, neither party can do without the other, and how the 300 is split depends on who holds out longer — Chen asks 350 and the bride grits her teeth.

The next year a second florist opens, also at cost 100. The bride does not need flowers from both, so the town still creates only 300 of value. But now, without Chen, the wedding goes ahead just the same — his added value has fallen from 300 to 0, and the price is driven down to a little over 100. His flowers, skill and cost did not change; the only thing that changed is whether the town can do without him. That is part ②'s figure and the whole secret of Porter's “buyer power”: **your bargaining power equals the degree to which others cannot find a substitute for you.**

The third year a wedding photographer moves to town. Weddings with flowers photograph better, so the bride's willingness-to-pay for flowers rises from 400 to 500. Chen did nothing, yet his added value went up — the photographer is his complementor. A smart Chen introduces the photographer to every client, and perhaps pays a referral fee.

So Chen has three paths, exactly this lesson's three levers: fight a price war with the second florist (a prisoner's dilemma, both lose); persuade the town's only wedding planner to recommend him exclusively (change the game by contract, pushing the rival's added value back to zero); or buy stock together with the second florist while each specializes in a different style (merge the homogeneous layer, compete where they differ). Porter would map the five forces first; Brandenburger would compute added values first. What to remember is that **they describe the same game — and the shape of that game can be changed.**

## @misconceptions
- **“Five forces and game theory are two unrelated toolkits — one for managers, one for economists.”** — Porter's PhD was in economics at Harvard, and the five forces are a popularization of 1970s industrial-organization economics (the structure–conduct–performance paradigm). Each force corresponds to a game you can write down: oligopoly competition, the entry game, bargaining, cross-elasticity. Translating the framework back into games is the only way to know which assumption it is leaning on at each step.
- **“If you create a lot of value, you will make money.”** — Creating value (the wedge \(\text{WTP} - c\)) and capturing it are two different questions. With two equally good substitutes your added value is zero, price is driven to cost, and everything you create flows to buyers — the airline industry has created enormous value for passengers for a century while rarely earning profits, for exactly this structural reason. Strategy must answer both “how big is the pie” and “how much of it can I take.”
- **“Added value is the value of my product.”** — Added value is the pie with you minus the pie without you; it depends on substitutes, not on how good your product is in isolation. A supplier with cost 60 facing a buyer with WTP 100 has added value 40 while it is the only one, and 0 the moment an identical rival appears, with not a word of its product changed. Symmetrically, the arrival of a complementor can raise your added value while you change nothing.
- **“Complementors in the value net are partners — no need to watch them.”** — Complementors grow the pie, but when the pie is split they are still counterparties in a negotiation, and a complementor with high added value will take the part of the pie you grew. Nintendo keeping retailers short of stock, platforms taking a cut from developers, foundation-model companies supplying and competing at once — all are moves against a complementor's added value. “Co-opetition” means exactly this: the same player is someone you grow with and someone you split against.
- **“Against a platform giant a startup either gets absorbed or gets crushed; being a complementor is surrender.”** — For many parameter values, complementing is the startup's dominant strategy, because the incumbent punishing a complementor damages its own ecosystem, and its threat to punish a competitor is frequently not credible (the chain-store paradox). Whether to join or fight depends on two estimable numbers: your payoff ceiling as a competitor and the credibility of retaliation. Surrender is an emotion; the equilibrium is a calculation.

## @quiz
1. A buyer (WTP 100) trades with supplier A (cost 60). Then supplier B with cost 70 joins. What is A's added value now?
   - [ ] 40
   - [x] 10
   - [ ] 0
   - [ ] 30
   > \(V(\text{all}) = 100 - 60 = 40\); without A the buyer trades with B, so \(V = 100 - 70 = 30\). **\(\mathrm{AV}(A) = 40 - 30 = 10\)** — exactly the amount by which A is cheaper than its nearest substitute, and equal to its price ceiling (70) minus its cost. If B's cost were also 60, \(\mathrm{AV}(A)\) would be 0.

2. Porter's “bargaining power of suppliers,” translated into game theory, most precisely corresponds to which concept?
   - [ ] The number of firms \(n\) in the Cournot game
   - [ ] The sunk cost \(F\) in the entry game
   - [x] Both sides' outside options in bargaining — the number and closeness of substitutes
   - [ ] The cross-elasticity of demand
   > Bargaining power is the [[bargaining|Stage 2.5]] bargaining problem: whoever has the better **outside option** and more alternatives takes more. “Supplier concentration” and “switching costs” describe the number and closeness of substitutes — made exact, that is the supplier's added value. \(n\) maps to rivalry, \(F\) to the threat of entry, cross-elasticity to substitutes.

3. A buyer's WTP for your product is 100 (your cost 60); a complementary product (cost 10) raises the WTP to 130. With the complementor present, what is your added value?
   - [ ] 40
   - [ ] 20
   - [ ] 70
   - [x] 60
   > \(V(\text{all}) = 130 - 60 - 10 = 60\); without you the complement alone is worth nothing, so \(V = 0\). **Your added value \(= 60\)**, up 20 from 40 without the complementor, with no change to your product. The complementor's own added value is \(60 - 40 = 20\). That is the case for subsidizing an ecosystem.

4. In the join-or-fight 2×2, the incumbent's best response to “startup competes” is to tolerate rather than retaliate. Which earlier idea does this most directly illustrate?
   - [x] The chain-store paradox: when the moment comes, fighting hurts you more, so the threat is not credible
   - [ ] The prisoner's dilemma: both defect
   - [ ] The stag hunt: risk dominance
   - [ ] The winner's curse
   > Retaliating pays the incumbent 3, tolerating pays 4 — a price war or API shutdown damages its own ecosystem more. So the ex-ante threat is not carried out when the time comes: the structure of [[reputation|Stage 3.3]]'s **chain-store paradox**. Only when retaliation builds reputation across many entrants, raising that cell's payoff, does it become credible.

5. Which statement best captures the game-theoretic critique of the resource-based view?
   - [ ] RBV ignores customers' willingness-to-pay
   - [x] Whether a resource earns rents depends on the equilibrium — how quickly rivals can copy or substitute it — not on its appearing in an asset list
   - [ ] RBV overstates the importance of industry structure
   - [ ] RBV only applies to manufacturing
   > RBV says valuable, rare, inimitable, non-substitutable resources yield sustained advantage; game theory adds that **rents are equilibrium outcomes** — if every rival can hire the same talent within two years, the talent is not a rent source; if a patent has a work-around, its added value is zero. RBV in turn reminds game theory that judging what is hard to copy is exactly the empirical basis for assigning payoffs.

## @further
- [Michael Porter, “The Five Competitive Forces That Shape Strategy”, HBR 2008 (the author's update of the 1979 original)](https://hbr.org/2008/01/the-five-competitive-forces-that-shape-strategy)
- [Adam Brandenburger's homepage — author of Co-opetition (1996), “Value-Based Business Strategy” (1996) and biform games (2007)](https://www.adambrandenburger.com/)
- [Jay Barney (1991), “Firm Resources and Sustained Competitive Advantage”, Journal of Management — the founding paper of the resource-based view](https://journals.sagepub.com/doi/10.1177/014920639101700108)
- [Nobel Prize 2012: Lloyd Shapley — the Shapley value and cooperative game theory](https://www.nobelprize.org/prizes/economic-sciences/2012/shapley/facts/)
- [Stanford Encyclopedia of Philosophy: Game Theory (includes cooperative games and the core)](https://plato.stanford.edu/entries/game-theory/)
