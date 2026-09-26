---
id: gig-incentives
prereqs: optimal-contracts, tournaments, present-bias, theory-of-firm
demo: gig-incentive-lab
---

# Gig-Economy Incentive Design: Bonuses, Rankings & Algorithmic Management

## @hook
A ride-hailing platform has millions of “workers” and cannot give a single one of them an order — the moment it does, the law reclassifies them as employees. So the platform is left with one tool: **incentives**. Piece rates per trip, surge at the peak, quests (“6 more deliveries for $12”), deactivation below a 4.6 rating, dispatch priority — these are not scattered operational tricks but a contract without a firm, applying [[optimal-contracts|Stage 10.1]]'s optimal contracts, [[tournaments|Stage 10.2]]'s tournaments, [[prospect-theory|Stage 8.2]]'s loss aversion and [[present-bias|Stage 8.5]]'s present bias to millions of independent individuals at once. This lesson takes the contract apart: what each instrument pays for one marginal worker-hour, which instrument makes couriers bunch at a threshold, why “algorithmic management” is engineered information asymmetry, and what happens to efficiency and fairness once bonuses are personalized to each worker's estimated reservation wage.

## @intuition
Imagine you run a food-delivery platform. Between 6 and 9 in the evening orders double; you need 300 couriers online, but at $8 per delivery only 250 are willing to come out. What do you do?

If the couriers were your employees, the answer would be trivial: a rota. “Alice, Bob — you're on tonight.” That is Coase's **firm** from [[theory-of-firm|Stage 10.4]]: inside the boundary, command replaces price.

But the couriers are not your employees. They are “independent contractors”: they decide when to log on and may have three apps open at once. Worse: **the moment you start giving orders — fixed shifts, no refusing tasks — the law says “that is control, and control means employment,”** and you owe payroll taxes, overtime and a minimum wage. California's AB5 and Proposition 22, the UK Supreme Court's 2021 ruling that Uber drivers are “workers,” the EU's 2024 Platform Work Directive: as reported, the core dispute in each is the same — how much does the platform *control* the driver?

So the platform sits in a strange place: **it has the scale of a firm but may only use the tools of a market.** Gig incentive design is the art of replacing one cheap sentence — “you're on tonight” — with prices, bonuses, rankings and information.

You have met every one of these tools before, just never pointed at millions of strangers at once. **Piece rates** ($8 per task) are the textbook answer to [[moral-hazard|Stage 4.5]]'s moral hazard. **Surge** is the supply side of [[dynamic-pricing|Stage 17.2]]'s dynamic pricing. A **quest** (“6 deliveries tonight for $12”) is a threshold contract — and a threshold manufactures a **reference point** ([[prospect-theory|Stage 8.2]]): the courier on delivery 5 experiences skipping number 6 as *losing* $12. **Ratings with deactivation** are [[tournaments|Stage 10.2]]'s tournament welded to [[reputation-systems|Stage 17.1]]'s reputation system. **Badges and streaks** are [[nudges|Stage 9.4]]'s nudges and [[present-bias|Stage 8.5]]'s present bias in a game costume. **Hiding the destination until you accept** is [[screening|Stage 4.3]]'s screening in reverse — information asymmetry here is not a market failure but something the platform *designs*.

This lesson does three things: it writes the “contract without a firm” as an explicit optimization (minimize incentive spend subject to supply, participation, quality and legal constraints); it **does the arithmetic** — to turn 250 evening couriers into 300, what does a marginal worker-hour cost under surge versus a quest, and what share goes to people who would have worked anyway; and it is honest about the controversy — exploitation by “algorithmic management,” or flexibility no employer offers? We state the strongest version of each side.

Then we look forward: personalized quests pitched at each courier's estimated threshold — [[ai-debias-hypernudge|Stage 19.5]]'s **hypernudge** in a labor market, cheaper and less fair — and the moment the “worker” is itself an AI agent and the contract collapses into a pure mechanism ([[founder-strategy-ai|Stage 19.6]]).

**In this lesson we break it into six pieces:**

- **① A contract without a firm: why the platform can only incentivize, never command**
- **② Piece rates and labor supply: from Lazear's glass plant to Uber's drivers**
- **③ Ratings, rankings and algorithmic management: tournaments, informativeness and engineered asymmetry**
- **④ The platform's optimization problem: IR, multi-homing, monopsony and algorithmic wage discrimination**
- **⑤ A founder's playbook: marginal cost per instrument, rating design, transparency and the legal line**
- **⑥ The AI era: personalized quests, human-in-the-loop gig work, and when the “worker” is an agent**

## @mechanics
### ① A contract without a firm: why the platform can only incentivize, never command

