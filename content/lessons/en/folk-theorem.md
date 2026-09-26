---
id: folk-theorem
prereqs: prisoners-dilemma, sequential-games
demo: repeated-game-lab
---

# The Shadow of the Future: Repeated Games & the Folk Theorem

## @hook
[[prisoners-dilemma|Stage 2.1]] showed that in the prisoner's dilemma, defecting is dominant. Yet shopkeepers, suppliers and co-founders cooperate every day — because they **will meet again tomorrow**. This lesson puts “tomorrow” into the model. The discount factor \(\delta\) measures how heavy the shadow of the future is; the grim-trigger strategy yields an exact condition for cooperation, **\(\delta \ge (T - R)/(T - P)\)**; and the folk theorem says that with \(\delta\) high enough, almost any outcome better than mutual harm can be an equilibrium. You'll see why a known last round unravels cooperation all the way back to round one, why noise makes the harshest punishments self-destruct, and how founders can deliberately lengthen the shadow.

## @intuition
In the winter of 1914, something happened in the trenches of the Western Front that infuriated the generals. Where the same British and German units faced each other for months, a few dozen yards apart, a tacit arrangement grew up: no shooting at breakfast, artillery fired at the same patch of empty ground at the same hour every day, snipers who deliberately missed. Historians call it the “**live and let live**” system. It was not friendship — each side could kill the other at any moment and knew it. That was the point. Nobody fired first, because a shot today would be answered tomorrow, and both sides would still be staring at each other across the same mud in three months.

How did the high command break it? Not with speeches, but by **shortening the future**: rotating units so that every battalion faced strangers, and ordering raids that turned “not shooting today” into disobedience. Once tomorrow no longer brought the same enemy, the arrangement fell apart. Robert Axelrod used this episode in The Evolution of Cooperation (1984) to illustrate a phrase that stuck: **the shadow of the future**. The longer and heavier that shadow, the less a defection today is worth.

This answers the question [[prisoners-dilemma|Stage 2.1]] left open. In a one-shot prisoner's dilemma the only equilibrium is mutual defection — but real games are rarely played once. The supplier ships again next month; the co-founder shares next year's profits; the investor sees the same founders next round. **When the same game is played again and again, today's choice becomes tomorrow's reason for retaliation** — the structure changes, and so does the equilibrium.

But “we'll meet again” does not automatically mean “we'll cooperate.” This lesson works three things out with numbers:

- **What is tomorrow worth?** The discount factor \(\delta\): a dollar tomorrow is worth \(\delta\) dollars today. It bundles patience (interest rates) with the probability that you will meet again at all. \(\delta\) is the weight of the shadow.
- **How heavy must the shadow be for cooperation to hold?** If both sides agree “defect once and I never cooperate again,” today's extra gain from defecting is weighed against a permanent loss. The result is a clean threshold: \(\delta \ge (T - R)/(T - P)\). With the textbook numbers (5, 3, 1, 0) that is 0.5 — tomorrow must be worth at least half of today.
- **When the shadow is heavy, what outcomes can stand?** Surprisingly, almost all of them. Any division of payoffs that beats the worst each player can guarantee alone can be an equilibrium. That is the **folk theorem** — named for an awkward fact: game theorists all knew it in the 1950s, yet nobody published it, so it passed around like folklore.

Then we face two honest problems. One is the **known last round**: if everyone knows the game ends at round 10, the backward induction of [[sequential-games|Stage 1.5]] rolls from round 10 back to round 1 and cooperation collapses entirely — even at \(\delta = 0.99\). The other is **noise**: if my cooperation is misrecorded as defection 5% of the time, “never cooperate again” will be triggered by a misunderstanding and never come back. Cooperation in repeated games is real but delicate: it depends on an uncertain endpoint, observable behavior, and punishments that are credible yet restrained.

For a founder, this lesson is an operating manual. Every relationship — customers, suppliers, employees, investors — can be asked four questions: Is the shadow long enough? Is defection visible? Is punishment credible? Is the endpoint known? Vesting ([[startup-equity|Stage 10.5]]), rating systems ([[reputation-systems|Stage 17.1]]) and “mechanism design without identity” ([[dao-sybil|Stage 18.4]]) answer them in different environments.

**In this lesson we break it into six pieces:**

- **① The known last round: how backward induction unravels cooperation from the end**
- **② Grim trigger and the cooperation condition: deriving \(\delta \ge (T - R)/(T - P)\)**
- **③ The folk theorem: anything feasible and individually rational can be an equilibrium — and what it does not say**
- **④ Noise, monitoring and renegotiation: how fragile the credibility of punishment is**
- **⑤ Repeated games in the wild: suppliers, employees, investors and the Maghribi traders**
- **⑥ The founder's manual: lengthen the shadow, make defection visible, beware the endgame**

