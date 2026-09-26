---
id: collusion-cartels
prereqs: folk-theorem, prisoners-dilemma
demo: cartel-stability
---

# Collusion & Cartels: Why OPEC Always Cheats

## @hook
A handful of firms agree: “we all sell a little less, and the price goes up for everyone.” That is a cartel — the \(n\)-player repeated version of the prisoner's dilemma from [[prisoners-dilemma|Stage 2.1]]. **If everyone else honors the quota, quietly selling a bit more is the most profitable thing you can do**, so every member lives on the edge of cheating, and OPEC has overshot nearly every quota it set in sixty years. This lesson turns a cartel's “stability condition” into a single number: the more members, the slower cheating is detected, and the noisier demand, the higher the patience \(\delta^{*}\) needed to hold the deal — until it exceeds any realistic patience. Once you see it, you can recognize the price-war cycle in your own industry, understand why antitrust authorities use leniency to play a prisoner's dilemma back against the cartel, and see through the newest forms of collusion: pricing algorithms and mining-pool coalitions.

## @intuition
In September 1960, delegates from five oil-exporting countries met in Baghdad and founded OPEC. The idea was simple enough for a schoolchild: **the price of oil is set by total output, so if everyone pumps less, the price rises for everyone.** One member's restraint is a gift shared by all; if all restrain together, each earns far more than in a production race.

The trouble is just as simple. Imagine you are a small OPEC member with a quota of 1 million barrels a day, and the price is held high by everyone's restraint. You do the arithmetic: **everyone else is cutting, the price is high — if I quietly sell 200,000 extra barrels, that is free money.** My extra barrels barely move the world price, but they move my revenue a lot. The problem is that every member does the same arithmetic. So from 1982, when OPEC introduced formal quotas, over-production became the norm, with a full-blown price war every few years.

You have seen this table in [[prisoners-dilemma|Stage 2.1]]: **each for themselves, worse for everyone** — the prisoner's dilemma. In [[folk-theorem|Stage 3.1]] you learned that if the game repeats indefinitely and players are patient enough, the threat “cheat and I retaliate forever” can sustain cooperation: the folk theorem. So the cartel question becomes precise: **how patient do they have to be?** This lesson turns “how patient” into a number, \(\delta^{*}\), and then watches how it moves with three things:

- **More members, higher \(\delta^{*}\).** Two firms splitting a pie each get half, and the temptation to cheat is modest; ten firms each get a tenth, while a cheater can grab a huge slice in one go. We will compute it: in a standard Cournot market, two firms can hold a cartel with \(\delta \ge 0.53\); ten firms need \(\delta \ge 0.75\).
- **Slower detection, higher \(\delta^{*}\).** If cheating is only noticed three quarters later, the cheater enjoys three periods of free profit. We will show that each extra period of lag takes a root of the required patience: two firms with a three-period lag need \(\delta^{*} \approx 0.81\) instead of 0.53.
- **Noisier demand, more price wars — even when nobody cheats.** Green and Porter's counter-intuitive finding from 1984: when members see only a noisy market price, not each other's output, a rational cartel treats “price fell below the line” as a signal of cheating and punishes. Price wars erupt periodically, and **they are part of the equilibrium**. OPEC's history reads like a documentary of this model.

Then the real world. OPEC is a cartel of sovereign states: it cannot sign any contract a court would enforce, so it relies on Saudi Arabia, the “swing producer,” to punish cheaters with a flood of output — the 1985–86, 2014 and 2020 “flooding” episodes are three punishment phases. Corporate cartels have it worse: courts do not help them, and they must hide from them, since Section 1 of the Sherman Act and Article 101 of the EU treaty make explicit collusion illegal. In the 1990s antitrust authorities learned a beautiful counter-move: **leniency** — the first member to confess goes free, the rest are punished hard. That is a prisoner's dilemma played back against the cartel; [[what-is-mechanism-design|Stage 5.1]] will show you it is mechanism design in miniature.

Finally, the part most useful to you. If your industry has three to five players, transparent prices and homogeneous products, you live inside a cartel's structure whether or not anyone has ever met — expect tacit collusion and periodic price wars, and know which practices (price leadership, most-favored-customer clauses, price-matching guarantees, trade-association information exchange, shared pricing algorithms) draw regulators' attention. Investors' syndicate norms, platform most-favored-nation clauses, mining pools' “quotas” of hash power, DAO voting blocs — the same table with different names. [[case-cartels|Stage 15.6]] revisits OPEC, airlines and mining pools as full cases; [[dynamic-pricing|Stages 17.2]] and 19.1 ask what antitrust should do once algorithms learn to collude.

**In this lesson we break it into six pieces:**

