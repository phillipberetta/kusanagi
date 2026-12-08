# ECMC — guarantee conversion, receipt dates and Missouri closeout

Historical public-record recovery reviewed 2026-12-08; no new collection authorization or actual payment established. Extends [VFA authority](2026-12-07-ecmc-vfa-authority-bridge.md), [GAFR reconciliation](2026-12-07-ecmc-gafr-compensation-reconciliation.md), [2003-7 composition](2026-12-08-slm-2003-7-composition-vintage.md) and [Sweet relief-state reconciliation](2026-12-08-sweet-relief-state-reconciliation.md). Prior values unchanged.

## Ascendium conversion: legal effective date is not the file cutover

[ECMC letter dated May 12, 2026](https://www.ecmc.org/media/lkrbuz5l/ascendium-lender-servicer-letter.pdf), pp.1–2; [FAQ dated May 12](https://www.ecmc.org/media/eaflilsw/ascendium-lender-servicer-faq.pdf), pp.1–4; relevant page images checked. [Lender index](https://www.ecmc.org/lenders/updates-to-services-and-processes) records May 12 distribution; exact first public availability unknown. [August 10 ECMC release](https://www.ecmcgroup.org/news/2026/ecmc-assumes-responsibility-for-loans-guaranteed-by-ascendium-education-solutions-inc/) confirms August 1 designation but not reconciliation of every transaction. The FAQ reports ED approved the guarantee transfer; original approval not recovered.

| Dated instruction | Scheduled operation |
|---|---|
| July 30 | Prior Ascendium claims payment cutoff described in FAQ p.2 |
| July 31–August 9 | Hold CAM (Common Account Maintenance) and lender manifest files under 755; claims held, manual requests routed to ECMC |
| August 1 | Guarantor designation effective |
| August 10 | Planned conversion completion and CAM/manifest transmission resumption; code change permissible, manual queue processing starts |

FAQ p.2 also describes claim-payment suspension through August 10; exact intraday resumption unknown. Claims, recalls and forwarded-payment manifests have separate routes. Preserve receipt, acknowledgment, posting, cash settlement and rejection/retry events separately. The documents describe planned controls, not independently measured performance.

**Role-specific identifiers:** FAQ pp.2–3 specifies incoming 755 treated as 951 and response files displaying 927; servicers may retain 755 until reconciliation. Do not normalize away the original code or assume 927 is a typo. [2022 Common Manual, §1.5](https://commonmanual.org/wp-content/uploads/2023/08/CM2023.pdf) lists Ascendium 755, ECMC 951 and MDHEWD 729 as federal guarantor identifiers. [Earlier Missouri servicing FAQ, p.3](https://www.ecmc.org/media/2808/missouri-newsbreak-faq.pdf) separately identifies 951/927/706 in ECMC response-file grouping. These are corroborating context, not an executed 2026 schema or proof of correct mapping. Full current code registry and response semantics unrecovered.

FAQ pp.3–4 assigns reconciliation of acknowledgment and accepted/rejected transactions to lender/servicer, and states that receipt governs the DAAR (default aversion assistance request) example: day 117 received, day 125 loaded, no lender penalty under the described protocol. Eight-day difference; not evidence of eight days of actual borrower delay. Preserve the receipt date with its evidence and the later load timestamp; this is not authority to fabricate or backdate either. The FAQ's bankruptcy instructions are operational directions, not a universal court deadline or proof of assignment.

## Missouri institutional exit: two distinct transfers

[MDHEWD release September 9, 2020](https://dhewd.mo.gov/news/mdhewd-finalizes-contract-new-student-loan-guarantor-servicer) reports an October 2019 administrative-services contract and August 2020 conversion of $12.3bn in guarantees. State remained guarantor; scope of that aggregate not reconciled with later state-specific stock. [MDHEWD September 28, 2022 release](https://dhewd.mo.gov/news/mdhewd-loans-transferring-ecmc-october-1-missouri-student-loan-program-ends) confirms guarantor exit October 1, 2022, industry notice mid-July and borrower notice September 1. [ECMC August 15, 2022 FAQ](https://www.ecmc.org/media/fmhatsyr/mdhewd-newsbreak-faq.pdf), pp.1–2 (p.2 image checked), specifies 729 → 951, disallows old-code CAM submission after cutover, and promises uninterrupted claims/default-aversion processing. Contrast the 2026 planned hold and permissive legacy-code treatment. Do not extrapolate a single conversion policy.

Missouri State Auditor [FY22 single audit, report 2023-030, July 2023, SEFA note 6 pp.28–29](https://auditor.mo.gov/AuditReport/ViewReport?report=2023030) and [FY23 single audit, report 2024-063, note 6 p.30](https://auditor.mo.gov/AuditReport/ViewReport?report=2024063#page=35) report the same stocks. Audit page-image request failed; parsed text corroborates across both reports, not a second independent measurement. Exact first availability unknown.

| USD, original reported definition | June 30, 2022 | September 30, 2022 |
|---|---:|---:|
| Original principal outstanding of all guaranteed loans | 578392690 | 524732720 |
| Defaulted balance, principal plus accrued interest | 172054733 | 178847367 |

Arithmetic: total original principal stock declined $53,659,970 while defaulted balance rose $6,792,634. Different bases (principal vs principal and interest); no default rate from dividing these, no additive loss, no claim of collections, capitalized interest or consideration. The September values are reported transferred October 1; executed schedules and actual settlement not recovered.

[Missouri FY2025 budget recommendations, Sept 13, 2023, Tab 15 p.3](https://dhewd.mo.gov/sites/g/files/zuston351/files/media/pdf/2024/04/Tab15-September-13-23.pdf#page=3) requests $5m FY24 supplemental transfer authority from Federal Student Loan Reserve Fund to Guaranty Agency Operating Fund for closeout and $640,001 FY25 default-prevention core. [FY2026 recommendations, Sept 11, 2024, Tab 12 p.3](https://dhewd.mo.gov/sites/g/files/zuston351/files/media/pdf/2026/02/09112024Tab12FY2026DepartmentAndStudentFinancialAidBudgetRecommendations.pdf#page=3) reports bills paid and financial reporting closed, but seeks continued $640,001 core authority for remaining eligible uses. Budget authority is neither actual cash nor evidence of unrestricted residual funds. These historical records supply a state-specific fiscal oversight gate separate from MOHELA.

## Reproduction

```js
const checks = [
  578392690-524732720===53659970,
  178847367-172054733===6792634,
  125-117===8,
  (Date.parse("2026-08-10")-Date.parse("2026-08-01"))/864e5===9,
  (Date.parse("2026-08-10")-Date.parse("2026-07-31"))/864e5===10
];
if (!checks.every(Boolean)) throw Error("reconciliation failed");
```

Five checks passed. Calendar differences are elapsed days, not inclusive claim-payment suspension estimates.

## Next evidence gate

34 CFR 682.401(b)(9), [2025 edition](https://www.govinfo.gov/content/pkg/CFR-2025-title34-vol4/xhtml/CFR-2025-title34-vol4-part682.html), generally requires Secretary, transferee and holder approval of guarantee transfers, subject to its borrower-request exception; obtain operative approval/waivers and actual agreement before applying. Need ED designation and holder approvals, dated source and target control totals by guarantee/owner/servicer, CAM acceptance and rejected/replayed file lineage, actual claim and forwarded-payment receipts, refund/reversal and borrower notice delivery, Missouri actual fund transfer vouchers and closeout ledger. No link to a specific CUSIP beyond prior trust-level aggregate guaranty observations; no security exposure imputed. HPK–GER / HM87 / JM76 / Round 7: preserve original receipt and later performance; GH83/Î_N keep actual capitalization separate. Missouri State Auditor and MDHEWD appropriation/closeout competence, ED/FSA/OIG operational oversight, SEC only on mapped investor representations. No finding of fraud, scienter, injury, standing or loss causation. No private data or external action.

Coverage: targeted Havens, Supreme Court, SEC, FSA What's New, GAO and six-state AG searches did not establish a fresh urgent event. FSA Dec 8 GENERAL-26-76 already recorded; SC Nov 30 auto-pay alert already recorded. Full dockets, direct EDGAR filings, state enforcement and advocacy coverage incomplete. FRED and Board H.15 separately confirm Dec 4 DGS10 5.01%, Dec 7 FRED update 15:16 CST; NY Fed ACM page reached, current numeric vintage unrecovered. No spot changes. Source-byte fingerprints unrecovered.
