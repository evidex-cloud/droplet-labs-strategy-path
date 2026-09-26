---
id: bounded-rationality
prereqs: three-lenses, nash-equilibrium
demo: heuristics-lab
---

# Bounded Rationality & Heuristics: Simon, Kahneman & Tversky

## @hook
Every player in the first seven stages was a “rational agent”: computes expected utility, updates by Bayes' rule, never holds contradictory preferences. This lesson swaps him out for a real person. Herbert Simon argued that attention, memory and computation are all scarce, so real people don't optimize — they search until something is “good enough” and stop. Kahneman and Tversky showed that real people judge by **heuristics** — representativeness, availability, anchoring — and therefore deviate from the laws of probability **systematically and predictably**: with a 1% disease and a 90%-accurate test, a positive result means only about an 8% chance of illness, yet most people say 90%. Gigerenzer then asked the awkward question: is the “bias” in the person, or in how the problem was posed? Understanding all three camps is what tells you what behavioral economics is correcting — and what it shouldn't.

## @intuition
Recall the person we have relied on for seven stages. In [[normal-form|Stage 1.1]] he wrote any situation as a payoff matrix and computed expected utility. In [[bayesian-games|Stage 4.1]] he updated his probabilities by Bayes' rule. His preferences were always consistent: if he liked A more than B and B more than C, he liked A more than C. Economists call him **homo economicus**. The whole edifice of Nash equilibrium ([[nash-equilibrium|Stage 1.3]]) is built on him.

This lesson asks an uncomfortable question: **does this person exist?**

In 1955 Herbert Simon published “A Behavioral Model of Rational Choice” in the Quarterly Journal of Economics. His answer was measured: the rational agent is not a *portrait* of a human being; it is a *yardstick*. Real brains have three scarce resources — attention, memory and computation. Looking for an apartment, you cannot tour every listing in the city and pick the best; you see five or six, find one that is “good enough,” and sign. Simon called this **satisficing** — set an aspiration level, search until the first option meets it, then stop. It earned him the 1978 Nobel prize in economics.

Two decades later two Israeli psychologists pushed further. Simon said people “can't finish the calculation”; Kahneman and Tversky (“Judgment under Uncertainty,” Science, 1974) said people are not calculating at all. They use **heuristics** — fast, cheap mental shortcuts. The shortcuts usually work, but at specific places they turn the wrong way **systematically**. The paper named three:

- **Representativeness**: “He looks like a librarian, so he probably is one” — forgetting that there are far more farmers than librarians.
- **Availability**: “I keep hearing about plane crashes, so flying must be dangerous” — what comes to mind easily is not the same as what happens often.
- **Anchoring**: “Once I've seen a number, my estimate gets dragged toward it” — even when the number came from a spinning wheel.

The key word is **systematic**. Random errors would average out and the rational-agent model would still predict aggregates. But if almost everyone errs in the same place and direction, then markets, negotiations, products and hiring decisions contain a **predictable gap**. That is exactly the fourth sentence of this course's spine: deviations from rationality are predictable, so they are both a constraint on mechanism design and a lever for product and strategy.

There is a third character. Since the 1990s Gerd Gigerenzer has argued back at Kahneman: you say people can't do Bayes — but pose the problem differently. Don't say “90% accurate”; say “out of 1,000 people, 10 are sick and 9 of them test positive; 990 are healthy and 99 also test positive.” Most people then get it right at once. The so-called bias is half about the person and half about **the problem and the environment**. That debate is still alive ([[replication-limits|Stage 9.5]]), and it matters enormously to founders: **if bias is produced by the environment, then changing the environment de-biases — and changing environments is what product people do all day.**

By [[human-ai-behavior|Stages 19.4]] and 19.5 the same question returns with a new face: large language models can be anchored and framed by their prompts too, and AI can be either the calculator that finally gets base rates right for you or a megaphone for availability bias.

**In this lesson we break it into six pieces:**

- **① The rational agent as yardstick, not portrait: Simon's satisficing**
- **② Three shortcuts: representativeness, availability and anchoring — with the base-rate arithmetic**
- **③ Fast and slow: two systems, the bat and the ball, and the case against two systems**
- **④ The other tradition: Gigerenzer's ecological rationality and “less is more”**
- **⑤ What founders and investors do with this: turning a bias list into a checklist**
- **⑥ Honest limits: replication, theory, and the useful false assumption**