- **① A cartel is an \(n\)-player repeated prisoner's dilemma: computing the stability threshold \(\delta^{*}\)**
- **② What makes collusion easier or harder: Stigler's list and Green–Porter price wars**
- **③ OPEC: how a cartel that cannot sign a contract punishes cheaters**
- **④ From lysine to LIBOR: explicit collusion, antitrust law and leniency as mechanism design**
- **⑤ Tacit collusion and facilitating practices: from airline fares to pricing algorithms**
- **⑥ Founders, investors and crypto: recognizing cartels and designing against them**

## @mechanics
### ① A cartel is an \(n\)-player repeated prisoner's dilemma: computing the stability threshold \(\delta^{*}\)

Start with the simplest market, using the Cournot numbers from [[nash-equilibrium|Stage 1.3]]: \(n\) firms sell an identical product, the price depends on total output \(Q\) through **\(P = 100 - Q\)**, and each firm's unit cost is **\(c = 10\)**. Firm \(i\)'s profit is \((P - 10) \cdot q_i\).

**Step 1: what the cartel wants.** Acting as one monopolist, the \(n\) firms would maximize total profit \((100 - Q - 10) \cdot Q = (90 - Q) \cdot Q\), which peaks at \(Q = 45\): \(P = 55\) and total profit \(45 \times 45 = 2025\). Split equally, each firm's quota is \(45/n\) and each earns \(\pi_c = 2025/n\).

**Step 2: what one cheater can grab.** Suppose the other \(n - 1\) firms honor their quotas, producing \(45(n - 1)/n\) in total. The cheater takes that as given and plays its best response: facing residual demand \(100 - 45(n - 1)/n - q\), its profit peaks at \(q_{\text{dev}} = 45(n + 1)/(2n)\), with \(\pi_{\text{dev}} = q_{\text{dev}}^{2}\). Take \(n = 2\): the rival holds at 22.5, the cheater produces 33.75, the price drops to \(100 - 56.25 = 43.75\), and the cheater earns \((43.75 - 10) \times 33.75 \approx 1139\) — about 127 more than the 1012.5 from complying.

**Step 3: the punishment.** [[folk-theorem|Stage 3.1]] introduced the simplest trigger strategy: **the moment anyone cheats, everyone reverts to Cournot competition forever.** In the \(n\)-firm Cournot equilibrium each firm produces \(90/(n + 1)\) and earns \(\pi_n = 8100/(n + 1)^{2}\) — 900 each for \(n = 2\).

**Step 4: the accounting.** A complying firm earns \(\pi_c\) every period forever, worth \(\pi_c/(1 - \delta)\) discounted at \(\delta\). A cheater earns \(\pi_{\text{dev}}\) today and only \(\pi_n\) ever after: \(\pi_{\text{dev}} + \delta \cdot \pi_n/(1 - \delta)\). Complying is at least as good as cheating when:

$$
\begin{aligned}
&\frac{\pi_c}{1 - \delta} \ge \pi_{\text{dev}} + \frac{\delta \cdot \pi_n}{1 - \delta}\\
\iff\ &\pi_c \ge (1 - \delta) \cdot \pi_{\text{dev}} + \delta \cdot \pi_n\\
\iff\ &\delta \ge \frac{\pi_{\text{dev}} - \pi_c}{\pi_{\text{dev}} - \pi_n} \equiv \delta^{*}
\end{aligned}
$$

The numerator is **today's extra profit from cheating**; the denominator is that temptation plus **every later period's loss**. It is the same formula as \((T - R)/(T - P)\) in [[prisoners-dilemma|Stage 2.1]], except that \(T\), \(R\) and \(P\) are now computed from the market. Plug in four values of \(n\):

<table class="pm"><tr><th>n</th><th>Quota per firm</th><th>Cartel profit π_c</th><th>Cheating profit π_dev</th><th>Cournot punishment π_n</th><th>δ*</th></tr><tr><th>2</th><td>22.5</td><td>1012.5</td><td>1139.1</td><td>900.0</td><td class="hl">0.53</td></tr><tr><th>3</th><td>15</td><td>675.0</td><td>900.0</td><td>506.3</td><td class="hl">0.57</td></tr><tr><th>5</th><td>9</td><td>405.0</td><td>729.0</td><td>225.0</td><td class="hl">0.64</td></tr><tr><th>10</th><td>4.5</td><td>202.5</td><td>612.6</td><td>66.9</td><td class="hl">0.75</td></tr></table>

The algebra collapses into a neat closed form (it does not depend on the 100 or the 10 — any linear demand with constant cost gives the same answer):

$$
\delta^{*}(n) = \frac{(n + 1)^{2}}{n^{2} + 6n + 1}
$$