## @mechanics
### ① The known last round: how backward induction unravels cooperation from the end

Start with the standard matrix from [[prisoners-dilemma|Stage 2.1]]: \(T = 5\) (I defect, you cooperate), \(R = 3\) (both cooperate), \(P = 1\) (both defect), \(S = 0\) (I cooperate, you defect). Now suppose both players **know for certain** that the game will be played exactly 3 times and then end.

<table class="pm"><tr><th></th><th>B: Cooperate</th><th>B: Defect</th></tr><tr><th>A: Cooperate</th><td><span class="p1">3</span>, <span class="p2">3</span></td><td><span class="p1">0</span>, <span class="p2">5</span></td></tr><tr><th>A: Defect</th><td><span class="p1">5</span>, <span class="p2">0</span></td><td class="hl"><span class="p1">1</span>, <span class="p2">1</span></td></tr></table>

Apply the backward induction of [[sequential-games|Stage 1.5]], starting from the last round:

- **Round 3**: the last round; there is no “tomorrow” in which to retaliate. It is a one-shot prisoner's dilemma, and defection is dominant. Whatever happened before, both defect and get 1 each.
- **Round 2**: since round 3 is already settled at (Defect, Defect), nothing I do now **changes round 3** — cooperating earns no reward there, defecting earns no extra punishment. So round 2 is effectively one-shot too. Defect.
- **Round 1**: same argument. The last two rounds are fixed, so round 1 is one-shot. Defect.

Result: three rounds of mutual defection, 3 each, when cooperation would have paid 9 each. Replace 3 with 100 or 1,000 rounds and the argument does not change by a word — **as long as the endpoint is known, cooperation topples like dominoes from the last round back to the first**. This is the unique subgame perfect equilibrium. And the discount factor is no help: at \(\delta = 0.99\) it collapses just the same, because the problem is not “how much is the future worth” but “there is no future after the last round.”

That does not match the lab well: in a 10-round prisoner's dilemma, early cooperation is often substantial and falls off only near the end. Kreps, Milgrom, Roberts and Wilson (1982) resolved it: if there is even a **tiny** chance your opponent simply plays tit for tat, a rational player has a reason to fake cooperation early to preserve that reputation — the subject of [[reputation|Stage 3.3]].

The more fundamental way out: **real endpoints are usually not known.** Replace “exactly \(N\) rounds” with “after each round, the game continues with probability \(p\)” and the game becomes **indefinitely repeated** — any round might be the last, but none is **known** to be, so the dominoes have no first tile to fall. Now the value of the future needs a number.

**The discount factor \(\delta\)**: one unit of payoff tomorrow is worth \(\delta\) units today (\(0 < \delta < 1\)). It has two sources, usually multiplied together:

- **Patience**: at interest rate \(r\), a dollar tomorrow is worth \(1/(1 + r)\) today. At 5% a year, \(1/1.05 \approx 0.952\).
- **The probability of meeting again**: if the game continues with probability \(p\), tomorrow's payoff is multiplied by \(p\) as well.

So \(\delta = p/(1 + r)\). With \(p = 0.9\) and \(r = 5\%\), \(\delta \approx 0.857\). Impatience and “we may never meet again” are mathematically the same thing — both shrink the shadow.

What is a stream that pays 3 forever worth today?

$$
3 + 3\delta + 3\delta^{2} + 3\delta^{3} + \cdots = \dfrac{3}{1 - \delta}
$$

At \(\delta = 0.9\) that is 30; at \(\delta = 0.5\), 6; at \(\delta = 0.99\), 300. The factor \(1/(1 - \delta)\) is the ruler for “how long is the future”: \(\delta = 0.9\) means the future is worth ten todays. Rubinstein bargaining in [[bargaining|Stage 2.5]] uses the same \(\delta\) — there it measures the cost of delay, here the weight of retaliation.

### ② Grim trigger and the cooperation condition: deriving \(\delta \ge (T - R)/(T - P)\)

Now the game is indefinite. A strategy is no longer “cooperate” or “defect” but a **rule** mapping history to action each round. The simplest and harshest is **grim trigger**:

> Cooperate first. Keep cooperating as long as the other player has never defected. The moment they defect, defect **forever** from the next round on.

If both play it, the path is perpetual cooperation. But is it an equilibrium — given that my opponent plays grim trigger, do I have any reason to deviate? Compare two paths:

**Path A: cooperate honestly forever.** \(R\) every round, with present value:

$$
V_{\text{coop}} = R + \delta R + \delta^{2} R + \cdots = \dfrac{R}{1 - \delta}
$$

