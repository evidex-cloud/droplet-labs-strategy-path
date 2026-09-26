---
id: reciprocity-trust
prereqs: fairness, tit-for-tat
demo: trust-game-sim
---

# Reciprocity & the Trust Game: The Social Fuel of Cooperation

## @hook
Hand $10 to an anonymous stranger you will never meet again. The money triples on the way, and the stranger decides how much to send back. Backward induction says: they return nothing, so you send nothing. Real people **send about half and get back about a third of what the stranger received** — the sender roughly breaks even, but a transaction that “should not happen” happens, and wealth appears out of thin air. That is the trust game: **trust is a bet on reciprocity; trustworthiness is reciprocity paying off the bet.** This lesson is about where the odds of that bet come from, why “kindness for kindness, punishment for meanness” is a stable human disposition, why one survey question predicts national growth, and the founder's most common mistake: **replacing trust with control, and driving reciprocity out along with the risk.**

## @intuition
Start with a thought experiment. You have $10. Across a screen sits a stranger — anonymous, one round only. You may hand over any amount, and whatever you send **triples in transit**: send $4 and the stranger receives $12. Then the stranger decides how much to return — everything, nothing, or anything in between. Game over; you never meet.

How much do you send?

Backward induction from [[sequential-games|Stage 1.5]] gives a cold answer. Look at the last move first: once the stranger has the money, every dollar returned is a pure loss, so nothing comes back. You foresee that, so you send nothing. Equilibrium: you keep $10, the stranger gets $0. Yet if you sent everything and the stranger returned half, you would each have $15 — **$30 in total**. Rationality has locked $20 of value outside the door.

In 1995 Joyce Berg, John Dickhaut and Kevin McCabe ran exactly this experiment and named it the trust game. The result: **senders sent about half, and receivers returned about a third of what they received.** A third of triple is break-even — senders roughly broke even, receivers came out ahead. Johnson and Mislin's 2011 meta-analysis pooled 162 replications: roughly 50% sent, roughly 37% returned, stable across decades and countries.

Two things matter here. First: **people trust**, even when theory says they shouldn't. Second, more interesting: **people who are trusted reciprocate**, even when reciprocating has no strategic payoff — one shot, anonymous, no tomorrow, no reputation, no punishment. So the return is not [[folk-theorem|Stage 3.1]]'s “shadow of the future” at work. It is something more basic: **reciprocity**. Kindness makes me want to be kind back; meanness makes me want to punish, even at my own expense. [[fairness|Stage 9.1]]'s fairness preferences say people care how outcomes are split. Reciprocity says **people care even more about intentions** — $2 from someone who could have given you $5, and $2 from a coin flip, provoke completely different reactions.

Why should a founder care? Because **almost every deal worth doing has a gap between “give first” and “find out.”** You pay the deposit before you know the goods are good; you hand a new hire the keys before you know they are reliable; the customer types in a card number before knowing whether you will overcharge. Contracts cover part of the gap, but [[incomplete-contracts|Stage 10.3]] will show contracts are always incomplete — the rest is trust. **Trust is a substitute for contracts and a lubricant for them.** One survey question — “would you say most people can be trusted?” — predicts a surprising share of the growth gap between countries, though causation is still argued over.

Trust can also be destroyed, and the most common way is precisely by “managing the risk.” In 2006 Armin Falk and Michael Kosfeld ran an experiment that embarrassed many managers: a boss could impose a minimum effort on an employee, and **bosses who imposed the minimum got less effort**, because the minimum said “I don't trust you,” and employees withdrew their voluntary effort. That is the hidden cost of control. In the demo, drag the “minimum return” slider and watch reciprocal receivers take back what they were giving freely.

**In this lesson we break it into six pieces:**

- **① The trust game: an experiment that weighs trust**
- **② Positive and negative reciprocity: why intentions beat outcomes**
- **③ Trust at the level of societies: from one survey question to national growth**
- **④ Building trust on purpose: repetition, reputation, hostages, small steps and the hidden cost of control**
- **⑤ The founder's trust budget: hiring, platforms, open source, investors and AI**
- **⑥ Honest limits: what the trust game actually measures**

## @mechanics
### ① The trust game: an experiment that weighs trust

Write the game in the form of [[normal-form|Stage 1.1]]. The sender A has an endowment of 10 and chooses \(s \in [0, 10]\); the experimenter multiplies it by \(k = 3\), so the receiver B gets \(3s\); B chooses a return \(r \in [0, 3s]\). Payoffs:

$$
\begin{aligned}
\text{A's payoff} &= 10 - s + r\\
\text{B's payoff} &= 3s - r\\
\text{Total wealth} &= 10 + 2s \quad \text{(depends only on how much A sends)}
\end{aligned}
$$

Note the last line: **every dollar sent creates two dollars of new wealth.** Trust is productive; the only question is the split.

**Theory.** Backward induction: at the last node any \(r > 0\) lowers B's payoff, so \(r = 0\); A anticipates this, so \(s = 0\). The unique subgame perfect equilibrium is (0, 0).

**Experiment.** In Berg, Dickhaut and McCabe's original 1995 study ($10 endowment, anonymous, double-blind, one shot), senders sent about $5.20 on average and receivers returned about $4.70 — senders roughly broke even. Returns were widely dispersed, from nothing to more than half.

From A's seat: suppose B returns a fraction \(\rho\) of what B receives. A sends \(s\), gets back \(3s\rho\), net change \(3s\rho - s = s(3\rho - 1)\):

$$
\text{Trust breaks even when } \rho \ge 1/k = 1/3 \approx 33.3\%
$$

The meta-analytic average return of roughly 37% sits just above the line: send $10, expect about $11 back. **Statistically, trust is marginally profitable.** For any single sender it is a gamble: a receiver who returns half gains you 5; one who returns nothing costs you 10.

Two words to keep apart: **trust** is A's action — exposing yourself before knowing whether B will reciprocate, **a bet on reciprocity**. **Trustworthiness** is B's action — reciprocating with no enforcement, **reciprocity itself**.

<figure><svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><defs><marker id="arrowRTen" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--muted)"/></marker><marker id="arrowRTenR" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--red)"/></marker><marker id="arrowRTenG" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--green)"/></marker></defs><text x="320" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The trust game: theory takes the red path, people take the green one</text><circle cx="60" cy="130" r="20" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="2"/><text x="60" y="135" text-anchor="middle" font-size="13" font-weight="700" fill="var(--orange-ink)">A</text><text x="60" y="168" text-anchor="middle" font-size="10.5" fill="var(--muted)">holds 10</text><path d="M84 130 L150 130" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#arrowRTen)"/><rect x="156" y="102" width="150" height="56" rx="8" fill="var(--surface-2)" stroke="var(--line)"/><text x="231" y="125" text-anchor="middle" font-size="11.5" fill="var(--ink)">A sends s (0–10)</text><text x="231" y="145" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--orange-ink)">×3 in transit → B gets 3s</text><path d="M310 130 L360 130" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#arrowRTen)"/><circle cx="386" cy="130" r="20" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/><text x="386" y="135" text-anchor="middle" font-size="13" font-weight="700" fill="var(--blue)">B</text><text x="386" y="168" text-anchor="middle" font-size="10.5" fill="var(--muted)">chooses r</text><path d="M402 118 L490 70" stroke="var(--red)" stroke-width="2" marker-end="url(#arrowRTenR)"/><path d="M402 142 L490 190" stroke="var(--green)" stroke-width="2" marker-end="url(#arrowRTenG)"/><text x="500" y="58" text-anchor="start" font-size="11.5" font-weight="700" fill="var(--red)">Theory: r = 0</text><text x="500" y="74" text-anchor="start" font-size="10.5" fill="var(--red)">A foresees it → s = 0</text><text x="500" y="90" text-anchor="start" font-size="10.5" fill="var(--red)">Outcome (10, 0), total 10</text><text x="500" y="192" text-anchor="start" font-size="11.5" font-weight="700" fill="var(--green)">Data: r ≈ 1/3 of 3s</text><text x="500" y="208" text-anchor="start" font-size="10.5" fill="var(--green)">s ≈ 5, B gets 15, returns 5</text><text x="500" y="224" text-anchor="start" font-size="10.5" fill="var(--green)">Outcome (10, 10), total 20</text></svg><figcaption>The timeline of the trust game: A exposes first, the money triples in transit, B decides last. Backward induction reasons from “B returns nothing” back to “A sends nothing,” locking $20 of value outside the door; real people send about half and return about a third, doubling total wealth.</figcaption></figure>