For \(n = 2\) that is \(9/17 \approx 0.53\); for \(n = 10\), \(121/161 \approx 0.75\); as \(n \to \infty\) it approaches 1. **The more members, the more fragile the cartel** — the first conclusion of this lesson. The intuition is in the table. As \(n\) grows, each firm's quota shrinks toward nothing (\(\pi_c = 2025/n\)), but the profit a cheater can grab converges to a quarter of the monopoly profit (about 506) and stops falling: **the more people share the pie, the thinner each slice, while the temptation to “swallow what everyone else left on the table” barely changes.** The punishment also loses its bite: with ten firms, Cournot profit is only 67, but compliance pays only 202 — the threat has few teeth.

Now add a fact of life: **detecting cheating takes time.** If the others only notice after \(L\) periods (quarterly production data, lagging customs statistics, tankers at sea), the cheater enjoys \(L\) periods of \(\pi_{\text{dev}}\) before dropping to \(\pi_n\). The condition becomes \(\delta^{L} \ge \delta^{*}(n)\), that is:

$$
\delta^{*}(n, L) = \delta^{*}(n)^{1/L}
$$

For two firms: 0.53 with \(L = 1\); \(\sqrt{0.53} \approx 0.73\) with \(L = 2\); about 0.81 with \(L = 3\). **Each extra period of lag takes a root of the required patience** — which is why transparency matters so much to cartels, and why trade associations are so keen on “information exchange” (part ⑤).

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Minimum patience δ* to hold a cartel: more members and slower detection raise the bar</text><line x1="70" y1="250" x2="600" y2="250" stroke="var(--line)" stroke-width="1.5"/><line x1="70" y1="250" x2="70" y2="40" stroke="var(--line)" stroke-width="1.5"/><text x="600" y="272" text-anchor="end" font-size="11" fill="var(--muted)">number of members n →</text><text x="40" y="45" text-anchor="middle" font-size="11" fill="var(--muted)" transform="rotate(-90 40 45)">δ* →</text><text x="62" y="254" text-anchor="end" font-size="10" fill="var(--muted)">0.4</text><text x="62" y="184" text-anchor="end" font-size="10" fill="var(--muted)">0.6</text><text x="62" y="114" text-anchor="end" font-size="10" fill="var(--muted)">0.8</text><text x="62" y="44" text-anchor="end" font-size="10" fill="var(--muted)">1.0</text><text x="118" y="266" text-anchor="middle" font-size="10" fill="var(--muted)">2</text><text x="262" y="266" text-anchor="middle" font-size="10" fill="var(--muted)">5</text><text x="407" y="266" text-anchor="middle" font-size="10" fill="var(--muted)">8</text><text x="503" y="266" text-anchor="middle" font-size="10" fill="var(--muted)">10</text><text x="600" y="266" text-anchor="middle" font-size="10" fill="var(--muted)">12</text><line x1="70" y1="127.5" x2="600" y2="127.5" stroke="var(--red)" stroke-width="1.5" stroke-dasharray="6 4"/><text x="596" y="141" text-anchor="end" font-size="10.5" fill="var(--red)">realistic patience δ = 0.75</text><polyline points="118.2,204.7 166.4,190.0 214.5,176.6 262.7,165.0 311.0,155.1 359.1,146.5 407.3,139.1 455.5,132.6 503.6,126.9 551.8,121.9 600,117.4" fill="none" stroke="var(--orange)" stroke-width="2.5"/><polyline points="118.2,135.3 166.4,125.4 214.5,116.7 262.7,109.4 311.0,103.3 359.1,98.1 407.3,93.7 455.5,89.9 503.6,86.6 551.8,83.7 600,81.1" fill="none" stroke="var(--blue)" stroke-width="2"/><circle cx="118.2" cy="204.7" r="4" fill="var(--orange)"/><text x="128" y="212" text-anchor="start" font-size="10.5" fill="var(--orange-ink)">n=2: 0.53</text><circle cx="503.6" cy="126.9" r="4" fill="var(--orange)"/><text x="470" y="150" text-anchor="middle" font-size="10.5" fill="var(--orange-ink)">n=10: 0.75</text><circle cx="118.2" cy="135.3" r="4" fill="var(--blue)"/><text x="128" y="128" text-anchor="start" font-size="10.5" fill="var(--blue)">n=2, two-period lag: 0.73</text><text x="330" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="var(--orange-ink)">instant detection (L = 1)</text><text x="400" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="var(--blue)">detected two periods later (L = 2)</text></svg><figcaption>Teal: δ*(n) with instant detection, climbing from 0.53 for two firms to 0.75 for ten. Blue: with a two-period detection lag, the same n needs the square root of that patience. If members' patience is only 0.75, ten firms is the limit under instant detection — and with a two-period lag, not even three firms can hold.</figcaption></figure>

### ② What makes collusion easier or harder: Stigler's list and Green–Porter price wars

