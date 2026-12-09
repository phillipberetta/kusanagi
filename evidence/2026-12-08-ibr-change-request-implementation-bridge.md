# IBR eligibility implementation and change-request controls

Reviewed 2026-12-08; historical recovery, not a new December 2026 event. Extends [FSA oversight](2026-12-07-fsa-oversight-cod-transition.md) and [SAVE notice and PSLF remedies](2026-12-07-save-notice-pslf-remedy-bridge.md). Parent c0f81735fb11ed3c892cc802ae09627aab580ffe.

## Entitlement versus system performance

- [GEN-25-04](https://fsapartners.ed.gov/knowledge-center/library/dear-colleague-letters/2025-07-18/federal-student-loan-program-provisions-effective-upon-enactment-under-the-one-big-beautiful-bill-act), July 18, 2025, headings Changes to Income Based Repayment and Parent PLUS Loan Repayment Options: identifies July 4 enactment as effective date of partial-financial-hardship entry requirement removal and expanded IBR eligibility for qualifying Parent PLUS consolidations, while reporting systems work outstanding.
- [FSA 2026 training slides](https://fsapartners.ed.gov/sites/default/files/attachments/2026-03/The%20Future%20of%20Federal%20Loan%20Repayment%20-%20Servicing%20and%20System%20Impacts.pdf), slides 7–8 (slide 8 image verified): reports December 22, 2025 implementation in StudentAid.gov and servicing systems; parent-consolidation branch specifies at least one ICR payment, and IBR's standard-plan payment cap remains. The slide deck contains preliminary-rulemaking caveats; its retrospective implementation statement is not proof of each account's transition. Exact first publication of slides unknown.
- July 4 to December 22 = 171 elapsed calendar days; July 18 to December 22 = 157. Neither is an individual processing delay, damage measure, or proof that no manual remedy existed. Do not infer Parent PLUS eligibility solely from consolidation; applicable payment and loan history must be checked.

## Independent operational audit

[GAO-26-107780](https://www.gao.gov/products/gao-26-107780), report dated July 13, publicly released August 6, 2026; [full report](https://www.gao.gov/assets/gao-26-107780.pdf), printed pp. 2, 7–14, 18–21; images of pp. 8, 11, 12 verified. GAO reviewed 68 selected requests issued March 2020–December 2024 and separately analyzed agency-wide request counts in FY2023–25. Do not merge these denominators.

| Measure | Source count | Computed proportion |
|---|---:|---:|
| FY2023–25 requests designated emergency or quick pace | 60 / 168 | 35.714% |
| Other FY2023–25 requests (derived complement) | 108 / 168 | 64.286% |
| Selected requests with question/answer logs (p.11 n.21) | 36 / 68 | 52.941% |

FY2025 expedited share reported as 42%; exact annual denominator not recovered here. GAO observed six clarification rounds across two months for one IDR resumption request; a servicer reported rework. Another request involved a manual interim solution and reported longer borrower processing. Request IDs and affected borrowers unknown; do not assign those examples to the December 22 implementation without linking records. The audit also records improved coordination reported in December 2025 and court-driven urgency as a contrary explanation. Figure 1 distinguishes impact analysis, cost estimate, approval and contract modification; quick pace dispenses with impact analysis, not cost proposals. ED's May 2025 interim process and January 2026 consolidation plan are not evidence of actual completion.

Recommendation 1 remains open on GAO's product page. ED disagrees, citing situational flexibility and risk of wasted effort or expense; GAO maintains formal criteria can preserve flexibility. This is an unresolved oversight disagreement, not an adjudication. [ED March 26, 2025 announcement](https://www.ed.gov/about/news/press-release/us-department-of-education-opens-revised-income-driven-repayment-plan-and-loan-consolidation-applications-borrowers) separately confirms application reopening following the February injunction; reopening is not application approval or payment.

## Reproduction and gate

```js
const d=(a,b)=>(Date.parse(b)-Date.parse(a))/86400000;
const checks=[d("2025-07-04","2025-12-22")===171,d("2025-07-04","2025-07-18")===14,d("2025-07-18","2025-12-22")===157,Math.round(100*60/168)===36,168-60===108,Math.round(100*36/68)===53,68-36===32];
if(!checks.every(Boolean))throw Error("reconciliation failed");
```

Seven checks passed. HM87/JM76: recover change request IDs and versions, actual CO/COR delegations and approvals, cost proposals/contract modifications, implementation and acceptance tests, exception/manual processing and account-level aggregate reconciliation by loan vintage and PSLF status. GH83/Î_N: separate accrual and lawful capitalization from payments and refunds. Round 7: distinguish effective entitlement, actual authorization and later corrective posting; no backdating of knowledge. No affected principal, actual delay distribution, restitution, security/CUSIP, liability or funding spread inferred; all remain null. ED/FSA contract oversight, OIG and congressional GAO review have distinct competence. No external action.

Coverage: targeted Havens, Supreme Court, ED/FSA, SEC and six-state/advocacy searches yielded no verified fresh urgent development; not exhaustive docket or enforcement coverage. FRED DGS10 Dec 7 5.01%, released Dec 8 at 15:16 CST; NY Fed ACM separately checked, numeric observation unrecovered. No spot revision. Original source-byte hashes unavailable; GAO p.9 image request failed but other cited pages checked and HTML text available.