**The difference from repeated games must be stated precisely.** [[folk-theorem|Stages 3.1]] and 3.2 explained that if A and B play again tomorrow, B returns money today to receive money tomorrow — strategic cooperation, no kindness required. But the trust game is **one shot, anonymous and double-blind**: returning brings B no future benefit. So B's return **cannot be explained by repeated-game logic**; it is a pure preference phenomenon. A's sending, likewise, is not simply “investment” (expected return near zero); part is the belief “they will reciprocate,” part may be altruism or fairness (part ⑥ separates them).

### ② Positive and negative reciprocity: why intentions beat outcomes

Reciprocity has two halves. **Positive reciprocity**: kindness for kindness — B returns money because A trusted first. The gift-exchange game of [[fairness|Stage 9.1]] (Fehr, Kirchsteiger and Riedl 1993) is the same thing in a labor market: above-market wages buy voluntarily higher effort, even though effort cannot be enforced. **Negative reciprocity**: punishment for meanness — in Fehr and Gächter's 2000 public-goods experiments, players paid from their own pockets to punish free riders, one shot and anonymous. Without punishment, cooperation slid from about 50% toward zero within ten rounds; with costly punishment, it rose above 90%.

How do the halves fit? Falk and Fischbacher's 2006 “A Theory of Reciprocity”: **people evaluate each action not only by its outcome but by the “kindness” behind it** — could the other side have treated me better and chose not to? Positive kindness earns reward, negative kindness punishment. One model covers ultimatum rejections, gift-exchange effort, trust-game returns and public-goods punishment.

**Intentions versus outcomes** is the sharpest disagreement between reciprocity theory and the Fehr–Schmidt model of [[fairness|Stage 9.1]], which looks only at outcomes — how much I got, how much you got — never at why. The experiments say why matters:

- Blount 1995: the same $2 ultimatum offer (of $10) is rejected far more often when the proposer **chose** it than when a **computer** drew it.
- Falk, Fehr and Fischbacher 2008 (“Testing theories of fairness — Intentions matter”), mini-ultimatum: the proposer offers (8, 2), and the only alternative was either (5, 5) or (2, 8). The identical (8, 2) is rejected about 44% of the time when (5, 5) was available, and only about 9% when the alternative was (2, 8). **Same outcome, different intention, four times the punishment.**

So B's return depends on whether B reads A's transfer as “trust” or “whatever.” The demo's second tab: the same 15 received earns a larger return when A chose the amount than when it was drawn at random.

**Strong reciprocity: a stable disposition, and an evolutionary puzzle.** Gintis, Bowles, Boyd and Fehr (2003) named the tendency to reward kindness and punish meanness at personal cost, with no future in sight, **strong reciprocity**, a stable trait present in a substantial fraction of people — in Fehr and Gächter's data roughly 40%–60% are conditional cooperators and roughly 20%–30% steady free riders. **Society is not made of one type**, so every mechanism must handle both “reciprocator meets reciprocator” and “reciprocator meets egoist.”

The puzzle: costly punishment is altruistic — the punisher pays, everyone shares the benefit. [[evolutionary-games|Stage 3.5]]'s evolutionary games say altruistic strategies should be selected out, so how did strong reciprocity survive? Three answers compete: **group selection** (groups with punishers win intergroup competition — Bowles and Gintis, the most contested); **reputation** (real life is rarely anonymous; the lab drops an evolved instinct into an environment it was not built for); **misapplied heuristics** (small-society repeated-game intuitions run in one-shot anonymous settings). Nowak's 2006 “Five Rules for the Evolution of Cooperation” — kin selection, direct, indirect and network reciprocity, group selection — maps the debate. **Strong reciprocity is a real behavioral regularity; its evolutionary origin is still argued.**

**Betrayal aversion: people fear being cheated by a person more than by chance.** Bohnet and Zeckhauser (2004) asked whether senders hold back because of **risk** or because **being betrayed** is itself aversive. Subjects faced two gambles with identical odds — a trust game (outcome depends on a person) and a lottery — and named the minimum probability of a good outcome at which they would take it. Facing a **person**, subjects demanded a noticeably higher minimum than facing the **lottery** — roughly “more than half must be trustworthy” versus about forty percent for chance. The gap is **betrayal aversion**: being let down by a person hurts more than equal-sized bad luck. It explains why a user cheated once churns far harder than one who hits a bug, and why [[market-design-principles|Stage 7.4]]'s safety principle uses guarantees and refunds to convert “I was cheated” into “worst case, bad luck.”

