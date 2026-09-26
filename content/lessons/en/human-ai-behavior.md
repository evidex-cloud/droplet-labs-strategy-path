---
id: human-ai-behavior
prereqs: bounded-rationality, overconfidence, reciprocity-trust, cheap-talk
demo: trust-calibration-lab
---

# Human–AI Behavior: Automation Bias, Anchoring on AI & Calibrating Trust

## @hook
An AI hands you an answer and adds, “I'm 90% sure.” How much should you believe it? Behavioral economics answers with a number, not an attitude: **the weight you put on the AI should equal its real accuracy on this kind of case — not its tone of voice.** People miss that target in predictable ways: they defer to machines that are usually right (automation bias), abandon them after one visible error (algorithm aversion), get anchored by whichever number arrives first, and are persuaded by explanations rather than verified by them. This lesson separates thirty years of human-factors evidence from the newer, shakier LLM-era results, defines **calibrated trust**, works the arithmetic of human–AI teams, and turns it into a product playbook: an AI's confidence is cheap talk; calibration displays and cognitive forcing functions are the mechanisms that make it mean something.

## @intuition
In 1999 Linda Skitka, Kathleen Mosier and Mark Burdick sat people in a simulated cockpit with an automated aid that told them what to do. Occasionally the aid was wrong — and the other instruments carried enough information to catch it. Most people followed the aid anyway. When it failed to flag an event, they missed the event (an **error of omission**); when it recommended the wrong action, they took the wrong action (an **error of commission**). This is **automation bias**, and it is not stupidity: an assistant that is usually right makes checking feel like wasted effort. Raja Parasuraman and Dietrich Manzey (2010) folded it together with **automation complacency**: the more reliable the automation, the more human monitoring decays — so the human is least present exactly when the system most needs them.

The opposite failure: in 2015 Berkeley Dietvorst, Joseph Simmons and Cade Massey let people choose between their own forecasts and a statistical model's. Those who had **watched the model make a mistake** switched to their own judgment — even though the model's record was clearly better than theirs, and even though they had watched themselves err too. That is **algorithm aversion**: a machine's mistake is less forgivable than a person's. Yet in 2019 Jennifer Logg, Julia Minson and Don Moore found that on many objective estimation tasks people were **more** willing to take advice labeled as an algorithm's than a person's — **algorithm appreciation**. Both findings are real.

The contradiction dissolves once you see what is being measured: **trust in an AI is not a stable attitude but a calibration process that drifts.** [[overconfidence|Stage 8.4]] defined calibration for your own beliefs — say 90%, be right 90% of the time. Point it at the machine: **the degree to which you adopt the AI's answer should equal its true accuracy on this class of problem.** Too much adoption is automation bias; too little is algorithm aversion; being pulled by the AI's tone, its ordering or its explanation is anchoring and persuasion. Every one of these is an old friend from [[bounded-rationality|Stage 8]], pointed at a new object.

Why [[ai-agents-players|Stage 19]]? Because LLMs moved the question from pilots and radiologists to everyone, every day — and they have two properties that make the old biases worse: **they always sound confident** (right or wrong) and **they always explain** (right or wrong). In 2021 Gagan Bansal and colleagues found that attaching an explanation to an AI's recommendation made people more likely to accept it — **including when it was wrong** — and the human + AI team ended up no more accurate than the AI alone. Explanation was persuasion, not verification.

