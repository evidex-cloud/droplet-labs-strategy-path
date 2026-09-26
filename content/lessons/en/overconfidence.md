---
id: overconfidence
prereqs: bounded-rationality
demo: calibration-trainer
---

# Overconfidence & the Planning Fallacy: Why Projects Always Run Late

## @hook
Ask a room “are you an above-average driver?” and nine hands in ten go up. Ask graduate students how long their thesis will take and they say 34 days; it takes 55, blowing through even their “worst case.” **Overconfidence is not one bias but three** — overestimating your own performance, overplacing yourself relative to others, and drawing your uncertainty too narrow — with different mechanisms, sometimes opposite directions, and different fixes. This lesson pulls them apart, shows why looking at your own project “from the inside” almost guarantees a late delivery, explains why founders and CEOs are both the worst offenders and selected precisely for it, and then hands you tools that compute: reference-class forecasting, pre-mortems, calibration training and staged commitments.

## @intuition
In 1981 the Swedish psychologist Ola Svenson asked American and Swedish students where they ranked among drivers their age. **Roughly 93%** of the Americans put themselves above the median; the Swedes were more modest at about 69%. By definition, at most half can be. The result has been replicated endlessly — ask people whether they beat the average at almost anything ordinary and most say yes.

A second family of experiments is more unsettling. Ask someone a question they cannot answer exactly — how long is the Nile? — and have them give a range they are 98% sure contains the truth. Of 100 such intervals, 98 should contain the answer; about 60 do. People **know they don't know and still draw the boundary of their ignorance too tight**.

The third piece you have probably lived. In 1994 Roger Buehler, Dale Griffin and Michael Ross asked psychology honours students when they would finish their thesis. Average prediction: 34 days. Worst case, “if everything went as badly as it possibly could”: 49 days. Actual: 55 days — **the worst case was beaten**. These students knew perfectly well that their past assignments had always run late. They just believed, every time, that this one was different.

The three look like a single flaw — “people are too sure of themselves.” After the heuristics list of [[bounded-rationality|Stage 8.1]] it is tempting to add overconfidence as one more entry. But in 2008 Don Moore and Paul Healy, in “The Trouble with Overconfidence,” showed it is really **three different things**:

- **Overestimation**: believing you performed better than you did — “I got about 85 on that test,” when you got 70.
- **Overplacement**: believing you are better than others — 93% of drivers above the median.
- **Overprecision**: being too sure your judgment is right — 98% intervals that contain the truth 60% of the time.

Why does the split matter? Because the three **can point in opposite directions**. On a hard task — naming African capitals — people typically overestimate their score yet underplace themselves (“I bombed it, everyone else probably did fine”). On an easy task it flips. Lumped together, they yield the empty conclusion that people are “sometimes overconfident, sometimes underconfident.” Kept apart, each has a clear mechanism, evidence and remedy. The most stubborn, present in essentially every study, is overprecision.

For founders, the point is not “be less confident.” **Entrepreneurship selects for overconfidence**: investors write bigger cheques to confident founders, and teams follow confident people. So the question is not whether to be confident but **where to spend confidence and where to spend calibration** — confidence for persuading and persisting, the outside view for scheduling and fundraising. That division carries through to [[entrepreneur-as-designer|Stage 13.5]] (the entrepreneur as game designer) and [[founder-strategy-ai|Stage 19.6]] (founder strategy in the AI era).

One more thread: overconfidence may not be entirely a mistake. Evolutionary game theory ([[evolutionary-games|Stage 3.5]]) says that when resources are contestable and conflict is cheap, overconfidence can be an evolutionarily stable strategy; signaling theory ([[signaling-lemons|Stage 4.2]]) says markets read confidence as evidence of ability. By the end you will see behavioral economics and game theory doing what the course promised: correcting and explaining each other.

**In this lesson we break it into six pieces:**

- **① Three kinds of overconfidence: why overestimation, overplacement and overprecision must be kept apart**
- **② The planning fallacy: how the inside view swallows the outside view, and reference-class forecasting**
- **③ Where overconfidence comes from and why it persists: motivation, selection, evolution and signaling**
- **④ What it costs in markets: overtrading, CEO acquisitions, excess entry and expert forecasts**
- **⑤ The founder's and investor's toolkit: calibration you can compute and commitments you can enforce**
- **⑥ Honest limits: task-dependent measurement, regression effects and the narrowness of training**

