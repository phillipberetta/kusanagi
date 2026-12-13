# Perkins assignment — balance components and PRA workload vintages

Reviewed December 13, 2026. Historical source recovery during the GCR migration; not new misconduct, payment or transfer evidence. Parent c7ca13bc2affd781ba0685181bb8e0ecd0befa80. Extends [GCR payment provenance](2026-12-07-perkins-gcr-payment-provenance.md) and [payment clocks](2026-12-11-perkins-payment-clock-repayment-exceptions.md). No previous records overwritten.

## Source and control lineage

- [OIRA ICR 202404-1845-006](https://www.reginfo.gov/public/do/PRAViewICR?ref_nbr=202404-1845-006), OMB 1845-0048, received July 8, 2024, approved October 15, 2024, expiration October 31, 2027. The [April 24, 2024 notice, 89 FR 31187](https://www.federalregister.gov/d/2024-08703), corroborates the projected response and hour totals. The increase is an adjustment to estimates, not an identified statutory or discretionary program change. Exact first availability and actual response counts unrecovered.
- [Reginfo form object 141977101](https://www.reginfo.gov/public/do/DownloadDocument?objectID=141977101), p.2 sections D/E, and [institutional certification object 141977201](https://www.reginfo.gov/public/do/DownloadDocument?objectID=141977201), p.1 sections B/C, both visually inspected: these are the archived 2024 submission instruments marked under review, not freshly signed instruments or the current servicer contact route. Manifest uses field 38, not principal alone; certification has its own date and authorized signatory.
- [FSA December 2026 instructions, OMB 1845-0048](https://fsapartners.ed.gov/sites/default/files/attachments/2019-07/PerkinsAssignmentFormInstructions.pdf), printed pp.7–9 fields 20, 28–44, parsed text corroborates the form arithmetic and separates principal adjustment (refunds or amounts never disbursed), repayment, cancellation and outstanding interest/costs. PDF screenshots failed for this version, so exact wording, whole-document consistency and first availability remain provisional; the formulas and field labels are independently visible in the 2024 form. [CB-26-17](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-12-02/federal-perkins-loan-servicer-change-school-transition-information), December 2, confirms December 1 GCR servicing cutover and ongoing migration through mid-December. [34 CFR 674.50](https://www.law.cornell.edu/cfr/text/34/674.50), (a)(2), (f)–(g), and [FSA Handbook vol.6 ch.5](https://fsapartners.ed.gov/knowledge-center/fsa-handbook/2026-2027/vol6/ch5-perkins-loan-billing-collection-and-default), Terms of Assignment and Collection Agency Fees: acceptance transfers title and subsequent receipts must be forwarded; specified unenforceability can trigger school compensation and return of title. Submission and certification alone are not acceptance. No actual account reviewed.

## Exact arithmetic and semantic separation

The archived form specifies field 32 = 28 − 29 − 30 − 31; field 38 = 32 + 36 + 37. Field 33 is collection costs repaid, 34 interest repaid, 35 interest cancelled. Cancellation detail fields 41/42 reconcile to 31/35 per December instructions. Preserve unknown components rather than assuming zero. Field 38 is a composite assignment balance, not cash collection, lawful principal alone, or capitalized interest. GH83/Î_N: neither the accrued interest field nor the composite creates authority to capitalize.

Synthetic cents fixture (not borrower data): original amount $10,000; adjustment $1,000; principal repaid $2,000; principal canceled $3,000; remaining principal $4,000; interest due $250; outstanding collection/late charges $50; composite $4,300. Historical repaid collection costs $15 and interest $90 make total explicitly repaid components $2,105, not $6,000 of principal reductions. This is only a sum of reported repayment fields, not proof of payer or settlement. Principal cancellation detail $1,000 + $2,000; interest cancellation detail $15 + $25. No real collection, fee validity, remedy, or borrower liability inferred.

## PRA workload comparator

| Estimate | Prior responses | 2024 responses | Prior hours | 2024 hours |
|---|---:|---:|---:|---:|
| Private sector [IC 22287](https://www.reginfo.gov/public/do/PRAViewIC?icID=22287&ref_nbr=202404-1845-006) | 34,533 | 86,615 | 17,267 | 43,308 |
| State/local/tribal [IC 203867](https://www.reginfo.gov/public/do/PRAViewIC?icID=203867&ref_nbr=202404-1845-006) | 40,539 | 57,499 | 20,270 | 28,750 |
| Total | 75,072 | 144,114 | 37,537 | 72,058 |

The 69,042 additional annual estimated responses (+92.0%) correspond to 34,521 estimated hours, i.e. 30 minutes per additional response. The two sector totals reconcile exactly. These are institutional paperwork estimates, not unique borrowers, accepted assets, federal staffing/FTE, actual queue size, or time per actual completed assignment. The published zero dollar cost-burden category is not zero economic cost or zero compensation.

```js
const f={28:1000000,29:100000,30:200000,31:300000,32:400000,33:1500,34:9000,35:4000,36:25000,37:5000,38:430000};
const checks=[f[28]-f[29]-f[30]-f[31]===f[32],f[32]+f[36]+f[37]===f[38],100000+200000===f[31],1500+2500===f[35],f[30]+f[33]+f[34]===210500,f[38]!==f[32],86615+57499===144114,43308+28750===72058,34533+40539===75072,17267+20270===37537,144114-75072===69042,72058-37537===34521,2*34521===69042];
if(!checks.every(Boolean))throw Error("fixture");
```

Thirteen deterministic assertions passed. HM87/JM76 and rights-first Delta Bingo: certification → dated submission → acceptance/rejection → asset title → separately authorized collection, actual remittance, posting and correction. HPK–GER / Round 7: no retroactive attribution of acceptance or remedy, no market gamma or security exposure inferred. FSA Campus-Based, ED COR and OIG have distinct operational oversight competence. Missing: actual assignment acceptance/rejection counts and timestamps, institution and servicer ledger reconciliations, remittances and returns of title, GCR migration test results and delegated approval/exception records. No CUSIP link established. No personal data or external action.

Coverage: main README, major-answers corrections, evidence inventory, related evidence, recent commits and spot files inspected. Targeted federal, issuer, advocacy and six-state searches yielded no verified additional urgent disposition; direct dockets and comprehensive state enforcement not covered. [FRED](https://fred.stlouisfed.org/series/DGS10) retains Dec 10 observation 4.93%, displayed Dec 11 update 15:16 CST, next release Dec 14; [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) primary numerical release not recovered. Neither a live spot nor a borrower rate. No spot changes; no independent-task changes. Source bytes not fingerprinted.