### ③ Trust at the level of societies: from one survey question to national growth

Pull the camera back from the lab to the nation. For decades the World Values Survey has asked: “Generally speaking, would you say that most people can be trusted, or that you can't be too careful in dealing with people?” The share answering “can be trusted” is roughly 60%–70% in the Nordic countries, 30%–40% in the United States, and under 10% in some Latin American and African countries.

Knack and Keefer (1997) used that share to explain growth across 29 market economies: **a 10-percentage-point higher trust share went with roughly 0.8 percentage points higher annual per-capita growth** (rough, small sample), with larger effects where the rule of law was weak — trust substituting for formal institutions. Algan and Cahuc (2010) tackled causation more cleverly, using the **trust of immigrants' descendants in the United States** to infer each origin country's “inherited trust” at the time of emigration, stripping out present-day institutions. Inherited trust explained a substantial share of cross-country income differences (read it as “not small” rather than as a precise number).

Putnam (1993) told the same story with northern versus southern Italy; Fukuyama's Trust (1995) argued that **high-trust societies spontaneously grow large firms** while low-trust societies keep firms inside family boundaries. Bloom, Sadun and Van Reenen (2012) found support across 4,000-plus manufacturing firms: **firms headquartered in higher-trust regions delegate more decision rights to plant managers**, and decentralization correlates with size. Delegation is a trust game with a subordinate; where trust is high, the boss sends a larger \(s\) and the firm can grow.

**Steelman the other side: institutions are the cause, trust the symptom.** Good courts, enforceable contracts and clean government both make people willing to trust and directly promote growth — the correlation might be entirely institutional. The Algan–Cahuc design answers exactly this (emigrants took their culture, not their home courts), but the critic can still say culture and institutions co-evolve. [[institutions-equilibria|Stage 12.5]]'s “institutions as equilibria” unifies them — **trust is an equilibrium expectation; institutions are the rules that make it self-consistent.** Honest conclusion: evidence for an independent effect of trust keeps strengthening; its precise share is contested.

**Trust as a substitute for contracts.** [[incomplete-contracts|Stage 10.3]] will prove contracts are always incomplete. The gaps are filled by **enforcement** (courts, arbitration, a platform's power to ban) or by **trust**. Enforcement is expensive, trust is cheap; Arrow said in 1972 that virtually every commercial transaction has an element of trust. If anti-fraud costs (diligence, guarantees, lawyers, monitoring) run 5% of a transaction, an economy trusting enough to skip half of that makes every transaction 2.5% cheaper — year after year.

### ④ Building trust on purpose: repetition, reputation, hostages, small steps and the hidden cost of control

Trust can be engineered. Take the earlier tools one at a time and see how each shifts the odds in A's favor.

**1. Repetition.** [[folk-theorem|Stage 3.1]]'s answer: make A and B meet again tomorrow, so B loses tomorrow's \(3s\) by keeping today's. In fixed-pair, 10-round versions, sending and returning rise sharply, then collapse in the last rounds as backward induction wakes up. What works is **an uncertain end.**

**2. Reputation.** If B never meets A again but meets others who can see B's history — that is the reputation of [[reputation|Stage 3.3]] and the rating systems of [[reputation-systems|Stage 17.1]]. Indirect reciprocity: I treat you well because others are watching. When B's past return rate is shown to later senders, returns and transfers both rise. The demo's fourth tab simulates it: without history trust drains away; with visible history even selfish receivers imitate reciprocators for their score — until the last round or two.

**3. Hostages and costly signals.** [[signaling-lemons|Stage 4.2]]'s logic: if B pays a cost up front that only a trustworthy type can afford, A can separate B from the cheats. Hostages, deposits, partners investing savings, founders forgoing salary — all “skin in the game.” Numbers: B posts a 3-unit deposit, forfeited if nothing is returned; B gets \(3s - r\) by returning \(r\) and \(3s - 3\) by returning nothing, so for any \(r < 3\) returning wins — the deposit makes “return at least 3” B's selfish choice. A deposit is **enforcement** and a **signal**.

**4. Small steps and graduated reciprocity.** Osgood's 1962 GRIT (Graduated and Reciprocated Initiatives in Tension-reduction), designed for the Cold War: make a small, verifiable, unilateral concession, publicly invite a response, escalate if it comes, stop if it doesn't. In the trust game: **send 2, not 10.** Sending 2 risks at most 2 yet reveals B's return rate; if B returns half, send 5, then 10. Stepping up cuts the worst-case loss from 10 to 2 at little cost in information — **building trust is sequential Bayesian updating** ([[bayesian-games|Stage 4.1]]).

**5. Communication and face time.** [[cheap-talk|Stage 4.4]] says cheap talk is useless when interests conflict — but here they are not fully opposed. A few minutes of face-to-face talk before playing raises both sending and returning substantially. Rocco (1998) was more precise: groups communicating only by e-mail saw cooperation break down; **one prior face-to-face meeting** let later electronic communication sustain it. A remote team's offsite is infrastructure.

**6. Transparency and verification — and the hidden cost of control.** “Trust but verify” is a fine motto, but how you verify feeds back into trust. Falk and Kosfeld's 2006 “The Hidden Costs of Control” built a principal–agent trust game: the agent chooses costly effort (like B's return); the principal chooses **trust** (no minimum) or **control** (at least 10 units). Theory says control cannot hurt — it only lifts the floor from 0 to 10. The result was the reverse: **average effort under control was significantly lower than under trust** (roughly halved), because most agents read the minimum as distrust and did exactly the minimum; only the few who had planned to do zero were pulled up.