## @mechanics
### ① Three kinds of overconfidence: why overestimation, overplacement and overprecision must be kept apart

Write the three definitions in measurable form. Let your true performance be \(x\) and your estimate \(\hat{x}\); your true percentile \(r\) and your judgment \(\hat{r}\); your stated confidence \(c\) and your actual hit rate \(h\).

- **Overestimation**: \(\hat{x} - x > 0\). Measured by guessing your score after a test.
- **Overplacement**: \(\hat{r} - r > 0\). Measured by guessing your percentile.
- **Overprecision**: \(c - h > 0\) — intervals narrower than the frequency of the truth landing inside them justifies.

Moore and Healy's central observation is that **the first two are driven by one mechanism — limited information plus regression to the mean — in opposite directions**. On a hard task you hold only a vague belief about your own score and regress toward a prior (“I usually get about 70”), so you overestimate. You know even less about others, so you assume even more strongly that they are “average” — without adjusting for the fact that the average person also did badly. So you underplace. On an easy task everything flips. That is why “93% of drivers are above average” shows up for driving, an **easy, everyday task**, while for tightrope walking most people honestly rate themselves below average.

Overprecision is different. It appears on **essentially every task at every difficulty**, and it is the hardest to remove. The classic result is Alpert and Raiffa's (1982): asked for 98% confidence intervals, subjects' “surprise rate” — true values falling outside — should have been 2%. It was about 40%: 98% intervals contained the truth roughly 60% of the time. Hundreds of replications since put the hit rate of 90% intervals at 40%–60%.

How far off is that? If your 90% intervals really were 90% intervals, the chance of hitting 6 or fewer out of 10 is, by the binomial distribution: \(P(10) = 0.349\), \(P(9) = 0.387\), \(P(8) = 0.194\), \(P(7) = 0.057\), summing to 0.987 — so **6 or fewer happens about 1.3% of the time**. Yet 4 to 6 hits is the normal human result. Not bad luck; intervals drawn far too narrow.

What does a well-calibrated person look like? Stated confidence on the horizontal axis, actual hit rate on the vertical. Perfect calibration is the diagonal: say 70%, right 70% of the time. An overprecise person's curve lies below it: right 70% when saying 90%, right 80% when saying 100%.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Calibration curve: when you say “I'm p% sure,” how often are you right?</text><line x1="90" y1="260" x2="590" y2="260" stroke="var(--line)" stroke-width="1.5"/><line x1="90" y1="260" x2="90" y2="40" stroke="var(--line)" stroke-width="1.5"/><text x="90" y="278" text-anchor="middle" font-size="10.5" fill="var(--muted)">50%</text><text x="190" y="278" text-anchor="middle" font-size="10.5" fill="var(--muted)">60%</text><text x="290" y="278" text-anchor="middle" font-size="10.5" fill="var(--muted)">70%</text><text x="390" y="278" text-anchor="middle" font-size="10.5" fill="var(--muted)">80%</text><text x="490" y="278" text-anchor="middle" font-size="10.5" fill="var(--muted)">90%</text><text x="590" y="278" text-anchor="middle" font-size="10.5" fill="var(--muted)">100%</text><text x="340" y="294" text-anchor="middle" font-size="11" fill="var(--muted)">Stated confidence →</text><text x="82" y="264" text-anchor="end" font-size="10.5" fill="var(--muted)">50%</text><text x="82" y="154" text-anchor="end" font-size="10.5" fill="var(--muted)">75%</text><text x="82" y="44" text-anchor="end" font-size="10.5" fill="var(--muted)">100%</text><text x="40" y="150" text-anchor="middle" font-size="11" fill="var(--muted)" transform="rotate(-90 40 150)">Actual hit rate →</text><path d="M90 260 L590 40" stroke="var(--green)" stroke-width="1.5" stroke-dasharray="6 4"/><text x="560" y="36" text-anchor="end" font-size="10.5" fill="var(--green)">Perfect calibration (say p%, right p%)</text><polyline points="90,260 190,211.6 290,176.4 390,128 490,88.4 590,53.2" fill="none" stroke="var(--blue)" stroke-width="2"/><circle cx="290" cy="176.4" r="3.5" fill="var(--blue)"/><circle cx="490" cy="88.4" r="3.5" fill="var(--blue)"/><text x="230" y="150" text-anchor="middle" font-size="10.5" fill="var(--blue)">Weather forecasters (Murphy–Winkler 1977)</text><polyline points="90,251.2 190,229.2 290,207.2 390,180.8 490,154.4 590,119.2" fill="none" stroke="var(--orange)" stroke-width="2.5"/><circle cx="290" cy="207.2" r="4" fill="var(--orange)"/><circle cx="490" cy="154.4" r="4" fill="var(--orange)"/><circle cx="590" cy="119.2" r="4" fill="var(--orange)"/><text x="470" y="200" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--orange-ink)">Typical subject: says 90%, right 74%</text><text x="470" y="214" text-anchor="middle" font-size="10.5" fill="var(--orange-ink)">says 100%, right 82%</text><path d="M120 230 L120 250" stroke="var(--muted)" stroke-width="1"/><text x="128" y="243" text-anchor="start" font-size="10" fill="var(--muted)">below the diagonal = overprecision</text></svg><figcaption>A calibration curve. The dashed green line is perfect calibration; the blue line is the U.S. weather forecasters studied by Murphy and Winkler in 1977, hugging the diagonal; the teal line is the typical laboratory subject of the past four decades — right about 74% of the time when claiming 90%, about 82% when claiming certainty. The vertical gap to the diagonal is the size of the overprecision. Numbers are illustrative magnitudes drawn from many calibration studies.</figcaption></figure>

