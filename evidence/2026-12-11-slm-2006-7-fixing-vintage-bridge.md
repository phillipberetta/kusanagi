# SLM 2006-7 — fixing date versus auction date, released benchmark vintages

Reviewed 2026-12-11 before the December 11 auction. Parent d4d8c1046433f43ecc26c8a8524f8183e92fa25f. Extends [all-hold contract bridge](2026-12-10-slm-2006-7-all-hold-contract-bridge.md) with dated market inputs and conditional calendar reconstruction; no change to earlier observed or null values. Not an auction outcome, trade, settlement, coupon determination or corrected disclosure.

## Sources and calendar gate

- [Executed indenture, Exhibit 4.4](https://www.sec.gov/Archives/edgar/data/1370218/000119312506173488/dex44.htm), accession 0001193125-06-173488, dated August 1, 2006, Appendix A-1 definitions Accrual Period, Business Day, LIBOR Determination Date, Three-Month LIBOR (also one-month), and Appendix A-2 §§1.01, 2.02(a)(iii), (c), (h): original ordinary auction date is the business day before the new period; benchmark determination is the second business day before the period. Original benchmark calculation source/time and definitions are not evidence of current implementation. Business-day definition varies by purpose, auction date may change, and additional operational conforming changes are possible.
- [Regulation ZZ final rule](https://www.govinfo.gov/content/pkg/FR-2023-01-26/html/2023-00213.htm), published January 26, 2023, 12 CFR 253.3(d), 253.4(b)(4), (c), 253.5(b)(1),(2),(4); [Cornell reproduction](https://www.law.cornell.edu/cfr/text/12/253.5). Preserves ordinary determination date and rounding subject to exceptions and conforming changes; replaces original clock with standard publication time and prescribes latest available publication when absent on a specified day. That contractual fallback is not a data-imputation permission.
- [Navient amended notice](https://images.navient.com/Investors/debtasset/Benchmark-Replacement-Legacy.pdf), June 20, 2023, PDF pp.2 and 7 (images inspected), A-6B 78443GAG0 and A-6C 78443GAH8 each map to 30-day Average SOFR plus 0.11448 percentage point. A-6A and B map separately to 90-day Average SOFR. Notice permits additional conforming changes; actual conformed document not recovered.
- [December 7 Form 8-K, Item 8.01](https://www.sec.gov/Archives/edgar/data/1370218/000114036126047249/ef20087246_8k.htm), [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1370218/000114036126047249/ef20087246_ex99-1.htm), accession 0001140361-26-047249, filed December 8, accepted December 7 17:47:49 as displayed on [index](https://www.sec.gov/Archives/edgar/data/1370218/000114036126047249/0001140361-26-047249-index.htm): A-6B December 9 intended all-hold; A-6C December 11 intended hold and buy remainder at adjusted 30-day Average SOFR +150 bp. Actual submitted orders unknown.
- [New York Fed SOFR averages](https://www.newyorkfed.org/markets/reference-rates/sofr-averages-and-index), methodology and publication timing shortly after 8 a.m. ET on business days. Numeric source: ALFRED release-specific records, corroborated by [series history](https://alfred.stlouisfed.org/series?seid=SOFR30DAYAVG), which reports Dec 10 update at 7:02 a.m. CST. These are reproductions of the same NY Fed data, not independent rate measurements. Direct NY Fed table/API and FRED series retrieval did not expose the numerical rows; original bytes and precise first publication timestamps unrecovered.

| Observation date = ALFRED release date (2026) | 30-day average % | 90-day average % | Release locator |
|---|---:|---:|---|
| Dec 7 | 3.93468 | 3.89790 | [release](https://alfred.stlouisfed.org/release?rd=2026-12-07&rid=483) |
| Dec 8 | 3.93536 | 3.90093 | [release](https://alfred.stlouisfed.org/release?rd=2026-12-08&rid=483) |
| Dec 9 | 3.93603 | 3.90396 | [release](https://alfred.stlouisfed.org/release?rd=2026-12-09&rid=483) |
| Dec 10 | 3.93703 | 3.90721 | [release](https://alfred.stlouisfed.org/release?rd=2026-12-10&rid=483) |

Dec 11 observation is unrecovered (null), not Dec 10 carried forward. These released averages are not spot overnight SOFR, CME Term SOFR, Treasury yields or borrower payment rates.

## Conditional original-calendar reconstruction

Assume ordinary business-day calendar, no changes to determination dates, ordinary short tenor, no default and unchanged margins. Assume December 9 auction precedes December 10 period start and December 11 auction precedes December 14 period start; implied determination dates December 8 and 10 respectively. Neither assumed period start nor actual fixing has been verified from a current agent notice.

| Conditional input or expression | A-6B Dec 9 | A-6C Dec 11 |
|---|---:|---:|
| Candidate fixing date | Dec 8 | Dec 10 |
| Released 30-day average % | 3.93536 | 3.93703 |
| Adjusted benchmark % | 4.04984 | 4.05151 |
| Uncapped all-hold expression % | 3.84984 | 3.85151 |
| Disclosed intended buy-bid expression % | not applicable | 5.55151 |
| Actual benchmark, cap inputs, auction rate, coupon, payment | unknown | unknown |

A-6C intended bid is not clearing rate, and an all-hold outcome is a different branch. Original indenture Appendix A-2 requires both maximum-rate and collateral-rate constraints; current inputs and modifications unrecovered. No actual rate or cash exposure inferred. For the historical three-month wording discrepancy in the prior bridge only, the Dec 8 90-day Average SOFR plus 0.26161 pp less 0.20 pp would equal 3.96254% uncapped, 11.27 bp above the one-month-derived expression. The executed short-tenor definition and amended issuer notice support the one-month-derived branch; the comparator is not an alternative asserted operative coupon. No rounding to a final contractual coupon attempted.

Reproduction: eight deterministic assertions passed, using integer units of 0.00001 percentage point for all calculations.
```js
const checks=[393536+11448===404984,404984-20000===384984,
393703+11448===405151,405151+150000===555151,
390093+26161-20000===396254,396254-384984===11270,
new Date("2026-12-09T00:00:00Z").getUTCDay()===3,
new Date("2026-12-11T00:00:00Z").getUTCDay()===5];
if(!checks.every(Boolean))throw Error("fixture failure");
```

## Accountability

HPK–GER / HM87 / JM76 / Round 7: separate disclosed intentions, actually authorized orders, benchmark availability at contractual determination date, applicable caps, agent result, trustee notice, accrual, settlement, payment and correction. Maintain rights-first Delta Bingo, theta uncertainty, gamma allocation and no backdating. GH83/Î_N remains a separate borrower-interest question, not note carryover or market fixing. No loss, misconduct, purchase/sale, reliance or causal inference. Next gate: current conformed instrument, actual determination and period dates, authorized order and auction result, caps, trustee notice and actual distribution. SEC structured-finance disclosure and trust-contract review remain distinct. No external action.

DGS10 reconfirmed Dec 9 4.92% released Dec 10 at 3:16 p.m. CST; NY Fed ACM numerical release unrecovered. No changes to existing spot inputs. Targeted urgent screening did not verify an additional operative court disposition or auction outcome. Sweet primary post-hearing record remains unresolved; judicial and six-state screening incomplete. No source-byte fingerprints.