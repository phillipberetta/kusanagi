# South Carolina: custody, accounting restatement and distinct private bond recourse

Recovered 2026-12-08; historical discovery, not a new restatement. Public institutional records only. No original byte fingerprints or first web availability timestamps recovered. No account-level or private information.

## Sources and dates
- [SCSLC FY2024 audited financial statements](https://www1.scstudentloan.org/sites/default/files/pdf/SCSLC%20Report%20on%20Consolidated%20Financial%20Statements%20Final%20FYE%2024_publish.pdf), auditor report dated 2024-10-02, Note 13 printed p.35/PDF page 37 and finding 2024-001 printed p.46/PDF page 48; images inspected. FY2022 custody transfer; restatement measurement 2023-06-30.
- [SCSLC FY2025 audit](https://www1.scstudentloan.org/sites/default/files/PDFs/investor_docs/SCSLC%20Report%20on%20Financial%20Statements%20and%20Internal%20Control%20Over%20Financial%20Reporting%2006.30.2025%20-%20Final.pdf), financial opinion 2025-09-30; federal compliance report 2026-01-29; prior finding status printed p.8/PDF page 46, image inspected.
- [South Carolina Education Oversight Committee 2023–24 report](https://eoc.sc.gov/sites/eoc/files/Documents/FINAL_Teacher%20Loan%20Report%202025_FINAL_9_4_25.pdf), p.18 and Appendix E p.87 (image inspected); filename dates September 4, 2025; precise publication date unverified. Independently documents transparency concern and reproduces audit finding.
- [State Auditor, separate Teacher Loan Program FY2025 audit](https://www.osa.sc.gov/wp-content/uploads/2026/01/SCTLP-AFS-6.30.25.pdf), transmittal 2025-09-29; MD&A printed p.7/PDF page 9 (image inspected), Note 1 pp.13–14. State program net position, not corporate assets.
- [SCSLC FY2026 financial statements](https://www1.scstudentloan.org/sites/default/files/PDFs/investor_docs/FYE%2026%20Report%20on%20Consolidated%20Financial%20Statements%20-%20Final.pdf), measured 2026-06-30, auditor report and availability-to-issue date 2026-09-23; pp.5,8,21–22,24 images inspected; Note 8 p.25 text inspected; p.25 image unavailable.
- [Senior Series 2025A official statement](https://www.scstudentloan.org/sites/default/files/PDFs/investor_docs/Senior%20Series%202025A%20Final%20Official%20Statement_0.pdf), dated 2025-10-24; cover and maturity schedule (image inspected), pp.49–50 servicing and custody, Appendix B bond counsel form. Expected delivery 2025-11-13; FY2026 Note 8 reports issuance on that date.

## Original and corrected values
SCSLC FY2024 finding states physical custody of Teacher Loan Program assets moved to the State Treasury in FY2022. The corporation remained administrator, not owner. Note 13 restated June 30, 2023: exact USD (no scaling).

| Item | Previously reported | Adjustment | Restated |
|---|---:|---:|---:|
| Total assets | 1110999446 | -62236056 | 1048763390 |
| Total liabilities | 514487438 | -62236056 | 452251382 |
| Net assets | 596512008 | dash | 596512008 |
| Ending cash and equivalents | 65814162 | -27273486 | 38540676 |
| Payable to State SC-TLP | 59462243 | -59462243 | dash |

Original dashes retained as printed; the implied net asset change is zero, not a missing payment. Asset adjustment components: cash 27273486; teacher loans 6285870; interest 3562812; accounts receivable 33739; teacher loans net of allowances 25080149. Liability components: accounts payable 2773813 and State payable 59462243. Management accepted the finding; FY2025 prior finding schedule reports it cleared, no further corrective plan required. EOC report p.18 nevertheless describes diminished revolving-fund visibility and the need for a separate audit. Separate FY2025 State Auditor report now establishes restricted net position 51016265, with prior-year 48153176 and beginning FY2024 59462243 (matches restated-away payable). These are program measures, not corporate resources or losses.

State audit Note 1: program forgiveness depends on qualifying teaching and annually communicated critical subjects/locations; SCSLC processes forgiveness and repayment; CHE approves administrative expenditure, State Treasurer disburses. Distinguish statutory entitlement, certification, processing, actual cancellation, and fee payment. Pre-1994–95 TLP guarantee differs from later nonguaranteed loans. No borrower-level performance recovered.

## Separate corporate funding and private credit
FY2026 Note 7, USD thousands: FFELP 281648 (2025: 320655); private 270873 (2025: 254073); gross 552521; allowance -20494; net 532027. Changes -39007 and +16800 respectively, not origination or evidence of causal substitution. FY2026 balance-sheet net bonds payable 246252 vs 200616; cash-flow statement proceeds net 110090, payments -67213, bond discount/issuance amortization 2759: exact net carrying value bridge. Cash proceeds are not par or new borrower disbursements.

FY2026 Note 8 p.25 includes a reference to Senior Series 2020A in its sentence about the 2025-11-13 $112.1m issue, then calls it Series 2025A. Preserve original naming inconsistency; October 24, 2025 official statement independently confirms 2025A is the intended series (not issuer-confirmed erratum). Original offering: CUSIP 83715AAZ2, $82.9m, 5.129%, maturity 2036-12-01; CUSIP 83715ABA6, $29.2m, 5.567%, maturity 2046-12-01. Both par at issuance. Weighted original coupon 5.243090990187333% (inferred, not current yield or spread). 2020A and 2025A secured by private loans under 2020 master indenture; no state debt. Do not assign State Teacher Loan Program assets to this trust. Original offering p.50 identifies Nebraska entity Nelnet Servicing LLC d/b/a Firstmark Services as servicer; agreement dated 2017-01-09. Disclosed payment posting/deposit clock starts when specific financed loan is identified, with second processing day as limit; uncured servicer error causing uncollectibility/unenforceability triggers purchase at principal plus unpaid accrued interest, described as corporation's sole remedy for such errors. Distinct confidentiality/security indemnities and cap, with repurchase carve-out. This is a summary of the contract, not recovery of executed contract or proof of an actual repurchase. Borrower statutory rights not displaced by corporation's contractual remedy.

## Reproduction (integer USD, then USD thousands as labeled)
Run with Node:
```js
const assert = require('node:assert/strict');
const a=[27273486,6285870,3562812,33739,25080149];
const tests=[
 a.reduce((x,y)=>x+y,0)===62236056,
 2773813+59462243===62236056,
 1110999446-62236056===1048763390,
 514487438-62236056===452251382,
 1048763390-452251382===596512008,
 65814162-27273486===38540676,
 59462243-11309067===48153176,
 48153176+2863089===51016265,
 54767625-3751360===51016265,
 82900000+29200000===112100000,
 200616+110090-67213+2759===246252,
 281648+270873===552521,
 552521-20494===532027
];
assert(tests.every(Boolean));
```
All 13 comparisons independently evaluated true in checkpoint. Historical correction affects gross balance-sheet and cash presentation, not net assets. Separate source dates under Round 7; HPK–GER/JM76: identify owner, administrator, servicer, trustee, payment recipient and recourse bearer separately. GH83/Î_N: interest receivable is not evidence of actual capitalization or collection. Rights-first: distinguish federal relief, state forgiveness, private claims and processing. No blanket risk weight or inference of fraud; materiality of gross presentation and subsequent disclosure remains distinct from scienter, transaction reliance and loss causation.

## Open gates
Original custody transfer authorization and vouchers, CHE-approved fee and cancellation reconciliation, current state program audit, actual 2025A trustee settlement and collateral schedules, executed servicing/indenture contracts, account identification timestamps, repurchase/remedy performance, post-July 2026 program-level private disbursement and federal counterfactual. State Auditor/EOC/CHE oversight distinct from securities disclosure and FSA oversight. No institutional contact or legal action.