Why are weather forecasters the exception? Not because they are cleverer, but because of three conditions: **they forecast every day, learn the next day whether they were right, and are forced to use numbers**. High frequency, fast feedback, scoreable — the three conditions [[experiments-ab|Stage 16.4]] will insist on for experiments. Almost no business decision satisfies even one: made yearly, resolved years later, never scored.

### ② The planning fallacy: how the inside view swallows the outside view, and reference-class forecasting

In 1979, in “Intuitive Prediction,” Kahneman and Tversky named one specific form of overprecision the **planning fallacy**: systematically underestimating the time, cost and risk of a task while overestimating its benefits. It is not ordinary optimism. Its signature is that **people know similar projects have always run late and still believe theirs will not**.

In Buehler, Griffin and Ross's thesis study only about 30% finished within their own predicted time. They also tried a fix — a second group recalled how late their past projects had run before predicting. It barely helped. **Remembering the past is not enough; you have to use the past's distribution directly.**

Kahneman frames the mechanism as a contest between two views:

- **The inside view**: look at the details of this project — who we have, what needs doing, how many steps, how long each — and add up the steps. This generates a single “if everything goes to plan” scenario, and any single scenario has far fewer branches than reality.
- **The outside view**: stop looking at this project and ask “how long do projects like this usually take?” Treat yours as one more draw from a **reference class**.

Why does the inside view almost inevitably underestimate? Because finishing requires many things to go right **simultaneously**. Suppose a project has 10 stages, each with a 90% chance of finishing on time — sounds solid. The chance that all ten do is 0.9 to the tenth power \(\approx 0.35\). Even if every stage estimate is correct, **the whole project is on time only one third of the time**. But reasoning from the inside, the scenario in your head is “each stage is 90%,” and the feeling it produces is “we're 90% on time.”

Kahneman fell into this himself. In the 1970s he led a team writing a decision-making curriculum for Israeli high schools. After a year he asked each member how long the rest would take: 1.5 to 2.5 years. Then he asked Seymour Fox, the team's curriculum expert: “how long have teams like ours typically taken?” **Roughly 40% never finished; those that did took 7 to 10 years** — and this team was, if anything, below average. Nobody quit. The curriculum took eight years, and by then nobody wanted it.

The large-scale evidence is Bent Flyvbjerg's. From 2002 he and co-authors studied several hundred large transport projects across 20 countries and 70 years: **roughly nine in ten came in over budget**; rail overran by about 45% on average, bridges and tunnels about 34%, roads about 20% — and the rate **had not improved over seven decades** of better forecasting technology: a problem of incentives and cognition, not technique. The Sydney Opera House is the extreme case: budgeted in 1957 at about A$7 million for 1963, it opened in 1973 at about A$102 million, roughly fourteen-fold over (approximate).

**Reference-class forecasting** is Flyvbjerg's engineering of the outside view, now part of official guidance such as the U.K. Treasury's. Three steps:

