# FSA improper-payment reporting: actor, labor-cost and notice correction

Review 2026-12-18. Historical source recovery, not a new rule or payment. Extends [December 8](2026-12-08-fsa-improper-payment-estimation.md) and [December 14](2026-12-14-audit-input-population-and-liability-gates.md). Parent fb0d51f8cf31a9b2df31710c3fa69884e05dee3d. Prior evidence preserved.

## Recovered supporting statement and correction lineage

ED Supporting Statement A, revision 2026-03-09, uploaded 2026-03-10 per [official ICR document index](https://www.reginfo.gov/public/do/PRAViewDocument?ref_nbr=202508-1845-007), ICR 202508-1845-007, [derived PDF of agency document via independent public mirror](https://omb.report/icr/202508-1845-007/doc/161761100.pdf), printed pp. 2, 4, 6–9, items 2, 8, 12–16. Text recovered; page-image retrieval failed, original DOCX bytes and exact public availability unknown. The agency's summary of consultation identifies concern about workpaper access, reporter identity and underestimated time. Its response assigns compilation and submission to independent auditors rather than institutions, maintains the time estimate and explains that data are already obtained during audit fieldwork. This is the agency's account, not independent measurement or a verbatim commenter record. Separate comment-response attachment located at https://omb.report/icr/202508-1845-007/doc/167031200 but contents not recovered.

Item 8 gives August 8, 2025 and 90 FR 41551 as the first notice. Corrected citation: [90 FR 41552, FR Doc 2025-16348, ED-2025-SCC-0517](https://www.govinfo.gov/content/pkg/FR-2025-08-26/html/2025-16348.htm), filed August 25, 2025 at 08:45, published August 26, comment deadline October 27. [FSA notice reproduction](https://fsapartners.ed.gov/fsa-print/publication/1006723) and [OIRA conclusion](https://www.reginfo.gov/public/do/PRAViewICR?ref_nbr=202508-1845-007) corroborate date and identity; the existing Dec 8 record already has correct dates. OIRA received March 19, 2026, approved August 6 without change, expiration August 31, 2029. The mirror ICR landing page still labels the submission pending; official record controls. [GENERAL-26-76](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-12-08/auditor-submission-requirements-omb-information-collection-improper-payment-estimation), December 8, confirms distinct auditor workbook and institutional eZ-Audit submissions, fiscal years beginning after June 30, 2024. Neither approval nor historical scope establishes first availability or timely actual submissions.

## Original quantities, not actual payments

Supporting statement item 12, printed p.7, preserves these more precise estimates:

| Institutional reporting stratum | Responses | Hours | Hourly wage USD | Labor cost USD |
|---|---:|---:|---:|---:|
| Private nonprofit | 1599 | 520.02 | 44.96 | 23,379.95 |
| Public | 1750 | 569.12 | 44.96 | 25,587.81 |
| Total | 3349 | 1089.14 | not separately stated | 48,967.76 |

Both response-average cells display 0.33 hours / 20 minutes. Implied pooled average 19.51 minutes. Published component costs add exactly; recomputing each from displayed hours and wage yields $23,380.10 and $25,587.64, differences consistent with rounding hours alone to hundredths at the stated wage. No correction to the published costs inferred. OIRA's 1089 hours is consistent with rounding; its $0 non-hour cost is not zero labor cost. Item 13 reports no additional capital or operating burden, item 14 no additional federal cost beyond ordinary staff labor; neither measures actual incidence, fees, payroll or FSA staff capacity.

Reproduction (JS, seven assertions executed; hours in hundredths, wages and costs in cents; final two tolerance checks use half of 0.01 hour plus half-cent):
```js
const checks=[1599+1750===3349,52002+56912===108914,2337995+2558781===4896776,
Math.round(108914*60/3349)===1951,
Math.abs(52002*4496-2337995*100)<=4496/2+50,
Math.abs(56912*4496-2558781*100)<=4496/2+50,
Math.round(108914/100)===1089];
if(!checks.every(Boolean))throw Error("fixture");
```

## Accountability and evidence gate

Institutional audit completion and auditor supplemental delivery are separate actor and timing predicates. FSA aggregate estimate, valid confidence interval, actual improper payment and recovery are distinct. [Independent OIG FY25 report](https://oig.ed.gov/reports/inspection-evaluation/us-department-educations-compliance-payment-integrity-information), August 4, 2026, identified nonrandom student-level selection in some compliance audits; the new reporting instrument alone does not demonstrate correction. Distinguish lawful claims, market claims and operational payments under HPK–GER, HM87/JM76, rights-first Delta Bingo and Round 7; no inferred borrower liability, GH83/Î_N, security CUSIP, recourse or exposure. Actual submissions, inclusion probabilities, cost incidence, corrective action and recovery remain unknown. ED/FSA CFO and OIG have distinct oversight roles; OIRA clearance is not merits review. Next: actual workbook (official link https://www.ed.gov/sites/ed/files/about/offices/list/ocfo/fipao/pellanddlreportingtemplate.xlsx, mirror object 161762300; both failed), original comment responses, accepted submissions, sample weights and corrected uncertainty measures.

Coverage: README, review protocol/corrections, evidence inventory, related records, spot pair and recent main commits inspected. Fresh court, agency, DOJ, issuer, advocacy and six-state targeted searches did not establish additional urgent operative change; direct docket and state/issuer coverage incomplete. Havens Justia docket last retrieved November 18; no later disposition verified. FRED/H.15 reconfirm Dec 16 4.90%, Dec 17 release (FRED displayed 15:16 CST); NY Fed ACM landing page and workbook attempted separately, workbook inaccessible; no new numeric input. FY26 OIG performance report body remains unrecovered. No spot changes or independent task changes. No external action or source-byte fingerprint.