Start in the language of [[theory-of-firm|Stage 10.4]]. Coase asked in 1937: if markets are so good, why do firms exist? Because of **transaction costs** — bargaining over everything is expensive, so inside a boundary, authority replaces price; Williamson added that hard-to-monitor work belongs inside.

By that logic a ride-hailing company should be a firm with hundreds of thousands of drivers. Instead it chose the market side. **Technologically**, the app automates matching, pricing, payment and rating, pushing transaction costs toward zero and tilting Coase's scale toward the market ([[platforms-as-designers|Stage 7.5]]). **Legally**, the contractor model avoids payroll taxes, overtime, minimum wages and pay for idle time; as reported, several estimates put the labor-cost increase from employee classification at roughly 20–30%.

The market side has a price: **you cannot command.** The tests that separate employees from contractors nearly all turn on **control** — who sets hours, who dictates method, whether tasks can be refused, whether the worker may serve others. As reported: California's AB5 (2019) wrote the “ABC test” into law; the platforms then spent roughly $200 million on Proposition 22 (2020) to win an exemption bundled with an earnings floor, upheld by the state Supreme Court in 2024. The UK Supreme Court in Uber v Aslam (2021) held that drivers are “workers,” a status between employee and contractor, precisely because Uber set prices, allocated rides and disciplined through ratings — that is, controlled. The EU's 2024 Platform Work Directive introduces a presumption of employment and requires transparency in algorithmic management.

Every incentive instrument therefore passes through a legal filter: **does it look like an order?** Piece rates and surge do not — they are prices. A quest is borderline: it “suggests” when and how much to work, but you may decline. Rating deactivation looks like discipline, and the UK court seized on it. Lowering dispatch priority for a high decline rate looks worse: it punishes *refusing tasks*, the core of contractor status. Mandatory shifts — that is employment.

The first principle of gig incentive design is thus legal, not economic: **legal risk rises monotonically with the intensity of control.** The platform is pushed to the incentive end, substituting [[optimal-contracts|Stage 10.1]]'s contractual tools for [[theory-of-firm|Stage 10.4]]'s authority — a mechanism-design experiment at the scale of millions, forced by labor law.

### ② Piece rates and labor supply: from Lazear's glass plant to Uber's drivers

The skeleton of the gig contract is the **piece rate**: $8 a delivery. It is the textbook answer to [[moral-hazard|Stage 4.5]]'s moral hazard: you cannot see effort, so pay for output and push risk and incentive onto the worker together.

**How well does it work?** The cleanest evidence is Lazear's 2000 study of Safelite, the auto-glass installer: switching from hourly wages to piece rates raised output per worker by about 44%, roughly half from the same workers trying harder and half from **selection** — fast installers arrived, slow ones left. Gig platforms push selection to its limit: no screening at the door; the piece rate sorts.

**How do drivers decide how long to work?** This is the classic battleground of [[prospect-theory|Stage 8.2]]'s reference dependence. In 1997 Camerer, Babcock, Loewenstein and Thaler examined New York cab drivers' trip sheets and found that **on high-wage days, drivers quit earlier** — a negative wage elasticity of labor supply. Their explanation: a daily income target, a number in the head (say $200); quit when you hit it, and on good days you hit it early. The target is a reference point, and falling short is a loss.

Farber (2005, 2015) pushed back with much larger data: quitting depends mainly on **hours already driven** (fatigue), not on income; reference dependence concentrates among new drivers, who exit fastest — **the market selects against it**. Crawford and Meng (2011) split the difference: income and hours targets coexist, and whichever binds first decides.

Uber's data are the sequel:

- **Sheldon (2016)**, using Uber data: drivers respond positively and substantially to surge, with little trace of income targeting. Where prices are visible in real time, the neoclassical model wins.
- **Chen, Rossi, Chevalier and Oehlsen (2019, JPE)**: reservation wages swing widely within a day and a week; taxi-style shifts would wipe out a large share of drivers' surplus. **Flexibility itself is worth a lot** — the platforms' strongest argument.
- **Hall, Horton and Knoepfle (2021)**: Uber raised fares in several cities in 2014–15. Hourly earnings rose for a few weeks and then **returned to their previous level within roughly two months** — higher earnings drew more drivers online and idle time grew. Fares up, drivers' hourly earnings unchanged, riders paying more. [[experiments-ab|Stage 16.4]]'s lesson: **an effect seen in a local experiment can vanish in general equilibrium**, where hourly earnings are pinned near the reservation wage.

Now the arithmetic. A city has 500 potential couriers with reservation wages uniform between $8 and $24 an hour (about 31 per $1 band). At $8 a task and 2 tasks an hour, hourly pay is $16, so the 250 with reservation wages below $16 log on. The evening peak needs 300.