1. Pick a **reference class**: completed projects similar enough to yours and numerous enough to form a distribution (say 20–50 comparable rail projects).
2. Get the class's **distribution of outcomes** — not the mean, the whole distribution: e.g. actual cost over budget, median 1.4, 80th percentile 1.9, maximum 3.5.
3. Place your project in that distribution, then adjust **modestly** for its specifics. Modestly: “our team is better” is the argument Seymour Fox already priced for you.

Run it for a startup. Your team says a new feature ships in 12 weeks. The ratio of actual to planned time for the company's last ten comparable features: 1.0, 1.2, 1.3, 1.4, 1.5, 1.7, 1.9, 2.2, 2.6, 3.5. Median about 1.6; eighth value (80th percentile) 2.2. So: **the inside view says 12 weeks; the outside view says a median of 19 weeks, and 26 weeks to be 80% sure**. And that 3.5 — 42 weeks — is not an outlier; it happens at your company once in every ten projects. The demo's second tab is this calculator.

### ③ Where overconfidence comes from and why it persists: motivation, selection, evolution and signaling

If overconfidence is costly, why have evolution and markets not weeded it out? Four complementary answers: two from psychology and statistics, two from game theory.

**Answer one: motivated reasoning.** Believing you are good feels good and has real functions — persistence, resilience. Self-serving attribution credits success to skill and failure to luck, so your own evidence gets filtered. The most common explanation, but it cannot explain overprecision: a narrower interval makes nobody feel better.

**Answer two: selection and survivorship.** Camerer and Lovallo's 1999 “Overconfidence and Excess Entry” experiment: \(N\) subjects decide whether to “enter” a market with capacity \(c\) (say 4 slots). Entrants are ranked; the top \(c\) earn money, the rest lose. When rank was assigned **randomly**, entry was about right. When rank depended on **skill** (a short quiz), entry was excessive and entrants' total profit negative. Everyone was optimistic in a **relative** sense: not “the market is big” but “others may lose, but I'll rank top four” — **reference-group neglect**: entrants forgot that everyone else had self-selected into the room on the same signal.

The arithmetic: 4 winners, a winner earns 50, a loser loses 20. With 8 entrants, total profit \(= 4 \times 50 - 4 \times 20 = 120\), or 15 each. With 12, \(200 - 160 = 40\), or 3.3 each. With 14, zero; in the skill condition entry regularly pushed it negative. **Everyone's “I'm in the top four,” summed, equals a collective loss** — reminiscent of the prisoner's dilemma of [[prisoners-dilemma|Stage 2.1]], and structurally the excess entry of [[collusion-cartels|Stages 3.4]] and 11.2.

Field data agree. Cooper, Woo and Dunkelberg surveyed about 3,000 American entrepreneurs in 1988: **81% put their venture's odds of success at 70% or better, and 33% said 100%** — while roughly half of new U.S. businesses disappear within five years (approximate). Selection is at work: people who are not overconfident do not found companies, so founders are pre-filtered for it — the “filtered sample” problem [[replication-limits|Stage 9.5]] revisits.

**Answer three: evolution — overconfidence can be an equilibrium.** In 2011 Dominic Johnson and James Fowler published a model in Nature: two individuals compete for a resource worth \(r\); conflict costs \(c\); each has a possibly biased estimate of its own strength. They showed that **as long as \(r\) is large enough relative to \(c\) — the prize is attractive and fighting not too expensive — overconfidence is an evolutionarily stable strategy**. Among overconfident types, an honest self-assessor does worse, conceding resources it could have won. This is the ESS logic of [[evolutionary-games|Stage 3.5]]: nobody needs to be rational; overconfident types simply leave more descendants. It also explains why overconfidence is most rampant in high-reward, low-penalty arenas — venture-backed startups, academic stardom, politics.

**Answer four: confidence is a signal.** [[signaling-lemons|Stage 4.2]] taught that when ability cannot be observed, markets read proxies. Confidence is a cheap but effective one — able people are often also confident, so observers infer ability from confidence. A loop forms: **confident founders raise more, hire more easily, and therefore really do succeed more often**, reinforcing the inference. Rational for the individual; for the system, it manufactures entry that should never have happened.

**Steelman: some “overconfidence” is rational ambition.** Startup payoffs are **convex**: most outcomes are zero, a few are a hundredfold. A venture with a 5% chance of being worth 100 and 95% of being worth 0 has expected value 5. Someone who looks at the median (0) will not do it; someone who looks at expected value will — and from outside looks like they “overestimated the odds,” when they simply priced an option correctly. Likewise, a founder who says “we will win” need not believe 100%; she may rationally know that **saying it raises the probability** through hiring, funding and morale. So ask: is this person miscomputing a probability, or correctly betting on a convex payoff? The remedies differ — calibration for the first, risk management for the second, such as the equity structures of [[startup-equity|Stage 10.5]] that spread the downside.