## @mechanics
### ① The rational agent as yardstick, not portrait: Simon's satisficing

Start by being precise about “rational.” Von Neumann and Morgenstern (1944, [[normal-form|Stage 1.1]]) defined rationality as a set of **axioms** on preferences — completeness, transitivity, continuity, independence. Satisfy those four and your choices are equivalent to maximizing the expected value of some utility function. Savage (1954) extended this to subjective probability: a rational agent holds coherent beliefs about uncertain events and revises them by Bayes' rule when evidence arrives (Harsanyi's types in [[bayesian-games|Stage 4.1]] rest on exactly this).

Notice that these are **definitions**, not **observations**. Nobody watched real humans and discovered that they satisfy the independence axiom. The rational agent is a ruler: it tells us how a perfectly coherent person would choose, so we can lay real choices against it and see where they diverge. That is the division of labor from [[three-lenses|Stage 0.2]]: game theory derives structure with the ruler, behavioral economics measures the gap, mechanism design decides what to do about it.

Simon's 1955 paper did something plain: it put a **price** on using the ruler. To maximize you must (a) list every option, (b) forecast every consequence of every option, and (c) score and rank all those consequences — each step astronomically expensive for a real person. So Simon proposed a replacement model:

- The decision-maker holds an **aspiration level** — “a two-bedroom under $2,000 a month within 30 minutes of the office.”
- She searches options **sequentially** and stops at the first one that meets the aspiration.
- If search drags on without success, the aspiration **drifts down**; if success comes at once, it drifts up.

Let's put numbers on how far this sits from optimizing. Suppose the city has 20 available apartments, each with a “quality” drawn uniformly between 0 and 100, and each viewing costs half a day.

**The optimizer** views all 20 and takes the best. The expected maximum of 20 uniform draws is \(100 \times 20/21 \approx 95.2\) points, at a cost of 10 days.

**The satisficer** with an aspiration of 80 finds that each apartment clears the bar with probability 20%, so she views \(1/0.2 = 5\) apartments on average before stopping. The apartment she takes is uniformly distributed between 80 and 100, so its expected quality is 90. Cost: 2.5 days. The chance that none of the 20 clears 80 is 0.8 to the twentieth power \(\approx 1.2\%\), in which case she settles for the last one.

So the satisficer spends **a quarter of the search cost** to get **95% of the optimizer's quality**. Charge one point of quality per viewing, and the optimizer nets \(95.2 - 20 = 75.2\) while the satisficer nets \(90 - 5 = 85\) — **the satisficer wins**. That is Simon's insight in one line: once thinking has a cost, *not* optimizing can be the optimal thing to do.

An elegant contrast is the **secretary problem**: view candidates in sequence with no going back, and maximize the probability of picking *the single best one*. The optimal rule is to pass unconditionally on the first \(n/e \approx 37\%\) (the first 7 of 20), then take the first candidate who beats everyone seen so far; it succeeds about 37% of the time. That is the **optimal stopping rule for an optimizing objective**; Simon's satisficer is not chasing “the best in the city,” only “good enough.” Different objectives, different rules — the demo runs both a thousand times side by side.

Late in life (1990) Simon offered a metaphor: bounded rationality is a pair of scissors, **one blade the mind's cognitive limits, the other the structure of the environment**; look at one blade alone and you will never understand how it cuts. That sentence becomes the banner of Gigerenzer's program in part ④.

### ② Three shortcuts: representativeness, availability and anchoring — with the base-rate arithmetic

In 1974 Tversky and Kahneman published “Judgment under Uncertainty: Heuristics and Biases” in Science, and the empirical tradition of behavioral economics began. The structure of the paper is clean: people judge probabilities with three shortcuts, and each shortcut produces a family of predictable biases.

**Representativeness.** When judging “the probability that A belongs to class B,” people ask how much A *resembles* the typical member of B — and ignore how large B is to begin with, i.e. they neglect the **base rate**. The classic worked example is a medical test (it also circulates as the “taxicab problem”):

> A disease has a prevalence of 1%. The test has 90% sensitivity (90% of sick people test positive) and 90% specificity (90% of healthy people test negative). Someone tests positive. What is the probability they actually have the disease?

Most respondents — physicians included — answer around 80%–90%. Run Bayes' rule:

$$
\begin{aligned}
P(\text{sick} \mid +) &= \frac{P(+ \mid \text{sick}) \times P(\text{sick})}{P(+ \mid \text{sick}) \times P(\text{sick}) + P(+ \mid \text{healthy}) \times P(\text{healthy})}\\
&= \frac{0.9 \times 0.01}{0.9 \times 0.01 + 0.1 \times 0.99}\\
&= \frac{0.009}{0.009 + 0.099} = \frac{0.009}{0.108} \approx 0.083
\end{aligned}
$$

**About 8.3%.** Intuition and the correct answer differ by a factor of ten. The reason is not hard to see: there are so many healthy people (990) that even a 10% false-positive rate produces far more false positives (99) than there are true positives (9). A positive result *looks like* illness, so representativeness jumps straight to 90% and throws the 1% prevalence away.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Natural-frequency tree: of 1,000 people, how many positives are actually sick?</text><defs><marker id="arrowBREn" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--muted)"/></marker></defs><rect x="265" y="34" width="110" height="30" rx="6" fill="var(--surface-2)" stroke="var(--line)"/><text x="320" y="54" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">1,000 people</text><line x1="300" y1="64" x2="185" y2="108" stroke="var(--muted)" stroke-width="1.3" marker-end="url(#arrowBREn)"/><line x1="340" y1="64" x2="455" y2="108" stroke="var(--muted)" stroke-width="1.3" marker-end="url(#arrowBREn)"/><text x="222" y="84" text-anchor="end" font-size="10.5" fill="var(--muted)">prevalence 1%</text><text x="418" y="84" text-anchor="start" font-size="10.5" fill="var(--muted)">99%</text><rect x="115" y="112" width="110" height="30" rx="6" fill="var(--red-soft)" stroke="var(--red)"/><text x="170" y="132" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">sick 10</text><rect x="415" y="112" width="110" height="30" rx="6" fill="var(--blue-soft)" stroke="var(--blue)"/><text x="470" y="132" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">healthy 990</text><line x1="150" y1="142" x2="105" y2="196" stroke="var(--muted)" stroke-width="1.3" marker-end="url(#arrowBREn)"/><line x1="190" y1="142" x2="235" y2="196" stroke="var(--muted)" stroke-width="1.3" marker-end="url(#arrowBREn)"/><line x1="450" y1="142" x2="405" y2="196" stroke="var(--muted)" stroke-width="1.3" marker-end="url(#arrowBREn)"/><line x1="490" y1="142" x2="535" y2="196" stroke="var(--muted)" stroke-width="1.3" marker-end="url(#arrowBREn)"/><text x="118" y="170" text-anchor="end" font-size="10.5" fill="var(--muted)">sensitivity 90%</text><text x="222" y="170" text-anchor="start" font-size="10.5" fill="var(--muted)">10%</text><text x="420" y="170" text-anchor="end" font-size="10.5" fill="var(--muted)">false alarm 10%</text><text x="522" y="170" text-anchor="start" font-size="10.5" fill="var(--muted)">90%</text><rect x="50" y="200" width="100" height="30" rx="6" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="2"/><text x="100" y="220" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--orange-ink)">positive 9</text><rect x="190" y="200" width="100" height="30" rx="6" fill="var(--surface-2)" stroke="var(--line)"/><text x="240" y="220" text-anchor="middle" font-size="12" fill="var(--muted)">negative 1</text><rect x="350" y="200" width="100" height="30" rx="6" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="2"/><text x="400" y="220" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--orange-ink)">positive 99</text><rect x="490" y="200" width="100" height="30" rx="6" fill="var(--surface-2)" stroke="var(--line)"/><text x="540" y="220" text-anchor="middle" font-size="12" fill="var(--muted)">negative 891</text><path d="M100 230 L100 252 L400 252 L400 230" fill="none" stroke="var(--orange)" stroke-width="1.5" stroke-dasharray="4 3"/><text x="320" y="282" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">Positives: 9 + 99 = 108, of whom 9 are sick → 9 / 108 ≈ 8.3%</text></svg><figcaption>Replace percentages with “how many out of 1,000” and Bayes' rule becomes counting: the two highlighted boxes are all the positives, and true positives are only 9 of the 108. The same picture is Kahneman's “bias” and Gigerenzer's cure.</figcaption></figure>

The other representativeness classic is the **Linda problem** (Tversky & Kahneman 1983). Linda is 31, outspoken, bright, concerned with social justice, and marched against nuclear weapons as a student. Which is more probable: “Linda is a bank teller,” or “Linda is a bank teller and active in the feminist movement”? Roughly 85% of the original subjects chose the second. But “teller and feminist” is a **subset** of “teller,” and a subset can never be more probable than its superset: \(P(A \text{ and } B) \le P(A)\). This is the **conjunction fallacy** — the description *resembles* a feminist, and resemblance overrode logic.