In 1964 George Stigler's “A Theory of Oligopoly” changed the question from “do oligopolists want to collude?” to “**can oligopolists detect and punish cheating?**” — collusion became a question of monitoring, not morals. In 2003 Ivaldi, Jullien, Rey, Seabright and Tirole wrote “The Economics of Tacit Collusion” for the European Commission, distilling decades of research into a checklist. In the language of part ①, every item moves \(\delta^{*}\)'s numerator or denominator, or changes \(L\):

- **Number of firms.** Already computed: larger \(n\) means thinner quotas, stronger temptation, blunter punishment.
- **Frequency of interaction.** Firms that price daily collude more easily than firms that bid once a year: “next period” arrives sooner, so each period's \(\delta\) is closer to 1. An annual discount factor of 0.8 is \(0.8^{1/4} \approx 0.95\) per quarter and nearly 1 per day. Gas stations watch each other daily, which is why they are regulars at competition authorities.
- **Price transparency.** Sets \(L\). If you can see rivals' quotes, \(L = 1\); if you can only infer from “my customers dropped this month,” \(L\) may be 3 or 4.
- **Demand stability.** See Green–Porter below: noise makes “fewer customers” ambiguous between cheating and bad luck. Rotemberg and Saloner (1986) add a twist: in a boom today's cheating grabs more, so cartels tend to break down in **booms**.
- **Product homogeneity and capacity.** Identical products need one agreed price; differentiated ones need dozens of dimensions, hard to settle and harder to monitor. Capacity constraints cut both ways: a capacity-limited firm cannot grab much by cheating, nor flood much to punish.
- **Multi-market contact.** Bernheim and Whinston (1990) showed that firms meeting in many markets can pool their incentive constraints — temptation in market A is disciplined by punishment in market B. Airlines meeting on dozens of routes have this structure, and empirical work finds higher fares where multi-market contact is greater.
- **Symmetry.** Firms with similar costs, shares and patience can agree on “who gets what”; a much lower-cost firm feels the quota is unfair and becomes the natural cheater.

Now **Green and Porter (1984).** If members cannot see each other's output, only a market price carrying random demand noise, what does a rational cartel do? Agree on a **trigger price**: whenever the observed price falls below it, everyone enters \(T\) periods of Cournot punishment, then returns to cooperation. The crucial point is that **nobody cheats in equilibrium**, yet the price still falls below the trigger sometimes from bad luck, and the punishment still fires. These price wars are not failures of collusion; they are **the cost of making collusion credible**. If a price drop went unpunished, so would cheating.

Do the arithmetic. Cartel price 55, demand noise with standard deviation \(\sigma = 5\), trigger at 50 (one \(\sigma\) below). Even with no cheating, the price falls below 50 with probability roughly 16% each period. With punishment length \(T = 5\), a false alarm fires about every 6 periods and costs 5 periods each time — **roughly 44% of the time is spent in price wars.** Loosen the trigger to 45 (two \(\sigma\) below): false alarms fall to about 2.3% and price wars to about 10% of the time — but now a cheater can hide inside the noise. A cartel must pick one point between “punishing too often” and “monitoring too loosely.” Drag \(\sigma\) in the demo to see it.

### ③ OPEC: how a cartel that cannot sign a contract punishes cheaters

OPEC is a living specimen of the theory because it collects every condition that makes collusion hard: more than a dozen members (large \(n\)); wildly different fiscal dependence on oil (asymmetry); output data that must be estimated (long \(L\)); demand that swings with the world economy (noise). Worse, **its members are sovereign states** — no court can enforce “Saudi Arabia pays Venezuela a dollar for every extra barrel.” [[chicken-commitment|Stage 2.3]] made the point: without an outside enforcer, a commitment must make itself credible.

OPEC's answer was a **swing producer**: Saudi Arabia. Largest capacity, lowest cost, deepest reserves, it played something like the Stackelberg leader of [[oligopoly-models|Stage 11.1]] — moving first, others following — and when others over-produced, it cut its own output to hold the price. In the early 1980s that is exactly what happened: Saudi output fell from roughly 10 million barrels a day to roughly 3.5 million, bearing nearly the whole cost of restraint alone. This is unstable — the swing producer is the \(S\), the sucker.

Hence three “floodings,” which in the language of the theory are three **punishment phases**:

- **1985–86.** Saudi Arabia announced it would no longer be the swing producer, switched to “netback” pricing and roughly doubled its output. The oil price fell from about 27 dollars to about 10 within months. A textbook trigger strategy: cheaters earned far less in the punishment phase than by complying, and quota discipline improved for a while.
- **2014.** U.S. shale had arrived, and the benefit of any OPEC cut would be captured by non-members. In November Saudi Arabia refused to cut; the price fell from over 100 dollars in mid-2014 to under 30 by early 2016. This punishment hit internal cheaters and external free riders at once — [[public-goods|Stage 12.1]] will show that free-riding non-members are every cartel's second enemy. In 2016 OPEC pulled Russia and others into “OPEC+” — into the quota table, and \(n\) grew.
- **2020.** In March Russia refused additional cuts, Saudi Arabia immediately announced more output at lower prices, and the price war collided with the pandemic's demand collapse: on April 20 the WTI futures settlement price briefly went negative. Within weeks the parties agreed the largest cut in history — the punishment worked, cooperation resumed.

Notice the structure of each punishment: **the flooder is the member best able to survive low prices.** No coincidence: a punishment is credible only if the punisher can bear it. Saudi Arabia's reserves and lowest extraction costs make its threat believable; nobody believes Venezuela saying “I will flood.” The chain-store logic of [[reputation|Stage 3.3]] replays at the scale of nations.

Give OPEC its due (the steelman against “cartels always fail”): with no contract and no court, it has for most of sixty years kept the oil price well above the competitive level. It achieved the two things the theory says are essential: a credible punisher, and a ritual that lets punishments *end* — the ministerial meeting. Green–Porter's \(T\) periods are, in practice, “until the next meeting.”

### ④ From lysine to LIBOR: explicit collusion, antitrust law and leniency as mechanism design

Corporate cartels must hide from the courts that will not help them. **Explicit collusion** — meeting, agreeing, allocating quotas — is illegal in nearly every major jurisdiction: Section 1 of the U.S. Sherman Act of 1890, Article 101 of the Treaty on the Functioning of the European Union, Article 17 of China's Anti-Monopoly Law. That has not stopped it:

- **Lysine (1992–95).** ADM and several Japanese and Korean producers fixed the global price and volume of lysine, even comparing sales figures at meetings to monitor cheating — Stigler's monitoring problem solved in person. ADM executive Mark Whitacre became an FBI informant and taped the meetings; one line became famous: competitors are our friends, customers are the enemy. In 1996 ADM paid a then-record fine of roughly 100 million dollars.
- **Vitamins (1990s).** Roche, BASF and others allocated global market shares across many vitamins — textbook multi-market contact. In 1999 Roche pleaded guilty in the U.S. and paid 500 million dollars; in 2001 the EU's fines in the case totaled roughly 855 million euros.
- **LIBOR (exposed 2012) and the Phoebus light-bulb cartel (1924–39).** In the first, the “quota” was the interest-rate submission each bank made to a benchmark; in the second, major bulb makers standardized bulb life at 1,000 hours and fined members who exceeded it — a “quality quota” cartel.

Antitrust's most important invention was to turn game theory on the cartel itself. The U.S. Department of Justice introduced a leniency policy in 1978 and rewrote it in 1993 to make the rule clear and automatic: **the first member to confess and cooperate is immune from criminal penalties; the rest are punished severely.** The EU followed in 1996. The effect was immediate — international cartel prosecutions jumped, and the vitamins case itself was cracked by one member's confession.

This is a designed prisoner's dilemma. The members' original table was “comply vs cheat”; leniency adds a third option, “confess.” Use the \(n = 2\) numbers from part ①: suppose the fine \(F\) is three years of cartel profit (about 3000) and the annual probability of being caught is \(p = 10\%\). Staying silent, your extra 112.5 a year (\(1012.5 - 900\)) is set against an expected fine of 300; and as soon as the other firm might confess first, you should race to confess before it — **whoever confesses first goes free**, and (confess, confess) becomes the equilibrium. Motta and Polo (2003) formalized the mechanism and added an honest warning (the steelman for its critics): if leniency is too generous and fines too low, it can *lower* a cartel's expected cost and make collusion easier; leniency is optimal only when enforcement resources are limited and insiders must be induced to talk. [[what-is-mechanism-design|Stage 5.1]] re-reads this as “fix the goal, then build the rules”: the goal is to make cartels unstable, the rule is to reward the defector — the designer needs no evidence, only mutual distrust.

### ⑤ Tacit collusion and facilitating practices: from airline fares to pricing algorithms

The law prohibits **agreements**. But nothing in part ①'s derivation required a meeting — as long as everyone understands that cheating brings punishment, cooperation can hold. This is **tacit collusion**: no handshake, no minutes, only intentions read correctly. It is almost impossible to prosecute (“conscious parallelism” is not itself illegal), so authorities target the **facilitating practices** that make tacit understanding easier:

- **Price leadership.** One firm raises prices first and the others follow; if they don't, the leader retracts. This is the sequential game of [[sequential-games|Stage 1.5]]: turning simultaneous pricing into sequential pricing removes the coordination problem of “will the others follow?”
- **Most-favored-customer clauses (MFN).** “If I ever give anyone a lower price, you get it automatically.” It sounds customer-friendly, but it ties the firm's own hands ([[chicken-commitment|Stage 2.3]]): any price cut must be refunded to every existing customer, so the cost of cheating explodes and \(\pi_{\text{dev}}\) falls. Cooper (1986) modeled exactly this.
- **Price-matching guarantees.** “Find it cheaper elsewhere and we refund the difference.” A rival's price cut can no longer steal customers, so its gain from cheating disappears and the cartel stabilizes automatically. Salop (1986) named this family “practices that (credibly) facilitate oligopoly coordination.”
- **Information exchange through trade associations.** Shortens \(L\) directly. Exchanging past transaction prices may be legitimate statistics; exchanging future pricing intentions is almost always illegal.
- **The Airline Tariff Publishing case (1994).** Eight U.S. airlines used a shared fare database, ATPCO, to post fares with *future* effective dates, using footnotes and start dates to “propose, respond and withdraw” — negotiating in public inside the database. The Justice Department sued in 1992 and settled by consent decree in 1994. The lesson: **a shared information channel is enough to turn tacit collusion into de facto explicit collusion.**

The new frontier is **algorithmic pricing**. Calvano, Calzolari, Denicolò and Pastorello (2020) let two independent Q-learning pricing algorithms interact repeatedly in a simulated market. With no communication at all, they learned to sustain prices well above the competitive level, to retaliate when the other cut, and to return to high prices a few periods later — they discovered the trigger strategy of part ① on their own. In 2024 the U.S. Department of Justice sued RealPage, alleging that its rent-pricing software pooled non-public data from many landlords and issued recommendations that amounted to coordination; the case is ongoing and undecided. The legal puzzle: **when nobody meets and nobody signs, but everyone uses the same kind of algorithm, is that an “agreement”?** [[dynamic-pricing|Stage 17.2]] returns to it from the platform-pricing side; [[ai-agents-players|Stage 19.1]] from the side of “AI agents as players” — where we take seriously that when players are learning algorithms, \(\delta\), \(L\) and \(n\) all need redefining.

### ⑥ Founders, investors and crypto: recognizing cartels and designing against them

First, plainly: **this lesson is about recognition and design, not a manual for colluding.** Explicit collusion is a crime in every major jurisdiction, and nothing here is legal or investment advice. Understanding cartels pays off in three situations.

**Situation one: your industry already has a cartel structure.** If your market has three to five suppliers, public prices and near-identical products — cloud storage, food delivery, an industrial input — then whether or not anyone has ever met, you live inside the table of part ①. Two consequences. First, expect a **price-war cycle**: when demand slows, a price war is nearly certain even if nobody cheats — write it into your cash-flow forecast. Second, do not create facilitating practices: “we will never cut prices,” “we follow the market leader,” “we match any price” are red flags to any antitrust lawyer.

**Situation two: you are entering a market that is tacitly colluding.** Incumbents have two options: accommodate you (a small slice under the price umbrella; \(n\) goes from 3 to 4 and \(\delta^{*}\) rises slightly) or fight you (a punishment phase aimed at the entrant). The chain-store logic of [[reputation|Stage 3.3]] says an incumbent that cares about reputation will fight; [[entry-deterrence|Stage 11.2]] covers the tools of entry deterrence. Your counter is to make fighting unprofitable: differentiate, lock in customer contracts (so a punishment phase cannot take your customers), or stay too small to be worth fighting. The shale producers of 2014 survived OPEC's punishment precisely by being “too many, too dispersed, and falling in cost.”

**Situation three: you are the platform or the investor.** A platform's most-favored-nation clause (“your price here may not exceed your price elsewhere”) is anti-free-riding from the platform's view and an MFN from antitrust's view — recent cases on e-books, hotel booking and app stores all turn on it. Venture capital's **syndicate norms** — don't outbid the lead, don't mark up the next round, follow on pro rata — look, through this lesson's eyes, like tacit collusion among investors on valuation, which lowers the founder's bargaining power. Steelman it: those norms also share risk, pool due diligence and avoid the winner's curse ([[winners-curse|Stage 6.2]]). But a founder should know the counterparty is a coordinated group, not independent bidders; widening the number and diversity of participants (strategic investors, funds from other regions) is exactly how you raise the other side's \(\delta^{*}\).

**Crypto: when the “quota” is hash power or votes.** On proof-of-work chains, mining pools' “shares” are quotas of hash power; in 2014 GHash.io briefly approached half the network's hash rate and was pushed by public pressure to limit itself — a coalition without an enforcer dissolved by reputation. Under proof of stake, a few large staking providers could coordinate block production and MEV extraction ([[consensus-as-game|Stage 18.1]], [[amm-mev|Stage 18.3]]); in DAO governance, whale voting blocs and “bribe markets” replicate cartels where there are no courts ([[dao-sybil|Stage 18.4]]). Blockchains can also write leniency into the protocol — reward validators who report collusion, slash those proven to collude — mechanism design striking at cartels in a world without states. [[case-cartels|Stage 15.6]] sets OPEC, airlines and mining pools side by side.