### ④ What it costs in markets: overtrading, CEO acquisitions, excess entry and expert forecasts

**Overtrading.** In 2000 Brad Barber and Terrance Odean analysed the 1991–1996 records of 66,000 households at a discount broker: the most active fifth turned over more than 250% of their portfolios a year and earned about 11.4% after costs against a market return of about 17.9% — **the more you trade, the more you lose**. Their 2001 “Boys Will Be Boys” found men traded about 45% more than women and earned roughly one percentage point less per year (approximate). The driver is **overprecision**: not “I'm better than other investors” but “I'm sure about this stock,” which makes the commission feel worth paying.

**CEO acquisitions.** Ulrike Malmendier and Geoffrey Tate proposed an ingenious measure in 2005: a CEO who holds deep-in-the-money options on his own company long past the point where diversification says to exercise is revealing more optimism than the market has. In 2008 they found such “overconfident” CEOs about 65% more likely to make an acquisition, especially **diversifying** ones (the kind most likely to destroy value), with a markedly worse market reaction (roughly −90 basis points versus about −12; approximate). This is Richard Roll's 1986 **hubris hypothesis**: acquirers overpay because they believe they see value others missed — when, mostly, they are simply the highest bidder in the winner's curse of [[winners-curse|Stage 6.2]].

**Excess entry and price wars.** Camerer and Lovallo's result plays out in every technology wave, when dozens of companies each believe they will be among the two or three survivors — group buying, bike sharing, language models. [[collusion-cartels|Stages 3.4]] and 11.2 analyse the resulting price wars; this lesson explains why so many jump in knowing the structure.

**Expert forecasts.** In 2005 Philip Tetlock published a twenty-year study of 284 experts and some 28,000 political and economic predictions. The experts did only slightly better than simple extrapolation and chance, and **the more famous and more often on television, the worse the calibration**: events they called impossible happened about 15% of the time; events they called certain failed about 25% of the time. But a minority were superbly calibrated. In Superforecasting (2015), Tetlock and Dan Gardner described what these “superforecasters” of the Good Judgment Project do differently, all of it trainable:

- **Granular probabilities**: say 63%, not “likely”; distinguish 60% from 65%.
- **Outside view first, then inside**: start from the reference class's base rate, then adjust.
- **Small, frequent updates**: move the number when news arrives; don't wait for certainty.
- **Keep score**: Brier scores (see ⑤), so overprecision has a price.
- **Teams that argue**: groups beat individuals, provided someone is assigned to disagree.

Notably, few superforecasters were domain experts: calibration is a trainable skill of its own.

### ⑤ The founder's and investor's toolkit: calibration you can compute and commitments you can enforce

Now turn the findings into operations, with numbers. Everything here is a thinking framework, not investment advice.

**Tool one: reference-class scheduling.** From ②: inside view 12 weeks, reference-class median \(\times 1.6 = 19\) weeks, 80th percentile \(\times 2.2 = 26\) weeks. The rule: **commit externally at the 80th percentile, sprint internally at the median, and never use the raw inside-view number for anything**. Lacking ten projects of your own, borrow the industry's: software projects overrun by a median factor of about 1.3–1.5, construction costs about 1.2–1.5, theses about 1.6 (Buehler et al.) — illustrative magnitudes. The demo lets you switch reference class and watch the distribution move.

**Tool two: an interval-widening rule of thumb.** For genuinely novel work, multiply your “worst case” by 1.5 to 2 and treat that as your real 80%–90% upper bound. Crude, but your worst case is usually your median — Buehler's “worst case 49 days” against “actual 55.”

**Tool three: the pre-mortem.** Gary Klein's 2007 method: before the project starts, announce “imagine it is one year from now and this project has failed completely — take two minutes and write down why.” Mitchell, Russo and Pennington found in 1989 that this “prospective hindsight” raised the number of reasons generated by about 30% and made them more specific. Its game-theoretic function is to **turn dissent from a social cost into an assigned task**: in a room with a confident CEO nobody wants to be the one saying “this will fail”; the pre-mortem makes everyone say it.