**Availability.** When judging frequency, people rely on how easily examples come to mind. Plane crashes make headlines, carry images and fear, so people overestimate the risk of flying and underestimate driving, even though commercial aviation is one to two orders of magnitude safer per kilometer. What makes availability dangerous is that it can be **manufactured**: what the media covers and what your feed shows you rewrite your sense of frequency.

**Anchoring and adjustment.** When estimating a quantity, people start from an initial value and adjust toward the truth — insufficiently. Tversky and Kahneman spun a wheel of fortune rigged to stop at 10 or 65, then asked what percentage of United Nations members were African countries. The group that saw 10 gave a median of 25%; the group that saw 65 gave 45%. Subjects *knew* the wheel was random, and the anchor still worked. In the bargaining of [[bargaining|Stage 2.5]] anchoring is the most practical weapon on the table: whoever names the first number sets the reference point for the whole negotiation.

After 1974 the “bias list” grew fast: **overconfidence** ([[overconfidence|Stage 8.4]] is devoted to it), **hindsight bias** (“I knew it all along”), **confirmation bias** (seeking only evidence that agrees), the **affect heuristic** (things we like feel low-risk and high-return). The list is useful, but hold on to what part ⑥ will insist on: a list is not a theory.

### ③ Fast and slow: two systems, the bat and the ball, and the case against two systems

Why do smart people answer 90%? Kahneman's 2011 book Thinking, Fast and Slow offers a unifying frame: the mind runs two cognitive systems. The labels come from Stanovich and West (2000):

- **System 1**: fast, automatic, effortless, associative — recognizing a face, reading a mood, driving a familiar route, “\(2 + 2 = ?\)”. It hands you an intuitive answer, and it hands it over **with confidence**.
- **System 2**: slow, effortful, rule-following, attention-hungry — “\(17 \times 24 = ?\)”, filing taxes, doing Bayes. It is lazy and stays off whenever it can.

Heuristics are System 1 products: it replaces “how probable?” with “how similar?” and “how frequent?” with “how easy to recall?” — Kahneman's **attribute substitution**. System 2 is supposed to audit those answers, but mostly it rubber-stamps them.

The cleanest demonstration is Shane Frederick's 2005 **Cognitive Reflection Test**, three questions:

> A bat and a ball cost $1.10 in total. The bat costs $1.00 more than the ball. How much does the ball cost?

System 1 says: 10 cents. But if the ball is 10 cents the bat is $1.10, and together that is $1.20 — wrong. The answer is **5 cents** (\(\text{ball } 0.05 + \text{bat } 1.05 = 1.10\)). The other two: “If 5 machines take 5 minutes to make 5 widgets, how long do 100 machines take to make 100 widgets?” (intuitive 100, correct **5**); “A patch of lily pads doubles every day and covers the lake in 48 days; how long to cover half?” (intuitive 24, correct **47**). Across several thousand university students Frederick found a mean of only about 1.2 out of 3; even elite engineering students averaged about 2. The questions are not hard; their value is that **a wrong answer volunteers itself**. The CRT measures whether you intercept it.

The frame is useful because it folds a hundred biases into one story, explains why *knowing* about a bias does not immunize you (System 1 does not read journals), and why fatigue, time pressure and cognitive load make biases worse.

Now, **steelman before critique**. The strongest version: “System 1 / System 2” are not brain regions or homunculi but labels for two **modes of processing** — one drawing on associative memory, parallel, not occupying working memory; the other drawing on working memory, serial, limited by attention. Dual-task and cognitive-load experiments support that distinction extensively.

The criticism comes from two directions. Gigerenzer's is **normative**: calling System 1 “wrong” takes probability theory as the only ruler, whereas in real environments speed is itself part of rationality (part ④). Melnikoff and Bargh's 2018 “The mythical number two” is **structural**: the bundle “fast, automatic, associative, error-prone” does not reliably travel together — some automatic processes are highly accurate and some effortful reasoning is reliably wrong. Tying them into two systems is a convenient narrative, not an established architecture. Stanovich himself later switched to “Type 1 / Type 2 processing” to head off the reification.

