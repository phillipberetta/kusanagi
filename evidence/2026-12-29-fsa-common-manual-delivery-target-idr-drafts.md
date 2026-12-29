# Direct Loan Common Manual — delivery target and draft IDR controls

Reviewed 2026-12-29; parent 84805aad1114668dc298641e1c201d44b7cbebf4. Extends [development gates](2026-12-14-direct-loan-common-manual-development-gates.md) and [initial scope](2026-12-22-fsa-common-manual-initial-scope-and-oversight.md), which did not recover BO02 slides. Historical presentation recovery and newly confirmed availability, not a new effective rule.

## Source and timing

- [FSA GENERAL-26-83](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-12-21/december-2026-federal-student-aid-training-conference-session-recordings-now-available-updated-dec-29-2026): originally posted December 21; December 29 update confirms all conference materials and recordings available.
- [BO02 session page](https://fsapartners.ed.gov/training/federal-student-aid-fsa-training-conference/program/sessions/2026/common-manual-direct-loan-program), scheduled December 15, 2026, 11:00–12:00 ET; now exposes recording and [17-page slide attachment](https://fsapartners.ed.gov/sites/default/files/attachments/2026-12/Day2.BO02.Common%20Manual%20for%20the%20Federal%20Direct%20Loan%20Program%20(final.2).pdf). PDF pages 6–8 and 11–12 (one-based) visually checked. Printed page labels differ from PDF position on pages 6–8. Exact first availability, recording content and original file hash not recovered.
- [Independent NASFAA conference report](https://www.nasfaa.org/news-item/40411/Updated_FAFSA_Roadmap_STATS_Reporting_Default_Management_and_More_at_the_FSA_Training_Conference) corroborates the March 28, 2027 first-release expectation, not actual implementation. Exact publication day not recovered in this review.
- [90 FR 43181–43184, FR Doc 2025-17216](https://www.govinfo.gov/content/pkg/FR-2025-09-08/html/2025-17216.htm), published September 8, 2025, is the predecessor RFI, not an operative manual.

## Newly recovered implementation target

PDF p.7 states a March 28, 2027 delivery target covering six subject areas. Three are targeted for implementation (income-driven plans, forgiveness/discharge, payment handling); three for implementation readiness (servicing transfers, default/delinquency, repayment-plan selection). All six are targeted for content delivery. PDF p.6 anticipates contractual, process, system and reporting changes; p.8 separates public standards and contract references from internal dependencies, ownership and measurement. These are forward-looking goals. No effective date, completed milestone, contractual amendment or legal deadline is established.

PDF pp.11–12 describe five draft IDR standards:
- 1.A: accuracy and timeliness of application adjudication across channels, including eligibility and payment calculation.
- 1.B: accessible, timely switching and clear prerequisites.
- 1.C: recertification and recalculation accuracy, notice and eligible access to automatic recertification.
- 1.D: timely dispute handling for eligibility, payment amounts and qualifying-payment counts, consistent account treatment during review and instructions for ambiguous cases.
- 1.E: accurate, timely communications and borrower-visible status.

No numerical service-level tolerance, individual remedy, required exhaustion, automatic stay of collection or independent authority to change accrued interest or principal is established by these draft descriptions.

## Accountability and falsification

The source improves the prospective audit clock, not any observed borrower outcome. Distinguish manual publication, effective contract changes, receipt by each vendor, authorized acceptance, onboarding/training, actual execution and corrected account/beneficiary delivery. Existing [GAO-26-108534](https://www.gao.gov/products/gao-26-108534), dated March 5 and released March 11, 2026, independently documents historical suspension of accuracy and call-quality assessments in February 2025. The slide proposal does not establish resumption. CONTRACT annex steps materials, trained, attested, ack and authorization remain open; do not equate public conference availability with contractual receipt or signed approval. NOTICE and BUYBACK account-specific steps remain open. No annex revision. ED/FSA contracting and performance officials, OIG and GAO have distinct oversight competence.

Calendar and category checks (not measured performance):
```js
const days=(a,b)=>(Date.parse(b)-Date.parse(a))/86400000;
const initial=["IDR","discharge","payments"],ready=["transfers","default","plan-choice"];
const checks=[days("2026-12-15","2027-03-28")===103,days("2026-12-29","2027-03-28")===89,new Set([...initial,...ready]).size===6,initial.length===3,ready.length===3];
if(!checks.every(Boolean))throw Error("fixture");
```
Five assertions passed. Preserve existing HPK–GER, HM87/JM76, GH83/Î_N, rights-first and contemporaneous authorization constraints. No asset-specific exposure, CUSIP, liability or misconduct inferred. No personal data or external action. Spot and independent watches unchanged.
