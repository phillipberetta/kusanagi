# Joint consolidation loan separation — payoff, credit and collection-burden vintages

Reviewed December 20, 2026. Historical recovery, not a new December enactment or observed account failure. Parent 11d3b8bca44bdcab4b40c44fd386ce9dd627af5c. Complements [IBR change-request controls](2026-12-08-ibr-change-request-implementation-bridge.md) and [FSA oversight](2026-12-07-fsa-oversight-cod-transition.md). No prior source values changed.

## Entitlement and execution

[Pub. L. 117-200](https://www.govinfo.gov/content/pkg/PLAW-117publ200/html/PLAW-117publ200.htm), enacted October 11, 2022, 136 Stat. 2219–2221, sec. 2(a), HEA 455(g)(2)(B)–(C): separate loan amount uses the prior-day unpaid principal and accrued unpaid interest plus outstanding charges and fees, multiplied by the attributable original-loan proportion or, if jointly requested, a proportion supported by the specified legal instrument. Interest rate is carried from the prior day; do not apply a contemporary Treasury rate. Eligible defaulted borrowers are not categorically excluded. In a qualifying separate application the nonapplicant becomes solely responsible for the residual balance. Independent corroboration: [CRS R45931, November 12, 2026 revision](https://www.everycrsreport.com/files/2026-11-12_R45931_5b9e6e6e2ecbbb56349e1d83c1925fc9136196a9.html), section Criteria to Separate a Joint Consolidation Loan; [GAO-26-107780](https://files.gao.gov/reports/GAO-26-107780/index.html), section Education Missed Opportunities to Coordinate Early, reports one servicer's favorable experience coordinating separation implementation, not population-wide completion.

[LOANS-24-10](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2024-10-01/update-implementation-joint-consolidation-loan-separation-act-ffel-loan-holders-and-servicers), October 1, 2024, reports application availability September 30, 2024 (720 calendar days after enactment); [College Aid Services, October 3](https://www.collegeaidservices.net/2024/10/03/dept-of-education-outlines-rollout-of-new-joint-consolidation-loan-separation-process/) corroborates the two application paths. [LOANS-24-13](https://fsapartners.ed.gov/fsa-print/publication/1006388), December 23, 2024, headings Initial Processing, Loan Verification Certificate Completion, Payoff and Disbursements, NSLDS and Credit Reporting, Payment Count Adjustment, Limited PSLF Waiver and Forbearance:

- Commercial FFEL: holder verifies through an LVC per applicant. Following the 10-day cancellation window, holder and originator have successive 10-business-day spreadsheet return periods; actual receipt, payment settlement, reconciliation and account posting remain separate. These clocks are not a universal end-to-end SLA.
- With both borrowers separating, full payoff and NSLDS zero balance follow actual payoff processing; unilateral separation leaves a residual FFEL balance and may require remapping borrower identifiers and a new credit tradeline retaining prior payment and delinquency history. A new identifier does not reset economic history. No actual LVC, agreement, security/CUSIP, remittance, or correction record recovered.
- Historical payment-count-adjustment submission cutoff June 30, 2025; application is not payoff. Guidance anticipated crediting after June 2025, with employment certification separate for PSLF. Earlier limited-waiver identification deadline October 31, 2022 is distinct. January 31, 2025 was the separate application predicate for continuing requested payment suspension/forbearance under that guidance. No extension verified in this review. Do not infer current denial or a new deadline. [FSA adjustment FAQ](https://studentaid.gov/announcements-events/idr-account-adjustment?law=) separately corroborates June 30 cutoff and distinguishes credit from pre-consolidation refunds. [Summer FAQ](https://summer.zendesk.com/hc/en-us/articles/34200375867411-Joint-Spousal-Consolidation-Loan-Separation-FAQs) describes weighted-average credit for later applications; its general description must not supersede the specific commercial FFEL restriction in LOANS-24-13. Later operative implementation remains unresolved.

## Post-July 2026 transition and burden estimates

[20 USC 1087e(g)(2)–(3)](https://uscode.house.gov/us/usc/t20/s1087e/) distinguishes separation authority from the repayment options for a Direct Consolidation Loan offered on or after July 1, 2026. Read with subsection (d)(7) and [RISE final rule](https://www.govinfo.gov/content/pkg/FR-2026-05-01/html/2026-08556.htm), including 685.208–209, and excepted-loan/Parent PLUS branches. Do not assume a prior application preserves legacy repayment eligibility on a later new loan. Recover actual offer, origination and disbursement dates and underlying loan types; [Summer FAQ](https://summer.zendesk.com/hc/en-us/articles/34200375867411-Joint-Spousal-Consolidation-Loan-Separation-FAQs) independently identifies the new-loan transition, not proof of actual processing. Joint and separate paths and statutory exceptions must remain distinct.

OMB 1845-0182, ED-2026-SCC-1255: original published estimates in [91 FR 17955, April 9, 2026, FR 2026-06888](https://www.govinfo.gov/content/pkg/FR-2026-04-09/html/2026-06888.htm) and [91 FR 39606–07, June 30, 2026, FR 2026-13179](https://www.govinfo.gov/content/pkg/FR-2026-06-30/html/2026-13179.htm) (filed June 29, 8:45 am; comment deadline July 30). The May 1 final rule's Additional Information Collections table also retains the April estimates.

| Notice | Estimated annual responses | Estimated annual burden hours | Derived minutes/response |
|---|---:|---:|---:|
| April 9 | 74000 | 24050 | 19.50 |
| June 30 | 19773 | 6466 | 19.62 |

Decrease 54,227 responses and 17,584 hours, not a measured decline in applicants, backlog, cash, or staff effort. [Secondary ICR record 202604-1845-003](https://omb.report/icr/202604-1845-003) reproduces both vintages and reports OIRA approval August 6, 2026; direct [Reginfo](https://www.reginfo.gov/public/do/PRAViewICR?ref_nbr=202604-1845-003) was inaccessible. Supporting statement and comment-response bodies not recovered; why the estimates changed, original clearance and deployment remain unverified. Do not treat estimated responses as unique borrowers or evidence of remedy. Exact first availability of source versions and source-byte hashes unrecovered.

## Deterministic fixture (synthetic, not exposure)

```js
const d=(a,b)=>(Date.parse(b)-Date.parse(a))/86400000;
const p=90000,i=9000,f=1000,T=p+i+f;
const A=T*60/100,B=T-A;
const tests=[T===100000,A===60000,B===40000,A+B===T,
74000-19773===54227,24050-6466===17584,24050*60/74000===19.5,
Math.round(6466*60/19773*100)/100===19.62,
d("2022-10-11","2024-09-30")===720,d("2026-04-09","2026-06-30")===82,
d("2026-06-30","2026-07-30")===30];
if(!tests.every(Boolean))throw Error("fixture");
```

11 checks passed. The fixture assumes same cutoff and no intervening settlement change. In unilateral separation only 60000 moves in the fixture; 40000 remains, not another 100000 exposure. Distinguish prior principal, accrued interest, charges, legally authorized capitalization and actual payoff. No real balances inferred.

## Accountability gate

HPK–GER, HM87 pp.312–313/JM76 Figs.2/4, GH83/Î_N, rights-first Delta Bingo, Round 7 ATM/no backdating: lawful entitlement → dated application/LVC and notices → authorized originator/holder → verified payoff and settlement → NSLDS and furnishing acknowledgements → separate IDR/PSLF credit and remedy → owner, guarantee, recourse and security if actually linked. Preserve theta uncertainty and gamma allocation apart from legal constraints; no private applicant evidence. Acquire anonymized aggregate submission-date/cohort, LVC and payoff acceptance, under/overpayment reconciliation, corrected tradelines, effective repayment-plan transitions and credited-count distributions; distinguish cash, rights and securities materiality. ED/FSA origination/financial-partner oversight and OIG/GAO competence. No misconduct, scienter, standing, loss, liability, actual payments, funding spread or CUSIP exposure established; unknowns remain null.

Coverage: main head, README, major-answers corrections, evidence inventory, related records, recent commits and spot files inspected. Fresh targeted Supreme Court, Havens, professional-degree, Missouri, ED/FSA, DOJ/SG, SEC, GAO/OIG, advocacy and six-state searches did not establish additional urgent operative changes; direct docket/issuer/state coverage incomplete. [FRED](https://fred.stlouisfed.org/series/DGS10) reconfirms Dec 17 4.99% observation, Dec 18 15:16 CST update, next release Dec 21. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) checked separately; daily workbook inaccessible, primary value/observation/release remain null. Dec 15 OIG performance report body unrecovered. No spot or other monitoring changes; no external action.