**Tool four: a decision journal and Brier scores.** For every important decision, write down the prediction, probability, reasoning and date; score it when it resolves. Brier score \(= (\text{forecast probability} - \text{outcome})^{2}\), outcomes coded 1 or 0. You said 80% and it worked: \((0.8 - 1)^{2} = 0.04\). It didn't: \((0.8 - 0)^{2} = 0.64\). Always saying 50% scores 0.25 every time. [[revelation-principle|Stage 5.2]] shows such **proper scoring rules** are incentive compatible: reporting your true belief is optimal, and claiming more certainty than you have strictly lowers your expected score. That is why “write down a probability” works where “be more careful” does not: the first changes the payoff structure, the second is moral exhortation.

**Tool five: a red team.** Give someone not on the project the job of refuting the schedule with reference-class data — [[behavioral-mechanism-design|Stage 13.2]]'s behavioral mechanism design in miniature: don't expect people to become rational; give the outside view a seat and authority.

**Tool six: staged commitments.** The strongest mechanism against overconfidence, because it asks nobody to change beliefs. Venture capital's round-by-round funding with milestones ([[moral-hazard|Stage 4.5]] on moral hazard, [[startup-equity|Stage 10.5]] on equity design) amounts to: **“You say you'll hit $1M ARR in 12 months? Fine — here is 12 months of money, and the next tranche when you get there.”** The founder can be as confident as she likes; the loss if it does not pay off is capped. The same works on yourself: cut a 26-week project into four six-week stages and at the end of each **re-forecast from the reference class** — rather than pressing on because “we've already put so much in” (the sunk-cost fallacy of [[framing-mental-accounting|Stage 8.3]]).

**Tool seven: knowing when overconfidence is right.** Persuading investors, recruiting early employees, persisting through a trough — here the payoff depends on whether others believe you. A simple rule: **the external narrative may be confident; the internal schedule must be calibrated. Where you spend other people's money, calibrate; where you spend your own time, a little overconfidence is allowed.**

**A note for the AI era.** Whether large language models' stated probabilities are calibrated is a live research question, varying a great deal with model, task and prompting — no figures are offered here. Two points are structural. First, when a model says “I'm 90% sure,” the relationship between its wording and its accuracy must be measured like a human calibration curve, not assumed. Second, and more dangerous: [[human-ai-behavior|Stage 19.4]] covers **automation bias**, accepting a machine's output without checking. An overprecise human plus a confidently worded model produce two overprecisions that **multiply** rather than cancel. Replacing reference-class data with an AI-generated schedule inverts everything in this lesson; conversely, AI used to retrieve the reference class rather than to generate one more inside-view scenario may be the best outside-view tool ever built ([[ai-debias-hypernudge|Stage 19.5]]).

### ⑥ Honest limits: task-dependent measurement, regression effects and the narrowness of training

So far overconfidence has looked like an iron law. Now the honest caveats, in the spirit [[replication-limits|Stage 9.5]] brings to the replication crisis.

**First, the measurement method can manufacture “overconfidence.”** In 1994 Ido Erev, Thomas Wallsten and David Budescu showed that if judgments contain random noise, **grouping by stated confidence shows overconfidence, while grouping by actual accuracy shows underconfidence** — the same data, opposite conclusions. This is pure **regression to the mean**: the highest-confidence group necessarily includes some who said it by noise, so its accuracy falls short of the claim. The gap below the diagonal is therefore partly real overprecision and partly artefact, in proportions that depend on task and noise.

**Second, the hard–easy effect means there is no universal overconfidence coefficient.** When a study says “people are overconfident,” ask “on what task, measured how?” Transplanting an estimate across domains is itself overprecision.

**Third, some classic effects are smaller than first reported.** The “93% of drivers” comes from a sample of about 160; the “81% of entrepreneurs” is a 1988 survey whose wording matters. Larger replications mostly support the direction with varying magnitudes. The planning fallacy replicates robustly in the lab, but Flyvbjerg's megaproject data mix cognitive bias with **strategic underreporting** — lowballing budgets to get projects approved. That is cheap talk ([[cheap-talk|Stage 4.4]]) and rent-seeking ([[rent-seeking|Stage 12.4]]), not psychology, and the data cannot separate them.

**Fourth, calibration training transfers poorly.** Weather forecasters are superb on weather and ordinary on everything else. A few rounds of practice can raise the hit rate of 90% intervals on similar questions from about 50% to above 80%, but the gain largely evaporates on a different question type. “Becoming a calibrated person” is unrealistic; the realistic goal is **a feedback loop for each class of decision you make repeatedly**.

