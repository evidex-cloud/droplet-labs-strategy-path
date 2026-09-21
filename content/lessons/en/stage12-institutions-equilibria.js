export default {
  id: "institutions-equilibria",
  stage: 12,
  order: 5,
  title: "Institutions as Equilibria: Greif, North & the Rules of the Game",
  difficulty: "systems",
  prereqs: ["reputation", "commons-ostrom", "coordination-focal"],

  oneLiner:
    "Why does a law written on paper bind in one country and lie dead in another? How did eleventh-century Jewish merchants in Cairo hand their goods to agents a thousand miles away, whom they would never meet, without any court to appeal to? North called institutions **“the rules of the game.”** Greif went a step further: a real institution is a **self-enforcing equilibrium** — a system of rules, beliefs and organizations in which, given that everyone else complies, complying is also your own best response. Nobody has to be forced, because deviating pays nobody. Once you see institutions this way you can answer three questions founders face every week: why a company's culture is not a document, when a platform's rules actually bind its users, and how to do business where the courts do not work.",

  intuition: `
Start with a genuine puzzle. Around the year 1000, a community of Jewish merchants in Fustat (old Cairo) — historians call them the Maghribi traders — did business across the Mediterranean: The goods were sold months later by an agent in Sicily. Once the agent had the proceeds, nothing stopped him from writing back “the ship sank” and keeping the money. No international court, no telegraph; a letter took weeks. Stage 4.5 gave this a name: textbook **moral hazard** — you see the outcome, not the honesty.

By rights this trade should not have existed. Yet the Cairo Geniza — a synagogue storeroom — preserved thousands of commercial letters showing that these people traded for two centuries and agents almost never cheated. **What held it together?**

Avner Greif read those letters and answered in one word: an **equilibrium**. The Maghribi merchants formed a loose coalition. If an agent cheated any member, the news travelled by letter through the coalition and **no member ever hired him again**. An honest agent earned a fee slightly above what he could make outside the trade, and that premium, multiplied by the years he expected to keep working, was his reason to stay honest: one grab was worth less than a lifetime of expulsion. No judge, no police; everyone's private arithmetic, added together, held the system up.

This lesson’s idea: **institutions are equilibria**.

In everyday speech “institution” means laws, charters, handbooks — rules on paper. Douglass North, the 1993 Nobel laureate, defined them that way: “**the rules of the game**,” humanly devised constraints that shape interaction. Right as far as it goes, but it leaves a hole: **rules do not enforce themselves**. A country can write property protection into its constitution and expropriate every factory the next year; a firm can hang “Integrity First” on the wall and cook its books. Between the rule on paper and actual behavior sits one thing: **whether people believe others will comply, and that violators will really be punished**.

Greif's addition: an institution is a system of **rules + beliefs + norms + organizations**, stable because it is self-enforcing — given that everyone else behaves according to it, so behaving is my best response too. In the language of Stage 1.3, an institution is a **Nash equilibrium**, a very large one among many people across many years. North's rules are the *form* of the game; Greif's equilibrium is what makes the form bite.

With this lens, a lot comes into focus: countries that copy a rich country's laws and stay poor copied the rules, not the beliefs; a company culture that evaporates when the CEO changes was never more than words on a wall.

This lesson closes the stage — Stage 12.1 (collective action), Stage 12.2 (Ostrom), Stage 12.4 (rent-seeking) come together here: **every form of governance that lasts must be the equilibrium of some game, and the strategy designer's job is to design that game.**

**In this lesson we break it into six pieces:**

- **① Two meanings of “institution”: North's rules of the game and Greif's self-enforcing equilibrium**
- **② The Maghribi traders: an honesty mechanism with no court, worked out in numbers**
- **③ Coordination and commitment: the Law Merchant, the Glorious Revolution, and constitutions as equilibria**
- **④ Why bad equilibria survive: path dependence, the commitment problem, and the failure of transplants**
- **⑤ Institutional design for founders: culture, team norms, platform rules, and business where courts fail**
- **⑥ Honest limits: the tautology risk, contested history, and the rival explanations**
`,

  mechanics: `
### ① Two meanings of “institution”: North's rules of the game and Greif's self-enforcing equilibrium

**North (1990, Institutions, Institutional Change and Economic Performance)**: institutions are “the rules of the game in a society or, more formally, the humanly devised constraints that shape human interaction.” They come in three layers: **formal rules** (constitutions, statutes, property rights), **informal constraints** (norms, conventions, codes of conduct), and **enforcement characteristics** (who punishes, and how hard). Institutions exist to **reduce uncertainty and transaction costs** — an extension of the Coase line from Stage 10.4: Coase asked why firms exist and answered that market transactions are costly; North asked why transaction costs are lower in some societies and answered: institutions. Williamson (2000) stacked this into four levels, from embedded culture (changing over centuries) down to day-to-day allocation, the slow layers constraining the fast.

**Greif (2006, Institutions and the Path to the Modern Economy, building on papers from 1989, 1993 and 1994)**: an institution is “**a system of rules, beliefs, norms and organizations that together generate a regularity of social behavior**.” The operative word is *together*. A rule has no force unless people **believe** others will follow it and that violations will be punished — and for those beliefs to persist they must be correct: given the beliefs, people's best responses confirm them. That is an equilibrium. Calvert (1995) and Aoki (2001) reached the same formulation: an institution is not the rules of a game but an **equilibrium** of it — a shared belief about how the game will be played, which then fulfils itself.

Are the two fighting? No. **North describes the game form: who the players are, what each may do, how outcomes are distributed. Greif describes the equilibrium on top of that form: how people actually play, and why nobody deviates.** A statute is one stroke in the form; whether it binds depends on a chain of beliefs — “I will be caught, caught means punished, and everyone else knows this too.” That is why the same law is an institution in one country and paper in another. In one line: **a rule is a candidate equilibrium; an institution is the candidate locked in by beliefs.** And it changes the question: not “what are the rules?” but “**given what each person expects of the others, why does nobody want to deviate right now?**” — the question Stage 1.3 taught you to ask of any equilibrium.

### ② The Maghribi traders: an honesty mechanism with no court, worked out in numbers

Now write the puzzle as a game. M merchants, a pool of agents. Each period a merchant entrusts a cargo worth T to an agent, who can be **honest** (sell it, remit the proceeds, collect a fee w) or **cheat** (keep the cargo, worth T). Outside this trade the agent earns w₀ per period. Discount factor δ.

First, **bilateral reputation**: only the merchant who was cheated remembers. Having cheated A, the agent merely loses A; tomorrow he works for B, C or D as before. If he is matched with a random merchant each period, the chance of meeting “the one who remembers” is 1/M. With M = 10 a cheat has almost no consequence.

Now **multilateral reputation — Greif's coalition**: merchants write to each other, everyone learns who cheated whom, and everyone commits to **never hiring a known cheat again**. One cheat now costs the agent his entire future. Unify the two cases: let p be the probability that the *next* employer knows about my cheat — 1/M under bilateral memory, 1 under a full coalition. After cheating, each period the agent is refused with probability p (earning w₀) and hired as usual with probability 1 − p (earning w). Lifetime value of honesty: w/(1 − δ). Value of cheating: T today, plus the present value of an expected fee of (1 − p)w + p·w₀ in every later period. Honesty is a best response if and only if:

$$ w/(1 − δ) ≥ T + δ·[(1 − p)w + p·w₀]/(1 − δ)
$$ Solving for the minimum honesty-sustaining fee: w* = [(1 − δ)T + δ·p·w₀] / (1 − δ + δ·p)

Plug in numbers: a cargo worth T = 1000, outside fee w₀ = 100, δ = 0.9.

- **Full coalition (p = 1)**: w* = 0.1 × 1000 + 0.9 × 100 = **190**. The merchant pays only a 90 “honesty premium” over the outside option. Check the agent's arithmetic: cheating grabs 1000 now, but every later year his income drops from 190 to 100 — a loss of 90 with present value 90 × 0.9/0.1 = 810 — plus the 190 fee he forgoes this year. 810 + 190 = 1000: exactly indifferent.
- **Bilateral, 10 merchants (p = 0.1)**: w* = (100 + 9)/(0.1 + 0.09) = 109/0.19 ≈ **574**. The premium jumps from 90 to about 474 — over five times the coalition figure.
- **Bilateral, 50 merchants (p = 0.02)**: w* ≈ 101.8/0.118 ≈ **863**. Almost the whole cargo paid as fee; the trade is impossible.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Minimum honesty fee w* vs p, the chance the next employer knows I cheated (T=1000, w₀=100, δ=0.9)</text><line x1="80" y1="250" x2="600" y2="250" stroke="var(--line)" stroke-width="1.5"/><line x1="80" y1="250" x2="80" y2="36" stroke="var(--line)" stroke-width="1.5"/><text x="600" y="272" text-anchor="end" font-size="11" fill="var(--muted)">p: probability a cheat is known and remembered by the next employer →</text><text x="60" y="44" text-anchor="end" font-size="10" fill="var(--muted)">1000</text><text x="60" y="148" text-anchor="end" font-size="10" fill="var(--muted)">500</text><text x="60" y="253" text-anchor="end" font-size="10" fill="var(--muted)">0</text><text x="80" y="266" text-anchor="middle" font-size="10" fill="var(--muted)">0</text><text x="340" y="266" text-anchor="middle" font-size="10" fill="var(--muted)">0.5</text><text x="600" y="266" text-anchor="middle" font-size="10" fill="var(--muted)">1</text><line x1="80" y1="229" x2="600" y2="229" stroke="var(--blue)" stroke-width="1.2" stroke-dasharray="4 4"/><text x="596" y="242" text-anchor="end" font-size="10.5" fill="var(--blue)">outside fee w₀ = 100</text><line x1="80" y1="210" x2="600" y2="210" stroke="var(--green)" stroke-width="1.2" stroke-dasharray="4 4"/><text x="380" y="205" text-anchor="start" font-size="10.5" fill="var(--green)">full coalition / Law Merchant: w* = 190</text><polyline points="80,40 106,99 132,130 158,148 184,162 210,171 236,178 288,187 340,195 392,199 444,203 496,206 548,208 600,210" fill="none" stroke="var(--orange)" stroke-width="2.5"/><circle cx="132" cy="130" r="6" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2"/><text x="146" y="118" text-anchor="start" font-size="11" font-weight="700" fill="var(--red)">bilateral, M=10: p=0.1, w*≈574</text><circle cx="600" cy="210" r="6" fill="var(--green-soft)" stroke="var(--green)" stroke-width="2"/><circle cx="90" cy="63" r="6" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2"/><text x="104" y="60" text-anchor="start" font-size="11" fill="var(--red)">M=50: p=0.02, w*≈863</text><rect x="300" y="70" width="290" height="50" rx="6" fill="var(--surface-2)" stroke="var(--line)"/><text x="445" y="90" text-anchor="middle" font-size="10.5" fill="var(--ink)">The gap between the red dot and the green line, ≈ 470,</text><text x="445" y="108" text-anchor="middle" font-size="10.5" fill="var(--ink)">is what sharing information is worth per merchant per period</text></svg><figcaption>Same agent, cargo and discount factor; only the chance that the next employer knows about a cheat changes. Bilateral reputation costs nearly 574 to buy honesty; a coalition, 190. An institution's value is the distance between those lines.</figcaption></figure>

Three corollaries. First, **the boundary of the coalition is the boundary of information**: who is inside sets p and therefore the cost of doing business — which is why the Maghribis hired almost exclusively from within the group; an outsider who cheats you is beyond its reach. Second, **norm and belief are both necessary**: “never hire a cheat” must itself be each merchant's best response. Greif's argument is that a merchant who hires a known cheat tells his own agents that cheating is costless, and so must pay them more — boycotting is self-interested, the folk-theorem requirement from Stage 3.1 that punishments, too, be best responses. Third, **this is an institution with no written law at all** — letters, expectations and self-interest.

Greif's most contested move was the comparison with the **Genoese merchants**. Genoa was individualist: an agent who cheated lost only his victim (bilateral reputation), so the Genoese built **formal legal institutions** — contract registration, courts, commercial law — to fill the gap. In “Cultural Beliefs and the Organization of Society” (1994) Greif argued that the two paths flowed from collectivist versus individualist beliefs, and that the Genoese route, which lets you trade with strangers, led toward the modern economy, while in-group reputation breaks down as the group grows.

**State the critics at full strength.** Edwards and Ogilvie (2012) re-read the Geniza documents and argued that the Maghribis used courts often, traded with outsiders, and that the coalition's exclusivity had been overstated — so the cultural dichotomy does not survive the evidence. Greif replied that he never claimed the Maghribis avoided courts; his claim was that in overseas agency courts **could not enforce** — a Cairo judge had no reach over an agent in Palermo — so reputation carried the weight, and the recorded cases are mostly local disputes. The argument continues. The lesson is methodological: **be precise about which game, and which link in the chain, is enforced by what** — not a cultural label pinned on a society.

### ③ Coordination and commitment: the Law Merchant, the Glorious Revolution, and constitutions as equilibria

The Maghribi coalition solved an information problem — **who cheated whom** — but among thousands of strangers, letters are not enough. Milgrom, North and Weingast's “The Law Merchant” (1990) models the fix. At the medieval Champagne fairs a private “judge” arrested nobody and fined nobody; he **kept records**. Before a deal you paid a small fee to ask whether your counterparty had an unsettled fraud judgment; if cheated, you registered a complaint. The judge needed no coercive power, because as long as every merchant (i) queries before trading, (ii) refuses anyone with a bad record, (iii) registers when cheated, and (iv) pays judgments to clear his record, each step is a best response to everyone else doing the same. **An information repository gave bilateral reputation the force of multilateral reputation in a large community.** eBay feedback, Airbnb reviews and credit bureaus — the reputation systems of Stage 17.1 — are electronic Law Merchants; in part ②'s notation, they pull p from 1/M to nearly 1 for the price of a query.

The second classic is **North and Weingast, “Constitutions and Commitment” (1989)**. Before 1688 the English Crown defaulted, extracted forced loans and taxed at will. After the Glorious Revolution, Parliament controlled the purse, courts were independent, and the king could not suspend statutes. These constraints, they argued, made the Crown's promise to repay **credible** (the commitment problem of Stage 2.3), so borrowing costs fell: public debt grew from roughly £1 million in 1688 to roughly £17 million by 1697. **Now the skeptics at full strength.** Clark (1996) found no break in private rates of return around 1688 — property had been reasonably secure for a century already. Sussman and Yafeh (2006) found government borrowing rates stayed high for decades and fell only around the mid-eighteenth century, more plausibly from fiscal capacity, military success and deepening markets. A fair synthesis: 1688 was a **switch between equilibria** — what changed was the shared expectation of whether Parliament *could and would* coordinate to punish a king — and its effect on interest rates was gradual.

That leads to **Weingast, “The Political Foundations of Democracy and the Rule of Law” (1997)**. What makes a constitution bind a ruler who commands the army? Weingast's answer is a **coordination game** (Stage 2.2): whether the ruler transgresses depends on whether citizens resist together; whether any citizen resists depends on whether he believes the others will — alone he is crushed, together they win. Two equilibria: everyone resists and the ruler does not dare; nobody resists and he does as he pleases. A constitution's job is not force but a **focal point**: by saying publicly what counts as a transgression, it lets every citizen reach the same judgment at the same moment. Run the numbers. The ruler gains G = 100 from transgressing and loses L = 300 if resistance succeeds. Each citizen pays c = 10 to resist and recovers b = 30 on success; success needs θ = 40% participation. If each citizen expects only 20% to move, joining wastes 10, nobody joins, and the ruler transgresses freely. If a public constitution anchors expectations on “past this line we all move,” then once participation clears 40% each citizen's net gain is 30 − 10 = 20 > 0, resisting is a best response, the ruler's expected loss of 300 exceeds his gain of 100, and **he chooses not to transgress — without anyone ever having to resist.** In equilibrium the institution is an event that does not happen; its power lies in never being used.

The fourth line is **Acemoglu and Robinson, Why Nations Fail (2012)** — the 2024 Nobel, shared with Simon Johnson. **Inclusive** institutions (property rights for the many, constrained power) produce sustained growth; **extractive** ones produce bursts and stagnation; economic institutions are chosen by political ones, and those by the distribution of power. **The critiques are serious**: Sachs stresses geography and disease directly; Glaeser and co-authors (2004) argue that most “institution” indices measure outcomes rather than constraints and that human capital may be the real cause; reverse causality is an older objection. In this lesson's frame, inclusive/extractive is a coarse classification of **equilibria**, and equilibria are shaped by geography, technology and history together; what matters is the mechanism, not the label.

### ④ Why bad equilibria survive: path dependence, the commitment problem, and the failure of transplants

If institutions are equilibria, why do **bad ones last for centuries?** Everyone knows corruption is wasteful — why not switch? Four mechanisms.

**One: self-fulfilling beliefs.** In the “everyone bribes” equilibrium, not bribing means nothing gets done — the QWERTY lock-in of Stage 2.2: a better keyboard exists, but each person's best time to switch is “after everyone else has.” Institutional change is a giant coordination problem, and coordination failure is itself an equilibrium.

**Two: vested interests.** Stage 12.4 showed that rent-seekers spend to defend the rules that pay them. In equilibrium language they are not undermining the institution; they **are** the institution — it allocates them the largest share, so sustaining it is their best response.

**Three: the commitment problem.** Acemoglu and Robinson (2006) model elites who could buy stability by promising to share more later — and cannot, because once the crisis passes, reneging is their best response; the population knows this, disbelieves the promise, and revolution or repression becomes the equilibrium. As in Stage 1.5, a promise without a commitment device is not credible; reforms succeed only through **irreversible change** — actually handing over power.

**Four: complementarity.** Aoki emphasized that institutions are complements: Japan's lifetime employment, main-bank system and in-house training reinforce each other; remove one and the others stop being best responses. Piecemeal reform is therefore hard, and “import that one institution” almost certain to fail.

So how do institutions change? **Punctuated change**: a crisis — defeat, financial collapse, a pandemic — is a focal moment in which old expectations fail at once and everyone guesses afresh; a new focal point (a constitution, a leader, a public trial) can then coordinate a society onto a new equilibrium. **Gradual change**: Mahoney and Thelen (2010) distinguish displacement, layering, drift and conversion — old rules surrounded by new ones, or unchanged rules whose effect shifts with the environment. **Institutional entrepreneurs**: people who move others' expectations, that is, who supply focal points; Ostrom's communities in Stage 12.2 nearly always have one.

Finally, **the transplant problem**. Berkowitz, Pistor and Richard (2003) compared legal transplants across dozens of countries: what mattered was not whether a country copied common or civil law but whether its own legal profession could understand and adapt the rules; wholesale copiers had markedly weaker rule of law. No surprise here: **law is a rule; the rule of law is an equilibrium.** Copying rules is easy; the belief that “courts will be fair, judgments enforced, and everyone else believes this too” takes years of confirming experience.

### ⑤ Institutional design for founders: culture, team norms, platform rules, and business where courts fail

Now put on the founder's glasses. Everything in this lesson is happening inside your company.

**Company culture is an institution.** Kreps's “Corporate Culture and Economic Theory” (1990) is the classic statement. Contracts are incomplete (Stage 10.3): none covers every contingency. When the unforeseen happens, how do employees know what the firm will do, and how does the firm convince them it will not exploit the gap? Kreps's answer: culture is a **focal point** — a few simple principles (“customer first”) that let everyone predict each other where no contract reaches — and a **reputation carrier** (Stage 3.3): each time the firm honors its principles in an unforeseen case, it invests in a reputation for keeping its word. Culture is an equilibrium confirmed by decisions, not a document. A test: has any line in your values ever **actually cost the company something**? If not, it is a slogan, not yet an institution.

**Team norms: equilibrium or policy?** Code review, blameless postmortems — every company “has” these policies; only some do them. The difference is whether the norm is self-enforcing. Code review is an equilibrium if and only if, given that others review carefully, reviewing carefully is my best response — a rubber-stamp is remembered (multilateral reputation), an incident traces back to the reviewer, and people expect to work together for years (high δ). A blameless postmortem is an equilibrium if and only if the person who admits the mistake really is not punished — **the first punishment for candor kills the institution**, because everyone's beliefs update at once. A founder designs not the norm but the parameters: transparency (p), horizon (δ), and your own behavior at the decisive moments (beliefs).

**A worked example: the remote contractor team.** You employ 10 contractors in different countries with no enforceable contract — cross-border litigation costs more than any dispute is worth. Each work package is worth T = 5000 (paid up front, or deliverable in a form the contractor could walk away with), the market rate is w₀ = 1000, δ = 0.9. If you alone remember a cheat and the contractor's pool of potential clients is 20, p = 0.05 and w* = (500 + 0.9 × 0.05 × 1000)/(0.1 + 0.045) = 545/0.145 ≈ **3759** — nearly four times the market rate; no business. Work instead through a platform with public ratings and a dispute record (an Upwork-type platform is a Law Merchant), so p ≈ 0.9: w* = (500 + 810)/(0.1 + 0.81) = 1310/0.91 ≈ **1440**. The honesty premium drops from about 2760 to about 440. Its 10%–20% commission is cheap next to that. This is Roth's “safety” principle from Stage 7.4 in numbers, and the whole economics of the reputation systems in Stage 17.1.

**Platform rules are private law.** If you run a platform, you *are* the Law Merchant. Refund policy, ban criteria and rating algorithm are the form in North's sense; to become an institution they must make compliance each side's best response: ratings hard to fake (costly signals, Stage 4.2), punishment consistent (every exception updates everyone's beliefs), records queryable (high p). **Industry standards** are coalitions competitors build without a government, and hold under Maghribi conditions.

**Doing business where institutions are weak.** The relational contracting of Stage 3.1 is the tool: where courts fail, long relationships, in-group guarantors and staged delivery substitute. The formula in part ② names the levers: **shrink T** (tranches, escrow), **raise p** (a circle that shares information, an intermediary that keeps records), **raise δ** (make the relationship credibly long).

**Two extensions: crypto and AI.** A blockchain is an attempt to make an institution self-enforcing *by construction*: nobody enforces Bitcoin's consensus rules; honest mining is each miner's best response when everyone else mines honestly (Stage 18.1) — a Maghribi coalition written in hash power. Notice which parts are **not** self-enforcing: upgrades, treasury spending, disputes — governance is still humans coordinating on focal points (Stage 18.4). The AI era has the same structure: norms among a handful of labs about safety evaluations and release cadence — equilibria, or press releases? Evaluations are *monitoring* (they raise p), public commitments are *focal points*, competitive pressure pushes δ down. Stage 19.2 asks whether such a norm can be designed so that no lab's unilateral deviation pays.

### ⑥ Honest limits: the tautology risk, contested history, and the rival explanations

**First weakness: tautology.** If any persistent pattern is the equilibrium of some game, “institutions are equilibria” explains everything and therefore nothing. Greif acknowledges this; his remedy is **discipline**. Write the game down — players, actions, information, payoffs — derive testable implications (“larger coalitions mean lower fees,” “a cheat is refused by everyone, not just his victim”), and check them against documents and data. Without that step, “equilibrium” is a new name for the status quo — the institutional version of Stage 13.1's “does anyone actually play Nash?”: equilibrium is an analytical tool, not a fact.

**Second weakness: history is over-determined.** The Maghribi–Genoa divergence can be explained by cultural beliefs, but also by geography (Genoa had a city-state; the Maghribis were a religious minority), by population, or by timing. The financial revolution after 1688 can be credited to constitutional constraint, to Dutch financial technology arriving with William III, or to the borrowing needs of war with France. **When several explanations fit the record, a model shows that a mechanism *could* produce the outcome, not that it *did*.**

**Third weakness: the Nobel-winning stories are contested in their details** — Greif versus Ogilvie, the 1688 interest-rate debate, the instrument debate around Acemoglu–Robinson. That is the mark of an empirical discipline, not a failed one; hold its conclusions as the best available explanation, not settled fact.

**Two rivals, stated at full strength.** The **culturalist** view, from Weber to today's trust literature, holds that values and trust come before any game and institutions are their product; identical formal institutions do perform very differently across cultures. The **materialist or geographic** view (Diamond, Sachs) holds that climate, disease, arable land and sea lanes determine technology and population, with institutions downstream. The equilibrium view denies neither; it **absorbs them as parameters**: culture is the initial distribution of beliefs (where you start among multiple equilibria), geography is the payoff structure (which equilibria exist). Whether that is too convenient is for you to judge. At minimum it is one language that holds all three — which is what Stage 0 promised: write the situation as a game, and only then think.
`,

  demo: "institution-builder",

  analogy: `
Picture a college town with a few dozen small restaurants and a few hundred students delivering food. No platform, no contracts: a restaurant hands a student the order, the student carries it across town and collects the cash at the door. Nothing stops him from vanishing with the food and the money.

World one: each restaurant remembers only who burned *it*. A student who stiffs Wang's place picks up an order from Li's the next day; with dozens of restaurants, the odds of meeting the one that remembers are low. To keep students honest Wang would have to pay a fee that exceeds the food. The business does not exist.

World two: the owners have a group chat. Anyone who runs off with an order has his name posted the same day, and no restaurant in town uses him again. Now one theft costs a student four years of income; a small “reliability premium” keeps him honest. **Nobody is forced; nothing is written down.** Each owner refuses a known runner because hiring one would tell his own crew that running off is free; each student stays honest because he has done the sum. The group chat is the Maghribi letter network. It is an institution.

World three: the town grows until the owners no longer know each other. Someone sets up a website: before handing over an order, pay a few cents to check whether this student has a “runner” record; if burned, file a report. The site's owner arrests and fines no one; he keeps records. Yet as long as everyone checks, reports, and refuses students with a record, it works like the group chat. That is the Law Merchant — the prototype of every rating platform since.

Finally, the “campus rule.” The college decrees that restaurants may not make students front the cash. The restaurants ignore it — until the day the students all stop delivering at once. After that no restaurant dares demand a deposit, and the students **never have to strike again**. The rule did not change; everyone's expectation of whether everyone else would move did. An institution at its most powerful is an event that never happens.
`,

  misconceptions: [
    "**“Institutions are laws and regulations — write them and you have them.”** — That is a rule in North's sense. For a rule to become an institution, people must believe it will be followed and that violators will be punished, and those beliefs must be confirmed in equilibrium. The same property statute is an institution in one country and paper in another; the difference lies in beliefs, not text. The legal-transplant study by Berkowitz, Pistor and Richard (2003) is the empirical version of this point.",
    "**“The Maghribi traders had no law, so they relied on trust and culture.”** — Nobody in Greif's model is honest out of goodwill. Agents do not cheat because multilateral reputation makes the lifetime cost of cheating (losing the fee premium every period) exceed the one-time gain; merchants boycott cheats because failing to do so would raise their own agents' fees. It is a purely self-interested equilibrium. “Culture” in Greif means initial beliefs, not moral character — and even that claim is under challenge from Edwards and Ogilvie.",
    "**“The Glorious Revolution created constitutional government and interest rates fell at once — institutions decide everything.”** — North and Weingast's argument matters, but Clark (1996) and Sussman and Yafeh (2006) show that government borrowing rates stayed high for decades after 1688 and fell only in the mid-eighteenth century. The safer reading: 1688 switched the equilibrium of whether Parliament could coordinate to constrain the Crown, and the financial consequences were gradual and entangled with war, fiscal capacity and Dutch financial technology.",
    "**“If a bad institution is an equilibrium and nobody wants to deviate, it can never change.”** — An equilibrium is stable given beliefs, but beliefs can shift wholesale. Crises are natural focal moments, publicly announced new rules supply new focal points, institutional entrepreneurs move expectations, and gradual layering and drift can hollow out old rules while leaving them formally in place. The obstacle is coordination, not impossibility — which is exactly what Ostrom's communities in Stage 12.2 overcame.",
    "**“Institutions-as-equilibria explains everything, so it is a strong theory.”** — The reverse: if every persistent behavior is the equilibrium of some game, the claim has no falsifiable content by itself. Its power comes entirely from discipline — writing down the specific game, deriving specific testable implications (larger coalitions mean lower fees; cheats are refused by everyone, not only by their victim), and checking them against evidence. Without that step it is an academic name for the status quo.",
  ],

  quiz: [
    {
      q: "Which statement best captures the relationship between North's and Greif's definitions of an institution?",
      options: [
        "They contradict each other: North says institutions are rules, Greif says institutions have nothing to do with rules",
        "North describes the game form (the rules); Greif describes the equilibrium that makes rules actually bind (rules + beliefs + norms + organizations)",
        "Greif studies only informal institutions and North only formal ones",
        "They are identical and differ only in wording",
      ],
      answer: 1,
      explain: "North's “rules of the game” are the form of the game — who may do what, how outcomes are shared. Greif stresses that rules do not enforce themselves: an institution is a **self-enforcing equilibrium** made of rules, beliefs, norms and organizations together. A rule is a candidate equilibrium; an institution is the one locked in by beliefs.",
    },
    {
      q: "In the Maghribi setup with T = 1000, w₀ = 100 and δ = 0.9, the probability p that the next employer knows about a cheat rises from 0.1 (bilateral, 10 merchants) to 1 (full coalition). Roughly how does the minimum honesty fee w* change?",
      options: [
        "It rises from about 190 to about 574",
        "It stays at 1000 either way",
        "It falls from about 574 to 190",
        "It falls from about 863 to 574",
      ],
      answer: 2,
      explain: "w* = [(1 − δ)T + δ·p·w₀]/(1 − δ + δ·p). With p = 0.1, w* = 109/0.19 ≈ **574**; with p = 1, w* = 100 + 90 = **190**. The difference of about 384 (a premium over the outside fee that falls from roughly 474 to 90) is what information sharing — a coalition, or a rating platform — is worth per merchant per period.",
    },
    {
      q: "The Law Merchant in Milgrom, North and Weingast (1990) has no coercive power. Why can it still sustain honest trade in a large community?",
      options: [
        "Because it can in fact seize a cheater's property",
        "Because merchants obey it out of moral duty",
        "Because it lowers the value T of each transaction",
        "Because it is an information repository: query before trading, refuse those with bad records, register when cheated, pay judgments to clear your record — each step is a best response when everyone else does the same",
      ],
      answer: 3,
      explain: "The judge records; he does not punish. Punishment comes from other merchants refusing to trade, and the cost of querying and registering is worth paying only because everyone else queries too. The whole system is a self-enforcing equilibrium that pushes bilateral reputation's p toward 1 — the prototype of the rating systems in Stage 17.1.",
    },
    {
      q: "Weingast (1997) models a constitution's constraint on a ruler as a coordination game. What role does the constitution play?",
      options: [
        "A focal point: by publicly defining what counts as a transgression, it lets citizens reach the same judgment at the same moment, coordinating on the “resist together” equilibrium, so the ruler anticipates resistance and chooses not to transgress",
        "It directly imposes legal penalties on the ruler",
        "It reduces each citizen's cost of resisting to zero",
        "It turns the coordination game into a prisoner's dilemma",
      ],
      answer: 0,
      explain: "Citizens face two equilibria: all resist (the ruler does not dare) and none resist (the ruler does as he likes). The constitution has no force of its own; its job is to **coordinate expectations**, like the focal points of Stage 2.2. In equilibrium the ruler complies and resistance never has to occur.",
    },
    {
      q: "A founder says, “We have a code-review policy.” Which situation best shows that the policy has become a self-enforcing institution (an equilibrium) rather than mere policy?",
      options: [
        "It is on page 3 of the employee handbook",
        "The CEO has emphasized it three times at all-hands",
        "Given that others review carefully, a rubber-stamp is remembered by the team, incidents trace back to reviewers, and people expect to work together for years, careful review is each person's best response — and someone who once admitted a mistake was visibly not punished, confirming the beliefs",
        "The company bought a tool that blocks merges without a review",
      ],
      answer: 2,
      explain: "Handbooks, speeches and tools are rules or form in North's sense. The test of an institution is whether, **given others' behavior and beliefs, compliance is each person's best response**, and whether past decisions have confirmed those beliefs (Kreps 1990: culture as focal point and reputation carrier). The first punishment for candor updates everyone's beliefs at once.",
    },
  ],

  further: [
    { label: "Avner Greif (1993), “Contract Enforceability and Economic Institutions in Early Trade: The Maghribi Traders' Coalition,” American Economic Review — the original multilateral-reputation paper", url: "https://www.jstor.org/stable/2117532" },
    { label: "Milgrom, North & Weingast (1990), “The Role of Institutions in the Revival of Trade: The Law Merchant, Private Judges, and the Champagne Fairs,” Economics & Politics", url: "https://doi.org/10.1111/j.1468-0343.1990.tb00020.x" },
    { label: "North & Weingast (1989), “Constitutions and Commitment: The Evolution of Institutions Governing Public Choice in Seventeenth-Century England,” Journal of Economic History", url: "https://doi.org/10.1017/S0022050700009451" },
    { label: "Nobel Prize in Economic Sciences 1993: Douglass C. North — institutions and economic history", url: "https://www.nobelprize.org/prizes/economic-sciences/1993/north/facts/" },
    { label: "Nobel Prize in Economic Sciences 2024: Acemoglu, Johnson & Robinson — how institutions are formed and affect prosperity", url: "https://www.nobelprize.org/prizes/economic-sciences/2024/summary/" },
  ],
};