**Option A: surge.** To get 300 online, hourly pay must reach $17.60 (a 10% surge): \(300 \times \$1.60 = \$480\) extra per hour for 50 marginal worker-hours — **$9.60 per marginal hour**. But $400 of the $480 goes to the 250 couriers who would have worked anyway: [[optimal-auctions|Stage 6.3]]'s **information rent** — you do not know whose reservation wage is low, so everyone gets the same price.

**Option B: a quest.** “Complete 6 deliveries between 6 and 9 pm, earn $12” — $4 an hour over three hours. Who responds? The 125 couriers with reservation wages between $16 and $20 — but the quest needs three consecutive hours, and suppose only 60% of them (75) can manage that; meanwhile only half of the original 250 complete 6 deliveries and collect. Total outlay \((125 + 75) \times \$12 = \$2{,}400\) for \(75 \times 3 = 225\) marginal hours — **about $10.70 per marginal hour**, dearer than surge.

So why do platforms love quests?

1. **A quest buys a whole block of time, not a single hour.** Surge pulls in people who work one hour; the quest rewards only those who work the full block — [[screening|Stage 4.3]]'s screening menu: a threshold makes “people willing to stay online for hours” identify themselves.
2. **It leaves the rider price alone.** Surge raises the fare and kills some demand; a quest is paid internally.
3. **It manufactures a reference point.** In 2017 the New York Times (Scheiber) reported Uber nudging drivers about to log off with “you're $6 away from $330.” A quest is a built-in reference point: the courier on delivery 5 sees not “one more earns $8” but “stopping now loses $12.” With [[prospect-theory|Stage 8.2]]'s loss-aversion coefficient of 2.25, a $12 bonus weighs like a $27 gain at the threshold — **the platform buys $27 of motivation for $12**. If that lifts new completers from 75 to 105, marginal hours become \(105 \times 3 = 315\), outlay \((125 + 105) \times \$12 = \$2{,}760\), and the cost falls to **about $8.80 per marginal hour** — now cheaper than surge.

The quest's costs are equally clear. **Thresholds create bunching**: whoever completes delivery 6 logs off at once, and whoever is one short pushes through — fatigue, red lights, the multitask problem of ③. For fragmented-time couriers the threshold is a bounced check. Surge has none of these problems but pays more rent. **Which is better depends on worker heterogeneity and on whether you are buying headcount or hours** — ⑤ returns to this.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Turning 250 couriers into 300: the marginal hours surge buys and the rent it pays</text><line x1="70" y1="250" x2="600" y2="250" stroke="var(--line)" stroke-width="1.5"/><line x1="70" y1="40" x2="70" y2="250" stroke="var(--line)" stroke-width="1.5"/><text x="600" y="266" text-anchor="end" font-size="11" fill="var(--muted)">couriers online →</text><text x="52" y="44" text-anchor="middle" font-size="11" fill="var(--muted)" transform="rotate(-90 52 44)">hourly pay ($) →</text><rect x="70" y="131" width="265" height="14" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="1"/><rect x="335" y="131" width="53" height="14" fill="var(--green-soft)" stroke="var(--green)" stroke-width="1"/><line x1="70" y1="215" x2="600" y2="75" stroke="var(--ink)" stroke-width="2"/><text x="470" y="104" text-anchor="start" font-size="10.5" fill="var(--ink)">labor supply = reservation wages</text><line x1="70" y1="145" x2="335" y2="145" stroke="var(--orange)" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="335" y1="145" x2="335" y2="250" stroke="var(--orange)" stroke-width="1.5" stroke-dasharray="5 4"/><text x="76" y="158" text-anchor="start" font-size="10.5" fill="var(--orange-ink)">base pay $16/h → 250 couriers</text><line x1="70" y1="131" x2="388" y2="131" stroke="var(--orange)" stroke-width="1.5"/><line x1="388" y1="40" x2="388" y2="250" stroke="var(--red)" stroke-width="1.5" stroke-dasharray="3 3"/><text x="392" y="52" text-anchor="start" font-size="10.5" font-weight="700" fill="var(--red)">target: 300</text><text x="76" y="124" text-anchor="start" font-size="10.5" fill="var(--orange-ink)">10% surge: $17.60/h → 300 couriers</text><text x="200" y="176" text-anchor="middle" font-size="10.5" fill="var(--blue)">blue: rent to the 250 already online = $400/h</text><text x="440" y="176" text-anchor="middle" font-size="10.5" fill="var(--green)">green: 50 marginal hours bought = $80/h</text><text x="335" y="264" text-anchor="middle" font-size="10" fill="var(--muted)">250</text><text x="388" y="264" text-anchor="middle" font-size="10" fill="var(--muted)">300</text><text x="64" y="149" text-anchor="end" font-size="10" fill="var(--muted)">16</text><text x="64" y="135" text-anchor="end" font-size="10" fill="var(--muted)">17.6</text><text x="64" y="219" text-anchor="end" font-size="10" fill="var(--muted)">8</text><text x="64" y="79" text-anchor="end" font-size="10" fill="var(--muted)">24</text><text x="320" y="290" text-anchor="middle" font-size="10.5" fill="var(--muted)">A quest pays only those who work the whole block, cutting the blue rent — at the price of bunching</text></svg><figcaption>500 couriers, reservation wages uniform on $8–$24. Base pay of $16 attracts 250; reaching 300 with surge means lifting everyone to $17.60 — $400 of the $480 is information rent to couriers already online, only $80 buys marginal hours. A quest screens with a threshold to pay less rent, at the cost of bunching.</figcaption></figure>

