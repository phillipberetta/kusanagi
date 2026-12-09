# CFPB complaint response, supervisory allocation and state coverage

Reviewed 2026-12-09; historical recovery, not a new December 9 event. Parent 290f2f4b130fe80da949e5fdf544c0b5d1a32e72. Extends [FSA oversight](2026-12-07-fsa-oversight-cod-transition.md), [IBR change requests](2026-12-08-ibr-change-request-implementation-bridge.md) and [MOHELA recourse](2026-12-07-mohela-immunity-recourse-bridge.md).

## Observed complaint-process measures

[CFPB 2026 Private Education Loan Ombudsman report](https://www.consumerfinance.gov/data-research/research-reports/2026-private-education-loan-ombudsman-report/), published November 19, 2026, landing page modified November 20; [original PDF](https://files.consumerfinance.gov/f/documents/2026_Private_Education_Loan_Ombudsman_Report.pdf), pp.3,12–20, Figs.7,9,12,13. Measurement July 1, 2025–June 30, 2026, before RAP/new borrowing caps took effect. Images of pp.15,19,20 checked. Independent [December 3 legal-industry summary](https://www.consumerfinancemonitor.com/2026/12/03/number-of-student-loan-complaints-dropped-cfpb-ombudsman-said-in-new-report/) confirms untimely shares.

| Award year | Federal untimely (%) | Private untimely (%) |
|---|---:|---:|
| 2023–24 | 11.5 | 2.1 |
| 2024–25 | 24.8 | 3.0 |
| 2025–26 | 40.4 | 5.3 |

Latest difference = 35.1 percentage points (3,510 bp of response-frequency difference, NOT interest-rate bp); annual increases 15.6 and 2.3 percentage points respectively. Rounded counts sent to firms: federal 15,600, private 3,900; untimely approximately 6,300 and 200. Combined approximate share 6,500/19,500 = 33.3%. Denominator is routed complaints, not all receipts, all borrowers or a representative sample. Fig.9 exact receipts 16,633 federal + 4,540 private = 21,173; do not multiply 40.4% by all federal receipts. Source reports approximately 65% closed with explanation or relief; of that subset approximately 27% provided optional feedback, and about 92% of respondents reported incomplete resolution. Neither closure nor optional feedback is a verified restitution measure.

## Servicer normalization, ED-owned loan population only

Figs.12–13 original counts, average quarter-end borrower counts rounded to millions, and published rates per 10,000:

| Company | AY25–26 complaints | Borrowers (m) | Published frequency | AY24–25 frequency |
|---|---:|---:|---:|---:|
| MOHELA | 5834 | 7.0 | 8.4 | 9.3 |
| Nelnet | 3146 | 12.4 | 2.5 | 2.2 |
| Maximus/Aidvantage | 2488 | 9.7 | 2.6 | 3.0 |
| EdFinancial | 1396 | 6.8 | 2.1 | 1.9 |
| CRI | 484 | 2.9 | 1.7 | 0.6 |

CRI AY23–24 count 0, frequency printed dash (not zero). MOHELA's frequency fell 0.9 per 10,000 year-on-year but remained above the other four. From rounded denominators, other four pooled complaint frequency = 7514/(31.8m)*10000 = 2.36; MOHELA approximate recomputed frequency 8.33, ratio 3.53. All five rows compatible with rounding to nearest 0.1m borrowers and 0.1 frequency, including 8.4 versus recomputed 8.33. No inferred correction. Source denominators are quarterly averages, parent-company routing and ED-owned portfolios; pooled denominator is a sum, not unique borrowers. Mix of repayment/PSLF cohorts, propensity to complain, routing and severity may explain variation. No causal inference or population failure rate. Five-company sum 13,348 is not the 15,600 all-federal routed denominator; exact bridge missing.

## Independent oversight and state allocation

[GAO-27-108672](https://www.gao.gov/products/gao-27-108672), issued and released December 1, 2026; [report](https://www.gao.gov/assets/gao-27-108672.pdf), pp.22–26 and Appendix I p.51 (images pp.22–23 checked). GAO reports withdrawal from coordinated examinations and joint enforcement, and no established criterion supplied for sufficient state authority. Its 12-state licensing review includes Arkansas, Nebraska, South Carolina, but not Kansas, Missouri or Iowa. Ten-state interviews cannot be individually attributed from this aggregate discussion. Most reviewed states lacked comprehensive nonbank education-loan licensing; do not impute the aggregate observation to any specific state. GAO records reduced supervisory and enforcement activity overall, not an identified student-loan violation. Its assessment does not determine legality. [CFPB's own published priorities](https://www.consumerfinance.gov/enforcement/supervision-and-enforcement-priorities/), points 1,3,6,10, independently establish the policy to reduce events, shift focus toward banks and away from student loans, and avoid duplication with states; FCRA furnishing and debt collection remain priorities. The agency's stated rationale is efficient use of resources and statutory boundaries. The November ombudsman report separately recommends risk-focused examination and coordination. Do not infer repeal of statutory authority from resource allocation.

GAO p.23 also identifies the May 15, 2025 rescission of the 2022 state-enforcement interpretive rule, 90 FR 20565 (FR Doc 2025-08641, public inspection filed May 14 at 08:45 per [document](https://public-inspection.federalregister.gov/2025-08641.pdf#page=5)). This is a change of agency interpretation of CFPA section 1042 (12 USC 5552), not statutory repeal or a blanket prohibition on state enforcement. Published final FR page direct retrieval failed; GAO confirms citation. State-specific independent statutory authorities, exemptions, licenses and actual enforcement activity must be examined separately.

## Reproduction

```js
const rows=[[5834,7.0,8.4],[3146,12.4,2.5],[2488,9.7,2.6],[1396,6.8,2.1],[484,2.9,1.7]];
const sum=(a,i)=>a.reduce((s,r)=>s+r[i],0);
const a=sum(rows,0),b=sum(rows,1),c=sum(rows.slice(1),0),d=sum(rows.slice(1),1);
const checks=[a===13348,Math.abs(b-38.8)<1e-9,c===7514,Math.abs(d-31.8)<1e-9,404-53===351,404-248===156,53-30===23,Math.round(100*(6300+200)/(15600+3900))===33,4540+16633===21173,rows.every(([n,m,p])=>n/(100*(m+.05))<p+.05&&n/(100*(m-.05))>=p-.05)];
if(!checks.every(Boolean))throw Error("reconciliation failed");
```

Ten assertions passed. HM87/JM76: separate complaint routing, response, validated correction and delivered remedy. CFPB/ED FSA and the applicable state financial regulator/AG have distinct roles; no substitution of state-charter authority for exercised consumer oversight. Next gates: state-specific statutes and licenses, dated exam/referral and closure records, complaint cohorts and effective-credit/refund ledger reconciliation, exact actor and contractual responsibility, particular investor representation if relevant. Actual harmed count, overaccrual, cash loss, restitution, attributable coalition effects and CUSIP exposure remain null; do not multiply complaint counts by principal or infer scienter. No external action.

Targeted judicial, DOJ, FSA, SEC, advocacy and six-state searches did not verify a fresh urgent development; incomplete coverage, no complete docket retrieval. December 9 auction previously recorded, actual results not recovered. FRED Dec 7 observation 5.01%, updated Dec 8 15:16 CST, next release Dec 9; NY Fed ACM checked separately, numeric observation and vintage unrecovered. No spot revision. PDF page image requests for GAO p.51 and CFPB p.17 failed, text available; no original source-byte hashes.
