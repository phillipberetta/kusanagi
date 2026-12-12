# SLM 2006-5 — four quarterly coupon and hold-notice disclosure vintages

Reviewed 2026-12-12; historical recovery, not new December remarketing activity. Parent 2c43555f3ab2d6c58bccc778b5fcbf803dbbd06e. Extends [notice-date comparator](2026-12-09-slm-remarketing-notice-date-vintages.md) for 2005-5 and 2005-7; separate trust, no revision of earlier amounts.

## Source representations

SLM Student Loan Trust 2006-5, CIK 1358239; A-6B CUSIP 83149EAJ6 and A-6C CUSIP 83149EAK3; legal maturity October 25, 2040 per October 2026 preliminary prospectus, not expected duration. Original principal $200m per class. Navient Funding LLC depositor, Navient Solutions LLC administrator/servicer, BofA Securities Inc. remarketing agent. Deutsche Bank National Trust Company indenture trustee and Deutsche Bank Trust Company Americas eligible lender trustee per 2021 servicing report; verify current succession and executed instruments separately.

| 2026 reset date | Preliminary exhibit terms determination date | Balance each (USD) | Summary hold date | Narrative hold date | Failed remarketing report date |
|---|---|---:|---|---|---|
| Jan 26 | Jan 13 | 88,642,581.62 | Jan 15 | Jan 21 | Jan 21 |
| Apr 27 | Apr 15 | 85,998,447.39 | Apr 17 | Apr 22 | Apr 22 |
| Jul 27 | Jul 15 | 82,839,406.58 | Jul 17 | Jul 22 | Jul 22 |
| Oct 26 | Oct 14 | 80,509,512.41 | Oct 16 | Oct 21 | Oct 21 |

Each preliminary Exhibit 99.1 contains distinct sections: Remarketing Terms Summary, Summary of Note Terms—Interest, Reset Date Procedures—Hold Notices, and Glossary. All four report prior/current A-6B margin 75 bp and A-6C margin 12 bp over defined SOFR Rate; each sets an all-hold margin 75 bp for both; successful remarketing spread remains blank (null). Summary versus narrative hold dates differ by 6, 5, 5, 5 calendar days; both purport to describe the same deadline. Separate failure reports establish that both classes were required to be retained with 75 bp margin for the next reset period. The April, July and October narrative prior-period A-6C margin therefore conflicts with the preceding failure report, absent an unrecovered intervening instrument. This is a documentary contradiction, not a verified payment shortfall.

