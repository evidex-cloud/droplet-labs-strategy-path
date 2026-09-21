export default {
  id: "case-cuban-missile",
  stage: 15,
  order: 1,
  title: "Case: The Cuban Missile Crisis — Brinkmanship & Nuclear Deterrence",
  difficulty: "mastery",
  prereqs: ["chicken-commitment", "read-schelling", "sequential-games"],

  oneLiner:
    "Thirteen days in October 1962 are game theory's most famous live specimen: two men who both wanted to avoid nuclear war, each wanting the other to back down first. This lesson lays out the facts day by day (marking what is settled and what is still contested), then replays them with three tools from earlier in the course: **chicken with commitment** (the quarantine line was a choice of *where* to confront, not whether), **the threat that leaves something to chance** (the real weapon was not “I will go to war” but “this could slip out of control”), and **a sequential game with incomplete information** (Kennedy did not know whether Khrushchev was a gambler or a cautious man, and vice versa). It ends with five lessons for negotiators and founders — and an honest account of what the models cannot see: personalities, luck, concessions that stayed secret for decades, and the billions of people whose lives were on the table.",

  intuition: `
On the morning of October 16, 1962, President Kennedy learned that U-2 photographs taken two days earlier confirmed Soviet medium-range missile sites under construction in Cuba — missiles that, once operational, could reach Washington in minutes. For thirteen days the Executive Committee (ExComm) met daily with six options: do nothing, protest, approach Castro privately, blockade, air strike, invasion. They chose the blockade and renamed it a “quarantine,” since a blockade is an act of war in international law.

Why a whole lesson? Because it is **the only time two nuclear powers have genuinely walked to the edge**, and the record is unusually complete: Kennedy secretly taped every meeting (published 1997), Soviet archives opened in the 1990s, and the participants spent decades comparing notes. You can watch, day by day, how rational people decide under incomplete information, time pressure and subordinates they do not fully control — a founder's situation in a competitor's surprise attack, an investor standoff or a key customer's ultimatum. All are miniature Octobers: **neither side wants mutual ruin, each wants the other to yield, and neither knows how tough the other really is.**

The conclusion first, so you don't mistake this lesson for a demonstration of how clever game theory is. Its explanatory power here is **strong, with limits**. It explains why the blockade was smarter than an air strike (a reversible, stepwise commitment); why the threat that worked was not “I will press the button” but “this may slip out of control” (Schelling's 1960 insight, read closely in Stage 14.2); and why the crisis ended with **one public concession plus one private one** (changing the other side's payoff from yielding is cheaper than any threat). It cannot explain why the two men at the table were these two, why so many near-misses did not go wrong (luck is not an equilibrium), or whether two men had the right to put billions of lives on the table at all.

We build up through three models. **Model 1** is Stage 2.3's chicken game: both want to drive straight, both fear the collision, and the quarantine line is Kennedy throwing the steering wheel *half-way* out of the window. **Model 2** is Schelling's threat that leaves something to chance: nobody would start a nuclear war deliberately, but either side could raise the probability of one starting by *accident*. **Model 3** combines Stage 4.1 with Stage 1.5: a game tree with types — is Khrushchev a gambler or cautious, Kennedy resolute or accommodating? Every move sends a signal and reads one.

Then five lessons for negotiators and founders — and, for the AI era of Stage 19.1, a warning: handing the “last clear chance” to an automated system can turn the logic that stabilized deterrence into a catastrophe.

**In this lesson we break it into six pieces:**

- **① The facts of thirteen days: from the U-2 photographs to the broadcast of October 28**
- **② Model 1: chicken with commitment — the quarantine line chose where to confront, not whether**
- **③ Model 2: the threat that leaves something to chance — risk itself is the weapon**
- **④ Model 3: a game tree with incomplete information — types, signals and Allison's other two lenses**
- **⑤ Five lessons: from the negotiating table to the startup, and on to AI agents**
- **⑥ Honest limits: three things the models cannot see**
`,

  mechanics: `
### ① The facts of thirteen days: from the U-2 photographs to the broadcast of October 28

Facts first, models second. Sources: Allison and Zelikow's Essence of Decision (1971; 2nd ed. 1999), the ExComm transcripts in May and Zelikow's The Kennedy Tapes (1997), and Michael Dobbs's One Minute to Midnight (2008). Contested details are flagged.

- **October 14**: a U-2 photographs San Cristóbal in western Cuba. **October 15**: analysts identify Soviet SS-4 medium-range missile sites. **October 16**: the President is briefed; ExComm begins meeting in secret. Washington estimates about 10,000 Soviet troops on the island (the true figure is roughly 40,000) and does not know that roughly a hundred **tactical** nuclear weapons are there — disclosed only in 1992 by the Soviet general Gribkov.
- **October 16–21**: the six options are argued through. The Air Force admits a “surgical” strike cannot guarantee destroying every missile; Robert Kennedy calls a surprise attack “a Pearl Harbor in reverse.” The blockade, renamed a quarantine, wins.
- **October 22**: Kennedy's televised address announces the quarantine, demands withdrawal, and declares that any missile launched from Cuba will be treated as a Soviet attack on the United States. US forces go to DEFCON 3.
- **October 24**: the quarantine takes effect; Strategic Air Command goes to **DEFCON 2**, the only time in history. Several Soviet ships stop or turn around — Dean Rusk's “eyeball to eyeball, and I think the other fellow just blinked” dates from this day. **Contested**: Dobbs showed from shipping records that the ships had been ordered back on October 23 and never approached the line. “Eyeball to eyeball” describes how ExComm felt, not what happened at sea.
- **October 26**: a long, personal letter from Khrushchev suggests the missiles could go in exchange for a US pledge not to invade Cuba.
- **October 27 (“Black Saturday”)**: Radio Moscow broadcasts a **second letter** adding a condition: the Jupiter missiles in Turkey must go too. The same day a U-2 is shot down over Cuba, killing Major Rudolf Anderson — **the prevailing view is that Soviet commanders in Cuba fired without Moscow's approval**. Another U-2 strays into Soviet airspace by navigational error. At sea, US destroyers drop practice depth charges to force up the submarine B-59, which carries a nuclear torpedo. The famous story that its captain considered using it and was talked down by Vasili Arkhipov **rests on recollections given decades later and is disputed in its particulars**; what is established is that the boat was out of contact, short of oxygen and surrounded.
- **October 27, evening**: ExComm decides to **answer only the first letter** (a public no-invasion pledge for withdrawal) and to act as if the second did not exist — the “Trollope ploy,” after the Trollope heroine who treats an ambiguous gesture as a proposal. That night Robert Kennedy meets Ambassador Dobrynin privately: the Jupiters will be gone within four or five months, but nothing can be written down and it will be denied if made public.
- **October 28**: Khrushchev announces on Radio Moscow that the missiles will be dismantled. The Jupiters leave Turkey in April.

Kennedy later told Sorensen he had put the odds of war at “somewhere between one out of three and even” — a recollection, not a record, but the participants **did not think the ending was guaranteed**.

### ② Model 1: chicken with commitment — the quarantine line chose where to confront, not whether

The coarsest model is Stage 2.3's chicken game. Each player can **yield** (US: accept the missiles; USSR: withdraw them) or **hold firm**. Ordinal payoffs:

<table class="pm"><tr><th></th><th>USSR: Yield</th><th>USSR: Hold</th></tr><tr><th>US: Yield</th><td><span class="p1">2</span>, <span class="p2">2</span></td><td class="hl"><span class="p1">1</span>, <span class="p2">4</span></td></tr><tr><th>US: Hold</th><td class="hl"><span class="p1">4</span>, <span class="p2">1</span></td><td><span class="p1">−10</span>, <span class="p2">−10</span></td></tr></table>

The structure is exactly Stage 2.3: two pure-strategy Nash equilibria, each with one side holding and the other yielding; each wants to be the one who holds; both holding is a disaster. The only difference is the bottom-right cell — nuclear war rather than a wrecked car, so −10 rather than 0.

That number matters. By the Stage 1.4 recipe, in the mixed-strategy equilibrium the USSR's probability of holding, q, must make the US indifferent between its two rows:

$$ 2(1 − q) + 1·q = 4(1 − q) + (−10)·q
$$ 2 − q = 4 − 14q  ⇒  q* = 2/13 ≈ 0.154

By symmetry the US also holds with probability 2/13. The probability that both hold **at once** — the collision — is (2/13)² ≈ 2.4%. Change the bottom-right cell to 0 (ordinary chicken) and q* becomes 2/3, a 44% collision probability; change it to −100 and q* ≈ 0.019, roughly 0.04%. **The worse the disaster, the less often the equilibrium produces it — that is the mathematical content of “nuclear deterrence works.”** But the probability is never zero, and any misjudgment pushes q away from 2/13.

Second layer: **commitment**. Stage 2.3 taught that in chicken, whoever first binds themselves to “hold” wins. Kennedy's October 22 address was that binding: having told the world the missiles must go, accepting them became politically ruinous (Fearon 1994's **audience cost**; more in ④). But look at *how* he bound himself — **not with an air strike but with a line drawn on the sea**. Schelling wrote that a good commitment should “leave the last clear chance to the other side.” The quarantine did exactly that: it decided not whether to fight but **where** the confrontation would occur. A Soviet ship reaching the line had to stop or run it, and only then did the US have to decide whether to intercept.

Third layer: **the two prices of a concession**. The USSR withdrew in exchange for a **public** no-invasion pledge and a **private** assurance about the Jupiters. In the table's language, both **add points to the USSR's “yield” cells** rather than threatening it. Why does that beat a threat? Each unit s added to the USSR's yield payoff lowers the holding probability the US needs to keep the USSR indifferent from 2/13 to (2 − s)/13. At s = 1 it drops to 1/13 and the collision probability halves to about 1.2%; at s = 2 it drops to zero — yielding is weakly dominant for the USSR and the game is no longer chicken. **A point handed over privately lowers the collision probability more than any public nuclear threat**, because it changes the payoff directly instead of gambling that the other side reads your resolve correctly.

### ③ Model 2: the threat that leaves something to chance — risk itself is the weapon

The chicken model has an obvious flaw: it assumes “hold” means war. Nobody would start a nuclear war **deliberately** — not Kennedy, not Khrushchev, and each knew this of the other. So “I will go to war” is Stage 1.5's empty threat; backward induction deletes it, and the Soviets should have run the blockade with an easy mind. They did not. Why?

Schelling's answer is chapter 8 of The Strategy of Conflict, read in Stage 14.2: **the threat that leaves something to chance**. You need not threaten that war *will* happen; you need only make the situation one that *might* slip out of control — credible precisely because the slipping is not under your control. Nobody chooses nuclear war, but an **accidental** one is something either side can make more likely: bombers on DEFCON 2, destroyers hunting submarines, U-2s still flying, local commanders with authority to fire. **Brinkmanship is not pushing your opponent off the cliff; it is walking both of you to the edge and letting the loose gravel decide who falls — while convincing him that you can bear that risk better than he can.**

Run Khrushchev's numbers. Suppose missiles in Cuba are worth +4 to him (prestige, a defended Cuba, a narrowed nuclear gap); continued standoff carries probability r of slipping out of control; losing control is worth −100 (a risk scale, not the ordinal −10). Holding is worth 4(1 − r) − 100r = 4 − 104r. If withdrawal is worth −2 (humiliation), he withdraws when 4 − 104r < −2, i.e. **r > 6/104 ≈ 5.8%**. With the Turkey missiles as a step down, −2 becomes −1 and the threshold falls to **r > 5/104 ≈ 4.8%**. **The private assurance was worth about one percentage point of nuclear-war risk**.

Now Kennedy's side: each day, “wait one more day” or “escalate.” At a 2% daily probability of losing control, the six days from October 22 to 28 accumulate to 1 − 0.98⁶ ≈ 11.4%; at 1%, about 5.9%. Nobody knew the true r — only that it was rising with every shot-down U-2, surfaced submarine and DEFCON step.

This intuition was formalized in the 1990s. **Robert Powell** (Nuclear Deterrence Theory: The Search for Credibility, 1990; follow-up work in International Security, 2003) modelled a crisis as a **war of attrition with rising risk**: the sides take turns choosing “quit” or “hold one more step,” each step nudging the probability of inadvertent war upward; the more humiliating it is to quit and the bigger the prize for outlasting, the longer a side holds; and each reads information from the fact that the other has not yet quit. **James Fearon's** “Rationalist Explanations for War” (1995) asks the basic question: war is wasteful for both sides, so why would rational actors fight? Two reasons, both present in 1962:

- **Private information with incentives to misrepresent.** Only Khrushchev knew what his resolve was worth; only Kennedy knew whether he would trade the Jupiters. Each had reason to overstate his resolve, so cheap talk (Stage 4.4) carried nothing; only **costly actions** could — and the costly action here was risk itself. Each day of the standoff was the two sides screening each other's type.
- **Commitment problems.** Even with terms agreed, who enforces them? No third party could compel the US pledge or the Soviet dismantling (the international version of Stage 2.1's point that oaths do not change equilibria). The 1962 solution: make the commitments **public** (breaking them carries audience costs) and **verifiable** (dismantling monitored from the air).

The attrition model has one counterintuitive conclusion the demo's second tab lets you see: **raising the daily risk r ends the standoff faster but hardly changes the total probability of disaster** — both sides quit proportionally faster, and the disaster probability is governed by the cost of backing down and the prize for holding, not by r. What lowers the probability of catastrophe is never “make things more dangerous to force his hand”; it is **lowering the other side's cost of backing down** — the Jupiters again.

### ④ Model 3: a game tree with incomplete information — types, signals and Allison's other two lenses

The third layer draws timing and types (Stage 1.5's tree, Stage 4.1's types). The figure is a simplified crisis tree: the USSR decides whether to deploy; the US ignores, blockades or strikes; the USSR withdraws or escalates (runs the blockade / retaliates in Berlin); the US finally accepts the fait accompli or escalates. Payoffs are ordinal, US first, USSR second, with Soviet numbers for a “cautious” Khrushchev.

<figure><svg viewBox="0 0 640 372" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="16" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">Crisis game tree (payoffs: US, USSR; cautious Khrushchev) — thick line = branch chosen by backward induction</text><g stroke="var(--line)" stroke-width="1.5"><line x1="40" y1="190" x2="470" y2="40"/><line x1="40" y1="190" x2="160" y2="208"/><line x1="160" y1="208" x2="470" y2="82"/></g><g stroke="var(--line)" stroke-width="1.5" stroke-dasharray="5 4"><line x1="160" y1="208" x2="280" y2="292"/><line x1="280" y1="190" x2="390" y2="205"/><line x1="390" y1="205" x2="470" y2="166"/><line x1="280" y1="292" x2="470" y2="250"/><line x1="390" y1="313" x2="470" y2="334"/></g><g stroke="var(--orange)" stroke-width="3.5"><line x1="160" y1="208" x2="280" y2="190"/><line x1="280" y1="190" x2="470" y2="124"/><line x1="390" y1="205" x2="470" y2="208"/><line x1="280" y1="292" x2="390" y2="313"/><line x1="390" y1="313" x2="470" y2="292"/></g><g font-size="10" fill="var(--muted)" text-anchor="middle"><text x="240" y="106">Not deploy</text><text x="98" y="212">Deploy</text><text x="300" y="136">Ignore</text><text x="212" y="262">Strike</text><text x="335" y="211">Run blockade</text><text x="430" y="180">Accept</text><text x="372" y="264">Acquiesce</text><text x="432" y="336">Escalate</text></g><g font-size="10" font-weight="700" fill="var(--orange-ink)" text-anchor="middle"><text x="220" y="193">Blockade</text><text x="375" y="151">Withdraw</text><text x="432" y="221">Escalate</text><text x="338" y="314">Berlin reprisal</text><text x="430" y="296">Accept</text></g><g fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"><circle cx="40" cy="190" r="11"/><circle cx="280" cy="190" r="11"/><circle cx="280" cy="292" r="11"/></g><g fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="2"><circle cx="160" cy="208" r="11"/><circle cx="390" cy="205" r="11"/><circle cx="390" cy="313" r="11"/></g><g font-size="9.5" font-weight="700" text-anchor="middle" fill="var(--blue)"><text x="40" y="194">SU</text><text x="280" y="194">SU</text><text x="280" y="296">SU</text></g><g font-size="9.5" font-weight="700" text-anchor="middle" fill="var(--orange-ink)"><text x="160" y="212">US</text><text x="390" y="209">US</text><text x="390" y="317">US</text></g><g font-size="10.5" fill="var(--ink)"><text x="480" y="44">Status quo (0, 0)</text><text x="480" y="86">Missiles stay, US loses face (−4, +4)</text><text x="480" y="128" font-weight="700" fill="var(--orange-ink)">Missiles withdrawn (+2, −2) ← history</text><text x="480" y="170">US accepts fait accompli (−7, +5)</text><text x="480" y="212" fill="var(--red)">Escalation spiral, war risk (−6, −8)</text><text x="480" y="254">Missiles destroyed, Soviet dead (+1, −5)</text><text x="480" y="296">Berlin lost, missiles gone (−3, +1)</text><text x="480" y="338" fill="var(--red)">General war (−9, −9)</text></g><text x="34" y="360" font-size="10" fill="var(--muted)">Cautious type, solved backward: blockade +2 > strike −3 > ignore −4; deploying yields −2 < 0 ⇒ he should not deploy — he was betting on a different Kennedy.</text></svg><figcaption>Simplified crisis tree, cautious Khrushchev. Solved backward: at the last node the US prefers escalating (−6) to accepting (−7); foreseeing that, the USSR withdraws when blockaded; foreseeing that, the US blockades rather than strikes (after a strike the USSR retaliates in Berlin and the US can only accept, so the strike is worth −3).</figcaption></figure>

**The backward-induction story** is in the caption; two cells carry it. The −7 in “US accepts the fait accompli” is the audience cost created by the October 22 address. Without that speech, accepting might be worth only −5, better than escalating at −6; the escalation threat would be empty, the Soviets would run the blockade, and a US whose blockade had failed would choose between ignore (−4) and strike (−3) — and strike. The other cell is the root: a cautious Khrushchev gets −2 from deploying, worse than the status quo's 0, so **he should never have deployed**. That he did tells you he was betting on an “accommodating” Kennedy who would accept a fait accompli (after Vienna and the Bay of Pigs he had reasons to think so); against that type, deployment ends with a strike, a Berlin reprisal and +1 — worth it. Khrushchev's error was not in his logic but in **his belief about the type**.

**Types and the threshold prior.** Now the US view, with Stage 4.1's tools: ExComm does not know whether Khrushchev is cautious or a **gambler**. The gambler rates the escalation spiral at only −3 (the US will flinch, or a limited war is bearable) and withdrawal at −4 (humiliation hurts more). Against him the blockade fails: he runs it, the US escalates, the outcome is (−6, −3); the blockade is worth −6 to the US, the strike still −3. With π the prior that Khrushchev is a gambler:

$$ E[blockade] = 2(1 − π) + (−6)π = 2 − 8π,   E[strike] = −3
$$ 2 − 8π = −3  ⇒  π* = 5/8 = 0.625

**If ExComm believed there was more than a 62.5% chance that Khrushchev was a gambler, the air strike was the “rational” choice.** The hawks (General LeMay, Acheson) were in effect arguing that π was high, the doves that it was low; nobody on the tapes computes the number, but the whole debate is about it. The demo's first tab lets you drag the prior to the point where the strike becomes rational — then reflect that in 1962 nobody knew π.

**Signals: why the blockade communicated better than a strike.** Stage 4.2 taught that a credible signal must be costly, observable and differently costly for different types. The blockade was all three, plus **reversible and stepwise**: expensive (the Atlantic Fleet mobilized, the President's credibility staked in public), visible to the world, and every step — drawing the line, stopping the first ship, boarding, widening the contraband list — separately decidable. A strike is one irreversible step: once Soviet soldiers are dead, Khrushchev's “acquiesce” cell drops below −5 and a Berlin reprisal becomes nearly certain. **Reversible escalation preserves the other side's last clear chance and your own chance to read the signals** — every ship that turned back was a bit of information.

**Allison's other two lenses — stated at their strongest.** Everything so far is Allison's Model I: the state as a single rational actor. Essence of Decision sets two rivals against it. **Model II (organizational process)**: the state is an assembly of large organizations running standard operating procedures. The Navy hunted Soviet submarines and forced them up by its own anti-submarine doctrine — organizational momentum, not presidential strategy; the October 24 clash between McNamara and Admiral Anderson in Flag Plot (details disputed, the clash itself well attested) was about exactly who decides how the blockade is run. SAC broadcast its DEFCON 2 order in the clear without asking the White House. **Model III (governmental politics)**: decisions are bargains among department heads — “where you stand depends on where you sit” — and the blockade won partly as the **focal point** (Stage 2.2) hawks and doves could both accept. Likewise on the Soviet side: the U-2 was shot down on the order of commanders in Cuba, not Khrushchev. The most dangerous actions of that day **were ordered by neither leadership**.

The critique is serious: **if the most dangerous moves were chosen by no “rational player,” is a two-player model simply wrong?** My answer: not wrong, but insufficient. Game theory explains the **structure** — why a blockade rather than a strike, why private concessions worked, why the threat ran on risk rather than resolve. The organizational and political models explain the **noise** — why r kept rising on its own. And Schelling's Model 2 makes that noise the central variable: the “something” left to chance *is* the Navy's doctrine, the local commander's authority, the oxygen running out in a submarine. The two families are the signal and the noise of the same crisis, not rivals.

### ⑤ Five lessons: from the negotiating table to the startup, and on to AI agents

Five usable lessons, each with a business counterpart (frameworks and historical analogies, not legal or investment advice).

**One: leave your opponent a face-saving exit.** The Jupiters were nearly worthless militarily (already due to be replaced by submarine-launched missiles), but they let Khrushchev tell the Presidium “we got something.” Stage 2.5 taught that a deal is accepted not when it is good for him but when it beats his outside option **and he can explain it to his own people**. In business: when a rival withdraws from a category, do not announce that you won — let them call it “strategic focus.” A rival left with only humiliating exit or continued cash burn will keep burning.

**Two: escalate in reversible steps.** The blockade beat the strike because it could be tightened or loosened a notch at a time. In business: against a rival's price cut, a **public price-match guarantee** is a blockade — deterrent, visible, withdrawable; a **permanent cut to the price list** is an air strike — irreversible, and it invites the “Berlin reprisal” (a cut in your core category). Stage 11.2's pre-built capacity is the same family of reversible commitment.

**Three: route concessions through private channels and commitments through public ones.** Robert Kennedy went to Dobrynin rather than announcing a swap on television, because of an asymmetry of audience costs: a public concession was enormously expensive for Kennedy (midterm elections were two weeks away), a private one nearly free — while to Khrushchev the two were worth about the same. In business: the informal call before the lawyer's letter; the rival's mistake pointed out privately first; the concession in the appendix, not the press release. **Public channels lock in your commitments; private channels give the other side a ladder down** — reverse them and you destroy both.

**Four: control your own organization's automatic moves.** The Navy's anti-submarine doctrine, SAC's plain-language alert, Soviet air-defence authority in Cuba — the most dangerous contributions to r came from people below following the rules. In business: a sales team that can discount without approval (that is how price wars nobody decided on begin), or an automated bidding system that matches a rival's cut (Stage 17.2). The rule: **for the duration of a standoff, pull every self-escalating action back into human hands** — Kennedy's October 27 order suspending provocative reconnaissance near Soviet territory was exactly this.

**Five: do not mistake your opponent's accident for his intent.** After the U-2 was shot down, several ExComm members urged striking the SAM sites as pre-planned. Kennedy refused, guessing — correctly — that Moscow had not ordered it. Among Stage 8.1's judgment biases one is uniquely lethal in conflict: **attributing the other side's behaviour to intent and your own to circumstance** (Jervis 1976, Perception and Misperception in International Politics). In business: a rival's move is usually some middle manager's KPI, not a strategy aimed at you. **Before you raise r, ask: did they actually decide this?**

**The AI-era reversal.** The last two lessons mutate in the world of Stage 19.1. The late Soviet “Perimeter” system (the “dead hand,” deployed around 1985) and Kubrick's doomsday machine hand retaliation to an automated system. Deterrence becomes perfectly credible — nobody needs to be *willing* to press the button — but the system **deletes the last clear chance Schelling wanted to leave to the other side**. Today's autonomous agents do the same at smaller scale and higher frequency: automated pricing, bidding and contract execution (Stage 18.1's smart contracts are the purest form) — perfect commitment devices and perfect amplifiers of r. **The logic that stabilized deterrence — “I can't control it, so you had better not test it” — becomes, between two automated systems, an escalation spiral nobody can stop.** For AI designers, 1962 says: every automatic action that can escalate must keep one human's last clear chance.

### ⑥ Honest limits: three things the models cannot see

First, **structure does not explain people**. All three models hold for “two rational players,” yet the players were these two. Kennedy had read Tuchman's The Guns of August and was almost obsessively wary of a 1914-style war nobody wanted; Khrushchev's letter of October 26 spoke of a knot of war pulled tighter until neither side could untie it. A president less afraid of 1914, a First Secretary more concerned with face, and the numbers on the tree change — and so does the equilibrium. Game theory reasons **once the payoffs are given**; where they come from is not its business.

Second, **luck is not an equilibrium**. The shot-down U-2, the U-2 over Soviet territory, the suffocating B-59, the DEFCON 2 order in the clear — each is a piece of Model 2's r, and cumulatively r was not small. The crisis ended peacefully largely because **a bad outcome with a probability around 10%, perhaps higher, did not come up**. Using it to prove deterrence works is proving a revolver safe by surviving one round of Russian roulette: the sample size is one. And the crucial facts — the Jupiter trade, the tactical weapons, B-59 — surfaced only after 1989; for thirty years the case was taught from a payoff table **missing its most important cell**. Stage 16.5's warning applies: never mistake an elegant model built afterwards for what the decision-makers knew.

Third, **there are billions of people outside the payoff table**. The −10 in the chicken matrix is the players' payoff, but the people who die in a collision are not the players. Whether two men had the right to use a percentage point of nuclear-war risk as a bargaining chip is a question the model can neither pose nor answer. Game theory is an analytical tool, not a moral licence — and in no lesson does that matter more.
`,

  demo: "crisis-game-tree",

  analogy: `
Picture two company bosses driving toward each other down a narrow lane, neither willing to reverse. Ordinary chicken ends there: whoever blinks loses face; if neither blinks, the cars collide. The Cuban crisis adds three things.

First, the lane is covered in loose gravel, so either car can skid **on its own**. The real contest is not “who dares to collide” but “who can better stand the risk of skidding as we keep going” — and each driver can press the accelerator to raise that risk. Second, neither car has a single driver: the passenger turns the wheel by the manual, someone in the back leans on the horn, and some of these moves the boss never learns about. Third, one boss quietly passes a note through the window: “Reverse, and I'll write off next month's invoice — but never tell anyone.”

The one who got the note reversed and told his people “we were taking another road anyway”; the other said nothing in public; thirty years passed before anyone learned of the note. That is the whole lesson: **the gravel is the real source of the threat, the passengers the real source of the risk, and the note the real source of the peace** — while behind the two bosses sit billions of people with no seatbelts.
`,

  misconceptions: [
    "**“Kennedy won by being tough: he threatened nuclear war and Khrushchev flinched.”** — The tapes and the Soviet archives show a different picture. Kennedy repeatedly vetoed the strike and the invasion, chose the most reversible option, and bought the withdrawal with one public concession (no invasion of Cuba) and one private one (the Jupiters). Toughness lived in the resolve at the quarantine line, but what ended the crisis was **changing the other side's payoff from yielding**, not the nuclear threat — which both sides knew nobody would execute on purpose.",
    "**“The equilibrium of chicken is that both sides yield, so the crisis was bound to end peacefully.”** — (Yield, Yield) is not a Nash equilibrium: if the other side yields, holding is better for you. Both pure equilibria of chicken have one winner, and in the mixed equilibrium with this lesson's numbers the collision probability is about 2.4% — not zero. Change the −10 to 0 and it rises to 44%. Peace was not guaranteed by the structure; it was bought with probability and concessions.",
    "**“The most dangerous moment was October 24, when the Soviet ships approached the quarantine line.”** — Dobbs's archival work shows the ships had turned back on the 23rd; the “eyeball to eyeball” moment ExComm felt never happened at sea. Historians now point to Black Saturday, October 27: the U-2 shot down without Moscow's approval, another U-2 straying over Soviet territory, B-59 forced to the surface under depth charges — none of it chosen by either leader. That is the core of Model 2: the risk comes from loss of control, not from resolve.",
    "**“Game theory fully explains the crisis; Allison's organizational and political models just add colour.”** — The reverse claim is equally wrong. The rational-actor model explains the structure (why blockade rather than strike, why private concessions worked, why the threat ran on risk), while the organizational and political models explain the noise (why the probability of losing control kept rising on its own). Schelling's threat that leaves something to chance treats that noise as the central variable — the models are complementary. And many decisive facts (the Turkey trade, the tactical weapons on the island) were declassified only after 1989, so any “complete explanation” written before then was missing its most important cell.",
    "**“Deterrence was proven to work in 1962, so it is stable.”** — The sample size is one, and it is a survivor's sample. On this lesson's rough estimate the cumulative probability of losing control over six days was around 10%; the peaceful ending is largely that bad draw not coming up. Worse, handing retaliation to automated systems (the “dead hand” then, autonomous agents now) makes deterrence more credible while deleting the last clear chance Schelling wanted to leave to the other side — Stage 19.1 discusses why that is especially dangerous between AIs.",
  ],

  quiz: [
    {
      q: "In this lesson's chicken matrix (Yield/Yield = 2,2; one side holds = 4 vs 1; both hold = −10,−10), what is each side's probability of holding in the mixed-strategy equilibrium — and what does it become if both-hold is changed to 0,0?",
      options: [
        "2/13 ≈ 0.15; after the change, 2/3",
        "1/2; after the change, 1/2",
        "2/3; after the change, 2/13",
        "4/13; after the change, 1/3",
      ],
      answer: 0,
      explain: "Indifference: 2(1 − q) + q = 4(1 − q) − 10q ⇒ q = 2/13. With the disaster at 0: 2 − q = 4 − 4q ⇒ q = 2/3. **The worse the disaster, the less often the equilibrium holds firm** — the mathematical meaning of deterrence “working” — but the collision probability (2/13)² ≈ 2.4% is not zero.",
    },
    {
      q: "Why is “I will start a nuclear war” an empty threat, while DEFCON 2, hunting submarines and continued U-2 flights constitute a credible one?",
      options: [
        "Because they display American military strength and show the Soviets they would lose",
        "Because they raise the probability that war happens by accident, and an accident needs nobody to be willing to fight — Schelling's threat that leaves something to chance",
        "Because they are public and therefore carry audience costs",
        "Because backward induction shows Kennedy was actually willing to fight a nuclear war",
      ],
      answer: 1,
      explain: "Deliberate nuclear war is ruinous for both sides, so backward induction deletes “I will go to war.” But **loss of control** is credible precisely because it is under nobody's control, and every alert step raises its probability r. This is chapter 8 of the book read in Stage 14.2. Option 3 describes the publicity of a commitment, not the source of a threat's credibility.",
    },
    {
      q: "In the lesson's game tree, the blockade is worth +2 against a cautious Khrushchev and −6 against a gambler, while the strike is worth −3 against either. Above what prior probability that Khrushchev is a gambler does the strike have the higher expected payoff?",
      options: [
        "1/3",
        "1/2",
        "5/8",
        "3/4",
      ],
      answer: 2,
      explain: "E[blockade] = 2(1 − π) − 6π = 2 − 8π; setting this equal to −3 gives π* = 5/8 = 0.625. The hawk–dove argument was, in effect, an argument about π — and in 1962 nobody knew it. The demo's first tab lets you drag the prior and find the threshold yourself.",
    },
    {
      q: "Robert Kennedy assured Dobrynin privately that the Jupiters would leave Turkey, rather than announcing a public swap. In this lesson's terms, what did that move do?",
      options: [
        "Transmitted resolve through cheap talk",
        "Raised American audience costs and made the threat more credible",
        "Added points to the other side's “yield” cell, lowering its cost of backing down, while sparing Kennedy the audience cost of a public concession",
        "Turned the one-shot game into a repeated game",
      ],
      answer: 2,
      explain: "The private concession changed Khrushchev's payoff from withdrawing (from about −2 to −1), lowering the risk threshold at which he would yield by roughly a percentage point — and because it was private, Kennedy paid almost no audience cost. **Public channels lock in your commitments; private channels give the other side a ladder down.**",
    },
    {
      q: "What is the strongest objection Allison's organizational-process and governmental-politics models raise against the rational-actor model, and what is this lesson's reply?",
      options: [
        "Objection: leaders are not rational; reply: game theory needs no rationality assumption",
        "Objection: the most dangerous actions (the U-2 shootdown, forcing the submarine up) were chosen by no leader; reply: game theory explains structure, the organizational models explain noise, and Schelling's model makes that noise the central variable — they are complementary",
        "Objection: game theory cannot handle more than two players; reply: add more players",
        "Objection: the tree is too simple; reply: draw a more complicated tree",
      ],
      answer: 1,
      explain: "The Navy's anti-submarine doctrine, the Soviet air-defence authority in Cuba and SAC's plain-language alert were nobody's strategy in Washington or Moscow. But the “something” in the threat that leaves something to chance is exactly this organizational noise — it is why r rises on its own. The two families of models answer different questions: structure and noise.",
    },
  ],

  further: [
    { label: "Graham Allison & Philip Zelikow, Essence of Decision, 2nd ed. (1999) — the three models, from the publisher", url: "https://www.pearson.com/en-us/subject-catalog/p/essence-of-decision-explaining-the-cuban-missile-crisis/P200000006168" },
    { label: "Ernest May & Philip Zelikow (eds.), The Kennedy Tapes (1997) — the ExComm transcripts (Harvard University Press)", url: "https://www.hup.harvard.edu/books/9780674179264" },
    { label: "Michael Dobbs, One Minute to Midnight (2008) — Black Saturday reconstructed hour by hour; corrects the “eyeball to eyeball” legend", url: "https://www.penguinrandomhouse.com/books/64553/one-minute-to-midnight-by-michael-dobbs/" },
    { label: "James Fearon (1995), “Rationalist Explanations for War”, International Organization — private information and commitment problems as the reasons rational actors fight", url: "https://www.cambridge.org/core/journals/international-organization/article/rationalist-explanations-for-war/6E28C71F6C29B5CB4B2AD0BD2A1FAFA9" },
    { label: "Thomas Schelling — 2005 Nobel Prize in Economic Sciences (author of the threat that leaves something to chance)", url: "https://www.nobelprize.org/prizes/economic-sciences/2005/schelling/facts/" },
  ],
};
