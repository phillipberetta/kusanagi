# SLM 2003-1 — June 2022 cash waterfall and principal/capitalization control

Reviewed 2026-12-11; historical source recovery, not a December 2026 transaction or correction. Parent 85938db089253f1b0ff867b72e789f4107727eb8. Extends [reset/auction bridge](2026-12-07-slm-2003-1-reset-auction-bridge.md) and [July/October discrepancies](2026-12-07-slm-2003-1-july-october.md). No earlier transcriptions overwritten.

## Primary records and dates

- [Issuer quarterly servicing report](https://images.navient.com/Investors/debtasset/SLM-Loan-Trusts/01-05/2003-1/0301QT0522.pdf), printed pp. 1–3, 5, 7–9. Collection period March 1–May 31, 2022; distribution date June 15, 2022; previous measurement February 28 and previous distribution March 15. Exact report publication/first availability unknown. Page images 2, 3, 5, 7, 8 inspected against extracted text; no original byte hash. Reported receipts and distributions are not independent bank confirmation.
- [Original SEC prospectus supplement](https://www.sec.gov/Archives/edgar/data/949114/000104746903003223/a2100666z424b5.htm), accession 0001047469-03-003223, January 2003, sections Trust Student Loans, Composition and Distributions, corroborates rounded original pool balance, inclusion of expected capitalized interest and FFEL consolidation collateral; original cutoff distinct from the 2003-01-31 column in the 2022 report. It is not a second audit of 2022 performance. [Original administration supplement](https://www.sec.gov/Archives/edgar/data/949114/000104746903004229/a2102386zex-99_3.txt), accession 0001047469-03-004229, paragraph 5(u), supplies historical auction context; prior bridge documents operative-amendment gaps.

## Reported amounts (USD; printed pp.2–5)

| Measure | Prior | May 31, 2022 |
|---|---:|---:|
| Loan principal | 348063114.12 | 335950112.92 |
| Interest expected to be capitalized | 2510597.59 | 2203571.56 |
| Pool balance | 350573711.71 | 338153684.48 |
| Outstanding borrower accrued interest | 28368955.01 | 28047258.95 |
| Cumulative non-reimbursable losses | 5564874.91 | 5590953.72 |

Quarterly principal receipts: borrower 5334253.91; guarantor 2451953.43; consolidation 7574315.38; servicer reimbursement -160.45; other principal receipt fields printed dashes; total 15360362.27. Interest receipts: borrower 2394749.29; guarantor 303551.05; consolidation 565874.95; special allowance 169547.46; subsidy 138914.15; other 57730.40; seller/servicer reimbursement and rejected-claim repurchases explicitly 0.00; total 3630367.30. Do not impute cash receipt from other unreported fields. Reported borrower principal plus interest = 7729003.20, distinct from guarantor and consolidation receipts.

Section II.P net noncash principal activity is printed as (3247361.07); reversing this cash-flow sign reconciles the principal stock exactly. Section IV separately reports capitalization 3265119.97 and period non-reimbursable losses 17816.43. Gross capitalization less implied net activity = 17758.90; this differs from reported period losses by 57.53. Cumulative loss movement = 26078.81, exceeding the period loss by 8262.38. Differences are unreconciled, not a new loss, correction or inference of unlawful capitalization; timing, other noncash adjustments and revisions are possible explanations. Do not add these residuals or substitute them for reported losses.

## Reported waterfall (June 15; pp.2, 3, 7, 8)

Available funds 17775737.37 reconcile from receipts, investment income 14550.78, other deposits 14976.65, previously remitted servicing fees -288206.20 and consolidation rebate fees -956313.43. Waterfall amounts reported paid:

| Recipient / category | USD |
|---|---:|
| Primary servicing | 141411.61 |
| Administration | 25000.00 |
| Class A interest | 1094665.37 |
| Class B interest | 59882.59 |
| Class A principal | 11837871.84 |
| Class B principal | 582155.39 |
| Excess distribution certificateholder | 4034750.57 |

Other waterfall rows printed dashes, not inferred payments. Ending note balances: A5A 78442GFK7 92215460.95; A5B 78442GFL5 119202309.35; A5C 78442GFM3 110885869.19; B 78442GFJ0 15850044.99. Sum equals pool balance; note principal change equals reported principal distributions. P.1 identifies Navient Funding as depositor and excess distribution certificateholder, Navient Solutions as servicer/administrator, Deutsche Bank National Trust Company as indenture trustee and Deutsche Bank Trust Company Americas as eligible lender trustee. These are dated roles, not current ownership or borrower-specific recourse.

P.8 reports stepdown Y, note-balance trigger N, cumulative default trigger N, insolvency/default N and enhanced senior priority N. Cumulative guarantor claims principal 408826392.53 divided by initial pool = 19.8906324%, consistent with printed 19.89%, not net credit loss. The p.7 footnote describes redirecting residual distributions to accelerated note principal after an unsuccessful trust asset auction, on subsequent distribution dates meeting the 10% condition. This is distinct from A5C note remarketing.

## Denominator refinement and historical control

Pp.2 and 8 now recover exact initial pool denominator 2055371512.04, composed of 2046987868.01 principal and 8383644.03 expected capitalization. The earlier bridge used the rounded prospectus amount 2055371512. Preserve both source vintages. Mathematical thresholds 10% = 205537151.204 and 12% = 246644581.4448; contractual rounding not established. May 2022 pool is 16.4521928% of exact denominator; 2022 waterfall supplies a reported pre-threshold control. The disputed October 2026 printed total 155923370 would be 7.58614047% on that denominator; conditional only, not proof of current contractual balance, first crossing, sale or acceleration. Do not apply the 2022 residual to 2026 or characterize it as an injury. No later trustee report, asset-auction settlement or corrected October representation recovered.

## Reproduction (integer cents)

```js
const checks=[
34806311412-1536036227+324736107===33595011292,
204698786801+838364403===205537151204,
33595011292+220357156===33815368448,
1536036227+363036730+1455078+1497665-28820620-95631343===1777573737,
533425391+245195343+757431538-16045===1536036227,
239474929+30355105+56587495+16954746+13891415+5773040===363036730,
14141161+2500000+109466537+5988259+1183787184+58215539+403475057===1777573737,
9221546095+11920230935+11088586919+1585004499===33815368448,
35057371171-33815368448===1183787184+58215539,
326511997-324736107===1775890,
559095372-556487491-1781643===826238,
1781643-1775890===5753
];
if(!checks.every(Boolean))throw Error("reconciliation failed");
```

Twelve assertions passed. GH83/Î_N: expected capitalization stock, period gross capitalization, net noncash principal activity and payment are distinct. HPK–GER/HM87/JM76/Round 7: preserve dated loan/guarantor receipts, allocated cash, note claims, trustee control, residual beneficiary and actual performance; no backdating or double counting. Actual bank settlements, loss-adjustment ledger, current agreement amendments, current holder identities, borrower authorization and any correction delivery remain unrecovered. No finding of misconduct, scienter, reliance, transaction causation or damages; no blanket Basel weight. SEC disclosure and Delaware trust-contract review are separate from ED/FSA guarantor and operational review.

Coverage: FRED DGS10 reconfirmed Dec 10 4.93%, Dec 11 update 15:16 CST, next release Dec 14. NY Fed ACM page separately recovered, numeric observation not recovered; spot unchanged. Targeted Supreme Court, SAVE/Havens/Missouri, FSA index, DOJ, SEC, GAO, advocacy and six-state searches did not verify a new urgent event or 2006-7 A-6C result. Direct issuer current rate report and adjacent 2022 reports unavailable; comprehensive docket, state, OIG and market coverage incomplete. No external action or task changes.
