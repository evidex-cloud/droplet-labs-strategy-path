---
id: replication-limits
prereqs: nudges, bounded-rationality
demo: replication-simulator
---

# The Replication Crisis & Ecological Rationality: The Limits of Behavioral Economics

## @hook
In 2015, 270 researchers re-ran 100 of psychology's best-known experiments. In the originals, 97% of results were statistically significant; in the replications, roughly 36%. Behavioral economics stands on experiments like these — so which of them actually held, and which were hallucinations grown out of statistical noise? This lesson is not a demolition of [[bounded-rationality|Stages 8]] and 9. It is a **structural inspection**: one piece of Bayesian arithmetic that explains why most published findings can be false without anyone cheating, Gigerenzer's ecological rationality to show where the word “bias” itself breaks down, and an honest inventory for founders — **which behavioral insights are levers, and which are only hypotheses**.

## @intuition
Start with the story that made an entire field sweat.

In 2011 three behavioral scientists — Joseph Simmons, Leif Nelson and Uri Simonsohn — published a paper in Psychological Science titled “False-Positive Psychology.” They did something mischievous: using only “legitimate” methods, on real participants, they demonstrated that **listening to the Beatles' When I'm Sixty-Four makes people a year and a half younger** (\(p < .05\)). The recipe was simple. Measure a few outcome variables; if the result isn't there yet, collect ten more participants; try a couple of covariates; report only the version that worked. Used together, those four moves give a nonexistent effect roughly a 61% chance of becoming a “significant finding.” They named the practice **researcher degrees of freedom**; everyone else came to call it p-hacking.

Four years later the Open Science Collaboration redid 100 studies from three top psychology journals of 2008, one by one. The result, published in Science: 97% of the originals reported a significant effect; about 36% of the replications did, and effect sizes shrank by roughly half. In 2016 Colin Camerer and colleagues performed the same surgery on experimental economics — 18 papers from the American Economic Review and the Quarterly Journal of Economics — and about 61% replicated: far better than psychology, far short of 100%. In 2018 the same team took 21 social-science papers from Science and Nature: about 62% replicated, and even the survivors showed roughly half their original effect size.

This is the **replication crisis**, and it matters directly to this course. Every “bias” in [[bounded-rationality|Stages 8]] and 9 rests on a pile of experiments. If a third to a half of those experiments don't hold, are we teaching human nature, or noise?

The good news first: **the core of behavioral economics did not collapse.** Anchoring was among the most robust effects in the Many Labs projects; the Asian-disease framing effect, most forms of loss aversion, default effects, and present bias over consumption all held up repeatedly. What fell were mostly stories from the fringe of social psychology in which one small stimulus rewires a whole person: social priming (reading words about old age makes you walk more slowly), ego depletion (willpower is a muscle that runs out — a 2016 replication across 23 labs found an effect of roughly zero), power posing (two minutes with hands on hips changes your hormones), the “Macbeth effect” (thinking about immorality makes you want to wash), and more than a dozen retracted papers from Brian Wansink's food lab at Cornell. Behavioral economics' own soft spot is **shrinkage**: as [[nudges|Stage 9.4]] noted, nudges in academic journals average an effect of about 8 percentage points; the same kinds of nudges run by government nudge units on real populations average about 1.4.

So what does this lesson do? Three things. First, **understand the mechanism**: why an honest scientific system manufactures false positives systematically — not a story about morals but a piece of Bayesian arithmetic plus a publication game, and you will recognize it as the same structure as the winner's curse of [[winners-curse|Stage 6.2]]. Second, **learn to read a study**: preregistration, sample size, effect size, replication status — a five-minute checklist that stops “one weird trick lifted conversion 30%” from walking off with your budget. Third, **hear the strongest critic**: Gerd Gigerenzer's ecological rationality argues that many “biases” are the result of measuring with the wrong ruler, and that a simple rule often beats a complex model in the real world — an argument with mathematics behind it (the bias–variance trade-off) and evidence (1/N portfolios beating optimized ones).

We end where the course stands: behavioral economics is indispensable and fallible. **Because it is fallible, it needs game theory's structure and mechanism design's discipline** ([[behavioral-mechanism-design|Stage 13.2]]) — behavioral insights treated as hypotheses to test, not laws to believe.

**In this lesson we break it into six pieces:**

- **① What happened: three mass replications, what held and what fell**
- **② Why: p-hacking, the file drawer and one piece of Bayesian arithmetic**
- **③ The repairs and how to read a study: preregistration, p-curves, prediction markets and a founder's five-minute checklist**
- **④ Ecological rationality: Gigerenzer's reply — “bias” needs a ruler, and the ruler can be wrong**
- **⑤ What survives for the practitioner: an honest inventory and how to spot behavioral snake oil**
- **⑥ The AI-era twist: models trained on false positives, and cheaper replication**