For a founder the question is concrete: **how much should users trust your AI product?** The intuitive answer — as much as possible — is wrong. Over-trusting users execute your model's errors for you, then ([[prospect-theory|Stage 8.2]]'s reference-point logic) experience the error as a betrayal and leave for good. The right target is **calibrated trust**: users accept when you are right and intercept when you are wrong. That takes a confidence number that means something ([[cheap-talk|Stage 4.4]]: uncalibrated confidence is cheap talk), deliberate friction where errors are expensive (the mirror image of [[nudges|Stage 9.4]]'s sludge), and metrics that measure over-reliance rather than satisfaction.

One caveat: **this literature is racing the technology.** Automation bias in cockpits rests on three decades of evidence; the answer to “where does a human plus GPT-4 beat either alone?” may differ between 2023 and 2025. We label the two kinds of evidence separately and list the open questions in part ⑥.

**In this lesson we break it into six pieces:**

- **① The behavioral economics of using an AI: reconciling automation bias, algorithm aversion and algorithm appreciation**
- **② Anchoring on AI and advice-taking: judge–advisor systems, the confidence heuristic and “explanation as persuasion”**
- **③ Complementarity vs substitution: when human + AI beats either alone — the 2023–2025 evidence**
- **④ Trust, reciprocity and responsibility toward machines: anthropomorphism, betrayal aversion and the moral crumple zone**
- **⑤ The founder's playbook: designing for calibrated trust (with a diagnostic-assistant worked example)**
- **⑥ Honest limits and the three lenses' verdict**

## @mechanics
### ① The behavioral economics of using an AI: reconciling automation bias, algorithm aversion and algorithm appreciation

Start with the mature human-factors findings; they predate LLMs by decades and the evidence is solid.

**Automation bias** (Skitka, Mosier & Burdick 1999). When an automated cue conflicts with other cues, people tend to follow the automation. It comes in two shapes: **omission errors** (the automation doesn't raise an alarm, so the person doesn't check, even while other gauges are flashing) and **commission errors** (the automation says act, so the person acts, even when it is visibly wrong). Participants with an aid did **worse** on the rounds where it erred than a control group with no aid.

**Automation complacency** (Parasuraman & Manzey 2010). People allocate attention to where trouble is most likely; a system that is 98% reliable makes “watching it” a low-return activity, so attention drifts away. That is bounded rationality ([[bounded-rationality|Stage 8.1]]) in action: attention is scarce, spent by expected payoff, and the system needs it precisely in the remaining 2%.

**Algorithm aversion** (Dietvorst, Simmons & Massey 2015). After seeing a statistical model err, people fall back on their own judgment even when the model is more accurate overall. In 2018 the same authors published the fix: **let people adjust the model's output slightly** (even by ±10%) and usage recovers — and the adjusted forecasts still beat pure human judgment. A sense of control buys more usage than accuracy does.

**Algorithm appreciation** (Logg, Minson & Moore 2019). Laypeople put more weight on the same advice when it was labeled as an algorithm's than a person's. The exception was **domain experts**, who discounted both — and algorithms most.

How do aversion and appreciation coexist? Put them inside the reference-point framework of [[prospect-theory|Stage 8.2]]: **an algorithm's error is a loss measured from a high expectation.** The default expectation for an algorithm is “it shouldn't make mistakes,” so one error registers as a salient loss, amplified by loss aversion (roughly a factor of two); a person's error starts from a lower reference point. That is why aversion appears only **after the error is witnessed** (the key manipulation in 2015) and why, absent one, people appreciate algorithms. Task type matters too: objective tasks draw appreciation; subjective tasks that feel unique to the individual (diagnosing “me”) draw aversion. And **how the error is experienced** matters: one dramatic, attributable failure does far more damage than a 5% average error rate.

Together they give the lesson's central definition:

$$
\begin{aligned}
\text{Calibrated trust: adoption} &= \text{the system's true accuracy}\\
&\hphantom{{}={}}\text{on this class of case}\\
\text{Over-reliance: adoption} &> \text{accuracy (automation bias)}\\
\text{Under-reliance: adoption} &< \text{accuracy (algorithm aversion)}
\end{aligned}
$$

Note “this class of case,” not “overall.” A model that is 90% accurate on average may be 60% on a sub-population where training data is thin, and a calibrated user should trust the two differently — which turns the problem into an information problem: how does the user know which class they are in? The answer (parts ② and ⑤) is a displayed confidence that actually means something.

### ② Anchoring on AI and advice-taking: judge–advisor systems, the confidence heuristic and “explanation as persuasion”

Psychology's **judge–advisor system** literature studies one thing: what a person does with advice. Silvia Bonaccio and Reeshad Dalal's 2006 review and Ilan Yaniv's 2004 experiments report a stable regularity: **people put roughly 20–30% weight on advice, well below the optimum** (varying by task). The discount is egocentric — you can see your own reasons but not the advisor's. What is the optimum? If your estimate and the advisor's have independent errors with variances \(\sigma^{2}_{\text{you}}\) and \(\sigma^{2}_{\text{AI}}\), the weighted average with the smallest variance uses **precision weighting**:

$$
w^{*} = \sigma^{2}_{\text{you}} \div \left(\sigma^{2}_{\text{you}} + \sigma^{2}_{\text{AI}}\right)
$$

A numerical example: you are estimating a project's cost; historically your errors have a standard deviation of 200k, the AI's 100k. The optimal weight is \(w^{*} = 400 \div (400 + 100) =\) **0.8** — you should put 80% of the weight on the AI. The combined error has standard deviation \(\sqrt{0.2^{2} \times 400 + 0.8^{2} \times 100} = \sqrt{16 + 64} \approx\) **89k**, better than the AI alone (100k). Now use the typical 25% weight instead: \(\sqrt{0.75^{2} \times 400 + 0.25^{2} \times 100} = \sqrt{225 + 6.25} \approx\) **152k** — worse than simply copying the AI. That is the price of under-reliance, in numbers.

But ordering changes everything. [[bounded-rationality|Stage 8.1]] introduced anchoring: the first number pulls every later estimate toward it. When the AI's number arrives **first**, your “independent estimate” is no longer independent — you think you gave it 25% weight, but your own estimate has already drifted toward the AI's, and the effective weight may be 70%. Charvi Rastogi and colleagues (2022) measured this in AI-assisted decisions: anchoring was substantial when the AI's suggestion came first, **time pressure made it worse**, and having people answer first partly offset it. “Think first, then look” is not a slogan; it is the experimental method for removing an anchor.

The second lever is the **confidence heuristic**: people read confidence as a signal of accuracy — roughly sensible between humans. But an LLM's tone is **largely decoupled from its accuracy**: several 2023–24 studies that asked models for verbal confidence found them reporting 80–95% on wrong answers too (numbers vary by model and task, newer models are improving, and this fresh evidence may not be stable). Add the sycophancy problem from [[mechanism-design-for-ai|Stage 19.2]] — RLHF rewards answers that please the rater — and you get an assistant that agrees, sounds sure and explains at length: the shape most likely to hijack the confidence heuristic.

The third lever is the most counterintuitive: **explanations**. Bansal et al. (2021, “Does the Whole Exceed its Parts?”) tested question-answering and sentiment tasks. Attaching an explanation raised adoption — but **it raised adoption of wrong recommendations just as much**, and the human + AI team was no more accurate than the AI alone. Explanations acted as persuasion, not verification. Zana Buçinca, Maja Malaya and Krzysztof Gajos (2021) supplied the countermeasure — **cognitive forcing functions**: make the person answer before the AI's answer appears, delay the AI's answer by a few seconds, or require a written rationale first. These reduced over-reliance at a cost in satisfaction — and **the people who benefited most liked them least**, a classic tension of behavioral mechanism design ([[behavioral-mechanism-design|Stage 13.2]]). Helena Vasconcelos and colleagues (2023) added the boundary condition: explanations reduce over-reliance when the task is hard and the explanation makes **verification cheap**. So the question is not whether to explain but whether the explanation helps the person check (sources, counterfactuals, flagged uncertainty) or helps the AI sell.

Through the cheap-talk lens of [[cheap-talk|Stage 4.4]], these three levers are one phenomenon: **an AI's confidence and explanations are unverifiable talk.** Crawford–Sobel says cheap talk carries information only when speaker and listener interests are aligned; a model's “interest” is its training objective — being rated helpful — which overlaps with “getting you to the right answer” only partly. One mechanism turns the talk into information: a **calibration display** — a measured number such that when the system says 70% it is right 70% of the time. Then the AI's confidence stops being tone and becomes a Bayesian signal in the sense of [[bayesian-games|Stage 4.1]].

<figure><svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Reliability diagram: stated confidence vs true accuracy, and where to accept</text><line x1="90" y1="270" x2="600" y2="270" stroke="var(--line)" stroke-width="1.5"/><line x1="90" y1="270" x2="90" y2="50" stroke="var(--line)" stroke-width="1.5"/><text x="345" y="300" text-anchor="middle" font-size="11" fill="var(--muted)">Confidence the AI displays → (50% … 100%)</text><text x="62" y="160" text-anchor="middle" font-size="11" fill="var(--muted)" transform="rotate(-90 62 160)">True accuracy →</text><text x="90" y="285" text-anchor="middle" font-size="10" fill="var(--muted)">50%</text><text x="345" y="285" text-anchor="middle" font-size="10" fill="var(--muted)">75%</text><text x="600" y="285" text-anchor="middle" font-size="10" fill="var(--muted)">100%</text><text x="84" y="274" text-anchor="end" font-size="10" fill="var(--muted)">50%</text><text x="84" y="164" text-anchor="end" font-size="10" fill="var(--muted)">75%</text><text x="84" y="54" text-anchor="end" font-size="10" fill="var(--muted)">100%</text><line x1="90" y1="270" x2="600" y2="50" stroke="var(--green)" stroke-width="2" stroke-dasharray="6 4"/><text x="470" y="92" text-anchor="start" font-size="10.5" fill="var(--green)">Calibrated: says x%, right x%</text><polyline points="90,270 220,250 345,226 430,203 498,173 520,160 560,138 600,116" fill="none" stroke="var(--red)" stroke-width="2.5" stroke-linejoin="round"/><text x="600" y="240" text-anchor="end" font-size="10.5" fill="var(--red)">Overconfident AI (says 90%, right ≈ 72%)</text><line x1="90" y1="160" x2="600" y2="160" stroke="var(--blue)" stroke-width="1.5" stroke-dasharray="3 3"/><text x="96" y="152" text-anchor="start" font-size="10.5" fill="var(--blue)">Your own accuracy 75%: override below, accept above</text><circle cx="345" cy="160" r="6" fill="var(--green-soft)" stroke="var(--green)" stroke-width="2"/><text x="330" y="182" text-anchor="end" font-size="10.5" fill="var(--ink)">Calibrated AI: threshold at 75%</text><circle cx="520" cy="160" r="6" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2"/><text x="505" y="141" text-anchor="end" font-size="10.5" fill="var(--ink)">Overconfident AI: threshold ≈ 92%</text><rect x="345" y="250" width="255" height="16" fill="var(--orange-soft)" stroke="var(--orange-line)"/><text x="472" y="262" text-anchor="middle" font-size="10" fill="var(--orange-ink)">Calibrated AI: accept when confidence ≥ 75%</text></svg><figcaption>Horizontal axis: the confidence the AI displays; vertical axis: its true accuracy in that confidence bucket. The green dashed line is perfect calibration; the red curve is an overconfident AI. The blue horizontal line is your own accuracy (75%): calibrated trust means accepting only when the AI's true accuracy exceeds yours. For a calibrated AI the threshold is a stated 75%; for the overconfident one the same threshold is not reached until it says about 92% — a user who accepts by tone over-relies systematically across the 75%–92% band.</figcaption></figure>

### ③ Complementarity vs substitution: when human + AI beats either alone — the 2023–2025 evidence

The engineering question is not “should I trust the AI?” but **does human + AI beat the better of the two alone?** — complementarity. The evidence is new and moving; treat the numbers as a 2025 snapshot.

**The bad news from the meta-analysis.** Michelle Vaccaro, Abdullah Almaatouq and Thomas Malone (2024, Nature Human Behaviour) pooled roughly 100 experiments and over 300 effect sizes. **On average, human–AI combinations performed worse than the better of human or AI alone.** Broken down: combinations lost on decision tasks (classification, diagnosis, forecasting) and gained on creative and generative tasks. One further pattern: when the human alone beat the AI, combining helped; when the AI alone beat the human, combining tended to hurt — people listened when they shouldn't and ignored when they should have.

**The good news from the field, with conditions.** Erik Brynjolfsson, Danielle Li and Lindsey Raymond (2023) studied customer-support agents given an LLM assistant: issues resolved per hour rose about 14% on average, but **novice agents improved by roughly 30% or more while the most experienced barely changed** (approximate). Shakked Noy and Whitney Zhang (2023, Science) found the same on writing tasks: about 40% less time, higher quality ratings, and **the weaker writers gained most**.

**The jagged frontier.** Fabrizio Dell'Acqua and colleagues (2023, with BCG; 758 consultants) drew the most useful map. On tasks **inside** the AI's capability (ideation, writing, analysis), consultants using GPT-4 did more, faster, with higher-rated quality. On a task **outside** it — a constructed business problem on which the model was misleading — consultants using the AI were **more likely to get the answer wrong**, by roughly 19 percentage points. The authors called it “falling asleep at the wheel.” The frontier is jagged: two tasks of similar apparent difficulty sit on opposite sides, and from the outside a person cannot tell which is which.

Now thread the earlier tools through these results:

- **Comparative advantage and task allocation** ([[theory-of-firm|Stage 10.4]]'s make-or-buy decision, moved inside a single job). The right split is a cut along the jagged frontier — which requires **measurement**, because the frontier cannot be guessed. A numerical example: ten tasks; on six of them the AI is 95% accurate and the human 80%; on the other four the AI is 60% and the human 85%. “AI does everything” averages \((6 \times 95 + 4 \times 60) \div 10 =\) **81%**; “human does everything” averages \((6 \times 80 + 4 \times 85) \div 10 = 82\%\); splitting along the frontier gives \((6 \times 95 + 4 \times 85) \div 10 =\) **91%**. Ten points, all from identifying those four tasks.
- **The multitask problem** (Holmström–Milgrom, [[optimal-contracts|Stage 10.1]]). When the AI takes over the **measurable** part of a job (speed, volume), the human's incentives flow there and the unmeasured parts — judgment, exceptions — get crowded out. “Resolutions per hour rose” does not by itself mean “customer outcomes improved.”
- **Skill compression as a labor-market fact** ([[gig-incentives|Stage 17.4]]). Novices gaining most narrows the novice–veteran gap, which changes wages, promotion tournaments ([[tournaments|Stage 10.2]]) and the return to training. A firm that hires fewer juniors will have no seniors in ten years.

### ④ Trust, reciprocity and responsibility toward machines: anthropomorphism, betrayal aversion and the moral crumple zone

The trust game of [[reciprocity-trust|Stage 9.2]] showed that people send money to strangers and send it back. What about machines? The literature is **mixed**, and should be reported as such.

- Clifford Nass and Youngme Moon's “computers are social actors” program (2000) found that people **mindlessly** apply social rules to computers: they are politer to a polite program and trust a computer assigned to “their team” more — while knowing it is just software.
- In trust games with real money, however, several studies find that people **send less to, and return less to, algorithmic partners**, and are **less angered** by unfair offers from an algorithm (lower rejection rates in ultimatum games). Social emotion toward machines is weaker in both directions. Other studies find that once participants learn a human profits behind the algorithm, behavior snaps back to human-to-human levels. The accurate summary: **social responses to machines are automatic but shallow, and easily amplified by anthropomorphic cues.**

That is the design lever and the ethical problem. **Anthropomorphism raises trust** — a name, an avatar, first-person voice, apologies — a robust finding in human–robot-interaction research. But it raises **trust**, not **accuracy**, so it manufactures over-reliance by construction. Reported attachment to companion apps such as Replika (the distress after a 2023 product change was widely covered) shows it can produce not just trust but dependence and loss. [[ai-debias-hypernudge|Stage 19.5]] places this in the hypernudge debate: when a system both knows your biases and can adjust its interface in real time, where is the line between a nudge and manipulation?

**Betrayal aversion** (Bohnet & Zeckhauser 2004, met in [[reciprocity-trust|Stage 9.2]]) adds an asymmetry: people dislike being betrayed by a person more than an equally likely bad draw from nature. Being burned by a machine sits between — but **the more human the machine seems, the more it feels like betrayal.** So design can aggravate algorithm aversion: the more your assistant resembles a person, the more completely the user leaves after its first error.

Finally, responsibility. Madeleine Clare Elish (2019) named the **moral crumple zone**: in a highly automated system, the human “in the loop” absorbs responsibility for failure out of proportion to their actual control — like a car's crumple zone, they take the impact. Her cases were Three Mile Island and Air France 447; today's versions are the signing physician behind an AI-assisted misdiagnosis and the safety driver behind an autonomous-vehicle crash. Through the principal–agent lens of [[moral-hazard|Stage 4.5]], this is a **liability-allocation design** problem: if the human is needed only when a 98%-reliable system fails, holding them fully responsible asks them to guarantee something they cannot continuously monitor — the incentive structure itself produces complacency. The institutional design of [[institutions-equilibria|Stage 12.5]] has a concrete job: rewrite liability rules so that whoever bears responsibility actually holds control; otherwise “human in the loop” is a legal crumple zone.

### ⑤ The founder's playbook: designing for calibrated trust (with a diagnostic-assistant worked example)

The goal is not “make users trust us.” It is **make users' trust equal our accuracy.**

**1. Display calibrated confidence — and measure it.** Use the **Brier score** from [[overconfidence|Stages 8.4]] and 5.2: record the displayed probability \(p\) and the outcome \(o\) (1 if right, 0 if wrong); \(\text{Brier} = \text{mean}\,(p - o)^{2}\). A system that always says 90% but is right 72% of the time scores about \(0.28 \times 0.81 + 0.72 \times 0.01 \approx 0.234\); display a calibrated 72% instead and it scores about \(0.72 \times 0.078 + 0.28 \times 0.518 \approx 0.202\) — same model, better score, because the number finally means something. Redraw the reliability diagram of part ② weekly.

**2. Use cognitive forcing functions where errors are expensive.** “Decide first, then see the suggestion,” “AI answer appears after three seconds,” “write one line of reasoning first” — Buçinca et al.'s three designs. Friction has a cost, so put it only where mistakes are costly (diagnoses, contract clauses, large transactions). It is the **mirror image** of [[nudges|Stage 9.4]]'s sludge: friction that stops users doing what is bad for them. The test is the same — who benefits from the friction?

**3. Make explanations serve verification, not persuasion.** Give sources, counterfactuals (“would the conclusion change if X were different?”) and flagged uncertainty rather than a fluent “because… therefore…” Vasconcelos's test: does it make **checking** cheaper?

**4. Track over-reliance metrics.** At minimum: **acceptance rate of wrong suggestions** (the direct readout of automation bias), **override rate of correct suggestions** (the readout of algorithm aversion), and **time-to-override**. Make them the outcome metrics of your [[experiments-ab|Stage 16.4]] A/B tests — satisfaction alone rewards persuasion.

**5. Allocate tasks along the jagged frontier.** Measure three curves — user + AI, AI alone, user alone — and put the AI into the workflow only where the combination wins. Where the AI alone is better, replace “review” with sampling audits: a review that cannot be sustained only builds a moral crumple zone.

**6. Avoid anthropomorphic cues where the goal is accurate reliance.** They raise trust without raising accuracy; keep them out of diagnosis and decision tools.

**7. For internal use, treat the AI's output as advice from a confident junior colleague.** Apply the judge–advisor discount deliberately — set with the precision-weighting formula of part ②, not the default 25%; write down your own view before you ask (to kill the anchor); and keep the **decision journal** of [[overconfidence|Stage 8.4]], reviewing monthly which accept/override decisions turned out right. That journal is your personal reliability diagram.

**Worked example: a diagnostic assistant.** You are building a skin-lesion triage product. The AI is 85% accurate on your population; a general practitioner alone is 75%; errors are partly independent. Two behavioral parameters: \(d\) = the share of AI errors the doctor **notices and overrides**; \(f\) = the share of AI-correct cases the doctor **wrongly overrides**. (After an override the doctor's answer stands: wrong if the AI was right, right about 75% of the time if the AI was wrong.) \(\text{Team accuracy} = 0.85 \times (1 - f) + 0.15 \times d \times 0.75\).

- **Over-reliance** (persuasive explanations; \(d = 0.2\), \(f = 0.05\)): \(0.85 \times 0.95 + 0.15 \times 0.2 \times 0.75 = 0.8075 + 0.0225 =\) **83.0%** — below the AI alone at 85%. The human in the loop drags the system down — Bansal's result and the meta-analysis in one line.
- **Calibrated reliance** (\(d = 0.6\), \(f = 0.05\)): \(0.8075 + 0.15 \times 0.6 \times 0.75 = 0.8075 + 0.0675 =\) **87.5%** — above either alone.
- **The value of a forcing function.** If “diagnose first, then see the AI” lifts \(d\) from 0.2 to 0.5 (\(f\) unchanged), team accuracy \(= 0.8075 + 0.05625 =\) **86.4%**. Against the 83.0% baseline that is 3.4 points; at 10,000 cases a year, about 340 corrected triage decisions. The cost is roughly 20 extra seconds per case and a dip in satisfaction — those two numbers side by side are the feature's real price.
- **The ceiling.** Perfect detection (\(d = 1\), \(f = 0\)) gives \(0.85 + 0.1125 = 96.25\%\); the gap to 87.5% is the room that verification-friendly explanations can fill.

Every variable here — AI accuracy, human accuracy, \(d\), \(f\) — is measurable. A team that ships “human–AI collaboration” without measuring them is substituting trust for calibration. (This part discusses product and operating decisions as a thinking framework only; it is not investment or legal advice.)

### ⑥ Honest limits and the three lenses' verdict

The field's soft spots, stated plainly:

- **Most evidence comes from lab tasks and early deployments.** In real, long-horizon decisions with liability attached, effects may differ.
- **Effects drift with model quality and user experience.** “Explanations increase acceptance of errors” was measured on models around 70–80% accurate; as models improve and users practice, the optimal strength of a forcing function changes. Every result should carry a date.
- **“Trust” is measured in incompatible ways.** Self-reported trust, adoption rates, switching behavior — different studies measure different things, and a meta-analytic “combination effect” pools them.
- **The normative question has no answer yet.** How much **should** people rely on AI? That depends on who is accountable for errors and whether responsibility matches control — accountability structures that (as [[open-problems|Stage ∞.1]] lists among the open problems) have not been built. Until they are, “calibrated trust” is an individual optimum, not a social one.

The three lenses' verdict:

- **Game theory.** The AI is an advisor, and an advisor's advice is read in the light of its **incentives**. Its incentives are its training objectives — being rated helpful, giving no offense. [[mechanism-design-for-ai|Stage 19.2]]'s “alignment as principal–agent” lands on the user's side: ask what the model was trained to want, as you would ask about a consultant's fee structure.
- **Mechanism design.** Calibration displays and cognitive forcing functions are **the mechanisms that make cheap talk informative** — the first makes the confidence number verifiable, the second records the human's private judgment before the public signal arrives. They share the logic of incentive compatibility ([[revelation-principle|Stage 5.2]]): don't rely on the person or the model to behave; make the right behavior the path of least resistance.
- **Behavioral economics.** People will over- and under-rely in predictable ways — ordering, tone, explanation and anthropomorphic cues each push in a known direction. Design for the human you have, not the rational one; and remember [[replication-limits|Stage 9.5]]'s warning that a list of biases is not a theory. What you need is the reliability diagram of your own users.

## @analogy
You hire a new analyst, Sam — bright, fast, and speaking with complete certainty: “This market grows 40% next year, I'm sure of it.” For three months Sam is mostly right, so you check less and less and start forwarding the memos straight to the board — that is automation complacency. In month four Sam gets a key figure wrong, the board asks you, and you take the blame because your signature is on the memo — that is the moral crumple zone. Furious, you redo every calculation yourself for three months, though Sam is plainly better at them — that is algorithm aversion.

Then you change the routine. Before every meeting you write your own estimate on a card, and only then listen to Sam — so Sam's number cannot anchor yours. You require a confidence level next to every figure and check each quarter: of the things Sam called “90%,” how many were right? After three quarters you find that Sam's 90% is really about 70%, while Sam's 60% is really about 80% — tone and accuracy are decoupled, but once you know how, every statement becomes usable. You also notice that Sam almost never errs on financial models but is often confidently wrong about “why customers churn” — so you hand Sam the first and keep the second.

Finally you do the arithmetic. Under “whatever Sam says goes,” your joint accuracy was simply Sam's. Under “use Sam when right, catch most of it when wrong,” it is higher than either of you alone. You did not trust Sam more, or less — you calibrated your trust to Sam's accuracy. An AI assistant is Sam, except that it attends ten thousand meetings a day and never minds that you wrote your number down first.

## @misconceptions
- **“The more accurate the AI, the more users should trust it — so accuracy is the only metric that matters.”** — Accuracy sets how much users **should** trust; it does not set how much they **do**. An 85%-accurate model wrapped in persuasive explanations and a friendly avatar can have users following it into its 15% of errors, so the team performs below the model alone (Bansal 2021; the Vaccaro et al. 2024 meta-analysis). The thing to optimize is the gap between adoption and accuracy — calibration.
- **“Add explanations and users will be able to spot the AI's mistakes.”** — Only when the explanation makes **checking** cheaper (Vasconcelos 2023). A fluent rationale raises acceptance of all suggestions, wrong ones included. Explanations should give sources, counterfactuals and flagged uncertainty, not a more convincing story.
- **“People are naturally suspicious of algorithms (algorithm aversion), so the hard part of an AI product is building trust.”** — The evidence cuts both ways: on objective tasks laypeople are often **more** willing to take an algorithm's advice (Logg et al. 2019); aversion appears mainly after a witnessed error, on subjective tasks, and among experts. Many products' real problem is over-trust, not under-trust. The goal is calibrated trust, not maximal trust.
- **“Let the AI answer first and have a human review it — that's ‘human in the loop,’ so it's safe.”** — That ordering maximizes anchoring and complacency: a review conducted after seeing the answer is pulled toward the answer. If the human is truly needed only when the system fails and cannot stay vigilant for that, “human in the loop” becomes a moral crumple zone (Elish 2019) — absorbing blame rather than errors. What works is decide-then-see, sampling audits instead of ceremonial review, and liability matched to control.
- **“Human + AI always beats either alone — that's the whole point of collaboration.”** — The 2024 meta-analysis found that on average the combination scored **below** the stronger party, with gains concentrated in creative tasks and where the human alone was the stronger one; decision tasks commonly lost. Complementarity is earned through measurement and design (task allocation, forcing functions, calibration displays); it does not appear on its own.

## @quiz
1. An AI assistant's true accuracy on a class of cases is 70%, but it always displays 90% confidence. Under the definition of calibrated trust, roughly how much should a user adopt its answers on those cases?
   - [ ] 90% — as displayed
   - [ ] 100% — it is more accurate than most people
   - [x] 70% — its true accuracy
   - [ ] 0% — it is dishonest
   > Calibrated trust means adoption equals the system's **true** accuracy on this class of case, regardless of tone. Adopting at 90% is automation bias (the confidence heuristic hijacked); abandoning it is algorithm aversion. The right move is to translate its “90%” into “70%” — which is exactly what a reliability diagram is for.

2. Your cost estimates have an error standard deviation of 30; the AI's is 10; the errors are independent. Using precision weighting, the optimal weight on the AI's advice is about:
   - [x] 0.9
   - [ ] 0.25
   - [ ] 0.5
   - [ ] 0.75
   > \(w^{*} = \sigma^{2}_{\text{you}} \div (\sigma^{2}_{\text{you}} + \sigma^{2}_{\text{AI}}) = 900 \div (900 + 100) =\) **0.9**. The typical egocentric discount gives advice only 20–30% weight, which is very costly at this relative precision — the price of under-reliance, and you can compute it.

3. Bansal et al. (2021) found that attaching explanations to AI recommendations…
   - [ ] helped people spot the AI's errors, so the team beat the AI alone
   - [ ] made people trust the AI less, lowering adoption
   - [ ] had no effect at all
   - [x] raised adoption of all recommendations, wrong ones included, and the team did not beat the AI alone
   > Explanations worked as **persuasion**, not verification: acceptance of both correct and incorrect suggestions rose, and no complementarity emerged. Later work — Buçinca's cognitive forcing functions (2021) and Vasconcelos's “explanations help when they make verification cheap” (2023) — responds directly to this finding.

4. A diagnostic AI is 85% accurate, the doctor alone 75%, errors independent. The doctor catches and overrides AI errors at rate \(d = 0.2\) and wrongly overrides correct AI answers at rate \(f = 0.05\). \(\text{Team accuracy} = 0.85 \times (1 - f) + 0.15 \times d \times 0.75\) is about… and what does that show?
   - [ ] about 87.5% — the human–AI team beats either alone
   - [x] about 83% — below the AI alone; over-reliance makes the “human in the loop” a drag on the system
   - [ ] about 96% — close to the ceiling
   - [ ] about 75% — equal to the doctor alone
   > \(0.85 \times 0.95 + 0.15 \times 0.2 \times 0.75 = 0.8075 + 0.0225 \approx\) **83.0%** \(< 85\%\). When the human intercepts only a fifth of the AI's errors while occasionally overriding correct answers, the combination loses to the stronger party — matching the 2024 meta-analysis on average. Only at \(d = 0.6\) does the team reach 87.5%.

5. Which product design best follows the principle of designing for calibrated trust?
   - [ ] Give the assistant a name, an avatar and apology scripts to raise acceptance of its suggestions
   - [ ] Label every suggestion “AI-generated, please verify” and show no probabilities
   - [x] At high-stakes steps, require the user's own judgment before revealing the AI's answer, and track true accuracy by confidence bucket plus the acceptance rate of wrong suggestions
   - [ ] Remove all friction so accepting a suggestion takes one click, to maximize satisfaction
   > That combines a cognitive forcing function (kills the anchor, cuts over-reliance), calibration measurement (makes the confidence number mean something) and an over-reliance metric (acceptance of wrong suggestions). Anthropomorphism raises trust without raising accuracy; a blanket disclaimer carries no usable calibration information; removing friction maximizes automation bias.

## @further
- [Dietvorst, Simmons & Massey (2015), “Algorithm Aversion: People Erroneously Avoid Algorithms After Seeing Them Err”, JEP: General — the original algorithm-aversion experiments](https://doi.org/10.1037/xge0000033)
- [Bansal et al. (2021), “Does the Whole Exceed its Parts? The Effect of AI Explanations on Complementary Team Performance”, CHI — explanations raise acceptance of wrong advice](https://doi.org/10.1145/3411764.3445717)
- [Buçinca, Malaya & Gajos (2021), “To Trust or to Think: Cognitive Forcing Functions Can Reduce Overreliance on AI”, CSCW — the forcing-function designs](https://doi.org/10.1145/3449287)
- [Vaccaro, Almaatouq & Malone (2024), “When combinations of humans and AI are useful”, Nature Human Behaviour — the meta-analysis of human–AI teams](https://doi.org/10.1038/s41562-024-02024-1)
- [Parasuraman & Manzey (2010), “Complacency and Bias in Human Use of Automation: An Attentional Integration”, Human Factors — the human-factors foundation](https://doi.org/10.1177/0018720810376055)