The honest conclusion: **two systems is a useful mnemonic, not a confirmed theory.** Its practical advice — “check the intuitive answer” — holds either way.

### ④ The other tradition: Gigerenzer's ecological rationality and “less is more”

Now bring out the other blade of Simon's scissors. Since the 1990s Gerd Gigerenzer and the ABC Research Group at the Max Planck Institute in Berlin have argued a program that runs directly against Kahneman's: heuristics are not *defects* of rationality but **adaptive tools**, fast and frugal precisely because they exploit the structure of the environment. The test of a heuristic is not “does it obey probability theory?” but “how does it perform in this environment?” — **ecological rationality**.

Three examples:

**The recognition heuristic** (Goldstein & Gigerenzer 2002). “Which is bigger, San Diego or San Antonio?” If you recognize only one, pick it. Where fame correlates with size the rule is remarkably accurate. The famous result is a **less-is-more effect**: German students answering paired questions about U.S. cities did no worse — sometimes better — than American students, because the Americans recognized both cities, could not use the heuristic, and fell back on less reliable scraps of knowledge.

**Take-the-best** (Gigerenzer & Goldstein 1996, “Reasoning the fast and frugal way”). To compare two options, check cues in order of validity and decide on the first cue that discriminates, ignoring the rest. On a series of real data sets this one-cue rule matched or beat multiple regression **out of sample**.

**The \(1/N\) portfolio.** This is the one for investors. Markowitz's 1952 mean–variance portfolio is finance's rational ruler, but it needs estimates of every asset's expected return and the whole covariance matrix. DeMiguel, Garlappi and Uppal (2009, Review of Financial Studies) compared 14 optimization models against the dumbest rule — split the money equally across \(N\) assets. On seven real data sets **none of the optimizers consistently beat \(1/N\) out of sample**. The culprit is estimation error: by their calculation a 25-asset portfolio needs roughly 3,000 months (250 years) of history before the optimizer reliably wins. \(1/N\) estimates nothing, so it mis-estimates nothing.

Why does “less” become “more”? The **bias–variance trade-off**: complex models fit noise (high variance); simple rules carry systematic bias but far less variance, and in small, unstable samples the variance cost dwarfs the bias cost — the same phenomenon as the “overfitting anecdotes” of [[common-mistakes|Stage 16.5]].

In 1996 the two sides met head-on in Psychological Review. Kahneman and Tversky, “On the reality of cognitive illusions,” held that the biases are real, robust, and do not fully disappear even under natural frequencies. Gigerenzer, “On narrow norms and vague heuristics,” replied that “representativeness” and “availability” are too loosely defined to be falsifiable, and that probability theory offers no unique norm for single events (“the probability that Linda is a teller”) in the first place.

Where does the debate stand thirty years on? A fair summary is three sentences:

- **The biases are real.** Under a given presentation, anchoring, base-rate neglect and the conjunction fallacy replicate robustly ([[replication-limits|Stage 9.5]] gives the replication data).
- **“Bias” presupposes a norm, and the norm may not fit the environment.** Gigerenzer and Hoffrage (1995) showed that presenting the same problem in natural frequencies raised Bayesian accuracy among students and physicians from roughly 10%–20% to over 50%. That does not mean people can do Bayes; it means **people can count** — rewrite the problem as counting and most of the bias disappears.
- **The two programs are complementary.** Kahneman asks where people diverge from the ruler; Gigerenzer asks which environments let simple rules succeed. The first gives you a risk list, the second gives you design principles. Part ⑤ uses both.

### ⑤ What founders and investors do with this: turning a bias list into a checklist

**Base-rate neglect in startup forecasting.** A founder says: “Strong team, big market, customers love the product — we'll reach $100M in revenue.” That is representativeness: “we look like a successful company.” The **outside view** ([[overconfidence|Stage 8.4]]) asks for the base rate first: of companies at your stage and sector, what fraction historically reached $100M? If about 1%–2%, run part ②'s arithmetic on the “looks successful” signal: even if 90% of eventual winners have these traits but 30% of failures do too, the posterior is \(0.9 \times 0.02 / (0.9 \times 0.02 + 0.3 \times 0.98) \approx \mathbf{5.8\%}\). Not an argument against building — an argument for planning fundraising, burn and milestones around 6%, not 60%.

**Availability in market sizing.** “Everyone I know uses X, so the market for X is huge” — your social circle is an availability amplifier. The fix is to replace “recall a few examples” with “count a random sample” ([[experiments-ab|Stage 16.4]]).