## @mechanics
### ① What happened: three mass replications, what held and what fell

Put the three systematic replications in one table before we name names:

<table class="pm"><tr><th>Project</th><th>Target</th><th>Replication rate (approx.)</th><th>Effect sizes</th></tr><tr><th>OSC 2015, Science</th><td>100 psychology studies</td><td>36% (originals: 97%)</td><td>about half of original</td></tr><tr><th>Camerer et al. 2016, Science</th><td>18 experimental-economics papers</td><td class="hl">61%</td><td>about two-thirds of original</td></tr><tr><th>Camerer et al. 2018, Nature Human Behaviour</th><td>21 social-science papers in Science / Nature</td><td>62%</td><td>about half of original</td></tr></table>

“Replicated” meant: re-run the original protocol with a much larger sample (typically several times the original) and find a significant effect in the same direction. Two things are common to all three numbers. **Replication rates are far below what people expect.** And **even when an effect replicates, it shrinks by about half.** The second point is the more important one — it says the problem is not merely that some findings are false, but that all findings are systematically inflated. We compute why in ②.

Economics did better than psychology, and the usual explanations are institutional: experimental economists pay real money, do not deceive subjects, run larger samples by convention, and their journals demanded public data and code earlier. This is not moral superiority; it is **rules** — and notice that every repair in ③ is also a rule.

What held? The Many Labs projects (Klein et al. 2014, 2018) re-ran classic effects across dozens of labs and thousands of participants. The picture is clear:

- **Anchoring**: among the most robust. Show people a random number before they estimate something and the estimate drifts toward it — replicated in nearly all of 36 samples.
- **Framing**: the Asian-disease problem (“200 people will be saved” versus “400 people will die”) replicated solidly.
- **Loss aversion**: most forms held, but **the magnitude is contested** — the 2.25 coefficient of [[prospect-theory|Stage 8.2]] shrinks noticeably for small stakes and experienced subjects, and the endowment effect weakens among professional traders.
- **Defaults**: organ donation, pension enrollment — real and large, though this looks more like an institutional fact than a psychological constant.
- **Present bias**: robust for consumption, effort and snacks; less robust for pure money (“100 today or 110 tomorrow”), where people are more time-consistent than they are about effort.

What fell or shrank?