### ③ Ratings, rankings and algorithmic management: tournaments, informativeness and engineered asymmetry

Piece rates solve “how much,” not “how well.” No boss sits in the car, so the platform replaces the boss's eyes with customer ratings, behavioral metrics and algorithms.

**Ratings are a tournament.** [[tournaments|Stage 10.2]] covered Lazear and Rosen's 1981 tournament theory: when absolute output is hard to measure but rank is easy, paying by rank motivates effort and is immune to common shocks (a gridlocked city slows everyone equally). “Deactivated below 4.6” is a tournament whose prize is not being fired. The tournament's classic weakness, **sabotage**, disappears when couriers never meet; but another replaces it: **the signal comes from customers, and customers are biased.** [[reputation-systems|Stage 17.1]]'s evidence applies directly — for the same service, drivers of different race, gender or accent receive systematically different ratings, so rating-based deactivation converts customer prejudice into systematic unemployment.

**Behavioral metrics obey — or violate — the informativeness principle.** Holmström's principle from [[optimal-contracts|Stage 10.1]] says any information about effort belongs in the contract, however noisy; acceptance, cancellation and punctuality are such signals, and platforms condition on all of them. The trouble is [[optimal-contracts|Stage 10.1]]'s second half, the **multitask problem** (Holmström and Milgrom, 1991): when speed is measured and safety is not, rewarding speed punishes safety. Delivery riders' elevated accident rates, reported in many countries, have exactly this root: on-time rates are rewarded, red lights are not recorded. A contract that measures only the measurable crowds out the rest.

**Algorithmic management: engineered information asymmetry.** Rosenblat and Stark's 2016 field study of Uber drivers and the 2020 review by Kellogg, Valentine and Christin define algorithmic management as algorithms doing what managers did — directing, evaluating, disciplining. Its deepest difference: **the direction of information asymmetry is reversed.** In [[moral-hazard|Stage 4.5]] the agent knows their effort and the boss does not; here the platform knows everything and the driver does not even know where the next ride goes.

“Accept before you see the destination” is a designed information structure. If drivers saw destinations they would decline short trips and far-suburb runs — [[screening|Stage 4.3]]'s screening would leave the “bad” rides unserved. Hiding the destination is a **commitment device** ([[chicken-commitment|Stage 2.3]]): drivers must commit to the *average* ride rather than cherry-pick. Efficient for the platform; one-sided risk for the driver. As reported, Uber began showing destinations and upfront earnings to US drivers around 2022, partly because drivers' bargaining power rose in a supply crunch — [[bargaining|Stage 2.5]]'s outside option improved, and the terms followed.

**Gamification.** Badges, streaks, “3 more to unlock” — [[nudges|Stage 9.4]]'s nudges and [[present-bias|Stage 8.5]]'s present bias applied to labor: slice distant, uncertain income into near, certain mini-goals, and let a progress bar turn “not yet done” into a loss. Uber's auto-queuing of the next ride as a driver prepared to log off (Scheiber 2017) is a default.

**The missing voice.** [[reciprocity-trust|Stage 9.2]] covered Falk and Kosfeld's 2006 experiment: when a principal imposes a minimum-effort “control,” many agents reduce effort — control reads as distrust. Algorithmic management institutionalizes that: deactivation is often automatic and unappealable. [[fairness|Stage 9.1]]'s fairness preferences say people will pay to punish unfairness; on gig platforms that means quiet quitting, cherry-picking and organized log-offs. **The hidden cost of control** is not on the income statement, but it lives in the churn rate.

### ④ The platform's optimization problem: IR, multi-homing, monopsony and algorithmic wage discrimination

Now write it as [[optimal-contracts|Stage 10.1]]'s contract problem with hundreds of thousands of agents:

