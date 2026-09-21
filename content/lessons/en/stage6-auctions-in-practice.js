export default {
  id: "auctions-in-practice",
  stage: 6,
  order: 6,
  title: "Auctions in Practice: Treasuries, IPOs, Collusion & Design Failures",
  difficulty: "core",
  prereqs: ["four-auctions", "winners-curse", "combinatorial-auctions"],

  oneLiner:
    "The last five lessons gave you auction theory's most elegant results: revenue equivalence, the winner's curse, Myerson's reserve price, combinatorial auctions, GSP. This lesson is about **why those results are often not what decides the outcome**. In 2000, six European countries sold 3G licenses for the same technology to the same bidders, and revenue per head differed by a factor of roughly 30. The difference was not in the theorems — it was in **collusion, entry and predation** (Klemperer 2002). Why the US Treasury changed its auction rules, why Google went public by Dutch auction, why eBay gets sniped, how many buyers to invite when you sell your company: this lesson takes auction theory from the blackboard to the field, and ends with a practitioner's checklist.",

  intuition: `
In the spring of 2000 the British government auctioned five 3G mobile licenses: thirteen bidders, 150 rounds, roughly £22.5 billion — about €650 for every person in the country, the largest auction in history at the time. Three months later the Netherlands sold the same kind of licenses under almost identical rules and got about €170 per head; a few months after that Switzerland got about €20 — less than a thirtieth of the British figure. Same technology, same firms, same year, and the results differed by an order of magnitude.

Fresh from the previous five lessons, you will look for a theoretical explanation — reserve prices? common values? sealed versus open? The answer is deflating: **none of these was the main cause**. Paul Klemperer of Oxford, a designer of the British auction, wrote a 2002 paper with the blunt title “What Really Matters in Auction Design.” His conclusion: the elegant textbook results come second. What comes first are three old-fashioned things: **bidders collude, bidders stay away, and strong bidders scare weak ones off**.

Consider why. Revenue equivalence (Stage 6.1) holds for a fixed number of independent bidders, but in practice that number is **endogenous**. With five licenses and exactly five incumbents, why would a new firm spend tens of millions on due diligence to fight five incumbents in an ascending auction, where the higher-value bidder can always top you? The weak bidder knows it will lose, so it stays home; five firms split five licenses and the price stops at the reserve. That is how the Netherlands lost.

Now consider collusion. In 1999 Germany auctioned GSM spectrum in ten blocks, with a rule that each new bid had to exceed the standing bid by at least 10%. In the first round Mannesmann bid DM 18.18 million on blocks 1–5 and DM 20 million on blocks 6–10. Note that 18.18 × 1.1 ≈ 20. T-Mobile understood: “You take 1–5, I take 6–10, we settle at 20 million, and nobody raises.” In the second round T-Mobile did exactly that, and the auction ended. Two firms divided a market using nothing but the decimal places of a bid. **Every public round of an ascending auction is a telegraph line for colluders.**

The theme of this lesson: **theory tells you where the equilibrium is; practice tells you what breaks it.** For founders and investors, who will eventually stand on one side of an auction or the other, **knowing where auctions fail is worth more than knowing where they are optimal**.

**In this lesson we break it into six pieces:**

- **① Klemperer's thesis and the natural experiment of 2000: same technology, 30× the revenue**
- **② Collusion: why ascending auctions are a cartel's friend and sealed bids its enemy**
- **③ Treasuries and IPOs: uniform vs discriminatory pricing, bookbuilding vs Dutch auction**
- **④ Entry, predation and “one more bidder”: Bulow–Klemperer in the field, and sniping on eBay**
- **⑤ Applications for founders and investors: selling a company, procurement, NFTs, ad-tech and AI bidding agents**
- **⑥ The practitioner's checklist, and its honest limits**
`,

  mechanics: `
### ① Klemperer's thesis and the natural experiment of 2000: same technology, 30× the revenue

Klemperer's 2002 thesis compresses into one sentence: **auction design succeeds or fails mainly on preventing collusion, attracting entry and deterring predation — not on the textbook theorems.** The theorems hold “given n independent bidders,” but in practice n is determined by the rules (the Bulow–Klemperer theorem of Stage 6.3 is the mathematical version of this sentence).

The European 3G auctions of 2000–01 were a natural experiment: one technology, largely the same bidders, months apart. All figures are rough revenue per head, in euros:

- **United Kingdom (March–April 2000)**: 5 licenses, 4 incumbents. The government initially had only 4 licenses, for which Klemperer and Binmore designed an “Anglo-Dutch” hybrid (below); when a fifth license became available they switched to a plain ascending auction and **reserved the largest license for a new entrant**. Thirteen bidders, 150 rounds, **about €650 per head**.
- **Netherlands (July 2000)**: copied the British rules, but with **5 licenses for 5 incumbents**. Potential entrants could see they would lose an ascending auction and teamed up with incumbents beforehand. The one independent entrant left, Versatel, received a letter from the incumbent Telfort's lawyers suggesting that continuing to bid was “not in its own interest,” and withdrew. Five firms split five licenses: **about €170 per head**, under a third of the forecast.
- **Italy (October 2000)**: 5 licenses, 6 bidders. One weak bidder dropped out after two days, leaving 5 for 5: **about €240 per head**.
- **Switzerland (November–December 2000)**: 4 licenses, 9 initial registrants. In the weeks before the auction the government allowed joint bidding; the bidders promptly consolidated into 4 and paid the reserve: **about €20 per head**.
- **Germany (July–August 2000)**: 12 blocks, each bidder taking 2 or 3, so the bidders themselves decided whether there would be 4, 5 or 6 licenses. Six bidders could have settled at 2 blocks each in a few rounds at a low price — exactly what Austria did a few months later under the same rules (**about €100 per head**). Germany got **about €615 per head** only because the two strongest incumbents kept trying to squeeze the field to five, failed, and pushed prices up on the way. Klemperer's verdict: luck, not design.
- **Denmark (September 2001)**: the market had crashed, yet a **sealed-bid** auction for 4 licenses still raised **about €95 per head**, roughly twice expectations — while Belgium and Greece, using ascending auctions in the same period, got only the reserve.

<figure><svg viewBox="0 0 680 320" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="340" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">European 3G auctions 2000–01: licenses vs incumbents decided revenue</text><line x1="50" y1="250" x2="360" y2="250" stroke="var(--line)" stroke-width="1.5"/><line x1="50" y1="250" x2="50" y2="60" stroke="var(--line)" stroke-width="1.5"/><text x="40" y="150" text-anchor="middle" font-size="10" fill="var(--muted)" transform="rotate(-90 40 150)">Revenue per head (≈ €)</text><rect x="60" y="80" width="36" height="170" fill="var(--orange)"/><text x="78" y="74" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">650</text><text x="78" y="266" text-anchor="middle" font-size="11" fill="var(--ink)">UK</text><text x="78" y="281" text-anchor="middle" font-size="9.5" fill="var(--muted)">5 lic / 4 inc</text><rect x="110" y="89" width="36" height="161" fill="var(--orange)"/><text x="128" y="83" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">615</text><text x="128" y="266" text-anchor="middle" font-size="11" fill="var(--ink)">Germany</text><text x="128" y="281" text-anchor="middle" font-size="9.5" fill="var(--muted)">4–6 lic / 7 bid</text><rect x="160" y="187" width="36" height="63" fill="var(--blue)"/><text x="178" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">240</text><text x="178" y="266" text-anchor="middle" font-size="11" fill="var(--ink)">Italy</text><text x="178" y="281" text-anchor="middle" font-size="9.5" fill="var(--muted)">5 lic / 6→5 bid</text><rect x="210" y="206" width="36" height="44" fill="var(--red)"/><text x="228" y="200" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">170</text><text x="228" y="266" text-anchor="middle" font-size="11" fill="var(--ink)">Neth.</text><text x="228" y="281" text-anchor="middle" font-size="9.5" fill="var(--muted)">5 lic / 5 inc</text><rect x="260" y="224" width="36" height="26" fill="var(--red)"/><text x="278" y="218" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">100</text><text x="278" y="266" text-anchor="middle" font-size="11" fill="var(--ink)">Austria</text><text x="278" y="281" text-anchor="middle" font-size="9.5" fill="var(--muted)">12 blocks / 6 bid</text><rect x="310" y="245" width="36" height="5" fill="var(--red)"/><text x="328" y="239" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">20</text><text x="328" y="266" text-anchor="middle" font-size="11" fill="var(--ink)">Switz.</text><text x="328" y="281" text-anchor="middle" font-size="9.5" fill="var(--muted)">4 lic / 9→4 bid</text><text x="205" y="304" text-anchor="middle" font-size="10" fill="var(--muted)">Teal: entrants came · Blue: entrant quit early · Red: licenses = bidders</text><text x="525" y="52" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">The Anglo-Dutch hybrid</text><rect x="400" y="62" width="250" height="44" rx="6" fill="var(--orange-soft)" stroke="var(--orange-line)"/><text x="525" y="80" text-anchor="middle" font-size="10.5" fill="var(--ink)">Stage 1: English ascending auction</text><text x="525" y="96" text-anchor="middle" font-size="10" fill="var(--muted)">price rises until only L + 1 bidders remain</text><defs><marker id="arrowAIPen" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--orange)"/></marker></defs><path d="M525 106 L525 128" stroke="var(--orange)" stroke-width="2" marker-end="url(#arrowAIPen)"/><rect x="400" y="132" width="250" height="44" rx="6" fill="var(--blue-soft)" stroke="var(--blue)"/><text x="525" y="150" text-anchor="middle" font-size="10.5" fill="var(--ink)">Stage 2: one sealed first-price bid</text><text x="525" y="166" text-anchor="middle" font-size="10" fill="var(--muted)">L + 1 finalists each bid at or above the standing price</text><path d="M525 176 L525 198" stroke="var(--orange)" stroke-width="2" marker-end="url(#arrowAIPen)"/><rect x="400" y="202" width="250" height="44" rx="6" fill="var(--green-soft)" stroke="var(--green)"/><text x="525" y="220" text-anchor="middle" font-size="10.5" fill="var(--ink)">Top L final bids each win a license</text><text x="525" y="236" text-anchor="middle" font-size="10" fill="var(--muted)">weak bidders can win → they enter; strong ones can't coast</text><text x="525" y="270" text-anchor="middle" font-size="10" fill="var(--muted)">open stage discovers prices; sealed stage kills “the strong always win”</text></svg><figcaption>Left: rough revenue per head in six countries (Klemperer 2002). What decided revenue was not an auction theorem but whether licenses outnumbered incumbents, whether entrants showed up, and whether bidders were allowed to merge beforehand. Right: the Anglo-Dutch hybrid Klemperer designed for the UK, which uses a sealed final round to keep entrants in the game.</figcaption></figure>

Three regularities jump out. **Every country where licenses ≤ incumbents failed** (Netherlands, Switzerland, Austria), because entrants could compute that they would lose an ascending auction. **Allowing pre-auction mergers or joint bids legalizes collusion** (Switzerland). And **sealed bids rescued Denmark in a dead market**, because a sealed bid makes incumbents fear that someone might bid high.

The **Anglo-Dutch hybrid** is Klemperer's engineering answer (right panel). Run an ascending auction to discover prices and shake out the hopeless; when L + 1 bidders remain, take one sealed first-price bid from each. **A weak bidder now knows it has a chance** (strong bidders shade — the first-price logic of Stage 6.1), so it enters; strong bidders know weak ones may enter, so they cannot sit back and divide the spoils. The cost is a little efficiency: the sealed round occasionally hands a license to a slightly lower-value bidder. Next to the entry variable, Klemperer judged, that loss is trivial.

### ② Collusion: why ascending auctions are a cartel's friend and sealed bids its enemy

Stage 3.4 gave the logic of cartels: collusion survives only if members can monitor and punish. **An ascending auction supplies both for free — monitoring (every bid is public) and punishment (touch my block and I raise the price on yours)** — which makes it a cartel's paradise. Some real techniques:

**Technique one: talk with your bids.** Germany's “18.18” of 1999 is the cleanest case (see the intuition section). Grimm, Riedel and Wolfstetter (2003) showed it is a low-price equilibrium: whoever grabs an extra block invites certain retaliation. The FCC's early spectrum auctions saw the same trick as “code bidding”: bidders wrote a market's number into the last three digits of a bid, telling rivals “touch this market and I go after yours” (Stage 6.4 described the FCC's later move to fixed bid increments; Cramton and Schwartz 2000 documented the history).

**Technique two: rotation and side payments.** Porter and Zona (1993) studied Long Island highway tenders and found that cartel members' “phantom” bids bore no relation to their costs and were implausibly high — their only job was to make the designated winner look contested. Pesendorfer (2000) studied school-milk tenders: the Florida cartel divided the spoils with **side payments**, the Texas cartel by **territory**, and the two forms left different fingerprints in the bid data.

**Technique three: the auction-house ring.** Dealer rings at antiques auctions refrain from bidding against each other so one member wins cheaply, then hold a private “knockout” auction afterwards and share the difference. Graham and Marshall (1987) gave the theory; Asker (2010) confirmed the arithmetic from the internal ledger of a North American stamp-dealer ring.

Numbers: five bidders with values 100, 90, 80, 70, 60, reserve 20. Normal ascending auction: 100 wins and pays 90. Top two form a ring: 100 pays 80. **All five join**: 100 pays 20.

Why are sealed bids a cartel's enemy? Robinson (1985) supplied the mechanism: **in second-price or ascending auctions a ring is self-enforcing; in first-price sealed-bid auctions it is self-destroying.** In the ascending auction the designated winner bids its true value, 100; a member with value 90 who wants to cheat can only push the price above 90, gaining nothing — the ring is stable. In a first-price sealed auction the designated winner, to save money, bids only the reserve, 20; the member with value 90 can secretly bid 21, win, and pocket 69 — cheating pays handsomely, and the ring collapses. **So to fight collusion, use sealed bids, or at least hide bidder identities and round-by-round bids.**

How do you catch it? Bajari and Ye (2003) proposed two testable “fingerprints of competition”: **conditional independence** (controlling for costs, rivals' bids should be uncorrelated) and **exchangeability** (the same costs should produce the same bid function whoever is bidding). Colluders usually violate both. Detection is only the first step; what breaks cartels is the **leniency program** of Stage 3.4 — the first member to confess goes unpunished, turning the cartel into its own prisoner's dilemma.

### ③ Treasuries and IPOs: uniform vs discriminatory pricing, bookbuilding vs Dutch auction

**Treasury auctions** are the largest routine auctions in the world. For decades the US Treasury used **discriminatory (pay-your-bid)** auctions. In 1991 Salomon Brothers submitted unauthorized bids in customers' names to evade the 35%-per-bidder limit, cornered most of a two-year note issue, and squeezed the shorts. The Treasury began experimenting with **uniform-price** auctions in 1992 and switched fully in November 1998: all winners pay the same clearing price.

In theory the uniform-price auction is the multi-unit cousin of the Vickrey auction (Stage 6.1): small bidders need not guess the market price, the winner's curse (Stage 6.2) is milder, participation is broader. But **it is not a free lunch**. Wilson (1979) and Back and Zender (1993) showed that uniform-price auctions have a family of “collusive-looking” equilibria: bidders submit very steep demand schedules, so anyone who asks for a little more drives the price up sharply; nobody asks for more, and the price collapses. No actual collusion is needed — it is a one-shot Nash equilibrium, the **demand reduction** of Stage 6.4.

A two-bidder, two-unit example: both value their first unit at 100 and their second at 80; the reserve is 10. If both demand two units, demand 4 exceeds supply 2 and the price is bid up to 80. If both demand one, the price stays at 10 — each gets a unit and saves 70 — and **“demand one” is a best response to “demand one”**: asking for a second unit raises the price on both of yours. The Treasury's own evaluation (Malvey and Archibald 1998) found broader participation and slightly better or unchanged prices after the switch, with none of the theoretical collapse — probably because Treasury bidders are numerous and demand is dispersed. **Theory identifies the risk; data decides the trade-off.**

**IPOs** are another vast auction that is usually not called one. The dominant method is **bookbuilding**: the bank collects indications from institutions (“how much at what price?”), then sets the price and allocates. The price is systematically low: Jay Ritter's data show US IPOs averaging first-day returns of roughly 15–20% over the long run, above 60% in the 1999–2000 bubble, with “money left on the table” in those two years running to tens of billions of dollars. Why would issuers accept that? Three complementary explanations:

- **Rock's (1986) winner's-curse explanation**: good issues are oversubscribed by informed investors, so the uninformed get little; bad issues are shunned by the informed, so the uninformed get everything. The uninformed systematically win the bad ones (Stage 6.2). To keep them in the market, average underpricing is necessary.
- **Benveniste and Spindt's (1989) information-extraction explanation**: bookbuilding is a **mechanism** in the sense of Stage 5.2 — the bank trades “tell the truth and you get a bigger allocation” for institutions' honest demand; underpricing is the information rent paid to the informed. This best explains why bookbuilding has driven auctions out worldwide (Sherman 2005).
- **The bank's-rent explanation**: underpriced shares are gifts the bank hands to favored clients; issuers don't complain because loss aversion keeps them focused on “how much I'm up on my last round” rather than “how much I left behind” (Loughran and Ritter 2002 — an application of Stage 8.2's prospect theory).

In 2004 Google bypassed the system and went public by **Dutch auction** (uniform price): investors submitted price–quantity bids and the company priced at the clearing level. The initial range of $108–135 was cut to $85–95, the offer priced at $85, raising about $1.67 billion, and the stock closed the first day near $100, up roughly 18% — about bookbuilding's average underpricing. Most later issuers returned to bookbuilding. The lesson is not “auctions don't work” but: **when buyers must be paid to produce information, pure price competition drives the information producers away** — the central tension of “selling a company” in ⑤.

### ④ Entry, predation and “one more bidder”: Bulow–Klemperer in the field, and sniping on eBay

The Bulow–Klemperer theorem (1996) from Stage 6.3 says: **an ascending auction with no reserve and one extra bidder raises more revenue than the optimal reserve — indeed any optimal mechanism — applied to the original n bidders.** Work it through: two bidders with values uniform on 0–100. No reserve: revenue is the expected second-highest value, 100/3 ≈ 33.3. Myerson's optimal reserve of 50 lifts it to 5/12 × 100 ≈ 41.7. Add a **third bidder** with no reserve: the expected second-highest of three is 100 × 2/4 = 50. One more bidder beats the cleverest rule.

So the first priority is **getting people in the room**, the second **not letting the strong scare them out**. The toolbox:

- **Set-asides and bidding credits**: the UK reserved its largest 3G license for a new entrant; the FCC gives small businesses bidding credits of 25–35% (Stage 15.2 covers how the 1996 C-block set-aside produced mass defaults — every tool has side effects).
- **The Anglo-Dutch hybrid**: give weak bidders a sealed final round in which they can win (①).
- **Suppress predatory signals**: incumbents often announce that “we will outbid you no matter what.” This is the reputation game of Stage 3.3: an incumbent facing a sequence of markets may genuinely pay any price in this one to frighten off future entrants, so the threat is sometimes credible. The designer can **hide bidder identities and round-by-round bids**, so the threat cannot be executed inside the auction and the entry deterrence of Stage 11.2 loses its loudspeaker.

Now a different kind of design failure: **sniping on eBay**. eBay runs a second-price proxy auction, which in theory should make truthful bidding optimal, as in a Vickrey auction. But Roth and Ockenfels (2002) found that in a large share of eBay auctions the final bid arrived in the last minutes or seconds, whereas on Amazon's auctions, which used a **soft close** (any bid in the final 10 minutes extends the auction), sniping was almost absent. Why is sniping rational under a **hard close**?

- **It beats incremental bidders.** Many people don't enter their true maximum; they raise a little each time they are outbid. Suppose an incremental bidder with value 100 stands at 65 and a sniper's value is only 90. If the sniper bids 90 early, the incremental bidder chases to 91 and above. If the sniper bids 90 in the last second, there is no time to react and the sniper wins at about 66 — **the lower-value bidder wins, and pays less.** Under a soft close the auction extends, the incremental bidder chases past 90, and the higher value wins again.
- **It hides information.** Antiques and collectibles carry a common-value component (Stage 6.2); an early high bid tells everyone “an expert likes this” and invites followers.

The data agree: on eBay experienced bidders snipe more; on Amazon, the reverse. **The same “truth-telling” mechanism with a different closing rule produces different equilibrium behavior.**

### ⑤ Applications for founders and investors: selling a company, procurement, NFTs, ad-tech and AI bidding agents

**Selling a company.** You are the founder and the board has decided to sell. The banker will ask: how many buyers do we invite, and do we run open rounds or one round of sealed final offers? Bulow–Klemperer answers the first question directionally. If buyers' values are roughly uniform on 50–150, the expected price in an ascending process is the second-highest value: about 100 with 3 bidders, 117 with 5, 128 with 8. **Each additional buyer is worth more than any negotiating trick** — net of two costs: leak risk and management time grow with the number of parties, and buyers who know the field is crowded stop doing serious valuation work (the Benveniste–Spindt tension). The usual compromise is two rounds: a wide round of non-binding indications, then 3–5 parties in diligence followed by **sealed final offers** — which lets weaker buyers believe they have a chance and stops stronger buyers playing “18.18” with each other. The **go-shop clause** (30–45 days after signing during which the seller may solicit higher offers at a reduced break-up fee) is the contractual version: manufacture one more round of entry after signing.

**Procurement (reverse auctions).** Procurement is the mirror image of an auction, and so are its problems — **win with a low bid, then renegotiate “because circumstances changed.”** It is the winner's curse in reverse: the winner is not the most accurate estimator but the most optimistic or cunning. Example: three bidders at 95, 100 and 110; a fourth bids 80, wins, then pushes the contract to 110 through change orders. Three defenses: **scoring auctions** (Che 1993 — price, quality and schedule combined by formula); **abnormally-low-tender rules** — the EU directive requires the buyer to question an “abnormally low” bid, and Spain's rule is mechanical: with three or more bidders, a bid more than roughly 10% below the average of the others is presumed “reckless” and must be justified or excluded; and **performance bonds and track records** (Stage 17.1's reputation systems). Decarolis (2014) found that when Italy moved from average-bid to lowest-bid awards, lowballing and overruns rose sharply — **choose the format together with the question of whether the contract can be enforced.**

**NFTs and fee auctions.** In the 2021 NFT boom, fixed-price mints produced “gas wars”: thousands of people competing for the same block could only jump the queue by paying higher fees, which often exceeded the price of the NFT itself — a badly designed first-price auction. Platforms such as Art Blocks switched to **Dutch-auction mints**, price descending from a high start, spreading demand over time. The deeper fix was at the protocol layer: Ethereum's EIP-1559 (August 2021) replaced the first-price fee auction with an algorithmic base fee plus a tip, so users no longer guess what others will pay (Stage 18.3; Roughgarden's 2021 analysis: the main benefit is that **honest bidding becomes approximately optimal**).

**Ad-tech intermediaries.** The GSP and VCG of Stage 6.5 assume a single auctioneer, but display advertising passes through several layers of intermediaries, each of which may re-auction the bid; Google's 2019 move to a first-price exchange was partly a response to the gap between first and second price being captured in the middle.

**The AI era.** Bidding is increasingly algorithmic. Banchio and Skrzypacz (2022) showed in simulation that reinforcement-learning bidders learn to bid low together in **first-price** auctions but not in second-price ones — the reverse of Robinson (1985) — because the algorithms play a **repeated game** of thousands of auctions a day (Stage 3.1), which restores the punishment channel (Stage 19.1). Meanwhile compute and model access are themselves being auctioned (Stage 19.3), and their designers are re-running the 2000 telecom regulators' choices: how many providers, how many “licenses,” will entrants come?

The above is a framework and a set of historical cases, **not investment or legal advice**.

### ⑥ The practitioner's checklist, and its honest limits

Klemperer (2002, 2004) and Milgrom's 2004 Putting Auction Theory to Work compress into six rules:

1. **People beat rules.** Ask “how do we get more serious bidders?” before “which format?”
2. **Assume they will collude, then make it hard.** Sealed bids; anonymity; no round-by-round disclosure of bids or identities; fixed bid increments (closing the 18.18 and code-bid channels); no pre-auction joint bidding; Bajari–Ye style screening of the data afterwards.
3. **Protect entrants.** Set-asides, credits, the Anglo-Dutch hybrid; never let an incumbent's “we always win” be executable inside the rules.
4. **Touch complements only if you must.** Combinatorial auctions (Stage 6.4) solve the exposure problem, but their complexity itself drives bidders away.
5. **Keep it simple for bidders.** The more complex the rules, the more the cost of understanding them acts as an entry barrier that favors the big players.
6. **Test before going live.** The FCC, the UK 3G auction and the Milgrom–Wilson incentive auction were all run in the laboratory first (Stage 16.4); the gap between paper equilibria and human behavior can only be measured experimentally.

Then the honest limits. **Every rule has its own failure mode**: sealed bids fight collusion but sacrifice price discovery; ascending auctions discover prices but hand colluders a telegraph. The Dutch tragedy was not the wrong format but a format written for “5 licenses, 4 incumbents” copied onto “5 licenses, 5 incumbents.” **Design is iterative**: the FCC has changed its rules dozens of times since 1994 (Stage 15.2), each time forced by the last loophole. **And the best auction cannot save a seller with the wrong objective**: should a government maximize revenue or consumer welfare? Klemperer argued high license prices do not pass through to retail prices (sunk costs do not enter marginal pricing); critics argued they slowed the 3G rollout. Both have a point, and the designer cannot make that choice for the government. In your own company: **decide first whether you want money, speed or buyer quality**.

The previous five lessons asked “where is the equilibrium?”; this one asked “what breaks it?” That is not theory's failure but its second layer: **write collusion, entry and predation into the model as strategies, and the theorems hold again** — in a different game. Stages 15.2 and 15.4 replay the FCC and Google through this lens.
`,

  demo: "auction-failure-modes",

  analogy: `
Imagine selling a house in a small town. The agent says: “Open auction — highest bid wins.” But only five people in town can afford it, and they grew up together. On auction day the five sit in a row and nobody rushes to raise a hand. An outsider is stopped at the door by a neighbor: “The five of us can always top you by one bid. Why waste the trip?” The outsider leaves. The five each raise a hand once, for form's sake, and the house sells at the reserve.

That is the Netherlands in 2000: as many licenses as incumbents, and an open auction becomes a table where old friends divide the spoils.

Switch agents. The new one does three things. First, she posts the listing in three neighboring towns and finds seven buyers — **people beat rules**. Second, she changes the format to “each of you writes one price in an envelope, opened all at once” — now even if the five neighbors agree to bid only the reserve, any one of them can grab the house by secretly writing one dollar more, so the agreement dissolves on its own. Third, she never reveals who showed up or what they wrote, so “we can always top you” loses its force.

Theory says open auction and envelope are “the same on average.” Practice says: **when buyers can collude, stay away or intimidate, the envelope and the listing beat any theorem.**
`,

  misconceptions: [
    "**“Revenue equivalence says the four auctions raise the same revenue, so the format doesn't matter.”** — The theorem assumes a fixed number of independent, symmetric, non-colluding bidders. In practice the format decides who shows up (entry), whether they can divide the spoils (collusion) and whether the weak can be frightened off (predation). The Netherlands and Denmark used different formats on similar markets and differed several-fold in revenue per head. The theorem is fine; its premises fail in the field.",
    "**“Ascending auctions are transparent, so they are the fairest and hardest to manipulate.”** — The opposite. Public round-by-round bids are a telegraph line for colluders (Germany's 18.18 in 1999, the FCC's code bids) and a stage on which strong bidders execute “we always win.” Robinson (1985) showed that rings are self-enforcing in second-price and ascending auctions and self-destroying in first-price sealed ones. Transparency has value, but it serves regulators and cartels alike.",
    "**“Uniform-price auctions make bidders reveal true demand, so Treasuries should always use them.”** — The single-unit Vickrey logic does not transfer to multiple units. Back and Zender (1993) showed uniform-price auctions have very-low-revenue “collusive-looking” equilibria; demand reduction is a one-shot Nash equilibrium. The US Treasury's 1998 switch worked out well because bidders were numerous and demand was dispersed, not because theory guaranteed it.",
    "**“Google's auction IPO proved bookbuilding is an investment-bank racket.”** — Google's 2004 Dutch auction still rose about 18% on the first day, roughly bookbuilding's average underpricing, and Google itself chose to price below the clearing level. Benveniste and Spindt (1989) explain why bookbuilding persists: underpricing is the information rent that buys serious valuation work from informed investors. Banks do earn rents, but an auction cannot replace information production for free.",
    "**“eBay is a second-price auction, so bidding your true value early is optimal.”** — Under a hard close, the best response to incremental bidders — and the way to protect private information — is last-second sniping (Roth and Ockenfels 2002); only Amazon's soft close made early truthful bidding optimal again. The same “truth-telling” mechanism with a different closing rule has a different equilibrium.",
  ],

  quiz: [
    {
      q: "The Dutch 3G auction of 2000 raised roughly a quarter of the UK's revenue per head. According to Klemperer, the main reason was:",
      options: [
        "The Netherlands used sealed bids while the UK used an ascending auction",
        "The number of licenses equaled the number of incumbents, so entrants foresaw losing an ascending auction and stayed away",
        "The Dutch reserve price was set too low",
        "The Dutch market is small, so revenue per head is naturally low",
      ],
      answer: 1,
      explain: "The Netherlands copied the UK's ascending rules but had **5 licenses for 5 incumbents**. In an ascending auction the higher-value incumbent can always top an entrant, so entrants either stayed out or teamed up with incumbents; five firms split five licenses near the reserve. It was an entry problem, not a format or reserve-price problem.",
    },
    {
      q: "In Germany's 1999 GSM auction, Mannesmann bid DM 18.18 million on blocks 1–5 and DM 20 million on blocks 6–10. What was the number conveying?",
      options: [
        "18.18 was Mannesmann's true value per block",
        "It was a test of whether T-Mobile was rational",
        "With a 10% minimum increment, 18.18 × 1.1 ≈ 20 — an invitation: “you take 6–10, I take 1–5, we settle at 20 million and nobody raises”",
        "It was a random bid meant to confuse rivals",
      ],
      answer: 2,
      explain: "A 10% minimum increment means topping 18.18 requires exactly 20. Mannesmann used the digits of its bid to tell T-Mobile: split the market, stop at 20 million. T-Mobile complied in round two and the auction ended. Grimm, Riedel and Wolfstetter (2003) showed this is a low-price equilibrium: **public bids in an ascending auction are a signaling channel for colluders.**",
    },
    {
      q: "Why did Robinson (1985) argue that first-price sealed-bid auctions resist bidding rings better than ascending auctions?",
      options: [
        "In a sealed auction the designated winner bids only the reserve, so any ring member can win by secretly bidding a little more — the ring self-destructs",
        "Bids are higher in sealed auctions, so rings earn nothing",
        "Sealed auctions admit fewer participants",
        "The winner's curse is worse in sealed auctions, so nobody joins a ring",
      ],
      answer: 0,
      explain: "In an ascending or second-price auction the designated winner bids its true value; a member who cheats only pushes the price above its own value and gains nothing, so the ring is stable. In a first-price sealed auction the designated winner bids the reserve (say 20); a member with value 90 bids 21, wins and nets 69 — **cheating pays**, and the ring collapses. That is why sealed bids frighten cartels.",
    },
    {
      q: "Two bidders have values uniform on 0–100. Which option gives the seller the highest expected revenue?",
      options: [
        "An ascending auction with no reserve (two bidders)",
        "An ascending auction with Myerson's optimal reserve of 50 (two bidders)",
        "Switching to a first-price sealed-bid auction (two bidders)",
        "Recruiting a third bidder and running an ascending auction with no reserve",
      ],
      answer: 3,
      explain: "Two bidders, no reserve: ≈ 33.3 (expected second-highest value). Optimal reserve 50: ≈ 41.7. First-price sealed with symmetric independent private values: revenue-equivalent, still 33.3. **Three bidders, no reserve**: expected second-highest of three is 100 × 2/4 = 50. That is the Bulow–Klemperer theorem: one more bidder beats the optimal rule.",
    },
    {
      q: "Roth and Ockenfels (2002) found heavy last-second sniping on eBay but almost none on Amazon. Which best explains the difference?",
      options: [
        "eBay users are less rational than Amazon users",
        "eBay used first-price and Amazon second-price rules",
        "eBay had a hard close and Amazon a soft close (extended by late bids); under a hard close, sniping beats incremental bidders and hides information",
        "Amazon banned bids in the final ten minutes",
      ],
      answer: 2,
      explain: "Both ran second-price proxy auctions; only the **closing rule** differed. Under a hard close, a last-second bid leaves incremental bidders no time to respond and avoids revealing your estimate of a common value; under a soft close those advantages vanish and early truthful bidding is optimal again. Experienced eBay bidders sniping more, and experienced Amazon bidders less, is the evidence.",
    },
  ],

  further: [
    { label: "Paul Klemperer (2002), “What Really Matters in Auction Design”, Journal of Economic Perspectives — the core reading for this lesson", url: "https://www.aeaweb.org/articles?id=10.1257/0895330027166" },
    { label: "Paul Klemperer's homepage (Nuffield College, Oxford) — Auctions: Theory and Practice (2004) free to download, with the full post-mortem of the European 3G auctions", url: "https://www.nuffield.ox.ac.uk/users/klemperer/" },
    { label: "Roth & Ockenfels (2002), “Last-Minute Bidding and the Rules for Ending Second-Price Auctions”, American Economic Review — the original eBay sniping study", url: "https://www.aeaweb.org/articles?id=10.1257/00028282602320189320" },
    { label: "Jay Ritter's IPO data (University of Florida) — first-day returns and money left on the table by year", url: "https://site.warrington.ufl.edu/ritter/ipo-data/" },
    { label: "Nobel Prize in Economic Sciences 2020 (Milgrom & Wilson) — official summary of auction theory's journey from blackboard to spectrum auctions", url: "https://www.nobelprize.org/prizes/economic-sciences/2020/summary/" },
  ],
};
