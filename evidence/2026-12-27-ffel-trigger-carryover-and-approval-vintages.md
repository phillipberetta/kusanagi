# FFEL trigger basis: carryover, approval date, and public-report limits

Reviewed 2026-12-27; historical reconciliation, not a newly occurring collection, claim, or rule. Parent c90c11901f9795bc1b9d71d66dcd9d9c537964e5. Supplements [December 13 trigger-rate reconciliation](2026-12-13-ffel-trigger-rate-vintage-reconciliation.md); original Florida residuals are retained, not counted as new discrepancies.

## Source recovery

- [FSA GAFR Guide](https://fsapartners.ed.gov/sites/default/files/2024-12/GAFRGuide.pdf), printed pp.16–19, visually checked November 2026 revision. On p.16 the prior trigger fiscal-year allocation depends on approval date, not necessarily lender payment, reporting, or ED reinsurance receipt date. FMS generates a statement after ED accepts the monthly report; p.16 distinguishes reinsurance transaction dating (ED payment date) from trigger approval dating. The current statement omits trigger figures under VFA §7(c). P.17 explicitly labels the example section waived under §7(c). Pp.17–18 n.2–12 identify the calculation, including distinct current-year and prior-year applied credits and unapplied carryovers. Once the 5% threshold is reached, later rehabilitation/refund credits are stored for the next fiscal year in the illustrated historical mechanism. The denominator includes AR-13 and AR-14 exclusions; it is not simply total portfolio principal. P.18 distinguishes report submission within the first 15 business days of the month, ED receipt for reported collections, 30 days from error-free receipt for EFT to GA, and two business days from submission for net GA remittance. Offset is not proof of either gross payment. P.19 separates activity and corrections (MR-1–23) from accruals (MR-24–26).
- Independent archival retrieval of the same agency's [September 2019 guide, ED-2022-SCC-0067-0003 attachment 1](https://downloads.regulations.gov/ED-2022-SCC-0067-0003/attachment_1.pdf), printed pp.17–18, corroborates the example and historical carryover instructions; text recovered, image retrieval failed. [September 2015 OMB archive](https://www.reginfo.gov/public/do/DownloadDocument?objectID=65510101), p.17 indexed text, corroborates the carryover definitions. These are versions of agency guidance, not independent measurements. Exact publication and first availability dates and original byte hashes remain unknown.
- [ECMC VFA](https://fsapartners.ed.gov/sites/default/files/2026-10/EducationalCreditManagementCorporation%28ECMC%29Redacted2026.pdf), printed p.3 §7(c), effective August 1, 2026, separately confirms the waiver of regulatory trigger reductions; term subject to §8. [FSA financial partner publications](https://fsapartners.ed.gov/knowledge-center/topics/financial-partners/publications), August 5, 2026 entry, explains absence of FY21–25 trigger reports. No actual new authorization, termination, or payment established.

## Reproduced guide example (not an identified GA observation)

| Field | Displayed USD or percentage |
|---|---:|
| Loans in repayment | 683,877,349.00 |
| 5% threshold | 34,193,867.45 |
| 9% threshold | 61,548,961.41 |
| Requested FYTD | 19,826,542.97 |
| Paid FYTD | 19,346,754.82 |
| Rehab applied FYTD | 1,327,585.47 |
| Rehab unapplied carryover CFY | blank |
| Rehab applied PFY | blank |
| Refund applied FYTD | 32,696.30 |
| Refund unapplied carryover CFY | blank |
| Refund applied PFY | blank |
| Trigger basis | 17,986,473.05 |
| Request paid | 97.58% |
| Trigger rate | 2.63% |

The displayed basis reconciles to known paid less displayed current-year applied amounts. That equality does not establish individual values for the four blanks. Requested less paid equals $479,788.15; neither this difference nor any threshold calculation identifies an actual unpaid entitlement or loss. The sample is not a FY26 observation; its figures recur in the September 2019 archive.

## Florida historical residual: narrowed missing-record gate

The [FY2019](https://fsapartners.ed.gov/sites/default/files/attachments/2020-09/TriggerReportFY2019.pdf) and [FY2020](https://fsapartners.ed.gov/sites/default/files/2021-11/TriggerReport2020.pdf) one-page reports, as of September 30 of their respective years, visually rechecked for GA 712. Their abbreviated columns do not separately display CFY unapplied or PFY applied credits. The already recorded residual B−(P−F−R) is +$3,433,470 in 2019 and −$1,212,391 in 2020. The newly recovered instructions supply a specific timing/field-mapping hypothesis. If the public applied columns included current-year credits that were actually unapplied, exclusion would raise basis; if nonnegative prior-year applied credits were omitted, inclusion would lower basis. Prior-year applied credits alone cannot explain a positive residual under this conditional mapping. The column mapping and any nonnegative-sign assumption must be verified, not inferred. Neither amount is an authenticated carryover, cash movement, or correction. The actual monthly chronological threshold crossing, signed GAFR/FMS approval and adjustment ledger, statement of account, ED offset, remittance and lender/borrower posting are unrecovered. Need both fiscal-year snapshots plus source-to-report field definitions and correction logs; no current reimbursement rate inference from historical example.

## Deterministic reproduction (integer cents in example, whole dollars for reports)

```js
const example={"denominator":68387734900,"threshold5":3419386745,"threshold9":6154896141,"requested":1982654297,"paid":1934675482,"rehab":132758547,"refund":3269630,"rehabCarry":null,"rehabPrior":null,"refundCarry":null,"refundPrior":null,"basis":1798647305};
const residual=(p,f,r,b)=>b-(p-f-r);
const checks=[example.denominator*5/100===example.threshold5,example.denominator*9/100===example.threshold9,example.paid-example.rehab-example.refund===example.basis,Math.round(example.paid/example.requested*10000)===9758,Math.round(example.basis/example.denominator*10000)===263,[example.rehabCarry,example.rehabPrior,example.refundCarry,example.refundPrior].every(x=>x===null),residual(40533456,889910,7419262,35657754)===3433470,residual(34543169,1195177,3247678,28887923)===-1212391,example.requested-example.paid===47978815];
if(!checks.every(Boolean))throw Error("fixture failed");
```

Nine assertions passed. HPK–GER/HM87/JM76: report acceptance, contingent claim approval and cash performance remain separate. GH83/Î_N: no capitalization inferred from aggregate principal reporting. Rights-first Delta Bingo and Round 7 contemporaneous authorization/no backdating unchanged. No asset/security/CUSIP mapping, actual loss, fraud or liability inferred. ED/FSA financial-partner oversight and OIG are the relevant record reconciliation lanes; Florida OSFA historical accounting and ECMC successor records are distinct. No external action.

Coverage: README, major-answers and corrections, evidence directory, relevant prior records, recent commits and spot inspected; parsed HTML/JSON parity confirmed. Targeted judicial/SG, ED/FSA, OIG/GAO, SEC, advocacy and six-state institutional searches did not verify a new operative event; docket, issuer and state coverage incomplete. [Aidvantage](https://aidvantage.studentaid.gov/federal-loan-repayment-center) indexed FAQ and [CRI Auto Debit](https://cri.studentaid.gov/content/autodebit) reconfirm typical processing and cutoff Dec 31 23:59 ET, end June 30 2028; direct Aidvantage render limited and ED announcement unavailable. No delayed-processing cure or extension verified. [FRED](https://fred.stlouisfed.org/series/DGS10) Dec 22 5.02%, Dec 23 15:16 CST update, next Dec 28. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) and daily workbook checked separately; primary values unrecovered. No new Treasury CMT row verified. No spot or application changes, independent tasks unchanged, full regression suite not run.