**Anchoring on pricing pages.** Show the $299 Enterprise tier before the $99 Pro tier and $99 looks cheap. Ask “would you pay $500 or $50?” and the whole distribution of stated willingness to pay shifts up. [[behavioral-pricing|Stage 17.5]] works through anchors, defaults and decoys in subscription pricing; [[bargaining|Stage 2.5]] explained why the first number in a negotiation so often wins — and the flip side, that an absurd anchor makes the other side walk.

**Satisficing in product design.** Users do not optimize your product; they **satisfice** — they press the first button that looks like it might work, which is why Steve Krug's usability book is titled Don't Make Me Think. The power of the **default option** ([[nudges|Stage 9.4]]) comes precisely from being the satisficer's first acceptable option. Design principle: make the first good-enough option the one you want chosen — and ask honestly whether it is also the one the *user* would want.

**Hiring interviews are representativeness machines.** An interviewer spends 30 minutes judging whether a candidate “looks like” a great employee. Dana, Dawes and Peterson (2013) produced an awkward finding: adding information from an unstructured interview made evaluators *worse* at predicting students' grades, while making them more confident. The fix: structured interviews (same questions, rubric fixed in advance), work-sample tests, and above all the **base rate**: of the people historically hired into this role, what fraction succeeded?

**Checklists are System-2 prosthetics.** Atul Gawande's 2009 The Checklist Manifesto documented how surgical checklists substantially reduced complications and deaths. The mechanism is plain: outsource the System-2 job of “remembering to check” to a sheet of paper so System 1 cannot skip it. Investment decisions, launches and term-sheet reviews can do the same — “Who named the first valuation number? Did we look at the base rate? Did we look for disconfirming evidence?”

**Two faces of the AI era.** Large language models are trained on human text, and in experiments they display some human-like judgment biases — a number in the prompt anchors their estimates, and opposite framings of the same question shift their answers. This is an active research area; magnitudes depend on model and task, so no figures here. On the other hand, AI can be a **base-rate calculator**: “what is the historical success rate of companies like this?” becomes one query. But [[human-ai-behavior|Stage 19.4]] will warn that treating the AI's output as a new anchor merely swaps one bias for another (automation bias), and [[ai-debias-hypernudge|Stage 19.5]] asks whether AI is a de-biasing tool or a super-amplifier of availability — recommendation systems exist to manufacture “the things you keep seeing.”

### ⑥ Honest limits: replication, theory, and the useful false assumption

**Replication is uneven.** The heuristics-and-biases literature came through the replication crisis ([[replication-limits|Stage 9.5]]) with a mixed record. Anchoring, base-rate neglect, framing ([[framing-mental-accounting|Stage 8.3]]) and the conjunction fallacy have mostly replicated in large multi-lab studies; some effects later gathered under the behavioral umbrella — social priming above all — have replicated poorly. Lumping the two together is the field's most common misreading, by fans and detractors alike.

**A list is not a theory.** By the 2020s the online “list of cognitive biases” ran to one or two hundred items, many contradictory (overconfidence *and* excessive caution, insufficient adjustment *and* overreaction). A list that only attaches labels after the fact has no predictive power. The parts of behavioral economics that carry weight turned biases into **models**: prospect theory in [[prospect-theory|Stage 8.2]] unifies loss aversion, reference points and probability distortion with one value function and one weighting function; level-k and cognitive-hierarchy models in [[level-k|Stage 9.3]] predict the distribution of beauty-contest guesses from one assumption about how many steps people think ahead; hyperbolic discounting in [[present-bias|Stage 8.5]] explains procrastination, undersaving and the demand for commitment devices with one parameter \(\beta\). **Only a bias that comes with a number can enter a mechanism.**

**The rationality assumption is often a useful falsehood.** This lesson has said “real people aren't rational” many times, but recall [[three-lenses|Stage 0.2]]: rationality in game theory is not a psychological claim; it is an **analytical tool**. In competitive, fast-feedback, high-stakes, learnable environments — professional traders, experienced bidders, firms in repeated games — real behavior often converges toward the Nash prediction; in one-shot, anonymous, low-stakes laboratory games with novices, deviations are largest. [[does-anyone-play-nash|Stage 13.1]] confronts “does anyone actually play Nash?” and [[chicago-vs-thaler|Stage 13.4]] covers the thirty-year Chicago-versus-Thaler fight. For now, keep the sound core of Friedman's “as if” argument: a model is valued for its predictions, not the likeness of its portrait.

