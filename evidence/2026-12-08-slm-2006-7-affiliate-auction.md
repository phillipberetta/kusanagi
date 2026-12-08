# SLM 2006-7 — affiliate auction notice and benchmark semantics

Reviewed 2026-12-08; newly recovered current filing, not completed auction or corrected disclosure. Extends [benchmark/currency bridge](2026-12-07-slm-benchmark-currency-bridge.md); distinct from 2003-1/2003-7 remarketing.

[EDGAR index](https://www.sec.gov/Archives/edgar/data/1370218/000114036126047249/0001140361-26-047249-index.htm), accession 0001140361-26-047249, CIK 0001370218: event/report December 7; acceptance December 7 17:47:49 as displayed; filing December 8. First availability to investors unknown. [Complete submission](https://www.sec.gov/Archives/edgar/data/1370218/000114036126047249/0001140361-26-047249.txt), document 1, Item 8.01 (retrieved lines 140–141); [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1370218/000114036126047249/ef20087246_ex99-1.htm), event notice (lines 18–38). Both original texts recovered despite direct inline viewer failure. [SecWatch summary](https://secwatch.observer/filing/0001140361-26-047249) and [VestAlchemy reproduction](https://www.vestalchemy.com/stock-analysis/corporate-action?ticker=&type=other_events) independently corroborate retrieval, not actual performance; both derive from issuer filing. Source-byte hashes unavailable.

| Class | CUSIP / ISIN | Reported outstanding USD | Reported affiliate holding USD | Inferred remainder USD | Scheduled auction |
|---|---|---:|---:|---:|---|
| A-6B | 78443GAG0 / US78443GAG01 | 27050000 | 27050000 | 0 | 2026-12-09 |
| A-6C | 78443GAH8 / US78443GAH83 | 27050000 | 27000000 | 50000 | 2026-12-11 |

A-6B zero remainder is arithmetic from affirmative statements, not imputation. Holdings reported as resulting from earlier auctions; precise measurement date and beneficial ownership evidence unknown. Depositor Navient Funding LLC's unnamed affiliate intends to hold existing notes and submit buy bids for A-6C it does not hold. Navient Solutions LLC acts as administrator. Actual orders, clearing rate, transfer, payment and settlement unrecovered.

## Two representations and conditional reconciliation

Item 8.01: 30-day Average SOFR + 0.11448% + 1.50% annually. Exhibit 99.1: SOFR + 1.50% annually. Preserve both. [Issuer amended notice June 20, 2023](https://images.navient.com/Investors/debtasset/Benchmark-Replacement-Legacy.pdf), PDF pp.2 and 7 (page images checked), names both CUSIPs and ISINs, with one-month LIBOR replaced by adjusted 30-day Average SOFR, comprising the average plus 0.11448 percentage point; existing margins unchanged at transition. [Regulation ZZ §253.4(b)(4)(i), (c)(2)](https://www.federalreserve.gov/frrs/regulations/section-2534-board-selected-benchmark-replacements.htm) independently confirms statutory benchmark for covered FFELP ABS. The evidence supports the expanded formulation and a plausible shorthand interpretation if the exhibit's SOFR means adjusted average. Overnight, Term and adjusted Average SOFR not interchangeable. Current conformed indenture, actual auction instructions and fixing needed; no issuer-confirmed correction or proven pricing error.

[December 11, 2023 Item 8.01](https://www.sec.gov/Archives/edgar/data/1370218/000114036123057076/ef20016380_8k.htm) and [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1370218/000114036123057076/ef20016380_ex99-1.htm), accession 0001140361-23-057076, show same expanded/abbreviated formulas, $44.15m outstanding each and $44.1m A-6C affiliate holding. [October 9, 2026 Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1370218/000114036126039273/ef20083576_ex99-1.htm), accession 0001140361-26-039273, reports $27.75m outstanding each. Recurrent wording, not new onset of proven defect. Balance decreases do not establish principal payment or cause.

## Deterministic checks and materiality

Nine assertions passed:
- 27050000−27000000=50000; 2×27050000=54100000; 27050000+27000000=54050000; combined reported affiliate share 54050000/54100000=99.907579%.
- 44150000−44100000=50000; 44150000−27050000=17100000; 27750000−27050000=700000 per class.
- 150000+11448=161448 in 0.00001 percentage-point units; adjustment alone 11.448 bp. Only with common unadjusted base, fixed principal and one-year counterfactual, 27050000×11448/10000000=30966.84 USD and 50000×11448/10000000=57.24 USD. Neither is realized loss, coupon, proceeds or spread; actual accrual period unknown.

[Original prospectus supplement](https://www.sec.gov/Archives/edgar/data/949114/000119312506167086/d424b5.htm), S-4–5 and Description of Notes—Auction Rate Notes, describes Dutch auctions, hold/bid/sell orders, maximum-rate and carryover branches, actual/360 accrual and settlement instructions. Historic terms not presumed current. Concentration matters to price discovery and liquidity despite small external float; not proof of manipulation, support guarantee, duty to bid indefinitely or investor injury. Assess total mix and contrary shorthand explanation; no conclusions on scienter, purchase/sale, reliance, loss causation or required disclosure. HPK–GER: distinct underlying loan, guarantor, noteholder, servicer and affiliate obligations; actual recourse unknown. GH83 capitalized interest separate. Round 7/HM87/JM76: dated notice precedes authorized order, actual auction, rate and settlement; no backdating or performance inference. No prior claims overwritten.

Next gate: December 9/11 auction-agent orders, rate and fixing, current conformed indenture and caps, independent trustee distributions and actual settlements, borrower cash waterfall and correction dissemination. SEC structured-finance disclosure and Delaware trust/contract review distinct. No external action or personal data.

Coverage: targeted judicial, FSA, GAO/OIG, issuer and six-state search incomplete; no verified new urgent judicial disposition. DGS10 Dec 7 5.01%, released Dec 8 15:16 CST confirmed FRED/H.15. ACM primary numeric vintage unrecovered; facility spread unknown. No spot change.