Finally, back to the spine. Overconfidence is one of behavioral economics' most persuasive “systematic deviations,” but ③ showed game theory has as much to say: it may be an evolutionary equilibrium, the outcome of a signaling game, a rational bet on a convex payoff. The lenses do not conflict. **Behavioral economics tells you how far an individual's judgment is off; game theory tells you why the deviation is stable in a population.** The strategy designer accepts both and builds a mechanism that harnesses confidence while keeping honest accounts of it — staged commitment is exactly that. Next ([[present-bias|Stage 8.5]]): a different “I know, but I can't” — present bias and hyperbolic discounting.

## @analogy
Picture someone who drives the same route to work every day. Ask how long it takes and he says “25 minutes.” That is his inside view: out the door, onto the highway, off at the exit, park — each step known, adding up to 25. But pull his last 100 days of arrival times: median 31 minutes, 20 days over 40, three days over an hour (one accident, two storms). He knows all of that happened. It is just that every morning, the scenario in his head is “today is normal.”

Now he is driving to the airport, and being late costs a few thousand dollars. Watch him switch to the outside view instantly — “leave an hour and a half, in case of traffic.” **Same person, same road, two forecasts.** The only difference is a mechanism that makes him pay for being wrong.

Every tool in this lesson attaches the airport's penalty to ordinary decisions. Reference-class forecasting spreads the 100 days of records on the table. The pre-mortem asks “if I'm late today, what will have caused it?” The Brier score grades his “25 minutes” every day. Staged commitment says “drive to the on-ramp first, then re-estimate.” And when he needs to convince a friend that “my route is definitely faster” — that moment of confidence, perhaps, he should keep.

## @misconceptions
- **“Overconfidence means thinking you're better than other people.”** — That is only one of three (overplacement). Overestimation (thinking you did better than you did) and overprecision (drawing your uncertainty too narrow) have different mechanisms and can even run opposite to overplacement: on hard tasks people overestimate themselves yet underplace themselves. The most stubborn and costly of the three is overprecision — the one behind the planning fallacy and overtrading.
- **“Just remember how late your past projects ran and you'll correct the planning fallacy.”** — Buehler and colleagues tried exactly that in 1994: subjects who recalled their past delays before predicting improved hardly at all. People attribute each past delay to “that time's special reason” and go on believing this time is different. What works is taking the reference class's **whole distribution** as the forecast and adjusting modestly — not recalling the past and then re-running the inside view.
- **“Overconfidence is an irrational error, so a rational person should eliminate it.”** — Steelman first: Johnson and Fowler (2011) showed overconfidence is an evolutionarily stable strategy when resources are contestable and conflict is cheap; the signaling logic of [[signaling-lemons|Stage 4.2]] shows confidence genuinely pays in markets; and against a convex payoff (mostly zero, occasionally a hundredfold) what looks like an inflated probability is often correct option pricing. The right posture is not to eliminate confidence but to **keep the external narrative confident and the internal schedule calibrated**.
- **“Experts are calibrated within their own field.”** — Tetlock tracked 284 experts for twenty years: as a group they barely beat simple extrapolation, and the more famous the expert, the worse the calibration. Calibration is a skill separate from domain knowledge that needs high frequency, fast feedback and scoring — weather forecasters have all three, which is why they are calibrated; most experts, CEOs and founders have none.
- **“One calibration exercise and I'm a calibrated person.”** — Training works only on the question type trained, and transfers weakly. Weather forecasters are as overprecise as anyone on non-weather questions. The realistic goal is a feedback loop and a record for each of the few decision types you make **repeatedly** — scheduling, hiring, sales forecasts — not a general-purpose humility.

## @quiz
1. After a very hard knowledge test, a student estimates she scored 60 (she actually scored 45) and guesses she is in the bottom 30% of the class (she is actually in the top 40%). In Moore and Healy's taxonomy, what has she shown?
   - [ ] Overestimation and overplacement
   - [x] Overestimation and underplacement
   - [ ] Underestimation and overplacement
   - [ ] Overprecision
   > \(60 > 45\) is **overestimation**; believing she is in the bottom 30% when she is in the top 40% is **underplacement**. This is exactly the “hard-task pattern” Moore and Healy (2008) identified: limited information about her own score regresses toward a prior and produces overestimation, while even less information about others — assumed to be “average,” though the average was also poor on a hard test — produces underplacement. The two can run in opposite directions, which is why they must be kept apart.