- **Social priming** (Bargh et al. 1996, “elderly words make you walk slower”): several rigorous replications found nothing.
- **Ego depletion** (Baumeister's “willpower is a muscle”): Hagger et al. 2016, a registered replication across 23 labs, pooled effect roughly zero.
- **Power posing** (Carney, Cuddy & Yap 2010): hormonal effects failed to replicate; the first author publicly stated in 2016 that she no longer believed the effect was real.
- **The Macbeth effect** (Zhong & Liljenquist 2006), parts of the **scarcity-and-cognitive-bandwidth** results (some of Mani et al. 2013 vanished in larger samples), and Wansink's food-environment studies (retracted).
- **Shrinking nudges**: DellaVigna and Linos 2022 compared 126 randomized trials by two government nudge units (about 23 million people) with the academic literature: average effect about 1.4 percentage points versus about 8.7 — most of the gap attributable to publication bias and topic selection.

Where is the pattern? What fell was almost always **“a tiny, indirect stimulus produces a large, stable change in behavior through an invisible psychological channel.”** What held was almost always **“a structural feature of the decision situation itself — reference point, default, time distance, information format — directly changes the choice.”** Remember that line; ⑤ turns it into a checklist.

### ② Why: p-hacking, the file drawer and one piece of Bayesian arithmetic

Steelman the old system first: it had no villains. A researcher proposes a hypothesis, collects data, tests it, writes up the significant results; a journal selects the interesting ones. Every step is reasonable. The trouble is that these reasonable steps **chain into a filter**, and a filter can sieve noise into signal. Four components:

**Component one: researcher degrees of freedom.** Simmons, Nelson and Simonsohn 2011: a little flexibility in when to stop collecting data, which outcome to report, whether to add a covariate, which outliers to drop — each innocuous alone — jointly pushes the false-positive rate from 5% to roughly 61%. Nobody fabricates anything; they simply walk the one path through a forest of options that happens to end in significance.

**Component two: the file drawer.** Rosenthal 1979: non-significant results go in the drawer, significant ones go in the journal. If twenty labs each test a nonexistent effect once, one of them is expected to find \(p < .05\) — that one gets published; the other nineteen are invisible. The literature looks like evidence; it is a survivor.

**Component three: low statistical power.** Button et al. 2013 estimated the median power of neuroscience studies at about 21%; the twenty-per-cell samples typical of social psychology have roughly one-in-three power to detect a medium effect. Low power has two consequences: true effects are often missed, **and the ones that are “caught” are necessarily overestimated** — only estimates that happen to come out large clear the significance bar. This is **the winner's curse of science**: in [[winners-curse|Stage 6.2]] the auction is won by the bidder with the most optimistic estimate; here “publication” is won by the experiment with the most optimistic estimate.

**Component four: HARKing** (Kerr 1998, “hypothesizing after the results are known”): an exploratory finding is written up as a prediction made in advance, so the reader believes it survived one independent test when it survived none.

Now put them into arithmetic. John Ioannidis's famous 2005 paper, “Why Most Published Research Findings Are False,” is at bottom one Bayesian formula. Let \(\pi\) be the share of hypotheses you test that are actually true, \(1 - \beta\) the power of your test, and \(\alpha\) the significance level. Then the share of significant results that are true — the **positive predictive value**, PPV — is:

$$
\text{PPV} = \frac{\pi \cdot (1 - \beta)}{\pi \cdot (1 - \beta) + (1 - \pi) \cdot \alpha}
$$

Take numbers that are not even pessimistic for behavioral science: \(\pi = 10\%\) (one novel hypothesis in ten is true), power 35%, \(\alpha = 5\%\). Compute it in natural frequencies — the format Gigerenzer will recommend in ④:

<figure><svg viewBox="0 0 640 310" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><defs><marker id="arrowRLen" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--muted)"/></marker></defs><text x="320" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">1,000 hypotheses pass through the “publish only if p &lt; .05” filter</text><rect x="16" y="130" width="120" height="48" rx="8" fill="var(--surface-2)" stroke="var(--line)"/><text x="76" y="150" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">1,000 hypotheses</text><text x="76" y="167" text-anchor="middle" font-size="10.5" fill="var(--muted)">prior: 10% true</text><rect x="200" y="60" width="160" height="48" rx="8" fill="var(--green-soft)" stroke="var(--green)"/><text x="280" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">100 true</text><text x="280" y="97" text-anchor="middle" font-size="10.5" fill="var(--muted)">power 35%: how many caught?</text><rect x="200" y="200" width="160" height="48" rx="8" fill="var(--blue-soft)" stroke="var(--blue)"/><text x="280" y="220" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">900 false</text><text x="280" y="237" text-anchor="middle" font-size="10.5" fill="var(--muted)">α = 5%: how many slip through?</text><path d="M136 148 L196 90" stroke="var(--muted)" stroke-width="1.5" fill="none" marker-end="url(#arrowRLen)"/><path d="M136 160 L196 218" stroke="var(--muted)" stroke-width="1.5" fill="none" marker-end="url(#arrowRLen)"/><rect x="440" y="44" width="184" height="40" rx="8" fill="var(--green-soft)" stroke="var(--green)" stroke-width="2"/><text x="532" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">35 significant (true positives)</text><text x="532" y="76" text-anchor="middle" font-size="10.5" fill="var(--muted)">100 × 0.35</text><rect x="440" y="94" width="184" height="34" rx="8" fill="var(--surface-2)" stroke="var(--line)"/><text x="532" y="115" text-anchor="middle" font-size="11" fill="var(--muted)">65 not significant → file drawer</text><rect x="440" y="184" width="184" height="40" rx="8" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2"/><text x="532" y="201" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">45 significant (false positives)</text><text x="532" y="216" text-anchor="middle" font-size="10.5" fill="var(--muted)">900 × 0.05</text><rect x="440" y="234" width="184" height="34" rx="8" fill="var(--surface-2)" stroke="var(--line)"/><text x="532" y="255" text-anchor="middle" font-size="11" fill="var(--muted)">855 not significant → file drawer</text><path d="M360 78 L436 64" stroke="var(--green)" stroke-width="1.5" fill="none" marker-end="url(#arrowRLen)"/><path d="M360 92 L436 110" stroke="var(--muted)" stroke-width="1.5" fill="none" marker-end="url(#arrowRLen)"/><path d="M360 218 L436 204" stroke="var(--red)" stroke-width="1.5" fill="none" marker-end="url(#arrowRLen)"/><path d="M360 232 L436 250" stroke="var(--muted)" stroke-width="1.5" fill="none" marker-end="url(#arrowRLen)"/><rect x="40" y="280" width="560" height="24" rx="6" fill="var(--orange-soft)" stroke="var(--orange-line)"/><text x="320" y="296" text-anchor="middle" font-size="12" font-weight="700" fill="var(--orange-ink)">80 “findings” reach the journals; only 35 are true: PPV = 35 / 80 ≈ 44%</text></svg><figcaption>Nobody cheats, and still more than half of the “significant findings” are false. Let mild p-hacking raise the effective α from 5% to 15% and the false positives become 135: PPV falls to 35 / 170 ≈ 21%.</figcaption></figure>

Of 1,000 hypotheses, 100 are true; power 35% catches 35 of them. 900 are false; \(\alpha = 5\%\) lets 45 through. Of the 80 significant results that reach the journals, 35 are true — **\(\text{PPV} \approx 44\%\)**. And that is **with nobody cheating**. Add mild p-hacking so the effective \(\alpha\) is 15%: 135 false positives, \(\text{PPV} = 35/170 \approx 21\%\). Lower the prior to 5% — the more counterintuitive the hypothesis, the more likely it is false — and \(\text{PPV} \approx 11\%\).

Three levers, in plain view: the **prior** (how outlandish the hypothesis is), **power** (how large the sample is), and **\(\alpha\) inflation** (how much freedom the researcher had). Which gives the Bayesian reader one rule of thumb: **counterintuitive + small sample + \(p \approx .04\), all at once — discount heavily.** A result at \(p = .04\) with a 10% prior and 35% power raises the probability of truth from 10% to about 44%. Not even a coin flip; nowhere near “proven.”

The same arithmetic explains shrinkage. Suppose the true effect is \(d = 0.2\) (a “small” effect in behavioral science) with 50 people per group; the standard error of the estimate is about 0.2. To be significant the estimate must exceed roughly 0.39. With a true value of 0.2, the chance of that is only about 17% — that is the power. But those 17% of experiments report an average effect of about **0.50**, two and a half times the truth. Anyone who replicates with the same 50 people per group will succeed 17% of the time. That is the mathematics behind OSC 2015's “effects halved, a third replicate” — no fraud required, just a filter.

### ③ The repairs and how to read a study: preregistration, p-curves, prediction markets and a founder's five-minute checklist

Every repair is **mechanism design**: change the incentives instead of appealing to conscience.

- **Preregistration**: hypotheses, sample size and analysis plan are written down and time-stamped before data collection, closing off researcher degrees of freedom. **Registered reports** (from Chambers 2013) go further: the journal accepts the paper before seeing the data, closing the file drawer — publication no longer depends on how the result looks.
- **Larger samples and multi-site replication**: raise power from 35% to 80% and, in the same arithmetic, PPV rises from 44% to 64%; screen priors a little more carefully and it clears 80%.
- **Open data and code**: HARKing and the “one path that happened to be significant” become traceable.
- **The p-curve** (Simonsohn, Nelson & Simmons 2014): a set of significant p-values from a true effect piles up below .01 (right-skewed); a set produced by p-hacking piles up near .04–.05 (left-skewed). The distribution of a literature's p-values is a lie detector for the whole literature.
- **Specification curves** (Simonsohn, Simmons & Nelson 2020): run every defensible analysis and plot the distribution of estimates. If 3% of the specifications are significant, the finding was selected, not found.
- **Bayesian re-analysis**: Bayes factors instead of p-values, with the prior stated explicitly — a hypothesis with a 10% prior needs stronger evidence.
- **Prediction markets for replication** (Dreber et al. 2015; Camerer et al. 2018): let researchers bet real money on “will this replicate?” Market prices predicted replication outcomes with roughly 70% accuracy, clearly better than individual surveys. This is an elegant mechanism-design answer — [[voting-social-choice|Stage 12.3]] showed why voting aggregates information poorly, [[token-governance|Stage 18.2]] shows how prediction markets do the same job with tokens. It reveals that **the field already “knew” which findings were shaky; nobody had priced that knowledge.**

For a founder the question is more practical. You read “changing the button to red lifted conversion 30%” or “a countdown timer doubled paid conversion.” Do you believe it? Do you spend engineering time on it? **The five-minute checklist:**

1. **Sample size**: how many per arm? Fifty per arm detects only enormous effects reliably.
2. **Preregistration**: is there any? If not, multiply the p-value by three in your head.
3. **Effect size versus field magnitudes**: in e-commerce A/B testing a UI change typically moves conversion by 1%–3% relative, not 30%. An effect an order of magnitude above the field's norm deserves a prior below 5%.
4. **Venue**: a top journal is no guarantee (Science and Nature social science replicated at about 60%), but blogs, conference talks and vendor white papers have not passed through any filter at all.
5. **Replication status**: has anyone reproduced it on a different population, a different product?

Then turn it into a decision with arithmetic. A blog claims “an urgency countdown lifted paid conversion from 5% to 6.5%” (30% relative). To detect that lift on your own product with 80% power at 5% significance you need roughly 3,800 users per arm — about 7,600 in total. If your daily active users number 500, that is two weeks of traffic: feasible, so **test before you believe** (the preregistered A/B of [[experiments-ab|Stage 16.4]]). If you intend to “look at a week of data” and decide, your power is around 20%, and whatever the result says, significant or not, it is close to a coin toss.

### ④ Ecological rationality: Gigerenzer's reply — “bias” needs a ruler, and the ruler can be wrong

The replication crisis is a **statistical** critique: do these effects exist? There is a deeper, **conceptual** critique: even if they exist, is “bias” the right word? This has been Gerd Gigerenzer's battleground for thirty years, and this course presents it as the strongest opponent of [[bounded-rationality|Stage 8]].

**Argument one: “bias” presupposes a normative model, and the model may be the wrong one.** Kahneman and Tversky said people “neglect base rates,” measured against Bayes' theorem. Gigerenzer and Hoffrage 1995 changed the format. Instead of “prevalence 1%, sensitivity 80%, false-positive rate 9.6%,” they said: “of 1,000 people, 10 have the disease and 8 of them test positive; 990 do not have it and about 95 of them test positive too” — how many of those who test positive actually have the disease? Correct answers rose from about 16% to about 46% (higher among physicians). Same people, same problem, presented in the information format the human mind actually met over its evolution — **natural frequencies** — and most of the “bias” disappears. We computed PPV in exactly this format in ②, and you probably found it easier than the formula. The conclusion is not “people are Bayesians” but “**judgment is a match between a mind and an environment; you cannot see bias by looking at the mind alone.**” Todd and Gigerenzer 2012 call this **ecological rationality**: whether a heuristic is rational depends on the structure of the environment it operates in.

**Argument two: less is more, and there is mathematics behind it.** Any prediction's error decomposes into three parts: \(\text{bias}^{2}\) (the model is too simple) + variance (the model is too sensitive to the sample) + noise. Complex models have low bias and high variance; simple rules have high bias and low variance. **When samples are small and noise is high, the variance term dominates and the simple rule wins.** Brighton and Gigerenzer 2015 named the habit of attending only to bias and never to variance “the bias bias.” The most famous evidence is DeMiguel, Garlappi and Uppal 2009: they pitted the equal-weight 1/N rule against fourteen optimized portfolio models (including Markowitz mean–variance) on real market data, and **no model consistently beat 1/N**; by their estimate, an optimized portfolio of 25 assets would need about 3,000 months — 250 years — of data to reliably outperform 1/N out of sample. Why? The optimizer must estimate hundreds of covariance parameters, and every estimation error is amplified into the weights; 1/N estimates nothing, so it makes no estimation errors. The third tab of this lesson's demo lets you draw that curve yourself: with small \(n\) and high noise the one-parameter rule wins; only at large \(n\) does the five-parameter model catch up.

**Argument three: Chicago's “as-if” defense.** Friedman 1953, “The Methodology of Positive Economics”: a model's assumptions need not be true, only its predictions accurate — an expert billiards player does not solve differential equations but plays **as if** he did. That is the main battle of [[chicago-vs-thaler|Stage 13.4]]; here just note that it is an ally of ecological rationality — both say “stop staring at the process inside the head; look at the fit between behavior and environment.”

**Argument four (the most important): behavioral economics needs theories, not lists.** The list-of-biases knowledge of [[bounded-rationality|Stage 8]] has a fatal weakness — it does not say **when** a bias appears and when it does not. A list cannot be falsified and cannot guide design. The real progress is turning “biases” into **predictions of an optimizing agent facing a stated constraint**:

- **Prospect theory with expectations as reference points** (Kőszegi and Rabin 2006): the reference point is a rational expectation rather than the status quo, so when loss aversion appears, and how large it is, become derivable.
- **Rational inattention** (Sims 2003; Gabaix 2014 on sparsity): attention is a priced, scarce resource; the agent optimally ignores some variables. “Neglect” becomes an optimum rather than a bias, and the model predicts what will be neglected — small, rarely changing, low-stakes information.
- **Bayesian models of judgment** (Griffiths and Tenenbaum 2006): in everyday prediction tasks (box-office grosses, human lifespans) people's estimates track optimal Bayesian predictions remarkably closely; “bias” appears where the information format or prior is mismatched.

These models share one shape: **a rational agent + one explicit constraint (attention, format, expectation) = a predictable “bias.”** They turn the “bounded rationality” slogan of [[bounded-rationality|Stage 8.1]] into equations that can be written into the behavioral mechanism design of [[behavioral-mechanism-design|Stage 13.2]].

After the steelman, Gigerenzer's soft spot: ecological rationality sometimes degenerates into “whatever exists is adaptive” — any behavior can be rationalized after the fact by finding an environment that suits it. And it does not resurrect social priming or power posing. It rescues human judgment in normal environments, not every finding in psychology.

### ⑤ What survives for the practitioner: an honest inventory and how to spot behavioral snake oil

Compress ①–④ into an inventory a founder, product manager or investor can use directly. The criteria: replicated across sites, stable effect size, a mechanism that explains it, and demonstrated on real populations, not only students.

**Robust (usable as levers):**

- **Loss aversion in framing**: “you will lose access” outperforms “you will gain access”; money-back guarantees; the felt loss when a free trial ends.
- **Defaults for one-shot decisions**: pension enrollment, privacy settings, subscription renewal — subject to the ethical boundary of [[nudges|Stage 9.4]] and the dark-pattern line of [[behavioral-pricing|Stage 17.5]].
- **Present bias over effort and consumption**: commitment devices in fitness, learning and savings products genuinely work.
- **Anchoring in numeric estimates**: the crossed-out “original price” on a pricing page; the opening offer in a negotiation ([[bargaining|Stage 2.5]]).
- **Social preferences in bilateral settings**: ultimatum-style fairness, reciprocity ([[fairness|Stages 9.1]] and 9.2) — they reappear constantly in platform pricing and gig incentives.
- **Level-k reasoning in first-encounter games** ([[level-k|Stage 9.3]]): rivals' first reactions to a new market or product launch really are level 1–2.

**Context-dependent (treat as hypotheses to test):** nudge messages (“90% of people have already paid their tax on time” works in some countries and not in others), decoy effects (the three-tier pricing of [[behavioral-pricing|Stage 17.5]] is stable in the lab and much smaller in real markets), scarcity cues (“only 3 left” depends on credibility and decays to zero when abused), social proof (depends on the reference group).

**Unreliable (do not write code for these):** any priming-style manipulation (colors, scents, background music “subconsciously” steering decisions), any “one weird trick” effect, any specific percentage from a single small-sample experiment.

How do you recognize **behavioral snake oil**? Three signs: **an outlandish effect size** (30%+ relative lift), **an invisible mechanism** (“subconscious,” “the brain,” “neuro-”), and **no failure cases** (a trick that never fails is a trick nobody has tested). If all three are present, set the prior at 5% and run the arithmetic of ②: even with an attached \(p = .03\), credibility is under 30%.

There is only one correct way to use behavioral insights: **as hypotheses, not laws.** “A loss frame will raise our renewal rate” is a good hypothesis — the literature gives it a robust prior (perhaps 60%), so it deserves two weeks and a preregistered, 80%-power A/B test ([[experiments-ab|Stage 16.4]]). When it is done, what you own is not a paper but **a fact about your users and your product**. That is the replication crisis's best gift to founders: it turns you from someone who trusts experts into someone who runs experiments.

### ⑥ The AI-era twist: models trained on false positives, and cheaper replication

The last turn belongs to today. Large language models are trained on the whole academic literature — including the pre-2011 psychology papers that never passed through a filter, the tens of thousands of blog posts citing power posing, and every behavioral “growth hacking” white paper. So they **“know” effects that do not exist**, and say so fluently. Ask a model how to use behavioral science to raise conversion and there is a good chance social priming and ego depletion are still alive in the answer — retractions and failed replications are vastly outnumbered in the training corpus by original papers and the secondary articles that cite them.

At the same time a tempting idea has appeared: use LLMs as **synthetic subjects**. Argyle et al. 2023 found that GPT-3, conditioned on demographic profiles, reproduces the voting and attitude distributions of U.S. subgroups with striking accuracy; John Horton 2023 called this “homo silicus” and reproduced several classic behavioral experiments on the model (social norms about fair pricing, among others). The promise is real: a thousand “experiments” for a few dollars, screening hypotheses on silicon before confirming on humans with preregistration. The risk is equally real: **a model's “behavior” is the average of the literature it read** — if an effect in that literature is a false positive, the model will faithfully “reproduce” it, laundering a replication failure into a replication success. Synthetic subjects can generate hypotheses; they cannot confirm them. [[human-ai-behavior|Stages 19.4]] and 19.5 draw that line again.

The good news is on the other side. Real replication is getting cheap: AI-assisted experimental design and automated online experiment platforms shrink a preregistered, 80%-power replication across three populations from six months of work to a few weeks; specification curves that were once computationally out of reach run at a click. What took 270 researchers in 2015 will soon be a routine journal requirement. When [[ai-debias-hypernudge|Stage 19.5]] asks whether AI will debias us or hypernudge us, this is the central variable: **as the cost of testing a behavioral hypothesis approaches zero, the phrase “behavioral insight” loses its mystique and becomes what it should always have been — a conjecture awaiting a test.**

This is also where the course's stance settles. Game theory tells you the structure, but real people do not play it exactly; behavioral economics tells you how people deviate, but its evidence has limits; mechanism design gives you the lever to change the rules, but the lever's fulcrum is a correct assumption about people. Of the three lenses, behavioral economics is the youngest, the most empirical, and the most easily contaminated by noise — **which is exactly why it needs game theory's structure to tell it in which interactions a bias matters, and mechanism design's discipline to force it to preregister before it proclaims.** The behavioral mechanism design of [[behavioral-mechanism-design|Stage 13.2]] is what the three look like fitted together.

## @analogy
Picture a fishing village where everyone wants to know which waters hold fish. The rule is: whoever comes back with a big catch carves the location into the stone at the village gate; whoever comes back empty carves nothing.

At first the stone is useful. But you soon notice the problem. If a hundred fishermen each try a random patch of sea, even when fish are spread evenly five or six of them will stumble onto a school by luck — and their locations go on the stone. The genuinely rich waters go on the stone too, but they are mixed in with the lucky ones and you cannot tell which is which. Worse, the trip that made the stone was always the luckiest trip: follow the stone and you catch half of what it promises. That is **the file drawer plus the winner's curse** — no fisherman has to lie for the stone to mislead systematically.

The village eventually changed the rules. First, before sailing you register where you will go and how many nets you will cast (preregistration), and you record the result whether or not you caught anything (registered reports). Second, a location counts only when three boats in different seasons have all caught there (multi-site replication). Third, a small betting pool lets the old hands wager on which carvings are trustworthy — and the odds turn out to be more accurate than any single opinion (prediction markets). The stone now lists half as many locations, but every one of them really holds fish.

One old fisherman keeps muttering on the side: “You say the young ones ‘can't read a chart.’ But their crude rule — follow the seabirds — is more accurate in this bay than your chart, because your chart's data was copied from another sea.” That is ecological rationality: a simple rule is not a bias if it fits this water. Behavioral economics is the same. It is the village's best observer of fishermen — but its observations are carved into the same stone, so it needs the new rules, and it needs to listen to the old man.

## @misconceptions
- **“The replication crisis shows behavioral economics is pseudoscience; go back to the rational-agent model.”** — The systematic replications show the opposite. Anchoring, framing, loss aversion, defaults and present bias — the core of behavioral economics — were among the most robustly replicated effects; what fell were mostly priming-style effects from the fringe of social psychology. And the evidence that the rational-agent model mispredicts (ultimatum games, beauty-contest games) is itself among the best-replicated in the field. The crisis demands stricter evidence and better theory, not a retreat to a hypothesis that has already failed.
- **“\(p < .05\) means there is a 95% chance the finding is true.”** — A p-value is the probability of data like these if the effect does not exist, not the probability that the effect exists. The latter needs a prior and power: with a 10% prior, 35% power and \(\alpha = 5\%\), a significant result is true about 44% of the time. That is the arithmetic of Ioannidis 2005, and the first tab of this lesson's demo makes you compute it by hand.
- **“Once an effect has replicated, you can use the effect size the original paper reported.”** — Even replicated effects average about half the original, because the publication filter passes only estimates that happened to be large (the winner's curse of science). For product decisions, use the effect size from the replication or from a meta-analysis corrected for publication bias, never the original paper's number; an ROI computed from the original will be overstated by roughly a factor of two.
- **“Gigerenzer proved people are rational and biases don't exist.”** — Ecological rationality says judgment quality depends on the fit between mind and environment: switch to natural frequencies and most “base-rate neglect” vanishes; simple rules beat complex models when samples are small and noise is high. It does not deny that anchoring or loss aversion exist, and it does not resurrect social priming. What it denies is the practice of grading people against a ruler that may be the wrong one — a correction to behavioral economics, not a refutation.
- **“LLMs as synthetic subjects can replace human experiments, and they're cheaper.”** — An LLM's “behavior” is a weighted average of its training literature, and that literature is full of unretracted false positives. Using models to screen hypotheses and draft designs is excellent; using them to confirm an effect lets a replication failure masquerade as a success. Confirmation must happen on real people, preregistered and adequately powered — AI lowers the cost of doing that, not the necessity.

## @quiz
1. In a field where 10% of new hypotheses are true, tests have 35% power and \(\alpha = 5\%\), with no p-hacking, roughly what is the probability that a freshly published significant result is true?
   - [x] 44%
   - [ ] 95%
   - [ ] 65%
   - [ ] 10%
   > Of 1,000 hypotheses: \(100\ \text{true} \times 0.35 = 35\) true positives; \(900\ \text{false} \times 0.05 = 45\) false positives. \(\text{PPV} = 35 / (35 + 45) \approx\) **44%**. \(p < .05\) does not mean “95% true”; it must be combined with the prior and the power.

2. Why do replicated effects typically come out at about half the originally reported size, even when the replication succeeds?
   - [ ] Replicators are usually less careful than original authors
   - [x] The publication filter passes only estimates that happened to come out large, so originals are systematically inflated — the winner's curse of science
   - [ ] Replications use larger samples, so effects are naturally smaller
   - [ ] Participants are already familiar with the task the second time
   > Under low power, only estimates that happen to be large clear the significance bar, so “getting published” is itself an optimistically biased selection — the same structure as the winner's curse of [[winners-curse|Stage 6.2]]. Larger samples make estimates more accurate, not true effects smaller; replications use fresh participants.

3. Which of the following held up best in systematic multi-lab replication?
   - [ ] Social priming (words about old age make people walk slower)
   - [ ] Ego depletion (willpower is a muscle that runs out)
   - [x] Anchoring (seeing a random number before estimating)
   - [ ] Power posing (two minutes with hands on hips changes hormones)
   > **Anchoring** was among the most robust effects in the Many Labs projects. Social priming failed several rigorous replications; ego depletion's pooled effect across 23 labs in Hagger et al. 2016 was about zero; power posing's hormonal effects did not replicate and the first author has publicly abandoned the claim.

4. Gigerenzer and Hoffrage 1995 found that recasting a Bayesian problem from probabilities into “of 1,000 people, 10 have the disease and 8 of them test positive…” sharply raised correct answers. Which conclusion does this support?
   - [ ] People are fundamentally perfect Bayesian reasoners
   - [x] Judgment quality depends on the fit between mind and information environment; a “bias” may be a wrongly chosen ruler rather than a broken brain
   - [ ] Base-rate neglect does not exist and Kahneman and Tversky's experiments were faked
   - [ ] Physicians are better at probability than laypeople
   > This is the core of **ecological rationality**: same people, same problem, and performance jumps when the format matches the natural frequencies the mind evolved with. It does not claim people are perfect Bayesians (about 46% correct, not 100%), nor that failures in the probability format are fake — it says “bias” is a relation between mind and environment, not a property of the mind alone.

5. A blog claims “a countdown timer lifted paid conversion from 5% to 6.5%,” with no preregistration and 60 users per arm. As a founder, what is the most reasonable next step?
   - [ ] The effect is large and \(p < .05\) — ship it to everyone
   - [ ] It was not preregistered, so ignore the idea entirely
   - [ ] Simulate a thousand users with an LLM and see whether the simulation agrees
   - [x] Treat it as a low-prior hypothesis and run a preregistered, 80%-power A/B test on your own product (about 3,800 users per arm) before deciding
   > A 30% relative lift is far above the typical 1%–3% of e-commerce UI changes, and the study is unpreregistered and tiny — by the arithmetic of ② the prior should be low. But a low prior is not zero: the right move is to **test it as a hypothesis**, which needs roughly 3,800 users per arm ([[experiments-ab|Stage 16.4]]). An LLM simulation can generate the hypothesis; it cannot confirm it.

## @further
- [Open Science Collaboration (2015), “Estimating the reproducibility of psychological science”, Science — the 100-study replication](https://www.science.org/doi/10.1126/science.aac4716)
- [Camerer et al. (2016), “Evaluating replicability of laboratory experiments in economics”, Science — 18 experimental-economics papers replicated](https://www.science.org/doi/10.1126/science.aaf0918)
- [Ioannidis (2005), “Why Most Published Research Findings Are False”, PLoS Medicine — the original PPV arithmetic](https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.0020124)
- [Simmons, Nelson & Simonsohn (2011), “False-Positive Psychology”, Psychological Science — how researcher degrees of freedom turn 5% into 61%](https://journals.sagepub.com/doi/10.1177/0956797611417632)
- [Gigerenzer & Hoffrage (1995), “How to Improve Bayesian Reasoning Without Instruction: Frequency Formats”, Psychological Review — natural frequencies and ecological rationality](https://doi.org/10.1037/0033-295X.102.4.684)