**Behavioral economics has biases too.** Finding a bias in a laboratory and announcing “humans are irrational” is itself a small-sample representativeness inference. Simon's scissors are the corrective: **talk about rationality without the environment, and both blades are dull.**

## @analogy
Imagine you step out of the train station in an unfamiliar city, hungry, looking for dinner.

What would the rational agent do? List all 3,000 restaurants in town, collect every menu, price, distance and hygiene rating, weight each dimension by utility, take the weighted sum, and pick the maximum — finishing just in time for breakfast.

What do you do? You see three places: one brightly lit and packed with locals, one empty, one with an eager waiter waving you in. The fast machine in your head answers in half a second: “the one full of locals.” That is the **recognition heuristic** plus **availability**, and most of the time it is right. This is Simon's satisficing and Gigerenzer's ecological rationality in one move: the environment really contains a regularity, “\(\text{crowd} \approx \text{quality}\),” and your shortcut stands right on it.

Now change the environment. The crowd is a paid “atmosphere crew,” or every restaurant at this station targets one-time tourists and expects no repeat business. The regularity breaks, and the same shortcut walks you into a trap. That is Kahneman's **bias**: one heuristic, wisdom where the regularity holds, illusion where it does not.

So you learn two things. First, in an unfamiliar environment, treat the fast answer as a **hypothesis**, not a verdict, and spend 30 seconds checking a map and a rating — a System-2 checklist. Second, if you ever open a restaurant, you are the **designer of the environment**: you can stage “looks good enough” signals to pull satisficers through the door, or build a rating system ([[reputation-systems|Stage 17.1]]) that actually tracks quality so customers' shortcuts become reliable again. The first is manipulation, the second is design — where to draw that line is the subject of [[nudges|Stage 9.4]] and [[ai-debias-hypernudge|Stage 19.5]].

## @misconceptions
- **“Bounded rationality means people are stupid and irrational.”** — Simon meant the opposite. In a world where thinking costs something, “search until good enough, then stop” can be **more** rational than insisting on the optimum. The numbers in part ①: the satisficer spends a quarter of the search cost for 95% of the quality, and after subtracting costs she nets more than the optimizer. Bounded rationality is about rationality *under constraints*, not about foolishness.
- **“Now that I know these biases, I won't fall for them.”** — Kahneman himself admitted that four decades of studying biases did not make him immune. Heuristics are automatic System-1 output, and reading papers does not change that. What works is changing the **environment and the procedure**: natural frequencies, checklists, structured interviews, decision rules fixed in advance — outsourcing the correction to a process rather than relying on willpower.
- **“Kahneman proved people can't do probability, so probability theory is useless for real humans.”** — Gigerenzer and Hoffrage (1995) showed that the same problem restated in natural frequencies (“of 1,000 people, 10 are sick and 9 of them test positive…”) raises accuracy from roughly 10%–20% to over 50%. People cannot do Bayes *in percentages*, but they can **count**. Half of the “bias” lives in the presentation — which is exactly where product design can intervene.
- **“System 1 is bad and System 2 is good; use System 2 as much as possible.”** — System 1 recognizes faces, drives the car and gets you out of danger in half a second; it is right in the vast majority of everyday judgments and costs almost nothing. System 2 is slow, expensive and also fallible — plenty of carefully argued investment decisions are System-2 masterpieces. Melnikoff and Bargh (2018) add that “fast” and “error-prone” do not reliably travel together. The right usage: let System 1 propose, and switch System 2 on in the **situations where you know the shortcut fails** — low base rates, someone setting your anchor, tiny samples.
- **“Gigerenzer or Kahneman — you have to pick a side.”** — They answer different questions. Kahneman asks where people diverge from the probability-theory ruler; Gigerenzer asks which environments make simple rules perform well. The first hands you a risk list (you'll be anchored in negotiations, you'll forget base rates in forecasts); the second hands you design principles (use natural frequencies, use \(1/N\), less is more). A strategy designer wears both pairs of glasses.

## @quiz
1. A disease has 2% prevalence; the test has 90% sensitivity and 90% specificity. Someone tests positive. The probability that they actually have the disease is closest to:
   - [ ] About 90%
   - [ ] About 45%
   - [x] About 16%
   - [ ] About 2%
   > Count 1,000 people: 20 are sick and 18 of them test positive; 980 are healthy and 98 of them test positive. Positives total 116, of whom 18 are sick: \(18/116 \approx \mathbf{15.5\%}\). Doubling prevalence from 1% to 2% nearly doubles the posterior from 8.3% to about 16% — the base rate is the decisive variable.

