export default {
  id: "three-lenses",
  stage: 0,
  order: 2,
  title: "Three Lenses: How Game Theory, Mechanism Design & Behavioral Economics Divide the Work",
  difficulty: "intro",
  prereqs: ["interdependence"],

  oneLiner:
    "Take one situation — say, whether your product should pay users a $20 bonus for referring a friend — and look at it through three different lenses. **Game theory** asks: given this rule and these people, what happens (some refer real friends; some create fake accounts and farm the bonus)? **Mechanism design** flips the question: I want genuine referrals, so what rule makes honesty each person's best move? **Behavioral economics** then corrects the picture: real people are not textbook rational, and the same $20 pulls in a third more people when it is framed as “don't lose it” than as “you can get it.” This lesson puts the three lenses side by side — their question, their unit of analysis, their strengths, their blind spots — and works one numeric case all the way through: **structure → lever → correction**. Only all three together make a complete strategy design.",

  intuition: `
Stage 0.1 gave you the test: if your best choice depends on what others choose, you are in a game. But recognizing a game is only the first step. The next thing you discover is that the same game can be interrogated in at least three completely different ways — and each way belongs to a different discipline, a different set of people, and a different toolbox.

Start with a situation as ordinary as they come. You run an e-commerce app and want existing users to bring in new ones, so you plan a referral program: **refer a friend who signs up, and you get $20.** It looks like you are just picking a number. In fact you are asking three questions at once.

**Question one: once this rule goes live, what will happen?** Will users genuinely recommend the app to friends? Or will some of them open ten fake accounts, refer themselves, and multiply the $20 by ten? If farming fake accounts is free money, rational people will farm — that is not a question of morals, it is a question of the payoff structure. Answering “given the rules and the players, what happens?” is the job of **game theory**. It is a lens for **description and prediction**: write down the players, strategies and payoffs, then derive the **equilibrium** — a state nobody wants to leave unilaterally. Von Neumann and Morgenstern wrote Theory of Games and Economic Behavior in 1944; Nash proved in 1950 that every finite game has such a point. That is when this lens got its prescription.

**Question two: I want genuine referrals — what rule would produce them?** If game theory tells you “paying $20 at signup leads to an equilibrium full of fake accounts,” your natural next question is: so how do I change the rule? For instance, pay the bonus only after the referred user completes a first purchase. Now a fake account has to spend real money to collect, and farming stops paying. Turning the question around — starting from the **outcome you want** and working back to the **rules** — is **mechanism design**. It is a lens for **prescription, run in reverse**, and its central idea is **incentive compatibility**: make telling the truth and doing the real thing each player's best response. Hurwicz laid out the framework in 1960 and 1972; Myerson and Maskin pushed it to its limits; the three shared the 2007 Nobel Prize. Auctions (Vickrey 1961) and matching (Gale–Shapley 1962, Roth) are its two engineering arms.

**Question three: will real people follow the rational script?** Game theory and mechanism design both assume a “rational agent” — one who calculates flawlessly, is indifferent to how things are phrased, and cares only about outcomes. Real people deviate, systematically. The same $20 written as “Refer a friend and earn $20” and as “Your $20 reward is waiting — invite a friend within 7 days or it expires” do not perform the same; the second version typically wins by a wide margin, because people feel a loss roughly twice as strongly as an equal gain. The study of these **predictable deviations** is **behavioral economics**. It is a lens for **evidence and correction**, and its units are the bias and the reference point: Simon proposed bounded rationality in 1955, Kahneman and Tversky catalogued heuristics and biases in 1974 and wrote prospect theory in 1979, and Thaler carried the results into policy and product design.

Because the three lenses answer different questions, they **do not replace each other — they correct each other.** Game theory gives you **structure** (what the skeleton of the situation is, where the equilibrium sits). Mechanism design gives you the **lever** (which rule to change to move the equilibrium where you want it). Behavioral economics gives you the **correction** (which way real people's responses will bend, and by how much). Wear only the first and you will predict the disaster precisely without knowing how to fix it. Wear only the second and your elegant mechanism may be punctured by real people's irrationality. Wear only the third and you will have a bag of psychological tricks while missing the payoff structure underneath — no matter how well the referral copy is worded, the fake accounts keep coming.

What this lesson does is lay the three lenses on one table — question, unit, strength, blind spot — and then put them on one at a time over the referral case, watching what the same number, B = $20, means under each. At the end we combine them and compute the best design. You will see that **clear division of labor is what makes synthesis possible** — which is the setup for all of Stage 13 and for Stage 13.5, “the entrepreneur as game designer.”

**In this lesson we break it into six pieces:**

- **① Game theory: given the rules and players, what happens — the lens of description and prediction**
- **② Mechanism design: given the outcome you want, what rules produce it — the lens run in reverse**
- **③ Behavioral economics: how real people systematically deviate — the lens of evidence and correction**
- **④ Three lenses on one case: structure → lever → correction, the referral program fully costed**
- **⑤ When to reach for which: a decision table, and the three schools' critiques of each other**
- **⑥ The founder must wear all three at once; when the players become algorithms, which lens changes most**
`,

  mechanics: `
### ① Game theory: given the rules and players, what happens — the lens of description and prediction

Game theory's input is a complete specification of the situation: who the **players** are, which **strategies** each has, what **information** each holds, what **payoff** each receives under every combination of strategies, and who moves when. Its output is an **equilibrium**: a strategy profile in which every player's choice is a best response to everyone else's, so nobody wants to change unilaterally (Stage 1.3 gives the formal definition).

Its unit of analysis is the equilibrium, and the phrase is worth chewing on. Game theory does not predict what people will think; it predicts which states are self-consistent. Von Neumann and Morgenstern's 1944 book solved zero-sum games (what you win, I lose). Nash's two-page 1950 note, “Equilibrium Points in n-Person Games,” proved that once mixed strategies are allowed, every game with finitely many players and strategies has at least one equilibrium. That existence theorem is the foundation of the discipline: however complicated the situation, there is always a self-consistent expectation to be found.

Let's run the referral program through it. Suppose the app has 1,000 existing users, each new user is worth V = $40 to the platform, and the bonus B is paid at signup. Each existing user has two available actions: **refer genuinely** (bring a real friend, which costs effort that varies from person to person) and **farm** (register a fake account and collect, at a faking cost c that also varies, say uniformly between $0 and $40).

- Genuine referrals: anyone whose hassle cost is below B refers. Assume 5% refer with no bonus at all, and each extra dollar of bonus brings in another 1% of users. At B = 20 the genuine rate is 5% + 20% = 25%, or 250 people.
- Farming: faking pays whenever c < B. With c uniform on 0–40, at B = 20 half the users — 500 fake accounts — find it worthwhile.

Game theory's **prediction**: platform profit = 250 × (40 − 20) − 500 × 20 = 5,000 − 10,000 = **−$5,000**. Every farmer is doing what is best for themselves, and in aggregate the platform bleeds. That is the equilibrium — not “possibly,” but **necessarily**: as long as payment happens at signup and faking costs less than the bonus, rational players farm. Stage 2.1 shows you the ancestor of this structure, the prisoner's dilemma; Stage 18.4 shows its crypto incarnation, the Sybil attack.

Game theory can also answer a second-order question: what is **the platform's own best response**? Since users best-respond to B, the platform should best-respond to their best response. Sweep B from 0 to 50: profit π(B) = 1,000 × [(0.05 + B/100)(40 − B) − (B/40)·B] peaks near B = 5, at roughly $2,875. In other words, **under the rule “pay at signup,” the Nash equilibrium is: the platform dares to offer only $5, 10% of users refer genuinely and 12.5% farm.** Raise the bonus and farming outruns referrals; the rule itself caps growth.

**Strength**: it forces you to write the situation down and then delivers a prediction that does not depend on hope. **Blind spots**: two, and this course will return to both. First, **multiple equilibria**: many games have several (the coordination games of Stage 2.2, the folk theorem of Stage 3.1), and the theory says “any of these is possible” without saying which will occur. Second, **the assumptions of rationality and common knowledge**: it assumes everyone calculates correctly, knows that everyone else does, knows that others know they know, and so on (Stage 13.1 tests this against experimental data: does anyone actually play Nash?). Those two blind spots are precisely the entry points for the other two lenses.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><defs><marker id="arrowTL3En" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--orange)"/></marker><marker id="arrowTL3bEn" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--blue)"/></marker><marker id="arrowTL3gEn" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--green)"/></marker></defs><text x="320" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Three lenses on one diagram: what is input, what is output</text><path d="M525 110 C525 50 115 50 115 110" fill="none" stroke="var(--blue)" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#arrowTL3bEn)"/><text x="320" y="92" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--blue)">Mechanism design: inverse — pick the outcome, derive the rules</text><rect x="40" y="110" width="150" height="60" rx="8" fill="var(--surface-2)" stroke="var(--line)" stroke-width="1.5"/><text x="115" y="135" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">Rules</text><text x="115" y="154" text-anchor="middle" font-size="10.5" fill="var(--muted)">bonus B, when it is paid</text><rect x="245" y="110" width="150" height="60" rx="8" fill="var(--surface-2)" stroke="var(--line)" stroke-width="1.5"/><text x="320" y="135" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">Player model</text><text x="320" y="154" text-anchor="middle" font-size="10.5" fill="var(--muted)">rational agent? real person?</text><rect x="450" y="110" width="150" height="60" rx="8" fill="var(--orange-soft)" stroke="var(--orange-line)" stroke-width="1.5"/><text x="525" y="135" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">Outcome (equilibrium)</text><text x="525" y="154" text-anchor="middle" font-size="10.5" fill="var(--muted)">genuine referrals vs fakes</text><path d="M190 140 L240 140" stroke="var(--orange)" stroke-width="2" marker-end="url(#arrowTL3En)"/><path d="M395 140 L445 140" stroke="var(--orange)" stroke-width="2" marker-end="url(#arrowTL3En)"/><text x="40" y="196" text-anchor="start" font-size="11.5" font-weight="700" fill="var(--orange-ink)">Game theory: forward — rules + players → outcome</text><path d="M360 262 L360 175" stroke="var(--green)" stroke-width="2" marker-end="url(#arrowTL3gEn)"/><text x="320" y="285" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--green)">Behavioral economics: corrects the player model (loss aversion, defaults, framing)</text></svg><figcaption>Three lenses on one diagram. The solid teal arrows are game theory's forward inference: rules + players → outcome. The dashed blue arc is mechanism design's inverse inference: start from the outcome you want and derive the rules. The green arrow is behavioral economics: it changes neither the rules nor the outcome — it repairs the “player model” in the middle.</figcaption></figure>

### ② Mechanism design: given the outcome you want, what rules produce it — the lens run in reverse

Mechanism design **runs game theory backwards**. Game theory takes rules as input and produces outcomes; mechanism design takes **the outcome you want** as input and produces **rules that generate it**. Hurwicz proposed the approach in 1960 and in 1972 supplied its key concept, **incentive compatibility**: a mechanism is incentive compatible if, under it, truthfully reporting your private information and acting as the designer hopes is each player's own best response. In plain words: **no appeal to virtue, no surveillance — self-interest itself is what delivers the goal.**

Its unit of analysis is not the equilibrium but the **constraint**. A designer usually faces three: incentive compatibility (truth-telling is optimal), the participation constraint (people are willing to play at all), and budget balance or a revenue target (the designer doesn't lose money). Stage 5.2 introduces Myerson's revelation principle, which says that whatever any mechanism can achieve, some mechanism that simply asks everyone to tell the truth can also achieve — collapsing an infinite space of possible rules into a set you can actually search. Stage 16.3 turns these constraints into a checklist.

Back to the referral program. A mechanism designer does not ask “what happens at $20?” She first writes down the **goal**: genuine referrals, no fake accounts, and every genuine referral worth its bonus. Then she asks: what rule makes “farm a fake account” nobody's best response? The answer is almost obvious once the question is posed that way — **tie the payout to the referred user's real behavior**: pay the bonus only after the new user completes a first purchase (or stays active for 30 days). A fake account now has to spend real money to collect; farming turns from “free B” into “front the money, then get B,” and most would-be farmers drop out.

Let's quantify with one simplifying parameter: suppose “pay after first purchase” means 90% of fake accounts never collect (they won't front the cash, or fraud screening catches them) and only 10% get through. Then the expected payoff to farming falls from B to 0.1B. At B = 20, only people whose faking cost is below $2 still bother: 2/40 = 5%, or 50 fake accounts, costing the platform 50 × 20 × 0.1 = $100. Genuine referrals are unaffected, still 250.

$$ Pay at signup: π = 250 × (40 − 20) − 500 × 20 = −5,000
$$ Pay after first purchase: π = 250 × (40 − 20) − 50 × 20 × 0.1 = 4,900

Same B = 20, and **profit goes from −$5,000 to +$4,900.** Nobody was lectured, nothing was audited; one rule — when the money is paid — was changed. That is the mechanism-design lever: you don't solve for the equilibrium, you **build** it. And under the new rule the platform can afford to be generous: sweeping B from 0 to 50, the optimal bonus rises from $5 to about $17, with peak profit around $4,988.

Real referral mechanisms have further design dimensions: **two-sided payouts** (referrer and referee each get a share, so the new user also has a reason to actually use the product); **vesting** (the reward unlocks month by month as the referred user stays active — the same logic as the equity vesting of Stage 10.5); **caps** (at most N referrals per person per month, which cuts off industrial-scale farming). Each one edits the payoff structure so that some behavior you don't want stops being a best response.

**Strength**: it gives founders a new self-image — you are not “operating” a user base, you are **designing a game**, and users will find its equilibrium. **Blind spots**: three, stated plainly. First, **dependence on distributions and beliefs**: the calculation above assumed faking costs are uniform on 0–40 and that the designer knows it. Robert Wilson, Milgrom's advisor, argued in 1987 for what is now called the Wilson doctrine: good mechanisms should not lean on fine-grained assumptions about players' beliefs — the motivation for the robust mechanism design that follows Stage 5.4. Second, **computation**: for real mechanisms (the combinatorial auctions of Stage 6.4, say) the optimum may be intractable. Third, **Hayek's knowledge problem**: the designer pretends to stand outside the system with a full view, while the knowledge that matters is dispersed across people's heads and changing constantly (Stage 13.3 develops this from Hayek's 1945 essay “The Use of Knowledge in Society”).

### ③ Behavioral economics: how real people systematically deviate — the lens of evidence and correction

The first two lenses share a premise: players are **homo economicus** — stable preferences, unlimited computation, attentive only to outcomes and never to wording. Behavioral economics brought back from the lab and the field a finding that keeps replicating: **real people deviate from that model, and the deviations have direction and are predictable.** Its units of analysis are the bias and the reference point.

Three milestones are worth memorizing. **Simon, 1955**, “A Behavioral Model of Rational Choice,” introduced **bounded rationality**: people don't optimize, they “satisfice,” because computation and attention are scarce. **Kahneman and Tversky, 1974**, in Science, “Judgment under Uncertainty: Heuristics and Biases,” listed anchoring, availability and representativeness and the systematic errors they produce. **1979**, their “Prospect Theory” offered a replacement for expected utility: people evaluate not absolute wealth but **gains and losses relative to a reference point**; losses hurt roughly twice as much as equal gains please (the 1992 cumulative version estimated a loss-aversion coefficient of about 2.25); and small probabilities are overweighted. From 1980 onward Thaler brought these insights into mainstream economics, co-wrote Nudge with Sunstein in 2008, and won the Nobel in 2017; Kahneman's came in 2002. Stages 8.1 through 8.5 take them one at a time.

How does this lens correct the referral program? Three levers, all of the form “change the presentation, not the number”:

- **Loss framing.** “Refer a friend, earn $20” places the $20 above the reference point — a gain. “Your $20 is already in your account; invite a friend within 7 days to unlock it, or it expires” first moves the reference point to “I own $20,” so not referring becomes a loss. Prospect theory predicts the second is stronger. In the demo we use “genuine referral rate × 1.3” as an **illustrative** parameter — note that 1.3 is not a fixed number from the literature; the effect depends on context, and Stage 16.4 teaches you to measure it yourself with an A/B test.
- **Defaults.** Is the referral entry buried under “Settings → More,” or does a “Share with a friend” card open by default on the order-confirmation page? Thaler and Sunstein's most famous example is automatic enrollment in retirement plans, which raised participation dramatically. The demo uses × 1.2 as an illustration.
- **Social proof.** “37 of your contacts already use this” exploits how sensitive people are to what others are doing.

Stack loss framing on defaults: genuine rate 25% × 1.3 × 1.2 = 39%, or 390 people. **Under the “pay after first purchase” mechanism**: π = 390 × 20 − 100 = **$7,700**, another 57% above 4,900.

Now a crucial contrast. If you wear only the third lens and leave the mechanism alone — loss framing under “pay at signup”: π = 325 × 20 − 500 × 20 = **−$3,500**. The copy is better and the fake accounts don't care. Behavioral economics corrects real people's responses; **it cannot patch a structural hole.** That is why it is the correcting lens, not the primary one.

**Strength**: it moved mechanism design from “design for rational agents” toward “design for real people” (the behavioral mechanism design of Stage 13.2), and gave product managers a testable toolkit. **Blind spots**, stated just as plainly. First, the **replication crisis**: the large-scale replication projects of the 2010s found that a substantial share of classic psychology and behavioral-economics effects shrink or vanish on replication — the 2015 Open Science Collaboration reproduced only roughly a third to two-fifths of 100 psychology studies; ego depletion, some priming effects, and some nudges turned out far smaller than first reported (Stage 9.5 is devoted to this). Second, **a catalogue of biases without a unifying theory**: game theory has a spine, Nash equilibrium; behavioral economics reads more like an ever-thicker index — anchoring, loss aversion, present bias, mental accounting — with no master model that predicts when which bias shows up. Gigerenzer's “ecological rationality” is one response: many so-called biases are smart shortcuts in real environments. Third, **context-dependent effect sizes**: the same loss frame that adds 30% on this app may add 5% on another, which is why every behavioral parameter in this lesson is labeled illustrative.

### ④ Three lenses on one case: structure → lever → correction, the referral program fully costed

Now put the lenses on in order and watch how they **divide the work.** Same B = $20, 1,000 existing users, V = $40:

<table class="pm"><tr><th>Design</th><th>Lenses worn</th><th>Genuine</th><th>Fake-account cost</th><th>Profit</th></tr><tr><th>Pay at signup, neutral copy</th><td>Game theory only (prediction)</td><td>250</td><td>−10,000</td><td class="hl">−5,000</td></tr><tr><th>Pay at signup, loss framing</th><td>Behavioral only</td><td>325</td><td>−10,000</td><td>−3,500</td></tr><tr><th>Pay after first purchase, neutral copy</th><td>Game theory + mechanism design</td><td>250</td><td>−100</td><td>+4,900</td></tr><tr><th>Pay after first purchase, loss framing + default card</th><td>All three</td><td>390</td><td>−100</td><td class="br">+7,700</td></tr></table>

The order in which you read this table is the division of labor:

**Step one: game theory supplies the structure.** It tells you the skeleton of the situation is “the timing of payment decides whether faking pays,” and computes the equilibrium under the current rule: a $5,000 loss. Skip this step and you will blame the loss on “low-quality users” and launch an ineffective campaign about honesty.

**Step two: mechanism design supplies the lever.** If the structure is payment timing, the lever is to tie payment to real behavior. That step lifts profit from −5,000 to +4,900 — **the lever's magnitude dwarfs the correction's**, and that is the normal pattern: changing a rule is usually worth far more than changing the wording.

**Step three: behavioral economics supplies the correction.** On the right structure, real people's responses can be amplified further: +4,900 → +7,700. And the correction has a direction — it amplifies genuine referrals but not farming (fraudsters are computing money, not reading copy), so the correction is a net gain only once the mechanism is fixed.

One more detail is instructive. Sweeping B from 0 to 50, the optimal bonus under the three designs is: pay at signup, **$5**; pay after purchase, **$17**; pay after purchase plus behavioral correction, **still about $17**. The mechanism changed how much you should pay; the behavioral correction lifted the whole profit curve without moving its peak. That fits intuition: **structure sets the position of the lever; correction sets its force.**

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">One bonus B, three designs: profit curves (1,000 users, V = 40)</text><line x1="70" y1="40" x2="70" y2="260" stroke="var(--line)" stroke-width="1.5"/><line x1="70" y1="260" x2="610" y2="260" stroke="var(--line)" stroke-width="1.5"/><line x1="70" y1="137.8" x2="610" y2="137.8" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3"/><text x="66" y="141" text-anchor="end" font-size="10" fill="var(--muted)">0</text><text x="66" y="44" text-anchor="end" font-size="10" fill="var(--muted)">+8,000</text><text x="66" y="262" text-anchor="end" font-size="10" fill="var(--muted)">−10,000</text><text x="70" y="276" text-anchor="middle" font-size="10" fill="var(--muted)">0</text><text x="178" y="276" text-anchor="middle" font-size="10" fill="var(--muted)">10</text><text x="286" y="276" text-anchor="middle" font-size="10" fill="var(--muted)">20</text><text x="394" y="276" text-anchor="middle" font-size="10" fill="var(--muted)">30</text><text x="502" y="276" text-anchor="middle" font-size="10" fill="var(--muted)">40</text><text x="610" y="276" text-anchor="middle" font-size="10" fill="var(--muted)">50</text><text x="610" y="292" text-anchor="end" font-size="10.5" fill="var(--muted)">bonus B ($) →</text><text x="30" y="150" text-anchor="middle" font-size="10.5" fill="var(--muted)" transform="rotate(-90 30 150)">profit ($)</text><line x1="253.6" y1="42" x2="253.6" y2="260" stroke="var(--orange-line)" stroke-width="1" stroke-dasharray="4 3"/><text x="258" y="255" text-anchor="start" font-size="10" fill="var(--orange-ink)">B* ≈ 17</text><polyline points="70,113.3 124,102.6 178,113.3 232,145.4 286,198.9 329,257" fill="none" stroke="var(--red)" stroke-width="2.2"/><polyline points="70,113.3 178,83.1 253.6,76.8 286,77.9 394,97.8 502,142.7 610,212.6" fill="none" stroke="var(--blue)" stroke-width="2.2"/><polyline points="70,99.6 178,52.3 253.6,42.2 286,43.7 394,73.8 502,142.7 610,250" fill="none" stroke="var(--green)" stroke-width="2.2"/><circle cx="286" cy="198.9" r="4" fill="var(--red)"/><circle cx="286" cy="77.9" r="4" fill="var(--blue)"/><circle cx="286" cy="43.7" r="4" fill="var(--green)"/><text x="490" y="52" text-anchor="start" font-size="10.5" fill="var(--muted)">At B = 20:</text><rect x="490" y="60" width="10" height="10" fill="var(--green)"/><text x="506" y="69" text-anchor="start" font-size="10.5" fill="var(--green)">all three: +7,700</text><rect x="490" y="78" width="10" height="10" fill="var(--blue)"/><text x="506" y="87" text-anchor="start" font-size="10.5" fill="var(--blue)">new rule: +4,900</text><rect x="490" y="96" width="10" height="10" fill="var(--red)"/><text x="506" y="105" text-anchor="start" font-size="10.5" fill="var(--red)">pay at signup: −5,000</text></svg><figcaption>The red line is what game theory alone sees: pay at signup, and every dollar of bonus breeds more fake accounts — above roughly $14 the program loses money. The blue line is after mechanism design changes the rule: the whole curve flips upward and the optimal bonus moves to about $17. The green line adds the behavioral correction: the curve rises further but its peak barely moves — structure sets the position, correction sets the force.</figcaption></figure>

### ⑤ When to reach for which: a decision table, and the three schools' critiques of each other

You can only synthesize what you can first separate. The table below is a signpost to every later stage of this course:

- **You are analyzing someone else's behavior** (will a competitor cut prices? will a partner renege? will a rival enter my market?) → start with **game theory**. Write down players, strategies, payoffs and timing; find the equilibrium. Stages 1 through 3, the oligopoly and entry-deterrence lessons of Stage 11, and the Cuban missile crisis of Stage 15.1 all live in this cell.
- **You are designing rules** (a pricing scheme, contract terms, equity vesting, an auction format, a platform's take rate and ranking, a token emission curve) → put on **mechanism design**. Write the goal first, list the constraints (incentive compatibility, participation, budget), then search for the rule. Stages 5 through 7, Stage 10 and Stage 18 live here.
- **You are predicting how real people react to an interface, wording, a default, a price tag** (how to lay out the subscription page, how long the trial should be, how to phrase a notification) → put on **behavioral economics**. Find the reference point, the loss, the default — then **run the experiment**. Stages 8 and 9 and the behavioral pricing of Stage 17.5 live here.
- **You are doing a combination of the three** (nearly every founder decision) → wear them in order: structure → lever → correction.

The three lenses have decades of mutual criticism behind them, and all of Stage 13 is their dialogue. Here is the preview — under this course's rule: **state the other side's strongest version first.**

**Against game theory**: “Does anyone actually play Nash?” The strongest version is not “people are dumb.” It is that the common knowledge and unlimited computation Nash requires are almost never present in one-shot real situations; in beauty-contest experiments (Stage 9.3) people reason only one or two steps. The reply: equilibrium is the **long-run attractor** of learning and competition, and in repeated, high-stakes markets with professional players (auctions, pricing, penalty kicks) it predicts well; in novel one-shot settings, level-k reasoning and quantal response equilibrium are better short-run models. Stage 13.1 goes deep.

**Against mechanism design**: “The designer pretends to be omniscient.” The strongest version is Hayek's: mechanism design requires the designer to know the distribution of player types, while the knowledge that matters most in a real economy is dispersed, tacit and constantly changing — any central design pretends to information it does not have. The reply: this is exactly the motivation for the Wilson doctrine and robust mechanism design (Stage 5.4) — mechanisms insensitive to beliefs; and markets themselves (prices, auctions, matching) are mechanisms, so the question is never “design or no design” but “how information-hungry is the design.” Stage 13.3 goes deep.

**Against behavioral economics**: “Nudges are manipulation, and the effects don't replicate.” The strongest version has two layers. Ethically, choice architecture is controlled by an opaque designer and takes away people's right to make and learn from their own mistakes. Empirically, a 2022 analysis pooling more than a hundred randomized trials from two government nudge units found average effects far smaller than those reported in academic papers. The reply: there is no “no design” option — every interface has a default, and the only question is whom it favors; and shrinking effect sizes show that the field needs better theory (ecological rationality, Stage 9.5), not abandonment. Stage 13.4 covers the thirty-year argument between the Chicago school and Thaler.

### ⑥ The founder must wear all three at once; when the players become algorithms, which lens changes most

Academic specialization lets a scholar wear one lens for a whole career. A founder has no such luxury. Launching a referral program, you are **simultaneously** a game theorist (predicting who will farm), a mechanism designer (deciding when the money is paid) and a behavioral economist (deciding what the button says). Fundraising negotiations, pricing, cap tables, hiring, competitive response — every one of these decisions gets looked at through all three lenses in turn. Stage 13.5 takes this to its conclusion: **the entrepreneur's essential job is game design**; the product is merely the container the rules ship in. It is also what separates this course from the usual “game theory for business” books: we are not satisfied with seeing the game; we want to rewrite it, and then correct it for real people.

Save the last question for the AI era. When the players in the referral program are no longer people but **agent algorithms** — scripts that pick the optimal referral strategy on a user's behalf, bots that register accounts in bulk, reinforcement-learning models that bid on behalf of firms — which lens changes most?

- **Game theory** changes least, and if anything gets more accurate: algorithms are closer to homo economicus than humans are — they compute, they don't fear losses, they ignore wording. Calvano and co-authors showed in 2020 that independently trained pricing algorithms learn the tacit collusion of Stage 3.1 on their own. Stage 19.1 covers multi-agent games.
- **Mechanism design** becomes both more important and harder: algorithms search a rule's loopholes with a patience and scale no human has — this lesson's 50 fake accounts that slip past fraud screening become 50,000 in the hands of bots. Designing mechanisms for AI (Stage 19.2) must put robustness first: incentive compatibility has to hold against an arbitrarily clever opponent.
- **Behavioral economics** changes most dramatically: loss framing does nothing to a script — **the correcting lens loses its object.** But it does not exit the stage; it changes subject. How do humans trust, misuse and get anchored by AI (the automation bias of Stage 19.4)? Will AI turn around and exploit human biases as a “hypernudge” (Stage 19.5)?

So in the AI era the division of labor is not broken but **redistributed**: prediction leans more on game theory, design needs more robustness, and the object of correction shifts from “the user” to “the human–machine interface.” With this division of labor in hand, you are ready for Stage 0.3 — the story of how these three lenses were ground, one after another, over eighty years.
`,

  demo: "three-lenses-case",

  analogy: `
Imagine renovating an old house, and you bring in three professionals.

The **structural engineer** (game theory) walks through with the blueprints and tells you: this wall is load-bearing, remove it and the second floor comes down; this beam carries load like so, and if you put a bathtub on it, it will tilt three centimeters to the east. He does not tell you how to renovate. He tells you **what will happen under the existing structure** — whether you like it or not.

The **architect** (mechanism design) starts by asking what you want: light, flow, a second floor that can hold a bathtub. Then she works backwards and draws: replace the load-bearing wall with a steel beam, move the tub directly over it. She changes **the structure itself**, so the outcome you want stands naturally in the new one. But she has a precondition — she needs to know the materials, the foundation, the loads; her drawings are only reliable when those assumptions hold.

The **interior designer** (behavioral economics) comes last. She moves no beams and no walls, but she knows **real people will live here**: a door handle at this height is comfortable, the hallway light must be motion-activated or nobody will turn it off, the fridge three steps from the door is what gets people to cook. What she corrects is “how people will actually use this structure.”

Hire only the engineer and you will know precisely where the house will collapse, having changed nothing. Hire only the architect and you get a structurally perfect house that is awkward to live in. Hire only the interior designer and she will mount a beautifully placed light switch on a load-bearing wall — and then the wall comes down. **Structure first, then redesign, then correction**: three people enter in order, each doing their own job, and the house both stands and is pleasant to live in. The founder's problem is that, most of the time, all three professionals are you.
`,

  misconceptions: [
    "**“Game theory, mechanism design and behavioral economics are three competing theories; learn one and you're done.”** — They answer three different questions: what happens under given rules, which rules produce the outcome you want, and how real people deviate. In the referral case, game theory alone predicts −5,000 without knowing how to fix it; behavioral economics alone turns −5,000 into −3,500, still a loss; only fixing the mechanism and then correcting reaches +7,700. The lenses divide the work; they do not substitute for one another.",
    "**“Mechanism design is just a branch of game theory — nothing new.”** — Reversing the direction is what's new. Game theory goes from rules to outcomes; mechanism design goes from outcomes to rules. The unit of the first is the equilibrium, the unit of the second is the incentive-compatibility constraint. Hurwicz's contribution in 1960 and 1972 was precisely the discovery that running games backwards opens a whole new class of questions (the revelation principle, impossibility theorems, optimal auctions). The 2007 Nobel was awarded for that direction, not for restating game theory.",
    "**“Behavioral economics proves people are irrational, so game theory and mechanism design are useless.”** — What behavioral economics found is **systematic, predictable** deviation, not random chaos. Because it is predictable, it can be written into mechanisms (the behavioral mechanism design of Stage 13.2). And in repeated, high-stakes settings with professional players (auctions, pricing, algorithmic trading) the rational model still predicts well; Kahneman himself never argued for discarding it, only for knowing where it fails.",
    "**“Get the wording and the defaults right and users will do what you want.”** — Behavioral correction amplifies real people's tendencies; it cannot patch a structural hole. In the case, loss framing lifts genuine referrals by 30% and does nothing to the fraudsters — they are computing money. Nudging on top of a leaky mechanism is like mounting a comfortable light switch on a load-bearing wall. Structure first, then correction.",
    "**“The blind spots (multiple equilibria, dependence on distributions, the replication crisis) show these theories are unreliable.”** — Blind spots mark **boundaries of applicability**, not failure. Multiple equilibria send you looking for focal points and history (Stage 2.2); dependence on distributions produced robust mechanism design (Stage 5.4); the replication crisis is forcing behavioral economics toward higher evidence standards and your own A/B tests (Stage 16.4). Knowing where a tool goes dull is the precondition for using it well.",
  ],

  quiz: [
    {
      q: "An app wants to know whether raising the referral bonus from $10 to $30 will increase fake-account farming. Which lens comes first?",
      options: [
        "Game theory — given the rules and players, predict equilibrium behavior",
        "Behavioral economics — study users' psychology",
        "Mechanism design — redesign the bonus rule",
        "None of them; just run an A/B test",
      ],
      answer: 0,
      explain: "The question asks **what happens under a given rule** — game theory's descriptive, predictive job: relate faking cost to bonus and compute how many will farm. Mechanism design is the next step (how to change the rule), behavioral economics is the correction (real people's deviations), and an A/B test can verify but needs a prediction to test.",
    },
    {
      q: "In the case, 1,000 users, V = 40, B = 20: paying at signup yields 500 fake accounts and 250 genuine referrals. Switching to “pay after first purchase” stops 90% of fakes from collecting and leaves genuine referrals unchanged. What is the new profit?",
      options: [
        "−$5,000",
        "+$5,000",
        "+$7,700",
        "+$4,900",
      ],
      answer: 3,
      explain: "The expected payoff to farming falls from 20 to 2, so only the 5% (50 people) whose faking cost is below $2 still farm, costing the platform 50 × 20 × 0.1 = $100. Profit = 250 × (40 − 20) − 100 = **$4,900**. −5,000 is before the change; +7,700 is after adding the behavioral correction.",
    },
    {
      q: "Which statement best describes mechanism design's unit of analysis and its relation to game theory?",
      options: [
        "Its unit is the Nash equilibrium; it is game theory applied to auctions",
        "Its unit is the bias; it studies how real people deviate from rationality",
        "Its unit is the incentive-compatibility constraint; it runs game theory backwards, from the desired outcome to the rules",
        "Its unit is the price; it is another name for microeconomics",
      ],
      answer: 2,
      explain: "Mechanism design takes the goal as input and produces rules as output — the reverse of game theory. Its core constraint is **incentive compatibility**: make truth-telling and doing the real thing each player's best response (Hurwicz 1972). Nash equilibrium is game theory's unit; the bias is behavioral economics'.",
    },
    {
      q: "Under “pay at signup,” switching only the wording to a loss frame (genuine referrals × 1.3) moves profit from −5,000 to −3,500 — still a loss. What does this best illustrate?",
      options: [
        "Loss aversion does not exist; behavioral economics is refuted",
        "Behavioral correction amplifies real people's tendencies but cannot patch a structural hole — fix the mechanism first",
        "The bonus should be raised further to cover the farming losses",
        "Users are low-quality; the platform should campaign for honesty",
      ],
      answer: 1,
      explain: "The loss frame did work — genuine referrals rose from 250 to 325 — but fraudsters compute money and ignore wording, so 500 fake accounts remain. **The correcting lens is a net gain only once the structure is fixed.** Raising the bonus feeds more farming; honesty campaigns don't change the payoff structure.",
    },
    {
      q: "When the “players” in the referral program change from people to automated scripts and bots, which lens's role changes most, and why?",
      options: [
        "Game theory — because algorithms cannot compute equilibria",
        "Mechanism design — because algorithms do not exploit loopholes",
        "Behavioral economics — because loss framing and defaults do nothing to a script; the object of correction shifts to the human–machine interface",
        "None of them — algorithms are just tools",
      ],
      answer: 2,
      explain: "Algorithms are closer to homo economicus, so game theory's predictions get more accurate; algorithms search loopholes more thoroughly, so mechanism design matters more and must be robust. The biggest change is to behavioral economics: **its object — real people's biases — vanishes in front of a script**, and it turns to how humans trust, misuse and get anchored by AI (Stages 19.4 and 19.5).",
    },
  ],

  further: [
    { label: "Stanford Encyclopedia of Philosophy: Game Theory (a full survey, including the debate over rationality assumptions)", url: "https://plato.stanford.edu/entries/game-theory/" },
    { label: "Nobel Prize 2007: Hurwicz, Maskin and Myerson, “for having laid the foundations of mechanism design theory”", url: "https://www.nobelprize.org/prizes/economic-sciences/2007/summary/" },
    { label: "Nobel Prize 2002: Kahneman (with Vernon Smith), for integrating psychological insights into economic analysis", url: "https://www.nobelprize.org/prizes/economic-sciences/2002/summary/" },
    { label: "Kahneman & Tversky (1979), “Prospect Theory: An Analysis of Decision under Risk,” Econometrica — the original on loss aversion and reference points", url: "https://www.jstor.org/stable/1914185" },
    { label: "Nobel Prize 2017: Thaler, for contributions to behavioral economics and nudging", url: "https://www.nobelprize.org/prizes/economic-sciences/2017/summary/" },
  ],
};
