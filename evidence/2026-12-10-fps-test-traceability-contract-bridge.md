# FPS contract oversight — traceability and performance documentation bounds

Reviewed 2026-12-10; historical recovery, not a new audit finding. Base 6941c44ff21926ceea81670a3fd17c3dcd24f0d2. Extends [FSA oversight/COD transition](2026-12-07-fsa-oversight-cod-transition.md) and [external audit closure](2026-12-08-ed-external-audit-closure-reconciliation.md). FAFSA Processing System (FPS), loan-servicer contracts and Business Process Operations (BPO) are different populations.

## Source and original counts

[GAO-25-107396](https://www.gao.gov/products/gao-25-107396), published 2025-09-03, publicly released 2025-09-09, [full report](https://files.gao.gov/reports/GAO-25-107396/index.html), [PDF](https://www.gao.gov/assets/gao-25-107396.pdf), printed pp.34–35 and Appendix I: GAO reviewed all 229 UAT and 15 end-to-end cases for award cycle 2024–25; all 89 UAT and 19 end-to-end cases for 2025–26. The source gives counts of missing attributes, not the joint distribution or actual pass counts. HTML compared to PDF page images.

| Award cycle | Cases | Missing traceability | Missing actual results | Missing test priority |
|---|---:|---:|---:|---:|
| 2024–25 | 244 | 244 | 186 | 244 |
| 2025–26 | 108 | 95 | 59 | 108 |

Derived counts and sharp marginal bounds for joint presence of traceability (A) and actual results (B): max(0,A+B−N) <= intersection <= min(A,B).

| Award cycle | A | B | Joint presence lower | Joint presence upper |
|---|---:|---:|---:|---:|
| 2024–25 | 0 | 58 | 0 | 0 |
| 2025–26 | 13 | 49 | 0 | 13 |

For 2025–26 at most 13/108 (12.0%) of these case records could have both attributes; at least 95/108 lacked one or both. Exact joint count is null, not zero. In both cohorts all case records lacked priority, so none satisfy the full set of documented attributes reviewed. Neither inference implies tests were not run, failed, or that any borrower was incorrectly denied aid. No statistical projection to all production transactions or later award cycles.

## Separate authority and cash ledger

GAO pp.9–10, Table 1 and pp.28–29 Table 3: the contracting officer held certification; one of the three historical COR assignments was held at level two rather than the required level three. FSA explained training had been completed without submission for certification; the other two held level three. Training, certificate, appointment, technical acceptance and authority to change contract are separate. COR cannot authorize contractual changes. GAO pp.22–26, Table 2: after September 2024 modification, performance metric reporting improved, but GAO found no adequate surveillance/validation or documented assessments under either approach. Customer feedback was removed from the revised oversight method. Contractual requirement status for nine items not deployed as of August 2024 was unavailable as of May 2025 (also [GAO-24-107783](https://www.gao.gov/products/gao-24-107783), September 24, 2024). Do not infer nine remain undeployed today.

As of May 2025, GAO Table 1 records base actual cost $20,895,418, option 1 actual cost $13,917,144, option 2 mixed actual/estimated $72,520,047 and options 3–9 estimated $129,562,702. Their sum equals printed conditional total $236,895,311 if all options exercised. Base plus option 1 actual costs $34,812,562; separate reported obligation approximately $100.3m as of May 2025. Do not treat conditional cost, obligation, accepted invoice and actual disbursement as interchangeable or sum them as exposure. No borrower cash or security allocation inferred.

Independent control-population comparator: [ED OIG A22DC0105](https://oig.ed.gov/reports/audit/fsa-transition-plans-business-process-operations-vendors), issued 2024-06-18, [PDF](https://oig.ed.gov/sites/default/files/reports/2024-08/FY24-A22DC0105-62024v100508SECURED.pdf), Table 1 printed pp.12–13 (images checked). For connectivity/desktop, intersystem, UAT, and supplemental fulfillment, respectively, missing test summary and defect management reports were 3/5 and 2/5, 4/5 and 3/5, 4/5 and 4/5, 1/1 and 1/1. The sum reproduces 22/32 (68.75%; printed 69%). FSA provided alternative checklists and signed production-readiness reviews; OIG found missing detailed approvals. OIG also documented changes to non-servicing performance thresholds. This independently establishes a related documentation risk in a different system, not a second measurement of FPS test completeness. No addition of denominators or implied common contractor.

Contrary/later evidence: [APP-26-10](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-07-21/2027-28-fafsa-beta-testing-plan-updated-sept-23-2026), posted July 21, updated August 7 and 25 and September 23, 2026: describes two phases of 2027–28 beta testing, official ISIR delivery and public launch September 23; NSLDS postscreening planned September 28. This is real evidence of a later beta plan and reported launch, not independent validation of the historical sample or current end-to-end performance. GAO recommendation register retrieved December 10 lists all seven recommendations open, with March 2026 FSA response, including validation, documentation, certification and testing. Later beta plan may bear on recommendation 7; no formal closure inferred. Current CAP, execution logs and GAO assessment of later plan unknown.

## Reproduction

Eleven deterministic checks executed; code below independently runnable. These verify transcription-derived arithmetic and bounds, not contract compliance.

```js
const bounds=(n,a,b)=>[Math.max(0,a+b-n),Math.min(a,b)];
const x=bounds(244,244-244,244-186), y=bounds(108,108-95,108-59);
const bpo=[[3,5],[2,5],[4,5],[3,5],[4,5],[4,5],[1,1],[1,1]];
const costs=[20895418,13917144,72520047,129562702];
const checks=[x[0]===0,x[1]===0,y[0]===0,y[1]===13,244-186===58,108-59===49,108-y[1]===95,bpo.reduce((s,r)=>s+r[0],0)===22,bpo.reduce((s,r)=>s+r[1],0)===32,costs.reduce((s,v)=>s+v,0)===236895311,costs[0]+costs[1]===34812562];
if(!checks.every(Boolean))throw Error("fixture failure");
```

## HM87 / JM76 / HPK–GER / rights-first Delta Bingo

Trace statutory eligibility -> application and dated ISIR -> authorized institutional actor -> aid packaging and COD/NSLDS state -> actual disbursement and subsequent servicing/remedy. Separately trace contract requirement -> dated test specification and executed result -> authorized acceptance/waiver -> invoice -> actual government payment. Neither application acceptance nor contractor reporting nor beta launch settles these chains. GH83/Î_N, lawful claims, operational payments, market claims and security/facility attribution stay separate. Preserve unknown branches, theta uncertainty, gamma allocation, operative constraints and Round 7 contemporaneity. Next gate: current requirements traceability matrix, test ID and actual outcome joins, deployment records, COR designation/certification and waiver histories, corrective-action evidence, invoices/acceptance/payments, affected award corrections and actual disbursements. FSA procurement/contracting authority and OIG/GAO oversight are distinct federal lanes. No finding of improper payment, fraud, individual standing, loss causation, CUSIP exposure or external action.

Coverage: README, review protocol/corrections, both spot files, full returned evidence-directory listing and eight recent commit identifiers inspected; five earlier evidence records read. Targeted Supreme Court/DOJ, Havens, SAVE/Missouri, ED/FSA, SEC/issuer, OIG/GAO, borrower organizations and six separate state searches did not verify a new urgent disposition; direct comprehensive dockets and state registers not covered. December 10 Sweet hearing remains listed by PPSL; outcome unknown. December 9 SLM 2006-7 auction result unrecovered. FRED DGS10 December 8 5.01%, updated December 9 15:16 CST, separately corroborated by Board H.15 December 9 release (nominal ten-year row); no later H.15 release available. NY Fed ACM landing page inspected separately; numerical release unrecovered. No spot update, no zero imputation. Source byte fingerprints and precise first availability beyond stated release dates unrecovered. No private data or task changes.
