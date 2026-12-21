# IDR procedural denials: correction vintage and selection authority

Reviewed December 21, 2026. Historical recovery, not a new court filing or new denial. Parent 6bb58a13c46db254fae4403a4646830a1a53e2e4. Supplements [IBR change-request controls](2026-12-08-ibr-change-request-implementation-bridge.md) and [IDR default routing](2026-12-20-idr-default-preamble-clearance-and-routing.md). No previous values overwritten.

## Source, reporting dates and reconciliation

[D.D.C. AFT v. ED, 1:25-cv-00802-RBW, ECF 58](https://storage.courtlistener.com/recap/gov.uscourts.dcd.278527/gov.uscourts.dcd.278527.58.0_1.pdf), filed December 15, 2025, pp.1–5, especially p.3 §I.C (page images checked). Agency status report to court, not a finding on the merits. Reports correction of September 15, 2025 ECF 42 for August 2025; original figures below are transcribed from ECF 58's explicit retrospective comparison, not independently recovered ECF 42 bytes. Exact first public availability unknown.

| Applications | August original | August corrected | Correction |
|---|---:|---:|---:|
| Decisions | 305641 | 633596 | +327955 |
| Pending, August 31 | 1076266 | 748311 | -327955 |

ED explains that after SAVE injunction it denied lowest-payment-option applications procedurally, allowing refiling, because equal payments under two plans were possible. The adjustment changes classification of existing dispositions, not an additional 327955 decisions occurring in December. These are applications, not unique people. 51.76% of corrected August decisions are the specifically identified procedural-denial cohort, not the overall denial rate. The two changes describe the same cohort, not additive exposure.

November 30 pending applications: 802730 (ECF 58 p.1). Relative to original August count: -273536. Relative to corrected August count: +54419 (+7.27%). Thus the direction of the August-to-November endpoint comparison reverses; neither comparison establishes individual wait times. November applications received were DOJ estimates, not independent observed arrivals (p.2 n.1). [Inside Higher Ed, December 19, 2025](https://www.insidehighered.com/news/quick-takes/2025/12/19/aft-pushes-back-slow-loan-repayment-processing) independently reports November backlog above 800000. ED also reported 9459 borrowers denied IBR for lacking partial financial hardship on or after July 4, 2025 (p.5); different unit and possible overlap, not additive.

## Selection authority and contrary explanations

[Historical OMB form specimen, object 133882501](https://www.reginfo.gov/public/do/DownloadDocument?objectID=133882501), p.1 item 2 and p.5 §6 (image checked), expressly contains an equal-initial-payment ordering: SAVE 20-year, PAYE, SAVE 25-year, IBR, ICR. The specimen is marked under review, expiry TBD. [Earlier official FSA specimen](https://studentaid.gov/app/api/repayment-forms/download-repayment-form?localeCode=en-us&searchType=library&shortName=idrlink#page=4) contains the comparable REPAYE-era order. This is evidence that tie-breaking had been contemplated before the injunction, not that the earlier authorization survived unchanged or was used by the affected applicants.

[OMB history 1845-0102](https://www.reginfo.gov/public/do/PRAOMBHistory?ombControlNumber=1845-0102), [emergency ICR 202503-1845-001](https://www.reginfo.gov/public/do/PRAViewICR?ref_nbr=202503-1845-001), and [instrument index](https://www.reginfo.gov/public/do/PRAViewIC?icID=191675&ref_nbr=202503-1845-001) establish March 22 receipt, March 24, 2025 approval without change, August 31 expiry and a March 20 clean-form filename. ED expressly describes the revision as removing SAVE and restoring pre-rule provisions. The approved March instrument bytes and actual submitted form/version distribution remain unrecovered. Subsequent [ICR 202504-1845-001](https://www.reginfo.gov/public/do/PRAViewICR?ref_nbr=202504-1845-001) received July 17 and approved December 18, 2025. Clearance, operative legal authority, applicant election, delegated system decision and actual notice are distinct. Do not infer illegality from prior specimen language or assume ED's account proves necessity of all denials. Recover dated instructions and exact eligibility filters for PAYE/IBR/ICR, and actual decision and reapplication histories.

## Discharge, finality and performance

ECF 58 pp.4–5 represents that regular discharge threshold assessment had stopped, NSLDS then checked IBR only and ED anticipated every-other-month checks starting February 2026. This was a prediction, not evidence of implementation. ED distinguishes effective qualifying month from actual discharge and represents reimbursement of intervening excess payments; actual refunds unverified. [GAO-26-107780](https://www.gao.gov/products/gao-26-107780) p.10 n.20 corroborates the tracker suspension context, not the legality of any procedural denial. [Clearinghouse docket](https://clearinghouse.net/case/46244/) records November 18, 2026 ECF 71 dismissal stipulation; [November 20 reporting](https://news.bgov.com/federal-contracting/teachers-union-education-department-end-student-loan-dispute) reports November 19 closure. [November 23 reporting](https://thecollegeinvestor.com/93034/aft-student-loan-lawsuit-dismissed-backlog-reports/) describes counsel's statement of quarterly website reporting January 2027–July 2028; do not treat that as continuing court supervision or independently verified binding instrument. [NASFAA](https://www.nasfaa.org/news-item/40265/Court_Dismisses_AFT_Lawsuit_Over_IDR_Application_and_Backlog) distinguishes closure and ongoing separate PSLF litigation. Final order and quarterly undertaking text not independently recovered in this run. No fresh deadline inferred.

## Deterministic reproduction

```js
const a=305641,b=633596,c=1076266,d=748311,n=327955,v=802730;
const checks=[b-a===n,c-d===n,a+c===b+d,v-c===-273536,v-d===54419,Math.round(10000*(v-d)/d)===727,Math.round(10000*n/b)===5176];
if(!checks.every(Boolean))throw Error("arithmetic");
```

Seven assertions passed. Original values and corrected values separate; no cash, unique borrower count, refund, or market exposure inferred.

## Rights-first evidence gate

HPK–GER, HM87 pp.312–313/JM76 Figs.2/4: legal eligibility and borrower election → dated instruction and form → authorized decision actor → notice and actual plan transition → owner/servicer/guarantor/support and recourse only as documented → correction, beneficiary and actual remedy. Recover versioned selection rule, reason codes, delegated authorization, original notices, deduplicated reapplications, account status, payment credits, billing and refund completion, and quarterly undertaking. Preserve lawful contingent claims, market claims and actual payments separately; GH83/Î_N no new capitalization inference; θ uncertainty, γ operational allocation and Round 7 ATM/no backdating preserved. No affected balance, CUSIP, scienter, loss, standing, or violation found from this report. ED/FSA program and contract oversight and OIG/GAO have distinct competence from D.D.C. litigation. No external action.

Coverage: README, major-answers and correction ledger, evidence inventory/related files, main head/recent commits, spot files inspected. Targeted fresh public Supreme Court/circuit/district, DOJ, FSA, OIG/GAO, SEC/issuer, advocacy and six-state government searches yielded no additional urgent operative development verified; not comprehensive live docket coverage. December 18 professional-degree reply or disposition remains unrecovered. DGS10 [FRED](https://fred.stlouisfed.org/series/DGS10) 4.99%, December 17 observation, December 18 displayed release at 15:16 CST; [H.15](https://www.federalreserve.gov/releases/h15/) agrees. December 21 release not yet recovered. Treasury CMT10 December 18 4.98% separate daily observation. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately checked; original workbook inaccessible, numeric value and release remain null. December 15 FY2026 OIG report body remains unrecovered. No source-byte hashes, spot or application changes, or independent monitoring changes.