Back to the main thread: a cartel is the dilemma of [[prisoners-dilemma|Stage 2.1]] partially repaired by the shadow of the future from [[folk-theorem|Stage 3.1]] — and the less complete the repair (large \(n\), long \(L\), heavy noise), the more frequent the price wars. Understand \(\delta^{*}\) and you understand why OPEC always cheats, why it always returns to the table, and why antitrust's sharpest weapon is not the fine but a table that makes members betray each other.

## @analogy
Picture eight breakfast stalls at the gate of an apartment complex. They quietly agree: steamed buns are 3 yuan, nobody undercuts. At first every stall earns more. But Zhang lies awake doing the arithmetic: everyone else charges 3; if I quietly charge 2.50 the whole complex comes to me and I make three times as much. He knows being caught means a price war, but catching takes time — each stall sees only its own foot traffic, and when customers thin out, is it Zhang undercutting, or has it just been raining?

The more stalls, the more brittle the deal. With two stalls, each has half, undercutting cannot steal much, and the other notices the next morning. With eight, each has an eighth, an undercutter can grab most of the complex in one go, and seven people must suspect the weather before they suspect a person. So an eight-stall agreement needs every stall to care intensely about “being here next year” — in this lesson's language, \(\delta^{*}\) is high.

Then comes the rainy season. Foot traffic drops, someone suspects cheating, and everyone cuts prices to “punish” — though nobody cheated; it just rained. That is Green and Porter's price war: not the failure of the agreement but the price it pays to be credible. When the rain stops, everyone goes back to 3 yuan. The old folks say “those stall owners fight a price war every few months” — what they are watching is a cartel struggling to hold together inside the noise.

Finally the neighborhood office posts a notice: the first stall to report the “uniform price” pays nothing; every other stall is fined 5,000. Zhang thinks: if Li reports first, I pay 5,000; if I report first, I pay nothing. All eight think the same. That afternoon there is a queue outside the office. That is leniency — a prisoner's dilemma taped to the cartel's back.

## @misconceptions
- **“Cartel members cheat because they are greedy or untrustworthy.”** — Cheating is an equilibrium property of the structure, not of character. Whenever a firm's cheating profit \(\pi_{\text{dev}}\) exceeds its cartel profit \(\pi_c\) and punishment is too slow or too weak (\(\delta < \delta^{*}\)), cheating is rational. OPEC has cheated for sixty years because large \(n\), long \(L\) and heavy demand noise push \(\delta^{*}\) too high; replace the members with saints and not one digit of \(\delta^{*}\) changes.
- **“A price war inside a cartel means the cartel has collapsed.”** — Green and Porter (1984) showed the opposite: when members cannot observe each other's output and see only a noisy price, periodic price wars are **part of the equilibrium** — the cost of keeping the threat credible. A cartel that never fights a price war either has perfect information or no deterrent at all. The test of an effective cartel is whether the price returns to its high level after the punishment ends.
- **“If we never meet and never sign anything, it isn't collusion and we needn't worry about the law.”** — Tacit collusion itself is hard to prosecute, but facilitating practices are not: publicly announcing future pricing intentions, exchanging future pricing information through a trade association, MFN clauses and price-matching guarantees under some conditions, and sharing a pricing algorithm that pools non-public data (the allegation in the RealPage case, still ongoing) have all drawn enforcement. “We never held a meeting” is not a safe harbor.
- **“More members make a cartel stronger, because it controls more of the market.”** — Controlling more share is not the same as being stable. \(\delta^{*}(n) = (n+1)^{2}/(n^{2}+6n+1)\) rises monotonically: 0.53 for two firms, 0.75 for ten. More members means thinner quotas, an almost unchanged prize for the cheater, and blunter punishment. When OPEC pulled Russia and others into “OPEC+” it controlled more supply and made coordination harder — both are true at once.
- **“Leniency is just a plea bargain that saves prosecutors work.”** — It is a designed prisoner's dilemma: immunity for the first confessor makes every member fear the others will confess first, so mutual confession becomes the equilibrium — the designer needs no evidence, only mutual distrust. But Motta and Polo (2003) also mark its limits: too-generous leniency with too-low fines can lower a cartel's expected cost. It is a tool that must be calibrated, not a free lunch.