$$
\begin{aligned}
&\text{minimize: } \sum_t \big[\, \text{piece rate} \times \text{tasks}_t + \text{surge spend}_t\\
&\qquad\qquad + \text{quest bonuses}_t + \text{cost of dispatch priority}_t \,\big]\\
&\text{constraint 1 (supply):}\\
&\qquad \text{workers online in hour } t \ge \text{demand target}_t\\
&\text{constraint 2 (participation, IR):}\\
&\qquad \text{each worker's expected earnings} \ge \text{reservation wage}\\
&\qquad \text{(incl. other apps)}\\
&\text{constraint 3 (quality):}\\
&\qquad \text{ratings and accident rates within thresholds}\\
&\text{constraint 4 (legal):}\\
&\qquad \text{the mix's “intensity of control” below the employment line}
\end{aligned}
$$

The interesting one is constraint 2. [[mechanism-checklist|Stage 16.3]]'s checklist says the participation constraint sets the minimum you must pay; in a gig market its right-hand side is not “stay home” but **another app** — [[platform-competition|Stage 11.4]]'s **multi-homing**. Drivers run Uber and Lyft side by side and take whichever ride comes first or surges higher, so every pay cut turns within minutes into headcount on the rival's app. That is why quests became the main battlefield: a quest **pays only people loyal to this platform** (the other app's rides don't count) — [[platform-competition|Stage 11.4]]'s trick of fighting multi-homing with exclusive incentives.

**The monopsony question.** Does multi-homing actually make the market competitive? Dube, Jacobs, Naidu and Suri (2020) found a labor supply elasticity to a single platform of only about 0.1 on Amazon Mechanical Turk — cut pay by 10% and lose roughly 1% of supply — implying substantial **monopsony** power. The rebuttal: MTurk has no local substitute; ride-hailing has two or three platforms and multi-homing drivers, and the supply that flooded in after Uber's fare increase was anything but inelastic. **The honest conclusion: monopsony varies by market with the number of real outside options** — [[bargaining|Stage 2.5]] in a labor market.

**Algorithmic wage discrimination.** The most contested step. Knowing each courier's history, the platform can estimate each reservation wage and offer each a **different** quest: $8 to the person who would work for $8, $12 to the one who needs $12. Dubal (2023, Columbia Law Review) calls this “algorithmic wage discrimination”: the same work, same time and place, paid differently by an opaque model.

First the efficiency case (the steelman): this is [[price-discrimination|Stage 11.3]]'s price discrimination on the buyer side — **perfect price discrimination is efficient.** The platform buys the supply it needs at the lowest total cost; the savings can in principle become lower rider prices or more tasks; and no one is paid below their own reservation wage — participation is voluntary.

Then the fairness case. First, it reverses “information rent goes to the holder of the information”: the courier used to know their reservation wage and the platform did not, so the rent was the courier's; surveillance removes that advantage and the rent flows to the platform. Second, “low reservation wage” usually means “no alternatives” — single parents, recent immigrants, people in debt. Personalized pay gives the lowest price to those with the fewest exits, the outcome [[fairness|Stage 9.1]]'s fairness preferences reject most strongly and the one equal-pay law exists to forbid. Third, opacity is a cost in itself: when no one knows what others earn or how their price is computed, price discovery fails — one reason the EU directive demands disclosure of algorithmic logic.

### ⑤ A founder's playbook: marginal cost per instrument, rating design, transparency and the legal line

If you are building a gig platform — errands, home services, data labeling — here is how to turn the analysis into decisions. **This is not legal or investment advice.**

**Step 1: compute each instrument's marginal cost.** The question is always “what does one *marginal* worker-hour cost,” never “what does this bonus cost in total”:

- **A linear piece-rate increase** (\(\$8 \to \$8.80\) all day): the most expensive — it raises pay in every hour, including the afternoon when couriers are plentiful. Only for **all-day** undersupply.
- **Surge** (×1.1 from 6 to 9 pm): about $9.60 per marginal hour, roughly 83% rent. **Fast** (Sheldon 2016) and partly passable to riders; but it suppresses demand and triggers [[dynamic-pricing|Stage 17.2]]'s fairness backlash. For **unpredictable spikes**.
- **A quest** (6 for $12): about $10.70 per marginal hour without behavioral effects, about $8.80 with loss aversion; buys **whole blocks of online time**, best for the predictable daily peak; risks are bunching, fatigue and excluding fragmented-time couriers.
- **Dispatch priority**: almost no cash cost, but zero-sum — A's priority takes rides from B, and legally it looks most like discipline.

**Step 2: design ratings so that customer bias does not fire people for you.** [[reputation-systems|Stage 17.1]]'s toolbox applies: **shrinkage** for new couriers (pull the first 20 ratings toward the mean); a graded path of **warning → retraining → suspension → deactivation** — [[commons-ostrom|Stage 12.2]]'s Ostrom principle of graduated sanctions; and an **appeal channel**, even an asynchronous human review, because feeling controlled drains effort.

**Step 3: treat transparency as a retention investment.** Showing destinations and publishing the pay formula reduce your freedom to change prices quietly — [[chicken-commitment|Stage 2.3]]'s commitment logic: **give up some flexibility in exchange for more investment from the other side.** Facing a predictable contract, couriers are more willing to work for you alone, and in a multi-homing world retention is the most expensive asset.

**Step 4: avoid the multitask trap.** As soon as your contract rewards speed, measure and reward safety and quality too (accidents, complaints, speeding). Holmström and Milgrom's 1991 conclusion is concrete: **if a dimension truly cannot be measured, weaken the incentives on the measurable one as well** — otherwise you are buying accidents with bonuses.

**Step 5: draw the legal line.** Rank instruments by intensity of control: piece rate < surge < quest < dispatch priority / acceptance-rate penalties < rating deactivation < mandatory shifts. The further right, the higher the reclassification risk; the line differs by jurisdiction and moves. Add “\(\text{compliance cost} \times \text{probability of reclassification}\)” as a hidden cost of each instrument in Step 1.

**The investor's lens.** A gig platform's gross margin depends on the **incentive cost curve**: what the next marginal hour costs and how that moves with scale and competition. Multi-homing steepens it (when the rival launches a bonus you must follow); regulation shifts it up (employee classification is a fixed cost on the whole curve). Watch incentive spend as a share of gross revenue, and the classification docket. The counter-market is **worker-side tooling**: apps that compare platforms' offers raise outside options ([[bargaining|Stage 2.5]]) and squeeze the monopsony rent.

### ⑥ The AI era: personalized quests, human-in-the-loop gig work, and when the “worker” is an agent

AI amplifies every tool in the first five sections.

**Individual-level dynamic incentives.** With a model that estimates each person's reservation wage, ④'s wage discrimination becomes one price per person per hour: the model thinks you will log off $40 short of your target? Here is “3 more for $15.” This is [[ai-debias-hypernudge|Stage 19.5]]'s **hypernudge** — real-time, personalized prompts built on your behavioral data. On efficiency it approaches perfect price discrimination; on ethics it targets each person's most fragile threshold. As reported, the EU's AI Act and Platform Work Directive impose transparency and human-oversight requirements on such decisions. The demo's “personalized quests” switch shows both effects: cost falls, and the bonus Gini among people who completed the same quest rises.

**Human-in-the-loop AI gig work.** Data labeling, RLHF rating and content moderation are the new branch of the gig economy, with identical incentive problems: per-item pay, sampled quality checks, rankings, fast-versus-accurate multitasking. [[mechanism-design-for-ai|Stage 19.2]] writes RLHF as a principal–agent problem: rating quality determines alignment quality. If raters' contracts reward throughput alone, you get a model that has learned to please fast readers — **the multitask problem gets written directly into the model's weights.**

**When the “worker” is an agent.** Delivery robots, autonomous fleets, LLM agents bidding for jobs on freelance marketplaces ([[ai-agents-players|Stage 19.1]]). When supply is AI, every constraint changes: the participation constraint is an operating cost, not a reservation wage; loss aversion, present bias and fairness preferences all switch off (you cannot nudge a robot with “only $6 away”); ratings remain a useful signal, but discrimination is replaced by fake reviews and collusion ([[dao-sybil|Stage 18.4]]'s Sybil attacks). The contract collapses into a pure mechanism: a multi-agent auction in which the lowest-cost agent takes the task and rents go to zero. Human couriers' outside option is then priced by machines' cost curve — [[founder-strategy-ai|Stage 19.6]] takes it from there.

**Worker-side AI.** The reverse is also happening: agents that monitor several apps and arbitrage across quests undo ④'s price discrimination — when every courier can compute every platform's offer, the edge behind personalized quests disappears.

**Honest limits.** First, the evidence on gig welfare is contested: Chen et al.'s (2019) value of flexibility is real, and so is the low effective hourly pay after depreciation, insurance and idle time — the same job can be preferred to employment and still pay below the minimum wage. Second, “algorithmic management” is partly hype: on-demand scheduling and dynamic pricing are ordinary operations, automated; what is new is the direction and scale of the asymmetry. Third, **classification law, not economics, may decide the shape of this industry**: if drivers are ruled employees in the major markets, most of these instruments will be replaced by a rota — and the gig platform becomes Coase's firm again, with an app attached.

## @analogy
Imagine you run a volunteer fire brigade that can only be organized by *calling out*. You cannot order anyone onto tonight's shift — they are not your employees — but alarms cluster between 6 and 9 pm, you need 30 people on station, and at $50 per call-out only 25 show up.

You have several ways to call. First: “Tonight, $55 per call-out!” Thirty come — but the 25 who would have come anyway also pocket the extra $5; most of your money is *thanking*, not *buying*. Second: “Stay the full three hours and get an extra $12.” Only people willing to sit out the whole evening respond; and at 8:30 the ones half an hour short sit rigidly in their chairs however tired they are — the $12 is already “their money,” and leaving would be a loss. Third: you quietly text each person a different number — $8 to those who need the money most, $15 to those who barely care. Total outlay is lowest; but the moment they compare notes in the station, you will never get anyone out again.

Add two rules. Rescued residents rate the firefighters and you stop calling those with low scores — until you notice some residents score firefighters with foreign accents lower. You rank crews by arrival time — until someone runs a red light for the ranking.

That is what a gig platform does every evening: it uses prices, thresholds, reference points, rankings and information to replace one sentence it is not allowed to say — “you're on tonight.” Each call comes with a bill: surge pays rent, quests cause bunching, personalization wounds fairness, rankings amplify bias, speed crowds out safety. The designer's job is not to find a call without a bill — there is none — but to know what is on each bill and choose a mix you can afford and can say out loud.

## @misconceptions
- **“Gig platforms just want to avoid payroll taxes; all this ‘incentive design’ is a fig leaf.”** — Lower labor cost is certainly a major motive for the contractor model, but it is not why incentive design exists. If a platform converted every driver to an employee tomorrow, it would face exactly the same problem: matching supply to demand across hours and neighborhoods. Only the toolbox changes — employees can be scheduled (command), contractors can only be incentivized (price). Seeing that is what lets you understand why the legal definition of “control” directly changes which tools a platform may use, not merely what they cost.
- **“Quests are cheaper than surge because the total bonus bill looks smaller.”** — Compare the **cost per marginal worker-hour**, never the total. In this lesson's numbers, without behavioral effects the quest (about $10.70 per marginal hour) is actually dearer than surge ($9.60), because it also pays people who would have worked the whole block anyway. The quest's real advantages are that it buys whole blocks of time, leaves the rider price alone and exploits loss aversion; its real costs are bunching and fatigue at the threshold. The choice depends on whether you are buying headcount or hours and on how many workers are reference-dependent.
- **“The cab-driver income-target result proves all drivers are ‘irrational’.”** — The evidence is far more mixed. Camerer et al. (1997) did find negative wage elasticities, but Farber's larger samples (2005, 2015) show most drivers quit on hours (fatigue) rather than income, with reference dependence concentrated among novices who exit fastest; Sheldon (2016) finds strong positive responses to surge in Uber data. The sensible reading: reference dependence is real but heterogeneous, markets partly select against it, and platform quest design deliberately manufactures it.
- **“Algorithmic management just swaps the boss for an algorithm — nothing new.”** — Half true. On-demand scheduling, dynamic pricing and performance rankings are automated versions of ordinary management. What is new is, first, the **direction** of information asymmetry — the principal (platform) knows almost everything and the agent (driver) does not even know the next destination — and, second, **scale**: one parameter change acts on hundreds of thousands of people at once, often with no human review or appeal. Those two features turn Falk–Kosfeld's hidden cost of control and the amplification of customer bias into structural problems rather than the failings of individual managers.
- **“Personalized bonuses are voluntary for everyone, so there is no fairness problem.”** — Voluntary participation only guarantees that nobody earns less than their own reservation wage (the participation constraint); it says nothing about equal pay for equal work or about who gets the rent. Personalized quests transfer the information rent that used to go to couriers entirely to the platform and systematically pay the lowest price to those with the fewest outside options. The efficiency argument (approaching perfect price discrimination, lowest total cost) stands, but it collides head-on with [[fairness|Stage 9.1]]'s fairness preferences, equal-pay law and the transparency that price discovery needs. Both sides have to be stated — “voluntary” does not settle it.

## @quiz
1. Why do gig platforms rely on piece rates, bonuses and ratings rather than simply scheduling shifts? Using this lesson's framework, the most accurate answer is:
   - [ ] Because scheduling is technically impossible at that scale
   - [x] Because scheduling is “control,” and control is the core legal test for employment — it would saddle the platform with employee costs
   - [ ] Because drivers dislike fixed hours
   - [ ] Because piece rates are always more efficient than hourly wages
   > Coase's firm replaces prices with commands, but commands over hours, methods and the right to refuse tasks are exactly what courts use to distinguish employees from contractors. A platform that schedules gets reclassified as an employer, so it is forced to use only incentive instruments — mechanism design imposed by labor law. Drivers' taste for flexibility is real (Chen et al. 2019), but it is a consequence, not the legal constraint itself.

2. 500 couriers, reservation wages uniform on $8–$24 per hour; base pay yields $16 an hour and 250 log on. To get 300 online you use a uniform surge that lifts hourly pay to $17.60. What is the cost per marginal worker-hour, and what share is rent to couriers who were already working?
   - [ ] $1.60; no rent
   - [ ] $3.20; about half is rent
   - [x] $9.60; about \(400/480 \approx 83\%\) is rent
   - [ ] $17.60; all of it is rent
   > The extra outlay is \(300 \times \$1.60 = \$480\) per hour for 50 marginal hours: \(\$480 \div 50 =\) **$9.60 per marginal hour**. Of that, \(250 \times \$1.60 = \$400\) goes to couriers who would have worked anyway — the information rent that a uniform price cannot avoid, and exactly what threshold quests try to cut.

3. Hall, Horton and Knoepfle (2021) found that after Uber raised fares, drivers' hourly earnings returned to their previous level within about two months. What does this most directly show?
   - [x] Labor supply responds to higher earnings: new drivers flooded in and lowered everyone's utilization — a general-equilibrium effect wiped out the partial effect
   - [ ] Drivers have income targets and log off once they hit them
   - [ ] Uber subsequently cut fares again
   - [ ] Rider demand is perfectly inelastic
   > A general-equilibrium lesson: fares up → hourly earnings up briefly → more drivers online → more idle time → hourly earnings back to roughly the reservation wage. An effect seen in a local experiment ([[experiments-ab|Stage 16.4]]) can disappear once the market re-equilibrates. It also shows ride-hailing supply is far from inelastic — a point against the strong monopsony view.

4. A delivery platform ranks couriers by on-time rate to set dispatch priority, and accident rates rise. In [[optimal-contracts|Stage 10.1]]'s terms, what is this, and what is the most sensible fix?
   - [ ] A tournament sabotage problem; fix it by keeping couriers from knowing each other
   - [ ] An adverse selection problem; fix it by raising the sign-up bar
   - [ ] A reference-dependence problem; fix it by removing all quests
   - [x] A multitask problem: speed is measured and safety is not, so rewarding speed punishes safety; fix it by adding safety metrics to the ranking or weakening the speed incentive
   > Holmström and Milgrom's 1991 multitask model: when one dimension is measurable and another is not, strong incentives on the measurable one crowd effort out of the other. The fix is to measure and reward safety (accident rates, speeding records) or, if it truly cannot be measured, to weaken the incentive on speed as well — otherwise you are buying accidents with bonuses.

5. A platform uses AI to estimate each courier's reservation wage and pushes each a “personalized quest” pitched exactly at their psychological threshold. Which statement is NOT an accurate description from this lesson?
   - [ ] It approaches perfect price discrimination on the buyer side and can hit the supply target at the lowest total cost
   - [ ] It transfers the information rent that used to go to couriers to the platform and systematically pays the lowest price to those with the fewest outside options
   - [x] Because everyone participates voluntarily, it is uncontroversial on both efficiency and fairness grounds
   - [ ] It is [[ai-debias-hypernudge|Stage 19.5]]'s hypernudge in a labor market, and several jurisdictions are reportedly demanding algorithmic transparency in response
   > Option C is the inaccurate one. Voluntary participation only satisfies the participation constraint; it resolves neither equal pay for equal work, nor the distribution of rent, nor the transparency price discovery needs. The lesson's position is that the efficiency case (A) holds, the fairness critique (B) also holds, and both must be stated; D describes the regulatory response.

## @further
- [Lazear (2000), “Performance Pay and Productivity”, AER — the Safelite piece-rate study: output up about 44%, half effort, half selection](https://www.aeaweb.org/articles?id=10.1257/aer.90.5.1346)
- [Camerer, Babcock, Loewenstein & Thaler (1997), “Labor Supply of New York City Cabdrivers: One Day at a Time”, QJE — where the income-targeting debate began](https://doi.org/10.1162/003355397555244)
- [Chen, Rossi, Chevalier & Oehlsen (2019), “The Value of Flexible Work: Evidence from Uber Drivers”, JPE — how much flexibility is worth](https://doi.org/10.1086/702171)
- [Dube, Jacobs, Naidu & Suri (2020), “Monopsony in Online Labor Markets”, AER: Insights — labor supply elasticity of about 0.1 on MTurk](https://www.aeaweb.org/articles?id=10.1257/aeri.20180150)
- [Rosenblat & Stark (2016), “Algorithmic Labor and Information Asymmetries: A Case Study of Uber's Drivers”, IJoC — the classic field study of algorithmic management](https://ijoc.org/index.php/ijoc/article/view/4892)