**Path B: defect today.** I get \(T\) today (the other player is still cooperating), but from tomorrow they defect forever, my best reply is to defect too, and I get \(P\) every round:

$$
V_{\text{dev}} = T + \delta P + \delta^{2} P + \cdots = T + \dfrac{\delta P}{1 - \delta}
$$

Cooperation is an equilibrium iff \(V_{\text{coop}} \ge V_{\text{dev}}\):

$$
\begin{aligned}
&\dfrac{R}{1 - \delta} \ge T + \dfrac{\delta P}{1 - \delta}\\
&\text{Multiply by } (1 - \delta):\quad R \ge T(1 - \delta) + \delta P\\
&\text{Rearrange:}\quad \delta(T - P) \ge T - R\\
&\text{So:}\quad \delta \ge \dfrac{T - R}{T - P}
\end{aligned}
$$

The numerator \(T - R\) is **today's gain from defecting**; the denominator \(T - P = (T - R) + (R - P)\) is that gain plus the per-period loss afterwards. Defecting once earns an extra \(T - R\), then costs \(R - P\) every period; if the shadow is heavy enough for the accumulated losses to exceed the one-time gain, defecting does not pay. With (5, 3, 1, 0): \(\delta \ge (5 - 3)/(5 - 1) =\) **0.5**. Check \(\delta = 0.6\): \(V_{\text{coop}} = 3/0.4 = 7.5\), \(V_{\text{dev}} = 5 + 0.6 \times 1/0.4 = 6.5\) — cooperation wins. \(\delta = 0.4\): \(V_{\text{coop}} = 5\), \(V_{\text{dev}} = 5 + 0.4/0.6 \approx 5.67\) — defection wins.

One more check: is the punishment credible? After you defect, do I actually want to “defect forever”? Yes — you are defecting forever too, defection is the best response to defection, and (Defect, Defect) is the one-shot Nash equilibrium. So grim trigger is **subgame perfect**: cooperation on the path, a credible threat off it. This “revert to Nash” punishment is what James Friedman used in 1971 to prove the first folk theorem with discounting.