## @quiz
1. Market \(P = 100 - Q\), \(c = 10\), and two firms form a cartel producing 22.5 each. If one firm cheats while the other complies, what are the cheater's optimal output and profit, approximately?
   - [ ] Output 22.5, profit 1012.5
   - [ ] Output 30, profit 900
   - [x] Output 33.75, profit about 1139
   - [ ] Output 45, profit 2025
   > With the rival holding 22.5, the cheater's residual demand is \(100 - 22.5 - q\), and profit \((77.5 - 10 - q) \cdot q\) peaks at \(q = 33.75\); price is 43.75 and profit \(33.75 \times 33.75 \approx\) **\(1139\)** — about 127 more than the 1012.5 from complying. That 127 is the numerator of the \(\delta^{*}\) formula.

2. Using \(\delta^{*} = (\pi_{\text{dev}} - \pi_c)/(\pi_{\text{dev}} - \pi_n)\) with \(n = 5\), where \(\pi_c = 405\), \(\pi_{\text{dev}} = 729\) and \(\pi_n = 225\), what is \(\delta^{*}\)?
   - [x] About 0.64
   - [ ] About 0.53
   - [ ] About 0.44
   - [ ] About 0.75
   > \(\delta^{*} = (729 - 405)/(729 - 225) = 324/504 \approx\) **\(0.64\)**. The closed form gives the same: \((n+1)^{2}/(n^{2}+6n+1) = 36/56 \approx 0.64\). Two firms need only 0.53; five need 0.64 — more members, more fragile.

3. In the Green–Porter (1984) model, why do price wars break out periodically in equilibrium?
   - [ ] Some member actually cheated and the others are punishing it
   - [x] Demand noise occasionally pushes the price below the trigger, and members punish as agreed — even though nobody cheated
   - [ ] Members' discount factors fell below \(\delta^{*}\), and cooperation collapsed completely
   - [ ] A new entrant broke the quotas
   > Members cannot observe each other's output, only a noisy price. A trigger strategy must punish whenever the price falls below the line, or the threat is not credible — so bad luck alone fires the punishment. **Price wars are the cost of keeping collusion credible**, not a failure of collusion.

4. A two-firm cartel has \(\delta^{*} = 0.53\) when cheating is detected instantly. If cheating is only detected two periods later (\(L = 2\)), what does \(\delta^{*}\) become?
   - [ ] \(0.53 \times 2 = 1.06\), so it can never hold
   - [ ] \(0.53 / 2 \approx 0.27\)
   - [ ] Still 0.53 — the lag doesn't matter
   - [x] \(\sqrt{0.53} \approx 0.73\)
   > The cheater enjoys \(L\) periods of \(\pi_{\text{dev}}\), so the condition becomes \(\delta^{L} \ge \delta^{*}(n)\), i.e. \(\delta^{*}(n, L) = \delta^{*}(n)^{1/L}\). With \(L = 2\), \(\sqrt{0.53} \approx\) **\(0.73\)**. Each extra period of lag takes a root of the required patience — which is why transparency matters so much to cartels.

5. In game-theoretic terms, what does antitrust leniency (immunity for the first confessor, heavy penalties for the rest) do?
   - [ ] It raises members' discount factors, making cooperation easier to sustain
   - [x] It turns the game among cartel members into a prisoner's dilemma: each fears the others will confess first, so everyone races to confess
   - [ ] It shortens the detection lag \(L\)
   - [ ] It increases the number of cartel members \(n\)
   > Leniency adds “confess” to the “comply/cheat” menu and makes the first confessor's payoff far higher than everyone else's. As soon as the other side might confess first, you should race to do it — **(confess, confess) becomes the equilibrium**. It is mechanism design's counter-punch against cartels ([[what-is-mechanism-design|Stage 5.1]]); Motta and Polo (2003) also note it must be calibrated.

## @further
- [George Stigler (1964), “A Theory of Oligopoly,” Journal of Political Economy — the paper that recast collusion as a monitoring problem](https://www.journals.uchicago.edu/doi/10.1086/258964)
- [Edward Green & Robert Porter (1984), “Noncooperative Collusion under Imperfect Price Information,” Econometrica — equilibrium price wars](https://www.jstor.org/stable/1911462)
- [Ivaldi, Jullien, Rey, Seabright & Tirole (2003), “The Economics of Tacit Collusion” — the European Commission survey of collusion factors](https://ec.europa.eu/competition/mergers/studies_reports/the_economics_of_tacit_collusion_en.pdf)
- [Calvano, Calzolari, Denicolò & Pastorello (2020), “Artificial Intelligence, Algorithmic Pricing, and Collusion,” AER — algorithms learn to collude on their own](https://www.aeaweb.org/articles?id=10.1257/aer.20190623)
- [U.S. Department of Justice, Antitrust Division: Leniency Program (official description)](https://www.justice.gov/atr/leniency-program)
