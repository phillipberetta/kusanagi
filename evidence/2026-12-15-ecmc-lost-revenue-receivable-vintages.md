# ECMC — lost-collection revenue and receivable vintages

Reviewed 2026-12-15; historical recovery, not a new cash payment or collections directive. Parent edd54247b51aa9ba30dffbd40a6c2dc4364e2de2. Extends [VFA authority bridge](2026-12-07-ecmc-vfa-authority-bridge.md) and [GAFR reconciliation](2026-12-07-ecmc-gafr-compensation-reconciliation.md). No previous claim replaced.

## Primary records and independent audit cross-check

- [IRS-hosted ECMC CY2022 Form 990](https://apps.irs.gov/pub/epostcard/cor/411778617_202212_990_2024010322163072.pdf), EIN 41-1778617, Part III line 4a continuation, PDF page 13 (image checked). [Filing index](https://projects.propublica.org/nonprofits/organizations/411778617) gives filing date 2023-11-14; IRS first public availability unknown. ECMC reports $235.2m recorded for lost collections revenue reimbursement under the pandemic pause, including $78.6m receivable at 2022-12-31. Management describes estimates based on historical recovery rates; neither those inputs nor FSA acceptance are established by the return. Do not assume the $235.2m is a single-year flow or cash received.
- [CY2023 financial statements and Single Audit, FAC 2023-12-GSAFAC-0000029445](https://projects.propublica.org/nonprofits/display_audit/2023-12-GSAFAC-0000029445), [PDF](https://projects.propublica.org/nonprofits/download-audit?download=true&filename=2023-12-GSAFAC-0000029445), independent KPMG financial statement opinion dated 2024-03-19, pp.1–5. Parsed text recovered on first access; subsequent page image and note retrieval failed. Independent opinion on overall fair presentation is not proof of every payment or compliance with individual authorization. No source-byte fingerprints or exact public availability dates.

| Audited statement line (thousands USD) | 2022-12-31 / CY2022 | 2023-12-31 / CY2023 |
|---|---:|---:|
| Due from Guarantor Federal Reserve Fund (p.3) | 78,602 | — |
| Due from ED (p.3) | 2,221 | 39,782 |
| Custodial assets on behalf of Guarantor Federal Reserve Fund (p.3) | 289,477 | 199,602 |
| Matching obligations of Guarantor Federal Reserve Fund (p.3) | 289,477 | 199,602 |
| Collection fees on defaulted loans (p.4) | 244,925 | 206,705 |
| Cash flow adjustment: change in due from Guarantor Reserve Fund (p.5) | (47,614) | 78,602 |

The 2022 audited receivable rounds to the return's $78.6m. The 2023 statement prints an em dash: preserve this original and treat as nil only for the displayed balance/cash-flow bridge, not an unrecovered input. The $78.602m change is an indirect cash-flow adjustment, not a direct bank receipt or proof of FSA's final reconciliation. The $156.6m difference between the two rounded Form 990 amounts is arithmetic only; do not label as paid. The ED receivable increase is $37.561m; no evidence that this is the same underlying claim. Custodial assets and matching liabilities are not additive ECMC-owned exposure. The $38.220m decline in broad collection-fee revenue is not an estimate of the pause reimbursement or borrower relief.

## Authorization and reconciliation gate

[GEN-21-03](https://fsapartners.ed.gov/knowledge-center/library/dear-colleague-letters/2021-05-12/expansion-collections-pause-defaulted-ffel-program-loans-managed-guaranty-agencies-updated-may-24-2021), issued 2021-05-12, population 2 corrected 2021-05-24, heading Reimbursement of Lost Revenue: documented reasonable counterfactual GA collection share, quarterly self-reimbursement during pause without prior approval, subsequent ED comparison and over/under adjustment. Refund obligations and GA compensation are separate.

[2025 OMB Compliance Supplement, ED Part 4](https://www.whitehouse.gov/wp-content/uploads/2025/11/Part-4-Department-of-Education-ED-Revised-8.11.25.pdf), printed 4-84.032-G-22, item 14 (PDF page 94 image checked): after 2023-08-28, FSA approval required before transferring lost revenue accrued before that date; auditor procedures assess estimation methods and supporting records. A later audit standard is corroboration of the stated gate, not evidence of a particular approval or actual transfer. No final agency-specific reconciled amount or compliance finding recovered. [GEN-22-16](https://fsapartners.ed.gov/knowledge-center/library/dear-colleague-letters/2022-12-02/fresh-start-initiative-guidance-guaranty-agencies-gas) sets separate post-pause compensation based on original principal outstanding, not the same lost-revenue stream.

## Reproduction

```js
// Form 990 in tenths of millions; audited statements in thousands.
const checks=[2352-786===1566,Math.round(78602/100)===786,
78602-0===78602,39782-2221===37561,
289477-199602===89875,244925-206705===38220];
if(!checks.every(Boolean))throw Error("reconciliation");
```
Six assertions executed and passed.

HM87/JM76: retain entitlement and dated instructions, forecast compensation, reserve authorization, accrual, approved adjustment, actual settlement and borrower refund as separate objects. No attribution of the receivable to a security/CUSIP or borrower capitalized interest (GH83/Î_N); no backdated knowledge. ED/FSA financial oversight and OIG are the primary institutional lanes; securities materiality requires a mapped representation and separate legal predicates. No improper payment, fraud, borrower loss or liability established.

Next evidence: FSA-approved lost-revenue calculation and reconciliation, quarterly Federal Fund transfers, receivable settlement/reclassification and actual refunds, agency-specific workpapers and executed 2024/2026 VFA settlement evidence. FAC audit locators for [2022](https://projects.propublica.org/nonprofits/display_audit/20922420221), [2024](https://projects.propublica.org/nonprofits/display_audit/2024-12-GSAFAC-0000358436), [2025](https://projects.propublica.org/nonprofits/display_audit/2025-12-GSAFAC-0000409061) located but PDF downloads failed. No later audit result inferred.

Coverage: README, major-answers correction ledger, hourly protocol, spot JSON/HTML, recent commits and related ECMC evidence through commit diffs inspected; directory fetch failed. Supreme Court order index latest Dec 14, FSA index, targeted SAVE/Havens/Missouri, SEC, GAO/OIG, DOJ, advocacy and combined six-state search did not verify an additional urgent event; not a full docket or state-by-state review. [FRED](https://fred.stlouisfed.org/series/DGS10) Dec 11 4.88%, release Dec 14 15:16 CST, [H.15](https://www.federalreserve.gov/releases/h15/) agrees; [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) checked separately, numeric observation and release unrecovered. No spot change, task change or external action.
