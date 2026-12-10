# SLM 2006-7 — all-hold branch, original contract and rate notice

Reviewed 2026-12-10; historical recovery in light of December 9/11 auction intentions, not an auction result. Parent e9897322388015ce43da18120b6d6cc473cbd9af. Supplements [affiliate auction record](2026-12-08-slm-2006-7-affiliate-auction.md) and [FOMC vintage separation](2026-12-09-fomc-treasury-release-separation.md). No previous values overwritten.

## Original instruments and discrepancy

- [Executed indenture, Exhibit 4.4](https://www.sec.gov/Archives/edgar/data/1370218/000119312506173488/dex44.htm), accession 0001193125-06-173488, dated August 1, 2006, Appendix A-2 §§1.01, 2.02(a)(iii)(B)–(C), (c)–(d), printed pp. A-2-1–5, 14–19: the all-hold auction rate is the applicable benchmark minus 20 bp, bounded by the maximum rate. For an auction period up to 35 days the original benchmark definition is one-month LIBOR; 36–90 days uses three-month, 91–180 six-month, beyond 180 one-year. The usual original period is 28 days. All valid hold orders covering outstanding notes select the all-hold branch, not the insufficient-bid branch. The final interest rate additionally incorporates the ARS Student Loan Rate cap. Default/non-book-entry provisions are separate.
- [Original prospectus supplement](https://www.sec.gov/Archives/edgar/data/949114/000119312506167086/d424b5.htm), accession 0001193125-06-167086, base prospectus dated July 12, 2006, S-4–5, S-45–49: the summary instead refers to three-month LIBOR for the all-hold rate while retaining the comparable-period wording and minus 20 bp. Preserve this textual tenor discrepancy against the executed definition; no conclusion about the actual historical fixing or issuer correction. Prospectus discussion of all-hold auctions confirms their separate branch. Exact original filing acceptance and first availability unrecovered.
- [Executed Auction Agent Agreement Exhibit 99.6](https://www.sec.gov/Archives/edgar/data/1370218/000119312506173488/dex996.htm), same accession as indenture, dated August 10, 2006, §§2.2–2.4 and 4.5: original agent Bank of New York, original indenture trustee Deutsche Bank Trust Company Americas. The administrator determines the collateral-rate input, trustee relays it to agent, agent calculates rates and sends results to trustee and dealers. Original ordinary schedule provides results to trustee by 3 PM Eastern; earlier/changed schedule and amendments possible. This is a contractual communication obligation, not evidence of public posting or December 9 compliance.
- [June 20, 2023 amended benchmark notice](https://images.navient.com/Investors/debtasset/Benchmark-Replacement-Legacy.pdf), PDF pp.2 and 7 (both images checked), identifies A-6B 78443GAG0 and A-6C 78443GAH8 with one-month LIBOR replaced by adjusted 30-day Average SOFR (30-day Average SOFR + 0.11448 percentage point); margins unchanged at transition, conforming changes possible. It corroborates the short-tenor contract branch, not an actual current all-hold coupon. [Regulation ZZ §253.4(b)(4), (c)](https://www.federalreserve.gov/frrs/regulations/section-2534-board-selected-benchmark-replacements.htm) provides independent statutory replacement context. Current conformed indenture, period length, rating notices, fixing, caps and current agents unrecovered.

## Contemporaneous orders and conditional incidence

[December 7, 2026 Form 8-K Item 8.01](https://www.sec.gov/Archives/edgar/data/1370218/000114036126047249/ef20087246_8k.htm) and [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1370218/000114036126047249/ef20087246_ex99-1.htm), accession 0001140361-26-047249, filed Dec 8, accepted Dec 7 17:47:49 as displayed on [index](https://www.sec.gov/Archives/edgar/data/1370218/000114036126047249/0001140361-26-047249-index.htm): affiliate intends all-hold order for A-6B Dec 9, and Dec 11 A-6C hold plus buy bids on remainder at adjusted 30-day Average SOFR +150 bp (exhibit shorthand previously recorded).

| Class | Outstanding as disclosed | Affiliate as disclosed | Inferred external remainder |
|---|---:|---:|---:|
| A-6B | $27,050,000 | $27,050,000 | $0 |
| A-6C | $27,050,000 | $27,000,000 | $50,000 |

Original authorized denomination $50,000: 541 units per class, A-6C affiliate 540 and remainder one unit. This is an inference from printed balances, not order, beneficial-owner or settlement data. For ordinary short-tenor all-hold branch, applying the 2023 notice conditionally yields adjusted 30-day Average SOFR minus 20 bp, subject to caps and operative terms. Do NOT apply the A-6C intended +150 bp buy bid to the A-6B all-hold branch or treat either as actual coupon. A-6C could also select all-hold if all outstanding notes are covered by valid holds; otherwise sufficient/insufficient-bid branches and caps apply. No auction outcome, trade, actual rate, or distribution verified.

Illustrative uncapped same-benchmark comparison only: 150 - (-20) = 170 bp; on a fixed $27.05m principal for a hypothetical full year = $459,850; for an assumed 28-day actual/360 period = $35,766.11. These are distinct alternatives, not losses or additive amounts, not actual cash, borrower burden, market spread or a Treasury effect. Synthetic cap fixtures in bp (not observed inputs): benchmark 380, maximum 530, collateral cap 350 => min(360,530,350)=350; with collateral cap 600 => 360. Actual inputs remain null.

Eight deterministic JS assertions passed:
```js
const checks=[27050000/50000===541,27000000/50000===540,
27050000-27000000===50000,150-(-20)===170,
27050000*170/10000===459850,Math.round(459850*28/360*100)===3576611,
Math.min(380-20,380+150,350)===350,Math.min(380-20,380+150,600)===360];
if(!checks.every(Boolean))throw Error("fixture failure");
```

## HPK–GER / HM87 / JM76 / Round 7

Separate authorized hold/buy/sell, actual registry and orders, branch determination, current benchmark, collateral cap, trustee notice, accrued interest, conditional carryover and receipt. Appendix A-2 §1.01 defines effective collateral interest using borrower rate or SAP-linked alternative, consolidation rebates and borrower incentives; expense percentage includes servicing and agent fees and administration expense. This is not borrower cash collected. Note-level carryover is distinct from borrower capitalized interest GH83/Î_N and is not automatically paid. No imputed portfolio or guarantee exposure. Preserve θ uncertainty, γ allocation, operative terms and no-backdating; legal entitlement and remedies survive task closure. The original tenor discrepancy and branch distinction may affect total mix; review amendments, actual terms and contrary explanations before any finding of disclosure duty, scienter, purchase/sale, reliance, loss causation or loss. Delaware trust/contract and SEC structured-finance competence distinct. Next gate: current conformed Appendix A-2, actual Dec 9/11 agent result notices, valid orders, applicable tenor/fixing, rating/cap inputs, registered-owner cash and correction lineage; no external action.

## Coverage

README, review protocol/corrections, evidence directory listing, selected prior evidence, both spot files and 12 recent commits inspected. Targeted Supreme Court slip opinions, Havens, Missouri/SAVE, DOJ, ED/FSA index, GAO/OIG, SEC/issuer, advocacy and six-state institutional searches did not establish a new urgent disposition; comprehensive docket and current oversight coverage incomplete. PPSL still lists Dec 10 Sweet hearing (already recorded); no outcome. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) confirms Dec 8 5.01%, updated Dec 9 15:16 CST; [H.15 Dec 9](https://www.federalreserve.gov/releases/h15/) checked separately. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) reached separately, numerical vintage unrecovered; no spot change. Exact original source hashes and first availability unknown. No personal records or other task changes.