**Now with realistic numbers: a price war.** Two firms meet in the same market. Both hold price: 1.0 million each per encounter (\(R\)). One quietly undercuts and takes the big accounts: 2.5 million (\(T\)), while the firm that held price loses 0.6 million (\(S\)). Both undercut: 0.4 million each (\(P\)). (Check: \(2.5 > 1.0 > 0.4 > -0.6\) and \(2R = 2.0 > T + S = 1.9\) — a prisoner's dilemma.) The threshold:

$$
\delta^{*} = \dfrac{2.5 - 1.0}{2.5 - 0.4} = \dfrac{1.5}{2.1} \approx 0.714
$$

- **Meeting monthly** (two cloud vendors quoting the same customers every month): a monthly \(\delta\) around 0.97 is ordinary. \(V_{\text{coop}} = 1.0/0.03 \approx 33.3\) million, \(V_{\text{dev}} = 2.5 + 0.97 \times 0.4/0.03 \approx 15.4\) million. Cooperation wins overwhelmingly — **the more often you meet, the heavier the shadow.**
- **Meeting once a year** (an annual bulk-procurement tender): an annual \(\delta\) of about 0.7 is not low. \(V_{\text{coop}} = 1.0/0.3 \approx 3.33\) million, \(V_{\text{dev}} = 2.5 + 0.7 \times 0.4/0.3 \approx 3.43\) million. Defection edges ahead — **same market, same profits, and the tacit deal fails purely because the two sides meet too rarely.**

This is the central problem of cartels in [[collusion-cartels|Stage 3.4]]: OPEC's members sell oil every day, but production data is opaque. Frequency and observability matter far more than oaths.

**Punishment need not be forever.** Grim trigger is the harshest rule, but also the most brittle (see ④). A gentler alternative is **\(k\)-period punishment**: after a defection, I defect for \(k\) periods and then return to cooperation. Now defecting gains \(T - R\) today and costs \(R - P\) in each of the next \(k\) periods:

$$
\begin{aligned}
&(R - P) \cdot (\delta + \delta^{2} + \cdots + \delta^{k}) \ge T - R\\
&\text{i.e. } (R - P) \cdot \dfrac{\delta(1 - \delta^{k})}{1 - \delta} \ge T - R
\end{aligned}
$$

With (5, 3, 1, 0): \(k = 1\) requires \(2\delta \ge 2\), i.e. \(\delta \ge 1\) — **a one-period punishment can never hold**; \(k = 2\) requires \(\delta + \delta^{2} \ge 1\), \(\delta \ge 0.618\); \(k = 3\) gives \(\delta \ge 0.544\); \(k \to \infty\) returns to 0.5. The shorter the punishment, the more patience it needs — the demo draws that trade-off. **Tit for tat** (do whatever you did last round) is roughly “punish once and see whether you come back”; its appeal is not severity but **forgiveness** — [[tit-for-tat|Stage 3.2]] explains why it beat every cleverer program in Axelrod's tournaments.

### ③ The folk theorem: anything feasible and individually rational can be an equilibrium — and what it does not say

Grim trigger only sustained “cooperate forever.” Push the logic further and the conclusion becomes much bigger. Two definitions first:

- **Feasible payoffs**: the average per-period payoffs achievable by some sequence of actions (alternating, mixing, anything). In the prisoner's dilemma this is the convex polygon spanned by (3, 3), (5, 0), (0, 5), (1, 1) — taking turns exploiting each other averages (2.5, 2.5).
- **The minmax value**: the lowest payoff you can be held to when the other player is determined to hurt you. When your opponent defects the most you can get is \(P = 1\), so each player's minmax is 1. No equilibrium can give a player less — they can always defect every round and guarantee it. This is **individual rationality**.

The **folk theorem** (Friedman's 1971 version with Nash-reversion punishments; Fudenberg and Maskin's 1986 version in general subgame-perfect form) says:

> Any payoff vector that is **feasible and strictly above the minmax point** can be achieved as the average payoff of a subgame perfect equilibrium of the infinitely repeated game, provided \(\delta\) is close enough to 1.

<figure><svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The folk theorem: feasible set and individually rational region (PD with 5, 3, 1, 0)</text><line x1="110" y1="270" x2="560" y2="270" stroke="var(--line)" stroke-width="1.5"/><line x1="110" y1="270" x2="110" y2="50" stroke="var(--line)" stroke-width="1.5"/><text x="560" y="290" text-anchor="end" font-size="11" fill="var(--muted)">A's average payoff per period →</text><text x="78" y="60" text-anchor="middle" font-size="11" fill="var(--muted)" transform="rotate(-90 78 60)">B's average payoff per period →</text><polygon points="190,230 510,270 350,150 110,70" fill="var(--surface-2)" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="5 4"/><polygon points="190,230 456.7,230 350,150 190,96.7" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="2"/><line x1="190" y1="230" x2="190" y2="270" stroke="var(--red)" stroke-width="1" stroke-dasharray="3 3"/><line x1="190" y1="230" x2="110" y2="230" stroke="var(--red)" stroke-width="1" stroke-dasharray="3 3"/><text x="268" y="200" text-anchor="middle" font-size="11" font-weight="700" fill="var(--orange-ink)">Feasible and individually rational</text><text x="268" y="215" text-anchor="middle" font-size="10" fill="var(--orange-ink)">every point is an equilibrium for high δ</text><text x="440" y="125" text-anchor="start" font-size="10.5" fill="var(--muted)">dashed polygon = feasible set</text><circle cx="350" cy="150" r="8" fill="var(--green-soft)" stroke="var(--green)" stroke-width="2"/><text x="362" y="146" text-anchor="start" font-size="11" font-weight="700" fill="var(--ink)">Both cooperate (3, 3)</text><circle cx="190" cy="230" r="9" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2.5"/><text x="205" y="252" text-anchor="start" font-size="11" font-weight="700" fill="var(--red)">Minmax point (1, 1) = both defect</text><circle cx="510" cy="270" r="7" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/><text x="500" y="258" text-anchor="end" font-size="10.5" fill="var(--muted)">A exploits B (5, 0)</text><circle cx="110" cy="70" r="7" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/><text x="124" y="66" text-anchor="start" font-size="10.5" fill="var(--muted)">B exploits A (0, 5)</text><circle cx="310" cy="190" r="5" fill="var(--orange)"/><text x="320" y="180" text-anchor="start" font-size="10" fill="var(--orange-ink)">(2.5, 2) is an equilibrium too</text></svg><figcaption>The dashed polygon spanned by the four cells is the feasible set; the red point (1, 1) is the minmax value each player can guarantee alone. The teal region is the feasible and individually rational part — the folk theorem says that for \(\delta\) high enough, every point in it, including unfair and inefficient ones, is supported by some equilibrium.</figcaption></figure>

The proof idea is the one from ②: to achieve a target payoff, agree to “follow this sequence of actions; whoever deviates gets held at their minmax for long enough.” When \(\delta\) is high enough, the present value of the punishment outweighs any one-shot gain. Fudenberg and Maskin's key contribution was the question “does the punisher want to punish?” — they built layered schemes that punish anyone who fails to punish, and showed that under a mild “full dimensionality” condition (with three or more players, the payoff set must be rich enough to reward and punish each player separately) subgame perfect equilibria support the whole region.

The name is a footnote in intellectual history: the result circulated at Princeton and RAND in the 1950s as something “everyone knew,” and nobody bothered to publish it — hence “folk theorem.” Robert Aumann studied repeated games systematically from 1959 on, arguing that repetition itself makes cooperation self-enforcing; Aumann–Shapley and Rubinstein gave rigorous undiscounted versions in the 1970s. In 2005 Aumann shared the Nobel prize with Schelling, essentially for this work.

**What it does not say matters as much as what it says.**

- **It does not say which equilibrium occurs.** Every point in the teal region is an equilibrium: perpetual cooperation, perpetual defection, “A exploits B 80% of the time.” The theorem is a **map of possibilities**, not a prediction. It is game theory's old weakness — multiple equilibria — at full magnification: Nash ([[nash-equilibrium|Stage 1.3]]) proved equilibria exist, Schelling ([[coordination-focal|Stage 2.2]]) asked how to pick one, and the folk theorem says “almost everything is one.” Critics call it an **embarrassment of riches**: a theory that explains everything predicts nothing.
- **Cooperation is possible, not inevitable.** “They'll meet again, so they'll cooperate” is a non sequitur. Meeting again only makes cooperation **self-enforceable**; getting from possible to actual still needs coordination ([[coordination-focal|Stage 2.2]]), communication ([[cheap-talk|Stage 4.4]]) and history ([[institutions-equilibria|Stage 12.5]]).
- **It asks for \(\delta\) “close enough to 1,” not a specific value.** Supporting (3, 3) needs only \(\delta \ge 0.5\); supporting lopsided points needs more — the exploited party must be very patient not to flip the table.

The honest reading: the folk theorem is a **theorem about structure**. It tells a designer what repetition can support and hands “which one” to other forces — focal points, history, leadership, institutions. The lab agrees: Dal Bó (2005) and Dal Bó–Fréchette (2018 survey) had subjects play randomly terminated prisoner's dilemmas, and cooperation rises sharply once \(\delta\) exceeds the threshold — but it is far from 100%, and subjects need several replays to learn it. Theory draws the map; people feel their way across it.

### ④ Noise, monitoring and renegotiation: how fragile the credibility of punishment is

Sections ② and ③ hid an assumption: **everyone sees exactly what the other did.** Relax it, and cooperation gets much harder to engineer.

**Noise.** Suppose that each round, when I intend to cooperate, there is an \(\varepsilon = 5\%\) chance it is executed or recorded as a defection — a late shipment, a logging error. Two grim-trigger players will almost surely suffer such a misunderstanding within 200 rounds (\(1 - 0.95^{400} \approx 100\%\)), after which they **defect forever** and their average payoff sinks toward \(P = 1\). Tit for tat does better but falls into “you hit me, I hit you” cycles until another random error happens to break them. What survives noise is **more forgiving** strategies — “tit for two tats,” which retaliates only after two consecutive defections. Wu and Axelrod (1995) concluded that in noisy environments forgiveness and clarity beat severity. The noise slider in this lesson's demo lets you watch grim trigger collapse while forgiving strategies survive; [[tit-for-tat|Stage 3.2]] goes deeper.

**Imperfect public monitoring: price wars as part of the equilibrium.** Green and Porter (1984) studied a subtler situation: two firms see only the market price, not each other's output. A low price could mean the rival secretly expanded output — or just weak demand. The optimal collusive strategy, they showed, is: **when price falls below a threshold, enter a price war of fixed length, then return to cooperation unconditionally.** In equilibrium nobody actually cheats — every price war is triggered by bad luck — yet price wars **must** happen, or secret expansion would carry no cost. So a cartel's periodic collapses are not necessarily evidence of cheating; they may be the collusion working as designed. Abreu, Pearce and Stacchetti (1990) characterized such games completely — the “self-generation” method still used to analyze algorithmic pricing ([[dynamic-pricing|Stage 17.2]]).

**Renegotiation.** Grim trigger says “defect once and we hurt each other forever.” But after a defection the two do the arithmetic: 1 forever from tomorrow, or shake hands and go back to 3? **Both want to make up** — and a punishment expected to be negotiated away deters nothing. Farrell and Maskin (1989) and Bernheim and Ray (1989) proposed “renegotiation-proof” equilibria: punishments must be designed so that **the punisher does not lose by punishing** — say, “after you defect, you cooperate unilaterally for two periods as compensation while I collect 5.” The punisher earns more than under cooperation and has no wish to renegotiate. This sharply limits usable punishments. The real-world counterpart is **compensation rather than divorce**: penalty clauses, replacement shipments, price concessions — designs that give the punisher a reason to actually punish.

The lesson for designers fits in one sentence: **the bottleneck for cooperation is usually not patience but observability and the credibility of punishment.** Make defection visible, make punishment finite but certain, make sure the punisher does not lose — far more practical than “find a more patient partner.”

### ⑤ Repeated games in the wild: suppliers, employees, investors and the Maghribi traders

**Relational contracts.** Baker, Gibbons and Murphy (2002) applied repeated games to relationships between firms. Many of a partnership's most important terms — “rush orders go to me first,” “quality problems get settled quietly,” “don't poach our people” — cannot be written into a contract, because no court can verify them. They rest on **the relationship**: break one, and the other side switches suppliers — an equilibrium sustained by a trigger strategy. Whether such a relationship belongs inside the firm (employment) or outside it (outsourcing) depends on which side faces the smaller temptation to renege — a repeated-game dimension to the boundaries-of-the-firm question of [[theory-of-firm|Stage 10.4]].

**Employment is a repeated game.** Shapiro and Stiglitz's (1984) efficiency-wage model: each period a worker can exert effort (cost 10) or shirk, and the employer catches and fires a shirker with probability 50%. If the wage equals what the worker could earn elsewhere, 70, shirking costs nothing. The employer must pay **above market** — say 100 — so that dismissal is a real loss: shirking saves 10 but with probability 50% forfeits a premium of 30 per period forever. At \(\delta = 0.9\) that premium is worth 300, an expected loss of 150 — far more than 10. **A high wage is not charity; it buys the worker a view of the shadow of the future** — a contract-free answer to the moral hazard of [[moral-hazard|Stage 4.5]].

**Investors and founders.** A venture fund backs a few companies a year and plans to do so for twenty years. With any single company it could squeeze the founders in the next round or push them out at the board (\(T\)). But founders talk; once word gets out, the best founders stop calling. Suppose one squeeze nets an extra 10 million and the damaged reputation costs 3 million a year in lost opportunities thereafter, at an annual \(\delta = 0.85\): the loss is worth \(3/(1 - 0.85) = 20\) million — a terrible trade. Top-tier funds are **usually** gracious with founders not out of kindness but because they will be back. A fund near the end of its life, or a one-time angel, has a shorter shadow and behaves more like an endgame player. (A framework, not investment advice.)

**The Maghribi traders.** Avner Greif (1993) studied the Jewish merchants of the eleventh-century Mediterranean, who entrusted goods to distant agents with no court able to prosecute anyone overseas. What kept the agents honest? **Multilateral punishment**: any agent caught cheating was never hired again by any member of the coalition — and the rule enforced itself, because a merchant who hired a known cheat was himself treated as unreliable. Greif used the folk theorem to show the coalition was an equilibrium and to explain why it decayed as trade expanded (more people, slower information, less credible punishment). [[institutions-equilibria|Stage 12.5]] uses it as the model case of “institutions as equilibria.”

**Crypto and AI.** On-chain addresses are anonymous and infinitely renewable, which nearly disables repeated games: cheat, switch addresses, and your history is wiped — what Friedman and Resnick (2001) called “the social cost of cheap pseudonyms.” Sybil resistance, staking and proof-of-personhood ([[dao-sybil|Stage 18.4]]) are attempts to rebuild the shadow of the future without identity. AI agents are the opposite case: natural long-horizon players that are never impatient, never forget, never change identity. Calvano and co-authors' 2020 simulations showed independently trained pricing algorithms learning tacit collusion with punishments — in effect, computing the condition in ② for themselves. [[ai-agents-players|Stage 19.1]] asks whether, for such players, the map of possibilities becomes a map of certainties.

### ⑥ The founder's manual: lengthen the shadow, make defection visible, beware the endgame

Four questions to ask of any business relationship:

**1. Is the shadow long enough? Lengthen it.** A one-off transaction is a prisoner's dilemma by nature; only repetition allows cooperation. So:
- Subscriptions rather than one-time purchases — the customer decides every month whether to renew, and you decide whether they are worth keeping ([[behavioral-pricing|Stage 17.5]]).
- Contracts with renewal clauses rather than a single signature; staged payments rather than lump sums.
- Equity that vests over four years ([[startup-equity|Stage 10.5]]): a partnership becomes a 48-month repeated game instead of a handshake.
- Framework agreements and volume commitments with suppliers — what you give them is not money but **shadow**.

**2. Do you meet often enough? Raise the frequency.** Section ② did the arithmetic: same profits, and cooperation is rock-solid at a monthly \(\delta \approx 0.97\) but collapses at an annual \(\delta \approx 0.7\). So break the annual negotiation into monthly settlements and the one-time acceptance test into milestones — every milestone is another meeting.

**3. Is defection visible? Raise observability.** Section ④ argued that the bottleneck is usually monitoring, not patience. Shared dashboards, explicit service-level metrics and verifiable delivery records convert private monitoring into public monitoring; a platform's rating system ([[reputation-systems|Stage 17.1]]) is the same thing at scale. When noise is unavoidable, **do not use grim trigger**: design finite, recoverable punishments (a one-quarter suspension, not a permanent blacklist).

**4. Is the endpoint known? Beware endgame behavior.** Once the “last round” becomes certain, the dominoes of ① start to fall:
- A company announces it is being acquired — suppliers and employees now know the relationship has an end, and the tacit deals it supported begin to unravel. The smart move is to **explicitly extend the shadow** through the transition: retention bonuses, post-merger renewal commitments.
- Funds near liquidation, CEOs near departure, politicians near the end of a term all turn systematically short-term. When a last round approaches, re-examine every promise the other side has made.

And in reverse: if you want others to treat you well, make them believe **you will be back** — that is the beginning of reputation ([[reputation|Stage 3.3]]).

One last reminder: the folk theorem says cooperation **can** be an equilibrium, not that it **will** happen. Lengthening the shadow only opens the door; walking through it takes a focal point ([[coordination-focal|Stage 2.2]]) and someone willing to extend the first hand ([[reciprocity-trust|Stage 9.2]]). Get the structure right first — then create that first step.

## @analogy
Picture a restaurant in a tourist trap, and the one below your apartment. The tourist-trap restaurant overcharges you: you will never return, and it knows it — so it does. The one downstairs would not dare: you come every week, and one rip-off costs it years of your custom. **Same owner, same menu, same costs — the only difference is whether tomorrow brings you back.** That is the shadow of the future.

Now go one layer deeper. Suppose the owner downstairs learns for certain that the building will be demolished next month. Will he cut corners in the final month? Yes — and not only then. Since the last month is lost anyway, his reputation in the month before is worthless too, so he cuts corners then as well… That is the domino of backward induction. If he does not know when demolition will come, only that he will “probably be here a few more years,” the dominoes have no first tile and he keeps cooking properly. **What kills cooperation is not the endpoint itself but its certainty.**

Finally, noise. One day you get sick after eating there — maybe their fault, maybe last night's snack. If your rule is “one bad meal and I never return,” a single misunderstanding costs you a good restaurant forever; if the owner's rule is “one bad review and that customer is banned,” he soon has no customers. Forgiveness is not weakness; in a noisy world it is a precondition for cooperation. What keeps a good restaurant and its regulars together is never “nobody ever slips” but “when someone slips, they can come back.”

## @misconceptions
- **“If the game is repeated enough times, cooperation will hold.”** — Many rounds are not enough; the endpoint must be **uncertain**. In a prisoner's dilemma known to last 100 rounds, backward induction runs from round 100 back to round 1 and the unique subgame perfect equilibrium is defection throughout, regardless of \(\delta\). Replace “exactly 100 rounds” with “continue with probability 99% after each round” (expected length also 100) and cooperation can hold. The difference is not length but whether the last round is known.
- **“The discount factor is just the interest rate.”** — \(\delta\) bundles patience, \(1/(1 + r)\), with the probability \(p\) of meeting again: \(\delta = p/(1 + r)\). A perfectly patient player who thinks the counterpart has a 50% chance of vanishing tomorrow has \(\delta \approx 0.5\). That is why raising the frequency of interaction does the same work as lowering interest rates, and why companies near an exit turn short-sighted.
- **“The folk theorem proves that people cooperate.”** — It proves that cooperation **can** be an equilibrium, alongside perpetual defection, long-run exploitation of one side by the other, and countless other outcomes. The theorem is a map of possibilities, not a forecast. Which equilibrium appears depends on focal points, history, communication and institutions — the multiple-equilibria problem in its most extreme form, which critics call an embarrassment of riches.
- **“Harsher punishment means more stable cooperation.”** — In a noiseless world, yes: grim trigger needs the lowest \(\delta\). But once cooperation can be misrecorded as defection, “never forgive” gets triggered by a single error and locks both sides into mutual defection forever; and the threat “we hurt each other forever” is one both sides would want to renegotiate afterwards, so it is not credible. In a noisy world, finite, recoverable punishments and forgiving strategies are more robust.
- **“High wages, gracious investors and long supplier contracts are expressions of company culture.”** — They are more likely equilibrium strategies of a repeated game: efficiency wages turn a future premium into the cost of shirking; investors are gracious because reputation affects every future deal; long contracts hand the other side a shadow. Reading them as structure rather than virtue lets you predict when they will vanish — namely, in endgame moments when the shadow shortens.

## @quiz
1. Two players know for certain they will play 5 rounds of the prisoner's dilemma (\(T=5, R=3, P=1, S=0\)) with discount factor \(\delta = 0.95\). What is the subgame perfect equilibrium path?
   - [ ] Cooperate for 4 rounds, defect in round 5
   - [ ] Cooperate in all 5 rounds, because \(\delta \ge 0.5\)
   - [x] Defect in all 5 rounds
   - [ ] Play tit for tat, cooperating until someone defects first
   > Round 5 is one-shot, so defection is dominant; since round 5 is settled, round 4 cannot affect the future, so defect there too … all the way back to round 1. **A known endpoint unravels cooperation from the end like dominoes**, and no \(\delta\) can help. Cooperation needs an uncertain endpoint.

2. Price-war game: both hold price and earn 100 each; undercutting alone earns 250 (the other gets −60); both undercut and earn 40 each. Using grim trigger to sustain high prices, roughly what is the minimum \(\delta\)?
   - [x] About 0.71
   - [ ] About 0.40
   - [ ] About 0.60
   - [ ] About 0.29
   > \(\delta^{*} = (T - R)/(T - P) = (250 - 100)/(250 - 40) = 150/210 \approx\) **0.71**. Undercutting today gains 150, then loses 60 per period; the shadow of the future must weigh at least 0.71 for that trade to fail. Monthly interaction (\(\delta \approx 0.97\)) clears it easily; annual interaction (\(\delta \approx 0.7\)) does not.

3. Which of the following does the folk theorem **not** say?
   - [ ] Any feasible payoff strictly above the minmax point can be achieved as an equilibrium for \(\delta\) high enough
   - [x] If the game is infinitely repeated and \(\delta\) is high enough, players will choose to cooperate
   - [ ] Perpetual mutual defection is also an equilibrium of the infinitely repeated game
   - [ ] No equilibrium can give an exploited player less than their minmax value
   > The theorem provides a **map of possibilities**: cooperation, perpetual defection and all sorts of unfair splits are equilibria. It never predicts that cooperation will occur. Which equilibrium appears depends on focal points, history and institutions — the “embarrassment of riches” critics point to.

4. Two firms collude using grim trigger, but each firm's “cooperate” is misrecorded as a defection 5% of the time. What is most likely in the long run?
   - [ ] No effect, since grim trigger always sustains cooperation when \(\delta\) is high enough
   - [x] One misunderstanding triggers permanent mutual defection, and average payoffs sink toward \(P\)
   - [ ] Errors cancel out with the next error and cooperation resumes
   - [ ] The firms automatically switch to a harsher punishment
   > Grim trigger never forgives, so under noise a single error almost surely fires it and locks both sides into mutual defection forever. That is why noisy environments call for **forgiving, finite, recoverable** punishments (tit for two tats, \(k\)-period punishment) — and why Green–Porter's “price war of fixed length, then unconditional return” makes sense.

5. A startup announces it will be acquired by a large company in 6 months. From a repeated-game perspective, which measure best preserves cooperation from suppliers and key employees during that period?
   - [ ] Emphasize company culture and years of goodwill
   - [ ] Settle all outstanding payments in one lump sum now to avoid disputes
   - [x] Move the transition to weekly reviews and weekly payments, and commit to post-merger renewals and retention bonuses
   - [ ] Keep the acquisition secret until closing
   > A known endpoint triggers endgame behavior. The effective response is to **re-lengthen the shadow**: post-merger renewals and retention bonuses make “6 months from now” no longer the last round, while weekly settlement raises frequency and observability. Goodwill is cheap talk; a lump-sum settlement shrinks the shadow to zero; secrecy is hard to keep and provokes a sharper endgame reaction when it leaks.

## @further
- [Nobel Prize: The Sveriges Riksbank Prize in Economic Sciences 2005 (Aumann and Schelling — “for having enhanced our understanding of conflict and cooperation through game-theory analysis”)](https://www.nobelprize.org/prizes/economic-sciences/2005/summary/)
- [Robert Aumann, Nobel Lecture “War and Peace” (2005) — how repetition makes cooperation self-enforcing](https://www.nobelprize.org/prizes/economic-sciences/2005/aumann/lecture/)
- [Fudenberg & Maskin (1986), “The Folk Theorem in Repeated Games with Discounting or with Incomplete Information,” Econometrica — the subgame-perfect folk theorem](https://www.jstor.org/stable/1911307)
- [Dal Bó & Fréchette (2018), “On the Determinants of Cooperation in Infinitely Repeated Games: A Survey,” Journal of Economic Literature — the experimental evidence](https://www.aeaweb.org/articles?id=10.1257/jel.20160980)
- [Greif (1993), “Contract Enforceability and Economic Institutions in Early Trade: The Maghribi Traders' Coalition,” American Economic Review — multilateral punishment in history](https://www.jstor.org/stable/2117540)
