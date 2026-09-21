export default {
  id: "read-roth-textbooks",
  stage: 14,
  order: 5,
  title: "Roth's Who Gets What and Why & the Textbook Map: Osborne, Fudenberg–Tirole, Kreps",
  difficulty: "mastery",
  prereqs: ["market-design-principles", "read-myerson-milgrom"],

  oneLiner:
    "This lesson teaches no new theorem. It hands you a **map**: what to read after this course, what not to touch yet, and which chapter of which book corresponds to which stage here. The door in is Alvin Roth's Who Gets What — and Why (2015), which writes market design as a sequence of chapters that are each “one diagnosis plus one fix.” Above it: the seven-rung ladder of game-theory textbooks (from the math-free Dixit–Nalebuff to the graduate encyclopedia Fudenberg–Tirole), the mechanism- and market-design shelf, the behavioral and experimental shelf, and a reading method for people with limited time: three passes, one paper per topic, a claims ledger, and a twelve-week plan each for founders, product people and investors. **Reading is not doing** — but reading the right books in the right order saves a decade of detours.",

  intuition: `
By Stage 14 you have read von Neumann, Nash, Schelling, Myerson, Milgrom, Kahneman and Thaler closely (Stages 14.1 through 14.4). You may also have noticed a problem: **there are too many books**. Game theory has dozens of textbooks, mechanism design fills a shelf, behavioral economics produces ten popular books a year, and every preface “assumes no background.” A founder with three hours a week: how do you choose?

The short answer first: **most of these books you should not read**. Not because they are bad, but because a book's value depends on the distance between it and where you currently stand — too close is repetition, too far is waste. Someone with math comfort 2 who attacks Fudenberg–Tirole usually stops in chapter 3 and then avoids game theory for a year. That is not a diligence problem; it is a **sequencing problem**. Just as a market needs thickness, no congestion and safety (Stage 7.4), a reading list needs three things: thickness — it covers the stages you will actually use; no congestion — one book at a time, finished before the next is opened; safety — it starts with a book you are certain to finish, so the first failure never happens.

The door in is Roth's Who Gets What — and Why (2015), the best popular book on market design: someone who has never studied game theory can understand all five lessons of Stage 7 in two weekends. Every chapter has the same shape: **a market is broken, here is where, here is the fix**. Federal judges hiring law clerks two years early (a market “unraveling” into a race); the residency match (deferred acceptance, Stage 7.2); kidney exchange (Stage 7.3, a market where money is forbidden); New York school choice; and “repugnant transactions” — markets a society simply refuses to allow. A founder reads it one way: **after every chapter, write in the margin the equivalent problem in your own marketplace**. Is your hiring platform unraveling? Is your resale platform so congested that nobody replies?

After the door comes the ladder: game-theory textbooks run from the math-free Dixit–Nalebuff, through Osborne, Gibbons and Osborne–Rubinstein, up to the graduate encyclopedias Fudenberg–Tirole and Myerson (Stage 14.3) — seven rungs. Add Kreps's short Game Theory and Economic Modelling (1990), the one book this course most wants you to read: not what game theory is, but **what it can and cannot do**. Then the mechanism-design, market-design and behavioral shelves, each entry labeled with what it is best at, what it presupposes, and which stages it maps to.

Finally, method. People with limited time cannot read like graduate students, cover to cover. Three tools: the **three-pass method** (map the chapter, work one example by hand, restate the theorem in your own words); **one paper per topic** (one primary paper, surveys for the rest); a **claims ledger** (what the book asserts, what the evidence is, whether it replicated — Stage 9.5's skepticism turned into a table). Then a twelve-week plan at 2–3 hours a week for founders, product/developers and investors, book by week, each mapped to a stage. This lesson's demo generates that plan: change the persona, math comfort or hours per week and the list rebuilds.

One AI-era footnote. Everyone now reads papers with a language model. It is excellent at maps and dangerous at details: verify every number, and ask it “**what does this paper assume?**” rather than “what does it conclude?” (Stage 19.4 explains why people over-trust fluent summaries).

**In this lesson we break it into six pieces:**

- **① Roth's Who Gets What — and Why: the chapter arc, and the founder's margin notes**
- **② The seven-rung textbook ladder: what each is best at, what it presupposes, which stages it maps to**
- **③ The mechanism- and market-design shelf: from Börgers to Roth–Sotomayor**
- **④ The behavioral and experimental shelf, plus the methods books for reading evidence**
- **⑤ Reading with limited time: three passes, one paper per topic, a claims ledger and three twelve-week plans**
- **⑥ Honest notes: textbooks lag a decade, popular books simplify, reading is not doing**
`,

  mechanics: `
### ① Roth's Who Gets What — and Why: the chapter arc, and the founder's margin notes

Alvin Roth shared the 2012 Nobel with Lloyd Shapley and published this book for a general audience in 2015. Its subject is not the “sharing economy” of Uber and Airbnb; its subject is that **all markets are human artifacts**. Markets have rules, the rules decide who gets what, and rules can be designed. The chapter arc is almost exactly the skeleton of Stage 7:

- **Markets are everywhere, and they are all designed.** Farmers' markets, dating sites, college admissions — each has rules about who may trade with whom, when, and how, even when nobody admits to having designed them.
- **Thickness, congestion, safety** (Stage 7.4). Enough participants (thick); a way to process the options in the time available (uncongested); and safety in revealing true preferences (safe).
- **Unraveling.** Federal judges, competing for the best law clerks, moved their offers into the first year of law school, when nobody yet knows who is good. College football recruiting and the residency market unraveled the same way: when everyone wants to move a little earlier than everyone else, the market collapses into a race nobody wants. This is the prisoner's dilemma of Stage 2.1, where the defection is called “going early.”
- **The residency match** (Stage 7.2). Roth showed in 1984 that the NRMP algorithm used since 1952 was in essence Gale–Shapley deferred acceptance of 1962 (Stage 7.1); in 1998 he and Elliott Peranson redesigned it to handle couples.
- **Kidney exchange** (Stage 7.3). Selling organs is illegal, but “your donor gives to my patient, my donor gives to yours” is not. Roth, Sönmez and Ünver (2004) turned it into a mathematical problem: how does a market with no prices find the maximum number of exchange cycles?
- **School choice.** Boston and New York moved from mechanisms that rewarded parents for lying to a deferred-acceptance mechanism in which truth-telling is optimal.
- **Repugnant transactions.** Why horse meat cannot be sold in California, why organs cannot be bought: this is a society's judgment about the boundary of what money may buy, and a designer must work inside it.
- **The future: designing markets, not merely deregulating them.** A “free market” is an artifact that needs maintenance, like a bridge; removing regulation is not the same as designing well.

**How does a founder read it?** Every chapter is a diagnosis plus a fix; you write the equivalent in your own market in the margin. A numerical example: you run a freelance marketplace; a typical job post receives 200 applications, and employers give up after about 20. That is congestion — thick enough, but unprocessable. Roth's fixes are **signals** and **caps**: economics PhD candidates may send “I really want this job” signals to only two departments; some dating sites hand out a fixed number of “roses” a day. Your equivalent might be “each applicant may apply to at most 10 jobs a week.” Applications per post fall from 200 to roughly 40; employers read them all, applicants stop spraying. This is not theory; it is what Roth did in real markets. You are copying it into yours.

After the book, Roth's academic core in this order: **Roth (2002), “The Economist as Engineer”** (Econometrica — the methodological manifesto: theory, experiments, computation); **Roth (2008), “What Have We Learned from Market Design?”** (the three principles, academic version); **Roth (1984)** (JPE — the NRMP is deferred acceptance); **Roth (1991)** (AER — UK regional residency markets: stable mechanisms survived, unstable ones died); **Roth & Peranson (1999)** (AER — the NRMP redesign); **Roth, Sönmez & Ünver (2004)** (QJE — kidney exchange); and the **2012 Nobel lecture**.

### ② The seven-rung textbook ladder: what each is best at, what it presupposes, which stages it maps to

The figure below is this lesson's map. The horizontal axis is math difficulty (1 = stories only, 5 = you can follow proofs); the four rows are four shelves.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><defs><rect id="bxRTEn" width="98" height="24" rx="4"/><marker id="arrowRTEn" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7 Z" fill="var(--orange)"/></marker></defs><text x="320" y="18" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">The textbook map: four shelves × five levels of math</text><g font-size="9.5" fill="var(--muted)"><text x="110" y="38">Level 1 · stories</text><text x="322" y="38">Level 3 · first rigorous text</text><text x="534" y="38">Level 5 · follows proofs</text></g><line x1="104" y1="44" x2="636" y2="44" stroke="var(--line)"/><line x1="104" y1="44" x2="104" y2="292" stroke="var(--line)"/><line x1="104" y1="112" x2="636" y2="112" stroke="var(--line)" stroke-dasharray="3 3"/><line x1="104" y1="176" x2="636" y2="176" stroke="var(--line)" stroke-dasharray="3 3"/><line x1="104" y1="240" x2="636" y2="240" stroke="var(--line)" stroke-dasharray="3 3"/><g font-size="10.5"><text x="8" y="72" font-weight="700" fill="var(--ink)">Game theory</text><text x="8" y="86" font-size="9" fill="var(--muted)">Stages 1–4</text><text x="8" y="136" font-weight="700" fill="var(--ink)">Mechanisms & markets</text><text x="8" y="150" font-size="9" fill="var(--muted)">Stages 5–7</text><text x="8" y="200" font-weight="700" fill="var(--ink)">Behavioral & experimental</text><text x="8" y="214" font-size="9" fill="var(--muted)">Stages 8–9, 13</text><text x="8" y="264" font-weight="700" fill="var(--ink)">Methods & AI</text><text x="8" y="278" font-size="9" fill="var(--muted)">Stages 16, 19</text></g><g fill="var(--orange-soft)" stroke="var(--orange-line)"><use href="#bxRTEn" x="110" y="56"/><use href="#bxRTEn" x="216" y="56" stroke="var(--orange)" stroke-width="1.5"/><use href="#bxRTEn" x="322" y="56"/><use href="#bxRTEn" x="428" y="56"/><use href="#bxRTEn" x="534" y="56" fill="var(--blue-soft)" stroke="var(--blue)"/><use href="#bxRTEn" x="110" y="120" stroke="var(--orange)" stroke-width="1.5"/><use href="#bxRTEn" x="216" y="120"/><use href="#bxRTEn" x="322" y="120"/><use href="#bxRTEn" x="428" y="120"/><use href="#bxRTEn" x="534" y="120" fill="var(--blue-soft)" stroke="var(--blue)"/><use href="#bxRTEn" x="110" y="184"/><use href="#bxRTEn" x="216" y="184"/><use href="#bxRTEn" x="322" y="184"/><use href="#bxRTEn" x="428" y="184"/><use href="#bxRTEn" x="534" y="184" fill="var(--blue-soft)" stroke="var(--blue)"/><use href="#bxRTEn" x="110" y="248"/><use href="#bxRTEn" x="216" y="248"/><use href="#bxRTEn" x="322" y="248"/><use href="#bxRTEn" x="428" y="248"/></g><g font-size="9.5" text-anchor="middle" fill="var(--ink)"><text x="159" y="72">Dixit & Nalebuff</text><text x="265" y="72" font-weight="700">Kreps (short book)</text><text x="371" y="72">Osborne · Gibbons</text><text x="477" y="72">Osborne & Rubinstein</text><text x="583" y="72">Fudenberg & Tirole</text><text x="159" y="136" font-weight="700">Roth, Who Gets What</text><text x="265" y="136">Roth 2002 · 2008</text><text x="371" y="136">Klemperer · Haeringer</text><text x="477" y="136">Börgers · Krishna</text><text x="583" y="136">MWG ch. 23</text><text x="159" y="200">Kahneman · Thaler</text><text x="265" y="200">Wilkinson · Gigerenzer</text><text x="371" y="200">Camerer 2003</text><text x="477" y="200">Kagel & Roth · Dhami</text><text x="583" y="200">Kreps, Foundations I</text><text x="159" y="264">List, Voltage Effect</text><text x="265" y="264">Parkes & Wellman 2015</text><text x="371" y="264">Roughgarden, 20 Lectures</text><text x="477" y="264">AGT · Angrist & Pischke</text><text x="583" y="264" font-size="9" fill="var(--muted)">(frontier lives in papers)</text></g><g stroke="var(--orange)" stroke-width="1.5" marker-end="url(#arrowRTEn)"><path d="M208 68 L214 68"/><path d="M314 68 L320 68"/><path d="M420 68 L426 68"/><path d="M526 68 L532 68"/></g></svg><figcaption>Four shelves, five levels of math. The teal arrows are the game-theory ladder; the two bold entries (Kreps's short book, Roth's Who Gets What) are the doors to read first whatever your level; blue marks graduate references to consult, not to finish.</figcaption></figure>

Rung by rung, each answers three questions: **what it is best at, what it presupposes, which stages it maps to**.

**Rung 1: Dixit & Nalebuff, The Art of Strategy (2008).** No math, all stories: commitment, credible threats, mixed strategies, bargaining, each paired with a business case. Prerequisites: none. Maps to the intuition version of Stages 1–3 and Stage 2.3. Its limitation: you finish feeling you understand, then cannot solve a 3×3 matrix. A door, not a destination.

**Rung 2: Kreps, Game Theory and Economic Modelling (1990).** About 180 pages, from a set of lectures; it teaches no technique. It discusses what game theory has explained (a lot), where it fails (multiple equilibria, common knowledge of rationality, the regress of refinements — every soft spot of Stage 13.1), and how to use it honestly. **If you read one book, read this one.** It is the prototype of this course's “three lenses correcting each other.” Prerequisites: Stages 1–3.

**Rung 3: Osborne, An Introduction to Game Theory (2004).** The best first rigorous text: precise definitions, many examples, every proof given, solved exercises. Core chapters: 1–7 (normal form through subgame perfection) and 14 (repeated games). Prerequisites: high-school math and a willingness to do problems. Maps to Stages 1–3 and half of Stage 4. **Gibbons (1992)** is its compressed version — under 300 pages, the whole book one four-box map: static/dynamic × complete/incomplete information, one solution concept per box (Nash, subgame-perfect, Bayesian Nash, perfect Bayesian). For the skeleton of Stages 1–4 in a month, read Gibbons. **Tadelis (2013)** is newer, has more exercises and reaches mechanism design (Stage 5.1) at the end. Pick one of the three.

**Rung 4: Osborne & Rubinstein, A Course in Game Theory (1994).** Free from the authors' website. Roughly 350 pages and astonishingly deep: every definition in its most general form, every proof the shortest possible. Chapter 5, “Knowledge and Equilibrium,” is the source of the epistemic discussion in Stage 13.1. Prerequisites: any rung-3 book and no fear of abstract notation. **Kreps, A Course in Microeconomic Theory (1990)** sits at the same level but puts game theory back inside microeconomics — information, contracts, the firm (Stages 4 and 10) — in a discursive, relentlessly honest voice of “here is why I model it this way.”

**Rung 5: Fudenberg & Tirole, Game Theory (1991).** The graduate encyclopedia: the full folk-theorem apparatus (Stage 3.1), equilibrium refinements, reputation models (Stage 3.3's Kreps–Wilson and Milgrom–Roberts 1982 are both in chapter 9). Nobody reads it cover to cover; it is a book you **consult**. Prerequisites: rung 4. **Myerson (1991)** is at the same level but leans toward decision theory and mechanism design (Stage 14.3). **Kreps, Microeconomic Foundations I (2013)** is the decision-theoretic bedrock: the expected-utility axioms and their cracks — every behavioral critique in Stage 8 begins there.

A number to size the work. Textbooks run about 12–15 pages an hour including problems; popular books about 35–45. Osborne's core chapters, roughly 350 pages → 25–30 hours; Gibbons, about 270 pages → 18–20 hours; Kreps's short book, 180 easy pages → about 6 hours; four chapters of Fudenberg–Tirole, 250 dense pages → 30 hours or more. At 3 hours a week, one Osborne is **a quarter of a year**. That is why sequencing beats diligence.

### ③ The mechanism- and market-design shelf: from Börgers to Roth–Sotomayor

Mechanism-design textbooks share a bad habit: they open with the most general social-choice framework, and the reader is lost before seeing a single auction. Reverse the order: one concrete mechanism first, then the general theory.

- **Mas-Colell, Whinston & Green, Microeconomic Theory, chapter 23 (1995).** The mechanism-design chapter of the standard graduate text: revelation principle (Stage 5.2), Groves mechanisms (Stage 5.3), Myerson–Satterthwaite (Stage 5.5), in about 80 self-contained pages. Prerequisites: rung-3 game theory.
- **Börgers, An Introduction to the Theory of Mechanism Design (2015).** Clean, short, modern. The first three chapters — screening (Stage 4.3), dominant-strategy mechanism design, Bayesian mechanism design — are all the proofs behind Stage 5; later chapters cover multidimensional types and robust mechanism design (the frontier of Stage ∞.1). If you want to prove every theorem of Stage 5 by hand, this is the book.
- **Krishna, Auction Theory (2nd ed., 2010).** The cleanest textbook derivations: revenue equivalence (Stage 6.1), Myerson's optimal auction (Stage 6.3), affiliated values and Milgrom–Weber 1982 (Stage 6.2), multi-unit auctions, every theorem fully proved. Prerequisites: comfort with probability and calculus.
- **Klemperer, Auctions: Theory and Practice (2004).** Free on the author's site. The first half is the best survey of its time; the second is his record of designing the UK 3G auction (the European counterpart of Stage 15.2). Shallower than Krishna but better for founders: it cares how a design gets gamed in the real world (Stage 6.6).
- **Milgrom, Putting Auction Theory to Work (2004).** Read closely in Stage 14.3 — the book that goes from theory to the FCC.
- **Roth & Sotomayor, Two-Sided Matching (1990).** The matching bible: the lattice of stable matchings, proposer-optimality, truth-telling as dominant for proposers (every conclusion of Stage 7.1 has a theorem number here), and the extension to markets with money. Prerequisites: reading proofs.
- **Haeringer, Market Design: Auctions and Matching (2018).** The first introductory textbook to put auctions and matching under one roof, between Klemperer and Krishna in difficulty; well suited to product people.
- **Vulkan, Roth & Neeman (eds.), Handbook of Market Design (2013).** Cases and surveys by practitioners; read the chapter for your industry. Kominers's and Roth's course notes, when available online, are a free substitute.
- **The computational side** (needed for Stage 19.3): **Roughgarden, Twenty Lectures on Algorithmic Game Theory (2016)** — mechanism design for computer scientists, from VCG to ad auctions to no-regret learning, fifteen pages a lecture; and **Nisan, Roughgarden, Tardos & Vazirani (eds.), Algorithmic Game Theory (2007)**, free online, the reference for complexity, online mechanisms and combinatorial-auction algorithms (Stage 6.4).

An investor's example. You are evaluating a company that allocates ad slots by auction. Krishna tells you that with symmetric, independent private values, first- and second-price auctions yield the same revenue (Stage 6.1). Börgers's chapter 3 tells you the more important thing: **that equivalence depends on the distribution being known and symmetric**. With asymmetric buyers, the optimal mechanism favors the weaker ones (the virtual values of Stage 6.3) — and whether this company's mechanism does so is part of its moat. The first fact is knowledge; the second is a due-diligence question.

### ④ The behavioral and experimental shelf, plus the methods books for reading evidence

Behavioral economics is the easiest shelf to read and the easiest to misread, because popular books turn an effect from one experiment into a law of human nature. Three layers:

**Originals.** **Kahneman & Tversky (eds.), Choices, Values, and Frames (2000)** collects the prospect-theory papers: the 1979 original, the 1992 cumulative version (the loss-aversion coefficient of roughly 2.25 in Stage 8.2 comes from here), framing, mental accounting. In the originals you see **which** lottery choices those coefficients were estimated from, and on how many subjects. The two memoirs (Stage 14.4) are the narrative versions. **Thaler & Sunstein, Nudge (2008)** is the original on choice architecture (Stage 9.4); read its critics right after.

**Syntheses.** **Camerer, Behavioral Game Theory (2003)** is the reference for Stage 9: ultimatum, trust games, coordination, level-k and cognitive hierarchy (Stage 9.3) — each chapter lays out data from dozens of experiments before offering a model. It is the compendium of how real people play games and the evidence base for Stage 13.1. **Kagel & Roth (eds.), Handbook of Experimental Economics (1995, 2016)** is the encyclopedia of methods and results: auctions, bargaining, markets. **Wilkinson & Klaes** is a systematic undergraduate text; **Dhami (2016)**, roughly 1,800 pages, is to consult, not to finish.

**The counter-tradition.** **Gigerenzer** (Rationality for Mortals, 2008, and the “simple heuristics” program with Todd) argues that heuristics are not defects but ecological rationality: in real environments, “less is more” rules routinely beat optimization. This is the other half of Stage 9.5 and the strongest critique of “list-of-biases” behavioral economics. Steelman it first: if a heuristic performs well in the environment it evolved in, calling it a “bias” means you chose the wrong benchmark.

**Methods — reading empirical evidence.** This course keeps saying “look at the evidence,” but looking requires tools. **Angrist & Pischke, Mostly Harmless Econometrics (2009)** teaches the four questions for any empirical paper: where does identification come from, who is the control group, is the instrument credible, is there manipulation at the cutoff? **List, The Voltage Effect (2022)** explains why experiments lose voltage at scale (Stage 16.4): a 30% lab effect can be 3% at a million users — selected samples, diluted implementation, general-equilibrium effects. For a team that decides by A/B test, these two matter more than any behavioral bestseller.

A sample claims ledger (the demo has a copyable template), five columns: claim / source / evidence type / replication and robustness / my verdict. Three rows: “loss aversion roughly 2.25” — Tversky & Kahneman 1992 — parameter estimate — robust in direction, value varies with context — an order of magnitude, not a constant; “deferred acceptance yields a stable match and truth-telling is dominant for proposers” — Gale & Shapley 1962, Roth 1982 — theorem — proposing side only — use as is; “independently learning pricing algorithms sustain high prices without communicating” — Calvano et al. 2020 — Q-learning simulation — sensitive to setup, later studies disagree — plausible, not established. **Three rows, three kinds of “true”: a parameter, a theorem, a simulation.** Conflating them is the most common error in reading behavioral economics.

### ⑤ Reading with limited time: three passes, one paper per topic, a claims ledger and three twelve-week plans

**The three-pass method.** Pass one, **map the chapter**: read only section headings, first paragraphs and theorem statements; within 30 minutes write down “what this chapter proves and what it assumes.” Pass two, **work one example by hand**: close the book and compute — for revenue equivalence, the first-price auction with 3 bidders and uniform values (Stage 6.1: each bids 2/3 of value, expected revenue 1/2); for deferred acceptance, a 4×4 match (Stage 7.1). Pass three, **restate the theorem in your own words**, including the conditions under which it fails. Three passes are usually faster than one cover-to-cover read, and they stick.

**One paper per topic.** One primary paper per topic; surveys and textbooks for the rest. The point of the original is not knowledge — textbooks explain it better — but **seeing what the assumptions look like written down**. Section 2 of Myerson (1981) lists “risk neutrality, independence, known distributions” one by one; only there do you realize how much the optimal auction of Stage 6.3 leans on them.

**The claims ledger.** The table above; at least three rows per book. Six months in you will notice that the “theorem” rows never change, the “parameter” rows change often, and the “simulation” rows are the least reliable. That is Stage 9.5's replication crisis showing up in your own notes.

**Use this course's demos as your computational notebook.** Reading the folk theorem, open the Stage 3.1 demo and drag the discount factor; reading virtual values, open Stage 6.3 and change the distribution. Books give theorems; demos give feel. **A reading group**: three people, a chapter every two weeks, taking turns to deliver the pass-three restatement — telling yourself “I get it” is cheap talk (Stage 4.4); telling someone else has a cost.

**Three twelve-week plans** (2–3 hours a week; the demo rebuilds them for your parameters):

- **Founder.** Weeks 1–3: Roth, margin notes on every chapter (Stage 7). Weeks 4–5: Kreps's short book (Stages 13, 16). Weeks 6–9: Dixit & Nalebuff, emphasis on commitment and bargaining (Stages 2.3, 2.5). Week 10: Roth (2008) (Stage 7.4). Week 11: Parkes & Wellman (2015), “Economic Reasoning and Artificial Intelligence,” Science (Stage 19). Week 12: the first half of List's The Voltage Effect (Stage 16.4). **No textbook at all** — deliberately: a founder's first round needs diagnostic eyes, not proofs.
- **Product / developer.** Weeks 1–2: Roth. Week 3: Kreps's short book. Weeks 4–9: Gibbons (a chapter and a half a week, first three exercises of each; Stages 1–4). Weeks 10–11: lectures 1–7 of Roughgarden's Twenty Lectures (Stages 5.3, 6.5). Week 12: Calvano et al. (2020) and one of its critics (Stages 17.2, 19.1); fill in the claims ledger.
- **Investor.** Weeks 1–2: Roth. Week 3: Kreps's short book. Weeks 4–7: Klemperer (Stages 6.6, 15.2). Weeks 8–10: Thaler's Misbehaving plus one Gigerenzer (both sides, Stages 13.4, 9.5). Weeks 11–12: chapters 1–2 of Angrist & Pischke (reading the “studies show” in a diligence deck). **Nothing here is investment advice** — the list teaches you to read evidence, not to pick assets.

If your math comfort is 4 or above, swap the popular book in any plan for the next rung on the same shelf: a founder replaces Dixit with the first four chapters of Osborne–Rubinstein plus the first three of Börgers (the demo makes this substitution automatically).

**Reading in the AI era.** Two disciplines for reading papers with a language model. First, **summaries are for maps, not details**: have it list the sections, theorems and assumptions — it is excellent at that; but verify every number, citation and “the authors prove” against the original. It will say 2.5 for 2.25 and 1984 for 1982 in the same fluent tone. Second, **ask for assumptions, not conclusions**: “What does this model assume? Which conclusion changes if I drop it?” is ten times more useful than “what does this paper say?” — you can read conclusions yourself; assumptions are what a patient assistant should dig out. Stage 19.4 explains the over-trust in fluent summaries (automation bias); the claims ledger is the antidote.

### ⑥ Honest notes: textbooks lag a decade, popular books simplify, reading is not doing

Three things must be said plainly.

**Textbooks lag the frontier by about a decade.** Fudenberg–Tirole is a 1991 book. Robust mechanism design (Stage ∞.1), algorithmic collusion (Stage 19.1), auction design by deep learning (Dütting et al., 2019) appear in no textbook; they live in papers and lecture notes. That is a division of labor, not a defect. For frontier topics the rule flips — **read the papers; do not wait for the textbook**.

**Popular books simplify, in a predictable direction.** Conditional claims become unconditional (“people are loss averse” rather than “in this class of lottery choices the median subject weighs losses about twice as heavily as gains”), one experiment becomes a law, the author's school becomes a consensus. Roth's book is restrained and Thaler's honest, but both are narratives — keep the claims ledger beside you.

**Reading is not doing.** You can read every book on this shelf and still fail to design a mechanism that works — design requires knowing how the people in your market will play your rules, and that is known only by doing (the Hayekian critique of Stage 13.3 is right about this). That is why the course ends with a capstone (Stage ∞.3). The end of the reading list is not a bookshelf; it is the first time you change a rule in your own market.
`,

  demo: "reading-path-planner",

  analogy: `
Imagine learning to cook with a whole wall of cookbooks in front of you. One is “the chemistry of the kitchen,” eight hundred pages. One is a great chef's memoir, delightful but all stories. One is written for Michelin apprentices and assumes in chapter one that you can tell five stocks apart. You have three evenings a week.

The foolish approach is to start with the thickest, because it is “the most complete.” Three weeks later you are still in chapter one, and you never enter the kitchen again. The wise approach is to begin with a book you are **certain to finish**: a thin one by someone who has actually cooked, each chapter explaining why a dish fails and how to fix it — that is Roth's Who Gets What — and Why. Then a small volume on what recipes can and cannot tell you — that is Kreps. Then, depending on whether you want to open a restaurant, build a product or invest in food, one textbook suited to your current hands, one at a time, cooking one dish per chapter (the second pass), and noting in a ledger “the book says to salt at this step; I tried it; right/wrong” (the claims ledger).

The rest of the wall is not useless; it is **not yet its turn**. When your hands improve from 2 to 4, the Michelin text goes from “incomprehensible” to “exactly right.” Cookbooks are a decade behind the new dishes, memoirs turn one success into a law, and reading every cookbook never produces a single meal. The meal has to be cooked in your own kitchen; this course's capstone is that meal.
`,

  misconceptions: [
    "**“The most comprehensive textbook is the best place to start.”** — A book's value depends on its distance from where you stand. Fudenberg–Tirole is the most comprehensive and the most likely to make you quit in chapter 3. Start with a book you will certainly finish (Roth's popular book, Kreps's short one) and climb one rung at a time. Sequencing beats diligence.",
    "**“Roth's book is about sharing-economy companies like Uber and Airbnb.”** — Its title is Who Gets What — and Why. It is about markets as human artifacts that unravel and congest, and about how matching markets (residencies, schools, kidneys) were redesigned. Platforms are one class of examples; the real subject is all of Stage 7's market design.",
    "**“An effect described in a popular book is a law of human nature.”** — Popular books turn conditional findings into unconditional ones. “Loss aversion of 2.25” is a median estimate from one set of lottery choices in 1992; the direction is robust, the number varies widely with context. Reading behavioral economics means separating three kinds of truth — theorems, parameter estimates, simulations — which is what the claims ledger is for.",
    "**“A language model can read the paper so I don't have to.”** — Models are excellent at maps (sections, theorem lists, assumption lists) and dangerous at details: numbers, years and “the authors prove” can all be wrong in the same fluent voice. The discipline: check every number against the original, and ask for assumptions rather than conclusions. This is Stage 19.4's automation bias applied to reading.",
    "**“Once I've read this shelf, I can design mechanisms.”** — Books give theorems and cases; design requires knowing how the people in your market will play your rules, which only doing reveals. Textbooks lag the frontier by a decade, popular books simplify, and reading is not doing. The course therefore ends not with a reading list but with the capstone of Stage ∞.3.",
  ],

  quiz: [
    {
      q: "A founder with math comfort 2 and three hours a week: which book should come first, and why?",
      options: [
        "Fudenberg & Tirole's Game Theory, because it is the most comprehensive",
        "Roth's Who Gets What — and Why, because it is the best door into market design and will certainly be finished",
        "Krishna's Auction Theory, because founders need pricing most",
        "Osborne & Rubinstein, because it is free",
      ],
      answer: 1,
      explain: "A plan must start with a **book you will actually finish**. Roth's book has no math, each chapter is a diagnosis plus a fix, and it covers Stage 7 in two weekends; Fudenberg–Tirole is a graduate reference that usually loses readers by chapter 3. Neither “most complete” nor “free” is the criterion for a starting point; distance from your current position is.",
    },
    {
      q: "The “unraveling” in Roth's book — judges hiring law clerks two years early — has which structure from this course?",
      options: [
        "Stage 4.2 signaling: early hiring is a signal",
        "Stage 2.2 coordination: they merely failed to agree on a date",
        "Stage 2.1 prisoner's dilemma: each judge gains by going a little earlier, and when all do, the market collapses",
        "Stage 6.2 winner's curse: early hirers overestimate the students",
      ],
      answer: 2,
      explain: "Each judge who moves “a little earlier than the others” gets a better clerk (the temptation to defect), but when all move earlier, decisions are made before anyone knows who is good — collectively worse. That is a **prisoner's dilemma** whose defection is called “going early.” Roth's fix is a mechanism everyone is willing to wait for (thickness plus safety).",
    },
    {
      q: "The three sample rows of the claims ledger are “loss aversion roughly 2.25,” “deferred acceptance yields a stable match,” and “pricing algorithms spontaneously sustain high prices.” Their types of evidence are, in order:",
      options: [
        "parameter estimate · theorem · simulation",
        "theorem · parameter estimate · simulation",
        "simulation · theorem · parameter estimate",
        "all three are experimental results",
      ],
      answer: 0,
      explain: "2.25 is a **parameter estimated** by Tversky and Kahneman (1992) from lottery choices (robust in direction, variable in value); the stable match is a **theorem** of Gale and Shapley (1962), which needs no replication; algorithmic collusion is a **Q-learning simulation** in Calvano et al. (2020), sensitive to the setup and disputed by later work. Conflating the three is the most common reading error.",
    },
    {
      q: "Which two disciplines does this lesson recommend for reading a paper with a language model?",
      options: [
        "Have it write a summary and quote the summary's numbers directly; ask it whether the conclusion is right",
        "Use it for the map (structure, theorems, assumption list), check every number against the original, and ask for assumptions rather than conclusions",
        "Use it only for translation, never for summaries",
        "Let it decide whether the paper is worth reading",
      ],
      answer: 1,
      explain: "Summaries are excellent for **maps** and dangerous for details — numbers and years can be wrong in a fluent voice. So verify every number against the original, and ask “what does this model assume, and which conclusion changes if I drop it?” — the assumptions are what you need help digging out. Stage 19.4's automation bias explains why the discipline is necessary.",
    },
    {
      q: "Using this lesson's pages-per-hour estimate, how long does it take someone reading three hours a week to finish Osborne's core chapters (about 350 textbook pages)?",
      options: [
        "About 3 weeks",
        "About 1 month",
        "About 3 months",
        "About 1 year",
      ],
      answer: 2,
      explain: "Textbooks run about 12–15 pages an hour including problems: 350 ÷ 13 ≈ 27 hours; at 3 hours a week that is about 9 weeks, **a quarter of a year**. That is why sequencing matters more than diligence: one wrong book costs a quarter.",
    },
  ],

  further: [
    { label: "Nobel Prize 2012: Alvin E. Roth's prize lecture and biography (the field's account of itself)", url: "https://www.nobelprize.org/prizes/economic-sciences/2012/roth/lecture/" },
    { label: "Roth (2002), “The Economist as Engineer: Game Theory, Experimentation, and Computation as Tools for Design Economics”, Econometrica — the methodological manifesto of market design", url: "https://onlinelibrary.wiley.com/doi/10.1111/1468-0262.00335" },
    { label: "Osborne & Rubinstein, A Course in Game Theory (1994) — free electronic edition from the authors", url: "https://arielrubinstein.org/gt/" },
    { label: "Klemperer, Auctions: Theory and Practice (2004) — full text free on the author's site", url: "https://www.nuff.ox.ac.uk/users/klemperer/VirtualBook/VirtualBookCoverSheet.asp" },
    { label: "Nisan, Roughgarden, Tardos & Vazirani (eds.), Algorithmic Game Theory (2007) — Cambridge University Press page (with link to the free online edition)", url: "https://www.cambridge.org/core/books/algorithmic-game-theory/0092C07CA8B724E1B1BE2238DDD66B38" },
  ],
};
