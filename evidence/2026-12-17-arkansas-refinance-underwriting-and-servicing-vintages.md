# Arkansas refinance underwriting and servicing vintages

Reviewed 2026-12-17. Historical recovery, not a December policy change. Base fb7fb5b31c3f8b39a72995306b6fac708e9cd899. Extends [Arkansas cap and private-credit transition](2026-12-08-arkansas-student-loan-cap-allocation.md), which already records the funding forecast and $18 portfolio total difference; neither is a new finding here.

## Dated underwriting and denominator records

[ADFA October 15, 2026 board packet](https://adfa.arkansas.gov/wp-content/uploads/2026/10/ADFA-Board-of-Directors-Book-October-15-2026.pdf#page=61), ASLA October 6 staff memo printed pp.4,6–7 (PDF pp.58,60–61), September 30 measurement; [official index](https://adfa.arkansas.gov/documents/) lists October 12 publication. Exact first availability unknown. The memo reports a planned refinance minimum FICO increase from 660 to 700 in response to two defaults; no effective implementation date specified. The separately maintained [ASLA borrower-facing refinance FAQ](https://asla.info/refinance-loan), qualification section, still displays 660 (TransUnion FICO Score 8) in the recovered indexed vintage. It also describes other credit criteria, and the [alternate FAQ](https://asla.info/Refinancing-Loan) reserves discretion to change requirements. Neither indexed FAQ has a verified current version date; no proof of a December live inconsistency or an actual rejection. A lagged page, incomplete implementation or revised policy may reconcile. Application decision date and policy/version delivered to applicants must precede any attribution.

| September 2026 measure | Published amount |
|---|---:|
| Total portfolio (delinquency report) | 43044277 |
| Repayment status denominator (also current row in status table) | 22904167 |
| Default balance | 534967 |
| August default balance | 412047 |
| Two refinance defaults, combined | 207612 |
| Status-table delinquent row | 844695 |
| Chart: 1–30 days | 688666 |
| Chart: 31–60 days | 85557 |
| Chart: 61–90 days | 176511 |
| Chart: 91–120 days | 5000 |
| Chart: 121–150 days | 37327 |
| Chart: 151–180 days | dash (not imputed) |

Default balance rises $122920, a stock change, not net realized loss. Two refinance defaults account for 38.8% of September default balance, not a default probability conditional on FICO: score-stratified origination, exposure, censoring and payment denominators missing. Staff reports modified repayment and resumed payment for that cohort; actual amounts, cure and ultimate recoveries unknown. Reported default ratios 2.34% of repayment denominator and 1.24% of total portfolio reproduce; repayment denominator equals current row, not necessarily all loans in repayment. Five numeric delinquency buckets sum to $993061, $148366 above separate delinquent status row. The difference is a cross-table reconciliation question, not an additive loss or a correction candidate absent definitions, overlap and cutoff records. The dash is retained. No identity or individual account data included. Indexed text and charts were recovered; October PDF page screenshot attempt failed.

## Authority and compensation

[ADFA December 4, 2025 public committee packet](https://adfa.arkansas.gov/wp-content/uploads/2025/11/ADFA-Public-Committee-Book-December-4-2025.pdf#page=16), Tab 4, November 20 staff memo and First Amendment, article 2 §§2.1–2.2: underlying disbursement/servicing agreement dated June 20, 2025 per recitals; staff describes July 1 contract commencement. Proposed FY2026 ceiling $342000 to $610000 and FY2027 $444000 to $772000; stated amendment effective December 4, 2025 but packet signature blocks blank, executed counterpart and actual invoices unrecovered. First amendment p.1 screenshot inspected. [Aspire loan assistance page](https://www.aspireservicingcenter.com/loan-assistance/) independently identifies ASLA refinance and other loan programs as covered by its assistance services; the October board memo p.8 identifies Aspire as originator/servicer. ADFA/ASLA lender and Aspire Resources Inc., subsidiary of Iowa Student Loan Liquidity Corporation, are distinct legal entities. No assumption that Edfinancial's separate institutional default-management contract covers these private loans. No transfer of federal guarantees into refinance assets presumed. Increases in contract ceilings are not paid fees; settlement and recourse terms remain unrecovered. No raw source bytes or private correspondence reproduced.

## Reproduction (JS, 12 checks passed)

```js
const checks=[534967-412047===122920,534967-207612===327355,Math.round(207612/534967*1000)===388,Math.round(534967/41)===13048,Math.round(327355/39)===8394,Math.round(534967/22904167*10000)===234,Math.round(534967/43044277*10000)===124,688666+85557+176511+5000+37327===993061,993061-844695===148366,700-660===40,610000-342000===268000,772000-444000===328000];
if(!checks.every(Boolean))throw Error("reconciliation");
```

HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4: policy authorization, dated decision input, loan agreement, disbursement and payment performance separate. Rights-first Delta Bingo: preserve federal repayment/forgiveness entitlement before refinance, actual payoff and private contract, conditional cure and adverse-action notice branches. No causal inference from two defaults, no backdating of score threshold or strike authorization (Round 7), no imputed capitalized interest (GH83/Î_N), market spread or loss. No fraud, scienter, standing, reliance or liability finding. Next gate: Arkansas ADFA/ASLA board and legislative audit, executed underwriting authorization, archived eligibility and adverse-action notices, score-banded exposures, modification performance, Aspire executed agreement/Appendix F and invoice reconciliation, asset assignment and actual security terms (CUSIP unknown). December 3 board book listed November 25 but direct retrieval failed. Arkansas/Iowa servicing and state institutional oversight distinct from ED/FSA federal entitlement and future municipal disclosure oversight.

Coverage: main README, protocol including corrections, spot files, evidence index, related records and eight recent commits inspected. Targeted court, DOJ, FSA, SEC, OIG/GAO, advocacy and six-state web searches, incomplete direct court/issuer/agency coverage. No additional urgent operative change verified. FRED latest displayed DGS10 Dec 15 4.84%, Dec 16 15:16 CST update; no Dec 17 release visible. NY Fed ACM landing page reached but numerical workbook inaccessible. OIG FY2026 report body inaccessible. No spot or independent task changes.
