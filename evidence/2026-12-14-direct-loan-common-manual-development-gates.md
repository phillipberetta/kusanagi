# Direct Loan Common Manual: development, authorization and performance gates

Checkpoint: 2026-12-14. Historical source recovery and prospective training-material acquisition, not a new binding instruction.

## Source chronology
- [ED Ombudsman announcement, 2025-09-05](https://www.ed.gov/about/news/press-release/us-department-of-education-bolsters-office-of-ombudsman-improve-consumer-education-and-increase-transparency-student-borrowers): announced work on a common manual.
- [RFI 2025-17216, 90 FR 43181–43184](https://www.govinfo.gov/content/pkg/FR-2025-09-08/html/2025-17216.htm): filed 2025-09-05 8:45 am as printed, published 2025-09-08, comments due 2025-10-08. Printed docket placeholder FSA-XXXX-XXXX retained; actual docket identifier not established here. At 43183, agency identifies inconsistent servicing practices involving error correction, payment application, transfers and communications. At 43184, contemplates a pilot with two or three focus areas, guidance, procedures, contract changes and oversight; this is a request for information, not a procurement commitment or effective final manual. FFEL common-manual analogy does not transfer legal authority to Direct Loan servicers.
- [GAO-26-107780](https://www.gao.gov/products/gao-26-107780), report dated 2026-07-13, released 2026-08-06; [full report, recommendation and agency comments](https://files.gao.gov/reports/GAO-26-107780/index.html). Independent evidence of coordination gaps; ED disputes recommended formal criteria, GAO distinguishes formal criteria from rigidity and maintains recommendation. Neither establishes acceptance of any subsequent manual deliverable.
- [FSA GENERAL-26-77, 2026-12-08](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-12-08/december-2026-fsa-training-conference-full-agenda-now-available); [independent trade-group agenda notice, 2026-11-11](https://mappingyourfuture.org/agenda-now-available-for-december-2026-fsa-training-conference/). Conference dates 2026-12-14–16; postconference recordings announced, not verified delivered.

## Scheduled acquisition targets (Eastern time)
| Session | Scheduled interval | Source |
|---|---|---|
| BO02 Common Manual | Dec 15, 11:00–12:00 | [FSA](https://fsapartners.ed.gov/training/federal-student-aid-fsa-training-conference/program/sessions/2026/common-manual-direct-loan-program) |
| BO03 Defaulted Loans Support Center | Dec 15, 14:45–15:45 | [FSA](https://fsapartners.ed.gov/training/federal-student-aid-fsa-training-conference/program/sessions/2026/simplified-path-out-default-introducing-new-defaulted-loans-support-center) |
| BO05 NSLDS | Dec 15, 14:45–15:45 | [FSA](https://fsapartners.ed.gov/training/federal-student-aid-fsa-training-conference/program/sessions/2026/national-student-loan-data-system-nsldsr-update) |
| BO04 COD | Dec 16, 10:45–11:45 | [FSA](https://fsapartners.ed.gov/training/federal-student-aid-fsa-training-conference/program/sessions/2026/common-origination-and-disbursement-cod-update-and-program-reminders) |

BO02 describes development and upcoming repayment/transfer activity; no downloadable session attachment recovered at review. The [agenda](https://fsapartners.ed.gov/training/federal-student-aid-fsa-training-conference/program/agenda) is not proof of session occurrence, slide release, manual publication or implementation. No attendance or registration undertaken.

## HM87/JM76 and rights-first accountability
Supplement existing [change-request control evidence](2026-12-08-ibr-change-request-implementation-bridge.md) and [FSA oversight](2026-12-07-fsa-oversight-cod-transition.md). Trace lawful entitlement → dated instruction and version → delegated contracting authority and contract modification → servicer test/acceptance → account posting, corrected notice, refund and actual payment → owner/support/recourse/security only where documented. Procurement amount, actual acceptance, invoice and payment, coverage and borrower outcomes are unresolved. Separate manual guidance from operative law; preserve GH83/Î_N interest, contingent and market claims separately from cash and correction. No established new entitlement, borrower burden, liability, CUSIP exposure or misconduct. Oversight competence: ED/FSA contract and performance officials, ED OIG and GAO; no external action.

## Deterministic date checks
```js
const days=(a,b)=>(Date.parse(b)-Date.parse(a))/86400000;
const tests=[days("2025-09-05","2025-09-08")===3,days("2025-09-08","2025-10-08")===30,days("2026-07-13","2026-08-06")===24,days("2026-12-08","2026-12-15")===7,days("2026-08-06","2026-12-15")===131];if(!tests.every(Boolean))throw Error("date test");
```
Five assertions passed. Calendar intervals only, not measured processing delays. First availability of individual session materials unknown. No prior claims overwritten. Spot unchanged: DGS10 observation Dec 11, release Dec 14, 4.88%; ACM10 value and release unrecovered. No forward fill.