Primary SEC locators (accessions, exhibit and item):
- January [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1358239/000114036126001159/ef20062985_ex99-1.htm) 0001140361-26-001159; [Jan 21 8-K Item 8.01](https://www.sec.gov/Archives/edgar/data/1358239/000114036126001842/ef20063583_8k.htm) 0001140361-26-001842.
- April [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1358239/000114036126014833/ef20070574_ex99-1.htm) 0001140361-26-014833; [Apr 22 8-K Item 8.01](https://www.sec.gov/Archives/edgar/data/1358239/000114036126016198/ef20071238_8k.htm) 0001140361-26-016198.
- July [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1358239/000114036126028542/ef20078005_ex99-1.htm) 0001140361-26-028542; [Jul 22 8-K Item 8.01](https://www.sec.gov/Archives/edgar/data/1358239/000114036126029263/ef20078429_8k.htm) 0001140361-26-029263.
- October [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1358239/000114036126039581/ef20083685_ex99-1.htm) 0001140361-26-039581; [Oct 14 8-K Item 8.01](https://www.sec.gov/Archives/edgar/data/1358239/000114036126039581/ef20083685_8k.htm) confirms furnishing that day; [Oct 21 8-K Item 8.01](https://www.sec.gov/Archives/edgar/data/1358239/000114036126040375/ef20084142_8k.htm) 0001140361-26-040375 reports failure and Jan 25 2027 next reset. October exhibit Capitalization of the Trust identifies July distribution balance vintage; statistical cutoff Aug 31 2026 unless otherwise specified. Exact SEC acceptance, publication timestamps, original bytes and investor first availability not recovered; do not identify terms determination dates with publication or actual delivery.

## Cross-document historical controls

Visually checked separate issuer servicing reports, not independent bank settlement or third-party audit:
- [July 25 2012 distribution, p. 10, section VIII](https://images.navient.com/investors/debtasset/SLM-Loan-Trusts/06-10/2006-5/065QT0612.pdf#page=10), Apr 1–Jun 30 collection period: both CUSIPs show LIBOR +12 bp, $200m beginning and ending balances, coupon 0.58565%, interest paid $296,078.61 each. Thus 12 bp was a historically applicable margin; stale template is a plausible explanation, not proved.
- [Jan 25 2021 distribution, pp. 9–10, section VIII](https://images.navient.com/investors/debtasset/SLM-Loan-Trusts/06-10/2006-5/0605QT1220C.pdf#page=9), Oct 1–Dec 31 2020 collection period, Oct 26–Jan 25 accrual: both classes show LIBOR +75 bp, coupon 0.96475%, beginning $200m, reported interest due and paid $487,734.72 each, principal paid $235,239.20 each, ending $199,764,760.80 each. No prior shortfall shown (dash retained). Separate contemporaneous operational record supports post-reset margin change in that period, not actual 2026 payments. Publication/first availability dates not recovered. No independent 2026 settlement verification.

## Reproducible arithmetic

Integer cents and bp. Eight deterministic assertions executed:
- 75 − 12 = 63 bp (margin discrepancy, not market spread).
- 2 × 8,050,951,241 cents = 16,101,902,482 cents ($161,019,024.82) July distribution / October notice principal of two classes; not actual tender amount.
- 2 × (8,864,258,162 − 8,050,951,241) cents = 1,626,613,842 cents decline across January to October notice vintages; not separate new exposure or presumed cash receipt.
- Jul 27 to Oct 26 = 91 calendar days. Conditional constant-principal A-6C discrepancy illustration: round(8050951241 × 63 × 91 / (10000 × 360)) = 12,821,140 cents ($128,211.40). Actual rate, accruals and payment unrecovered; not estimated damages. Prior/next periods not added.
- 2021 reported interest reproduction: round(20000000000 × 96475 × 91 / (10000000 × 360)) = 48,773,472 cents; principal closing balance 20,000,000,000 − 23,523,920 = 19,976,476,080 cents. Round half up to integer cents. Four calendar gaps as above independently checked.

Defined SOFR Rate = 90-day Average SOFR + 0.26161 percentage point. Do not treat 63 bp as a benchmark change or actual annualized realized yield. Original actual 2026 coupon, notices, order book and cash settlements null. Historical payments are reported performance, not current borrower obligations.

## Accountability boundaries

Round 7: distinguish preliminary notice and competing dates, actual contemporaneous delivery and authorization, hold/tender/call/failure, benchmark fixing, trustee payment. No backdating inferred correction. HM87/JM76: conflicting agent decision information and distinct fee incentives; October exhibit reports July distribution reserve $4,524,559 and remarketing fee account $579,875.84 (also conditional successful-remarketing fee maximum); neither a realized fee nor borrower refund. GH83/Î_N: pool includes interest expected to be capitalized, separate from note principal and actual capitalization authority. HPK–GER: trace legal asset, guarantee, recourse and beneficiaries separately; no blanket federal risk weight. Qualitative materiality inquiry concerns dated hold rights and prior coupon representations despite failed sales. Assess total mix including explicit preliminary status, separate failure disclosures, historical rate evidence, possible intervening changes and actual investor notice; no finding of fraud, scienter, reliance, purchase/sale, loss causation, default or unlawful collection. SEC disclosure review and Delaware indenture rights distinct. Retrieve executed amendments and 2026 trustee distribution, rate fixing, hold/tender receipts, corrected final notices and actual payments before quantifying remedy. No external submissions or contact.

Coverage: targeted ED/FSA, Supreme Court/DOJ, Havens/professional-degree docket reproductions, SEC, OIG/GAO, borrower-group and six-state AG queries; incomplete docket and institution coverage; no newly verified urgent student-loan judgment or A-6C auction outcome in those results. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) Dec 10 4.93%, Dec 11 update 15:16 CST, next Dec 14; no new released observation. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) accessed separately; numerical vintage unrecovered, null. Spot unchanged. No task settings changed.
