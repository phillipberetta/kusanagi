# SLM 2003-1 — institutional holder and independently dated benchmark reconstruction

Reviewed 2026-12-15; parent d7a567796ba7d49e0e1c1a0b1609b414e4a88188. Historical recovery, not a December 2026 fixing or an A-5C reset result. Extends [benchmark transition](2026-12-07-slm-benchmark-currency-bridge.md) and [historical remarketing performance](2026-12-13-slm-2003-1-historical-remarketing-performance.md). No prior values overwritten.

## Sources and vintage
- [Dodge & Cox Global Bond Fund N-PORT](https://www.sec.gov/Archives/edgar/data/29440/000119312526373262/xslFormNPORT-P_X01/primary_doc.xml), accession 0001193125-26-373262, series S000045260; A.2–3 and C.1–9, rows keyed by 78442GFK7 and 78442GFL5. Measurement 2026-06-30. Rendered SEC rows inspected; raw XML direct retrieval and filing index failed, filing/acceptance/first availability dates unrecovered.
- [Dodge & Cox N-CSRS](https://www.sec.gov/Archives/edgar/data/29440/000002944026000005/8df07b5f1c23edd.htm), accession 0000029440-26-000005, Global Bond Fund consolidated portfolio, 2026-06-30, SLM rows under 90-day average SOFR. [March portfolio](https://www.sec.gov/Archives/edgar/data/29440/000119312526250425/edgar.htm), accession 0001193125-26-250425, Global Bond Fund consolidated portfolio, 2026-03-31, same rows. These are same-entity disclosures, not independent measurements. Exact acceptance and first availability not independently recovered this run.
- [A-5A 2005 terms exhibit](https://www.sec.gov/Archives/edgar/data/1321778/000110465905029659/a05-11377_1ex99d1.htm), accession 0001104659-05-029659, reset June 15, 2005; [A-5B 2007 terms exhibit](https://www.sec.gov/Archives/edgar/data/1321778/000119312507202799/dex991.htm), accession 0001193125-07-202799, reset September 17, 2007. Both actual/360; original post-reset margins 11 and 45 bp. [Fitch entity page](https://www.fitchratings.com/entity/slm-student-loan-trust-2003-1-80430409), class entries as displayed October 21, 2026 rating action, independently maps CUSIPs and legacy margins, but displays historical LIBOR descriptions, not current fixing. [June 20, 2023 benchmark notice](https://images.navient.com/Investors/debtasset/Benchmark-Replacement-Legacy.pdf), prior reviewed evidence above, gives adjusted 90-day average SOFR for both identifiers and tenor adjustment 26.161 bp. 
- [ALFRED June 11, 2026 release](https://alfred.stlouisfed.org/release?rd=2026-06-11&rid=483), SOFR90DAYAVG, observation and release 2026-06-11, 3.63674%; underlying source NY Fed. Exact intraday release time unknown. [Original 2003 prospectus](https://www.sec.gov/Archives/edgar/data/949114/000104746903003223/a2100666z424b5.htm), S-6, S-50–51 and Determination of Indices: quarterly distributions, legacy LIBOR determination two business days before accrual starts, subject to changed reset terms. June 11 is two weekdays before Monday June 15, 2026; actual current fixing instruction not recovered.

## Holder-level source values (USD; preserve cents)
| Class / CUSIP | June N-PORT par | June N-PORT fair value | Annualized rate | June N-CSRS par | June N-CSRS value |
|---|---:|---:|---:|---:|---:|
| A-5A / 78442GFK7 | 1076343.08 | 1027661.48 | 4.00835% | 1076343 | 1027661 |
| A-5B / 78442GFL5 | 386247.52 | 373610.74 | 4.34835% | 386247 | 373611 |

Both N-PORT rows are long, ABS-other, floating, level 2, reported not in default and not in arrears, maturity 2032-12-15. N-CSRS par for A-5B is $0.52 lower than N-PORT, $0.02 outside a strict half-dollar rounding envelope; retain both, no inferred corrected source value. Other three absolute differences are at most $0.50. Same entity/period/positions: do not add the two reports. June N-PORT total par $1,462,590.60, fair value $1,401,272.22; difference $61,318.38, not realized loss, damages or collateral deficit.

March portfolio (whole dollars) reports A-5A par 1112623, value 1058858, coupon 4.063%; A-5B par 399266, value 384979, coupon 4.403%. March and June are separate stocks, not additive exposure. Holdings change cannot identify trade vs amortization or prove actual cash delivery.

## Independent benchmark check
4.00835% - 0.11% - 0.26161% = 3.63674%; 4.34835% - 0.45% - 0.26161% = 3.63674%. The 34 bp cross-class difference equals the legacy margin difference; combined displayed margins rounded to three decimal places in the holder schedules are 0.371% and 0.711%. ALFRED independently confirms the exact inferred unadjusted rate on June 11. This is a strong historical fixing candidate, not recovery of an authorized trustee fixing notice or payment record. No claim about uniqueness across all dates. March reported coupons less the respective rounded combined margins each imply 3.692% at displayed precision; no March fixing date asserted.

Reproduction (integer cents and 0.00001 percentage-point units; March 0.001 percentage-point units):
```js
const checks=[400835-11000-26161===363674,434835-45000-26161===363674,434835-400835===34000,107634308+38624752===146259060,102766148+37361074===140127222,146259060-140127222===6131838,107634308-107634300===8,38624752-38624700===52,102766148-102766100===48,37361100-37361074===26,4063-371===3692,4403-711===3692];
if(!checks.every(Boolean))throw Error("reconciliation");
```
12 checks executed successfully. No source-byte hashes recovered.

HPK–GER / HM87 / JM76: independent benchmark and contract checks narrow the market-claim branch only; preserve actual trustee notice, record-date eligibility, custodian settlement, and borrower/guarantor/servicer inputs separately. GH83 capitalized borrower interest cannot be inferred from a note coupon. Round 7: no retrospective strike authorization from later disclosures. No link to specific borrower accounts, no attribution of scienter, reliance, loss causation, or fraud. SEC investment-company reporting and Delaware trust-accounting competence separate. Next gates: conformed fixing notice, trade and amortization ledger, actual distributions, and A-5C 2026 reset outcome/correction dissemination. No external action.