As a numerical model (the demo's third tab): 60% of receivers are reciprocal, returning 50% uncontrolled but only 20% voluntarily when controlled; 40% are selfish, returning 0, or exactly the floor when controlled. A sends 10, B receives 30, floor \(m = 5\):

- No control: expected return \(= 0.6 \times 15 + 0.4 \times 0 = 9\).
- Control (\(m = 5\)): reciprocal types return \(\max(5, 30 \times 0.2) = 6\), selfish types return 5 \(\to\) expected \(= 0.6 \times 6 + 0.4 \times 5 = 6.0\).

**Control drops the expected return from 9 to 6.** Flip the population (60% selfish): no control gives \(0.4 \times 15 = 6\), control gives \(0.4 \times 6 + 0.6 \times 5 = 5.4\) — still slightly worse; only when reciprocators are rarer still, or less sensitive to control, does control pay. **Control is not free; its price is the reciprocity it drives out.** So good verification carries no accusation: audits applied to everyone alike, monitoring by a third party rather than the boss, a stated purpose of “protecting you” rather than “watching you.”

**An honest aside on oxytocin.** Kosfeld and co-authors reported in Nature (2005) that subjects given intranasal oxytocin sent more — briefly famous as the “trust hormone.” Nave, Camerer and McCullough's 2015 review found the effect largely absent in direct replications, with small original samples and doubts about whether nasal oxytocin even reaches the brain. A specimen of [[replication-limits|Stage 9.5]]'s replication crisis: **the behavioral regularities replicate well; the biological explanation replicates poorly.**

### ⑤ The founder's trust budget: hiring, platforms, open source, investors and AI

Every example below is a trust game with a number attached. (Frameworks and historical cases only — not investment or legal advice.)

**Hiring and delegation: control versus trust.** You hire a head of operations. Give her a 500,000 budget to spend as she sees fit (trust), or require your signature on every item over 5,000 (control)? If she is a reciprocal type — and most people you want to keep are — the signature rule makes her “do exactly the minimum”: follow the process, never think one step further. Control protects against the perhaps 20% who are selfish at the cost of discounting the other 80%'s voluntary effort. Rule: **screen selfish types out at the door ([[screening|Stage 4.3]]), then give those inside a large \(s\) — rather than giving everyone a small \(s\).** Probation is graduated reciprocity.

**Reciprocity norms inside teams.** Adam Grant's Give and Take (2013): “givers” sit at both ends of the performance distribution — the worst are givers who got drained, the best are givers who **identify takers and stop giving to them** — [[tit-for-tat|Stage 3.2]]'s tit for tat. A reciprocity norm needs three things: give by default, takers get identified and punished, contributions are visible. Remove one and free riders hollow it out.

**Customer trust is the platform's core asset.** Every two-sided platform ([[platforms-as-designers|Stage 7.5]]) is a trust game at scale: buyers pay first, guests sleep in strangers' homes. Airbnb's early obstacle: “who would let a stranger sleep on their couch?” Every fix is a tool from this lesson: two-way reviews (reputation, [[reputation-systems|Stage 17.1]]), identity verification (signals), payment held and released to the host only after check-in (**escrow** — turning the trust game into a simultaneous exchange), and the host guarantee introduced after a home was trashed in 2011 (converting betrayal aversion into “worst case, an insurance claim”). **Escrow substitutes for trust, reviews accelerate it, guarantees cure betrayal aversion.** [[market-design-principles|Stage 7.4]]'s “safety” means: make the worst case of sending \(s\) less bad.

**Open source and community reciprocity.** Open source is a trust game without money: contributors give first; the return is that others do the same and that contributions are seen (reputation, credit). Norms sustain it — contribute before you take, give credit, publicly name companies that take without contributing. If a community's “return rate” \(\rho\) — hours of help back per hour put in — falls below \(1/k\), contributors drain away. The metric that matters is **whether a new contributor's first gift was reciprocated.**

**Investors and founders.** Hsu (2004) studied founders holding multiple term sheets: they **accepted valuations roughly 10%–14% lower from high-reputation VCs** for the investor's reputation and network. Fundraising is a two-way trust game — the founder gives up equity and control, the investor gives up cash; a famous investor's reputation is a hostage that lowers the founder's odds of being let down, and that is worth a discount.

**A computable trust budget: the new supplier.** You must pay a 200,000 deposit (\(s\)). The relationship can create 500,000 of value (\(k = 2.5\)); a trustworthy supplier lets you capture 300,000 (\(\rho = 60\%\)), an untrustworthy one nothing. You put trustworthiness at \(p = 70\%\). The alternative: spend 30,000 on due diligence (site visit plus third-party escrow), identify the type accurately, and pay the deposit only if trustworthy.

$$
\begin{aligned}
\text{No diligence: expected net} &= 0.7 \times 300 - 200 = +10 \text{ thousand}\\
\text{Diligence: expected net} &= 0.7 \times 300 - 0.7 \times 200 - 30\\
&= +40 \text{ thousand}\\
\text{Diligence pays when } 10p - 3 &> 30p - 20 \quad \text{(in ten-thousands)}\\
\Leftrightarrow\quad p &< 85\%
\end{aligned}
$$

**Below 85% confidence the 30,000 check is worth it; above 85%, trust outright.** The threshold falls as verification gets dearer — at 80,000 it becomes \(p < 60\%\). That line is the trust budget: **weigh the expected loss of trusting against the certain cost of checking**, not “check everything” or “trust everyone.”

**Three new questions for the AI era.** First, **human trust in AI**: [[human-ai-behavior|Stage 19.4]] covers calibration — trust in AI runs either too high (automation bias) or too low (one error and it is abandoned). Trust is an estimate of \(\rho\), and estimates need feedback; an AI product that never shows users its errors cannot be calibrated. Second, **reciprocity toward machines**: early studies find people send and return less to counterparts described as algorithms — reciprocity seems to want a person on the other side. A research direction, not a settled result; but it implies **deals with an AI agent on one side lack the reciprocity lubricant and must lean harder on enforcement and reputation.** Third, the **AI players** of [[ai-agents-players|Stage 19.1]] have no face, no shame, no strong-reciprocity instinct; their trustworthiness can only come from mechanism — verifiable commitments, deposits, reputation accounts. Of part ④'s six tools, an AI agent can use only the later ones. A real design gap.

### ⑥ Honest limits: what the trust game actually measures

Finally, the instrument itself.

**It measures three things at once.** Cox (2004, “How to identify trust and reciprocity”): A's transfer may come from trust, but also from **altruism** or risk preferences; B's return may come from reciprocity, but also from altruism or inequity aversion ([[fairness|Stage 9.1]]). His triadic design compared the trust game with a dictator version (A sends, B cannot return) and one where B simply receives the money and decides how much to give A. Result: about a third of A's transfers are explained by altruism; only **the part of B's return that clearly exceeds altruism** is reciprocity. “People send half” does not mean “people trust half.”

**Giving is highly sensitive to framing.** In dictator-type tasks, replacing “give” with “take” or changing anonymity can swing the share given between 0 and 50% (List 2007). **Lab numbers are existence proofs, not precise gauges.**

**Survey trust and behavioral trust correlate only moderately.** Glaeser and co-authors (2000, “Measuring Trust”) had Harvard students answer the survey question and then play the trust game: the question barely **predicted** how much a person sent as A, but **predicted reasonably well** how much they returned as B. “Can most people be trusted?” actually measures the respondent's own **trustworthiness**. A caution for part ③: a “high-trust country” may really be a country with more trustworthy people — the mechanism stands, but the story changes.

**Cross-cultural variation.** Henrich and colleagues (2001–2005) took ultimatum, dictator and public-goods games to 15 small-scale societies and found large differences correlated with market integration; in some societies offers above half were made — and rejected, because gifts create obligations. Cross-country trust-game transfers range from about 30% to 70%. **There is no single “human nature” parameter**: reciprocity is universal, its strength and triggers are cultural — [[replication-limits|Stage 9.5]]'s WEIRD-sample problem.

**Limits of the theory.** Reciprocity theory (Falk–Fischbacher; Rabin's 1993 psychological games) requires a judgment of “kindness,” which depends on beliefs — so its equilibrium concept is far more complex than Nash, with worse multiplicity. It and the outcome-based models of [[fairness|Stage 9.1]] each win some experiments and lose others. The honest stance: **treat the two as approximations of one phenomenon and let data decide which to use where** — the attitude behavioral mechanism design in [[behavioral-mechanism-design|Stage 13.2]] requires.

## @analogy
Picture a neighborhood grocery. Your first visit, the owner says: “Forgot your wallet? Take it, pay next time.” That is his \(s\) — a bag of rice handed to a stranger. No law makes you pay; he doesn't have your address. But the next day you go out of your way to pay, and buy two bottles of soy sauce while you're there. That is your \(r\) — not fear of a collector, but being trusted made you want to reciprocate.

Now move the shop to a big, anonymous city. The owner stops extending credit: every customer is one-shot, nobody can see who skipped out. So he installs cameras, posts “no credit,” and makes everyone pay first. A loyal regular who never intended to cheat feels accused — “ten years I've shopped here and you're watching me?” — and stops picking up the extra soy sauce. That is the hidden cost of control: **the cameras stopped 10% of the cheats and drove away 90% of the extras.**

A clever shopkeeper does a third thing. Credit, yes, but one bag of rice the first time (small steps); anyone who has paid once gets double the limit (graduated reciprocity); public thanks to reliable customers in the neighborhood chat (reputation); worried customers may choose to prepay (verification as their option, not your accusation). He hasn't given up on fraud prevention — he has switched to the kind that doesn't wound reciprocity. A platform, a team, a company is this shop: **decide how much \(s\) to send, and how to lift \(\rho\) above \(1/k\) without driving reciprocity away.**

## @misconceptions
- **“B returns money in the trust game because he hopes to receive more later.”** — The original experiment was one shot, anonymous and double-blind; returning brought B no future benefit whatsoever. B's return cannot be explained by the repeated-game logic of [[folk-theorem|Stage 3.1]]; it is direct evidence of reciprocal preferences. Repetition and reputation raise returns further (part ④), but they build on this base rather than replacing it.
- **“Since the average return of about 37% beats the 33% break-even line, trusting always pays.”** — That is an average. Returns are widely dispersed: some receivers return nothing, others more than half. For an individual sender, sending 10 yields anywhere from −10 to +5, with an expectation near +1. Trust is marginally profitable in aggregate and a gamble in each instance — which is exactly why you improve the odds with small steps, deposits and reputation rather than relying on human goodness.
- **“Imposing a minimum can't make things worse — it only raises the floor.”** — Falk and Kosfeld (2006) showed the opposite: reciprocal agents read the minimum as distrust and shrank their voluntary effort to the floor, so average effort fell. Control pays only when selfish types dominate or reciprocators are insensitive to it. Control is not free; its price is the reciprocity it drives out.
- **“The survey question ‘can most people be trusted?’ measures how much a person trusts others.”** — Glaeser and co-authors (2000) found it barely predicts how much a person sends in the trust game (trust) but predicts fairly well how much they return (trustworthiness). A “high-trust country” in cross-country comparisons may more accurately be a country with more trustworthy people. Keep that layer in mind when inferring behavior from surveys.
- **“Oxytocin is the trust hormone — one spray makes people trust more.”** — The 2005 original had a small sample, and later direct replications mostly failed to reproduce the effect (Nave, Camerer and McCullough 2015). The behavioral regularities — people trust, reciprocate and pull back when controlled — replicate well; the claim that one hormone governs trust does not. Cite the two layers separately.

## @quiz
1. In the trust game A has 10 and transfers triple. If B returns a fraction \(\rho\) of what B receives, what is A's net change from sending \(s\), and when does trust break even?
   - [ ] Net change \(3s\rho\); break-even at \(\rho \ge 1/2\)
   - [ ] Net change \(s(\rho - 3)\); break-even at \(\rho \ge 3\)
   - [x] Net change \(s(3\rho - 1)\); break-even at \(\rho \ge 1/3\)
   - [ ] Net change \(10 - s\); break-even at \(s = 0\)
   > A gets back \(3s\rho\) and gave up \(s\), so the net change is \(3s\rho - s =\) **\(s(3\rho - 1)\)**; it is non-negative when **\(\rho \ge 1/3\)**. The meta-analytic average return of about 37% sits just above the line — trust is marginally profitable in aggregate.

2. What do Blount (1995) and Falk, Fehr and Fischbacher (2008) demonstrate?
   - [x] The identical outcome triggers far more punishment when it was deliberately chosen than when it came from a random device — intentions matter
   - [ ] People care only about the final split, never about why it was chosen
   - [ ] Computer-generated offers are rejected more often than human ones
   - [ ] Rejection rates in the ultimatum game are independent of the alternatives available to the proposer
   > Blount found random low offers were accepted far more often than chosen ones; Falk and co-authors found the same (8, 2) offer rejected about 44% of the time when (5, 5) was available versus about 9% when the alternative was (2, 8). **Same outcome, different intention, four times the punishment** — the core evidence separating reciprocity theory from pure outcome-based fairness models.

3. What was the central finding of Falk and Kosfeld's 2006 “The Hidden Costs of Control”?
   - [ ] Imposing a minimum raised every agent's effort above the floor
   - [ ] Agents ignored control entirely and responded only to wages
   - [ ] Control works only when reciprocal agents are the majority
   - [x] When principals imposed a minimum effort, average effort fell, because agents read control as distrust
   > In theory a floor of 10 instead of 0 cannot hurt; in the experiment most agents interpreted the floor as distrust and cut their voluntary effort back to it, so **average effort fell significantly**. Control pays only when selfish types dominate (or reciprocators are insensitive) — option C states the condition backwards.

4. You must pay a 200k deposit to a new supplier; a trustworthy one returns 300k, an untrustworthy one returns nothing; due diligence costing 30k identifies the type perfectly. For which estimated probability \(p\) of trustworthiness does diligence pay?
   - [ ] The higher \(p\), the more diligence pays
   - [x] Diligence pays when \(p < 85\%\); above 85% trust outright
   - [ ] Always — 30k is far less than 200k
   - [ ] Only when \(p < 50\%\)
   > No diligence: \(30p - 20\) (in ten-thousands). Diligence: \(30p - 20p - 3 = 10p - 3\). Diligence wins when \(10p - 3 > 30p - 20 \Leftrightarrow\) **\(p < 0.85\)**. The more confident you are, the less checking is worth; the dearer the check, the lower the threshold. That is the trust budget: the expected loss of trusting against the certain cost of checking.

5. Glaeser and co-authors (2000) had subjects answer “can most people be trusted?” and then play the trust game. They found the survey question —
   - [ ] predicted sending (trust) well but not returning
   - [ ] predicted both sending and returning well
   - [x] barely predicted sending (trust) but predicted returning (trustworthiness) reasonably well
   - [ ] predicted neither
   > The key finding in this lesson's “honest limits”: the survey question measures the respondent's own **trustworthiness** rather than their trust in others. A “high-trust country” may more accurately be one with more trustworthy people.

## @further
- [Berg, Dickhaut & McCabe (1995), “Trust, Reciprocity, and Social History”, Games and Economic Behavior — the original trust-game paper](https://doi.org/10.1006/game.1995.1027)
- [Johnson & Mislin (2011), “Trust games: A meta-analysis”, Journal of Economic Psychology — 162 replications pooled](https://doi.org/10.1016/j.joep.2011.05.007)
- [Falk & Kosfeld (2006), “The Hidden Costs of Control”, American Economic Review — why control drives out reciprocity](https://www.aeaweb.org/articles?id=10.1257/aer.96.5.1611)
- [Fehr & Gächter (2000), “Fairness and Retaliation: The Economics of Reciprocity”, Journal of Economic Perspectives — the survey of reciprocity](https://www.aeaweb.org/articles?id=10.1257/jep.14.3.159)
- [Stanford Encyclopedia of Philosophy: Trust — the philosophical and cross-disciplinary overview](https://plato.stanford.edu/entries/trust/)