2. A project has 10 stages, each with an independent 90% chance of finishing on time. Roughly what is the probability the whole project finishes on time, and what does this reveal about the inside view?
   - [ ] About 90%; the inside view is basically accurate
   - [ ] About 65%; the inside view is mildly optimistic
   - [x] About 35%; the inside view mistakes “each stage is likely” for “the whole is likely”
   - [ ] About 10%; the inside view is useless
   > 0.9 to the tenth power \(\approx\) **0.35**. Reasoning stage by stage from the inside, the scenario in your head is “each stage is 90%,” which feels like “we'll probably be on time”; but being on time requires every stage to succeed at once, and multiplying leaves one third. This is the arithmetic core of the planning fallacy, and why a reference class's overall distribution beats adding up stages.

3. Your team estimates a feature will ship in 12 weeks. The company's last ten comparable projects had actual-to-planned ratios of 1.0, 1.2, 1.3, 1.4, 1.5, 1.7, 1.9, 2.2, 2.6 and 3.5. Using reference-class forecasting, what delivery date should you commit to externally (about 80% confidence)?
   - [x] About 26 weeks
   - [ ] About 19 weeks
   - [ ] About 12 weeks
   - [ ] About 42 weeks
   > The 80th percentile is the eighth sorted value, 2.2, and \(12 \times 2.2 \approx\) **26 weeks**. 19 weeks (\(\times 1.6\)) is the median, suitable for an internal sprint target; 12 weeks is the raw inside-view number and should never be a commitment; 42 weeks (\(\times 3.5\)) is the distribution's maximum — a once-in-ten-projects risk to know about, but not the 80% line.

4. Barber and Odean (2001) found that men traded about 45% more than women and earned roughly one percentage point less per year. Which kind of overconfidence is chiefly at work?
   - [ ] Overplacement: men believe they are better investors than women
   - [ ] Overestimation: men overestimate their past returns
   - [x] Overprecision: being too sure about a particular stock, so the commission feels worth paying
   - [ ] The planning fallacy: underestimating how long trades take
   > Overtrading is driven by **overprecision** — not “I'm better than others” but “I'm sure about this stock.” The surer the judgment, the more the trading cost seems justified. That is also why calibration training (widen your intervals) aims at the problem more directly than the advice “be less arrogant.”

5. Which of the following **changes the payoff structure**, in the game-theoretic sense, so that an overconfident founder need not change her beliefs for investors to avoid bearing the entire downside?
   - [ ] Asking the founder to “be a bit more humble” in the pitch
   - [ ] Having the founder recall how late her past projects ran
   - [ ] Putting the founder through a calibration exercise
   - [x] Funding in tranches tied to milestones: the next cheque only when the target is hit
   > **Staged commitment** asks no one to change beliefs: the founder can be fully confident, and the loss if the confidence fails is capped. This is the core logic of round-by-round venture funding in [[moral-hazard|Stage 4.5]] (moral hazard) and [[startup-equity|Stage 10.5]] (equity design). The other three are, respectively, moral exhortation, the recall method Buehler et al. showed to be ineffective, and training that transfers poorly — none of them alters the game's payoffs.

## @further
- [Moore & Healy (2008), “The Trouble with Overconfidence,” Psychological Review — the three-way taxonomy and the hard–easy effect](https://doi.org/10.1037/0033-295X.115.2.502)
- [Buehler, Griffin & Ross (1994), “Exploring the ‘Planning Fallacy’,” Journal of Personality and Social Psychology — the thesis-completion experiments](https://doi.org/10.1037/0022-3514.67.3.366)
- [Flyvbjerg, Holm & Buhl (2002), “Underestimating Costs in Public Works Projects: Error or Lie?,” Journal of the American Planning Association — megaproject overruns and reference-class forecasting](https://doi.org/10.1080/01944360208976273)
- [Camerer & Lovallo (1999), “Overconfidence and Excess Entry: An Experimental Approach,” American Economic Review — excess entry and reference-group neglect](https://www.aeaweb.org/articles?id=10.1257/aer.89.1.306)
- [Barber & Odean (2001), “Boys Will Be Boys: Gender, Overconfidence, and Common Stock Investment,” Quarterly Journal of Economics — the overtrading evidence](https://doi.org/10.1162/003355301556400)