2. What is the core difference between Simon's satisficing and optimizing?
   - [x] The satisficer sets an aspiration level, searches sequentially, and stops at the first option that meets it without comparing the rest
   - [ ] The satisficer is lazier than the optimizer and therefore always ends up with a worse outcome
   - [ ] The satisficer chooses at random without comparing anything
   - [ ] The satisficer views all options first and then picks one that is merely adequate
   > **Satisficing = aspiration level + sequential search + stop at the first hit.** It does not view all options (rules out D) and it is not random (rules out C). As for always doing worse: once search costs are counted, the satisficer's net often beats the optimizer's (part ①: 85 versus 75.2), so B is wrong too.

3. Which statement best captures Gigerenzer's “ecological rationality”?
   - [ ] People should update beliefs by Bayes' rule in every environment
   - [ ] Heuristics are System-1 defects that System 2 should correct wherever possible
   - [ ] Cognitive biases fail to replicate in large-sample experiments
   - [x] The \(1/N\) portfolio often matches mean–variance optimization out of sample, because a simple rule does not amplify estimation error
   > Ecological rationality judges a rule by how it performs **in a given environment**, not by whether it obeys probability theory. DeMiguel, Garlappi and Uppal (2009) found that none of 14 optimizers consistently beat \(1/N\) out of sample — the flagship “less is more” case. A and B are the Kahneman side's positions (and A is too strong); C is factually wrong — anchoring, base-rate neglect and similar effects replicate well.

4. A bat and a ball cost $1.10; the bat costs $1.00 more than the ball. What does the ball cost, and what is the point of the question in this lesson?
   - [ ] 10 cents; it shows most people are bad at arithmetic
   - [x] 5 cents; it shows that System 1 volunteers a confident wrong answer and System 2 has to intercept it
   - [ ] 10 cents; it demonstrates anchoring
   - [ ] 5 cents; it demonstrates base-rate neglect
   > \(\text{Ball } 0.05 + \text{bat } 1.05 = 1.10\), and the bat is exactly $1.00 more: the answer is **5 cents**. This is the first item of Frederick's 2005 Cognitive Reflection Test. It does not test arithmetic; it tests whether you **stop** the “10 cents” that jumps out on its own. It has nothing to do with base rates or anchoring.

5. A founder says: “Our team looks like early Stripe, so we'll succeed too.” In this lesson's terms, what is the main error, and how should it be corrected?
   - [ ] Anchoring; the fix is to pick a higher anchor
   - [ ] The availability heuristic; the fix is to read more success stories
   - [x] Base-rate neglect driven by representativeness; the fix is to ask first what fraction of companies at this stage historically succeeded, then update on the similarity signal with Bayes' rule
   - [ ] Overconfidence; the fix is to stop forecasting altogether
   > “Looks like a winner” is representativeness reasoning that skips the base rate. Part ⑤'s arithmetic: even with a strong similarity signal (present in 90% of winners and 30% of failures), a 2% base rate yields a posterior of only about 5.8%. The fix is neither to stop forecasting (D overshoots) nor to read more success stories (that feeds availability), but the **outside view**: look up the base rate, then update. [[overconfidence|Stage 8.4]] goes deeper.

## @further
- [Tversky & Kahneman (1974), “Judgment under Uncertainty: Heuristics and Biases”, Science — the original paper on the three heuristics](https://www.science.org/doi/10.1126/science.185.4157.1124)
- [Nobel Prize: Herbert A. Simon (1978) — the originator of bounded rationality and satisficing](https://www.nobelprize.org/prizes/economic-sciences/1978/simon/facts/)
- [Nobel Prize: Daniel Kahneman (2002) — prize page and lecture](https://www.nobelprize.org/prizes/economic-sciences/2002/kahneman/facts/)
- [Stanford Encyclopedia of Philosophy: Bounded Rationality — authoritative survey of the Simon, Kahneman–Tversky and Gigerenzer traditions](https://plato.stanford.edu/entries/bounded-rationality/)
- [Frederick (2005), “Cognitive Reflection and Decision Making”, Journal of Economic Perspectives — source of the bat-and-ball problem](https://www.aeaweb.org/articles?id=10.1257/089533005775196732)
