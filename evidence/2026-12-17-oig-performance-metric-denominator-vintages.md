# ED OIG performance metric and denominator vintages

Reviewed 2026-12-17. Historical recovery, not a new performance event. Base feb21f89519a9609c41717abaecc969caaf586f3. Extends [SAR 93 reconciliation](2026-12-12-oig-sar93-resolution-metadata-reconciliation.md) and [staffing measurement vintages](2026-12-16-fsa-staffing-onboarding-oversight-vintages.md). No prior observations overwritten.

## Source and measurement crosswalk

[OIG FY2025 performance report](https://www.oversight.gov/sites/default/files/documents/reports/2026-01/FY26%20Performance%20Results%20FY2025%20%281.14.26%29v100_508_SECURED.pdf), printed pp.5–7, page images checked; report dated January 2026, [ED OIG catalog](https://oig.ed.gov/reports/other/fy-2025-performance-results-report) and [CIGIE catalog](https://www.oversight.gov/reports/other/fy-2025-performance-results-report) agree issue date January 26, 2026. [ED-hosted copy p.6](https://oig.ed.gov/sites/default/files/reports/2026-01/FY26%20Performance%20Results%20FY2025%20%281.14.26%29v100_508_SECURED.pdf#page=10) separately indexed. Filename FY26 is not measurement year. Exact first availability unknown.

[OIG FY2027 congressional justification](https://www.ed.gov/media/document/fy-2027-congressional-justification-office-of-inspector-general-113547.pdf#page=30), printed pp.2, 28–30; p.2 image checked, pp.28–29 screenshot attempts failed; indexed tables and full text recovered. Budget-request publication day and original bytes not recovered. This is a separate agency representation, not independent audit of the underlying counts.

| Performance measure | FY2024 actual (budget) | FY2025 target | FY2025 actual | FY2026 target (January report) | FY2026 actual |
|---|---:|---:|---:|---:|---|
| Simple FOIA timeliness | 92% | 75% | 39% | not separately specified | null |
| Complex FOIA acknowledgment (FY25 report definition) | not comparable without definition bridge | 75% | 84% | not separately specified | null |
| Combined FOIA response timeliness | not comparable | not comparable | not comparable | 75% | null |
| Recommendation acceptance / agreed corrective plans (resolved reports in performance report; issued reports in budget) | 100% (budget wording) | 90% | 100% | 85% | null |
| Audit/inspection/flash review timeliness | definition refined FY25 | 75% | 92% | 75% | null |

FY2025 simple FOIA actual is 53 percentage points below FY2024's budget comparator, 36 points below its FY2025 target; the simple target itself fell from 90% in FY2024 to 75% in FY2025. FY2026 uses a single FOIA metric; budget p.29 n.2 explicitly confirms the new 75% target even though its legacy series' target cell is TBD. Do not overwrite the TBD cell or equate complex acknowledgment with final delivery. No weighted combined FY2025 rate without compatible numerators and denominators. Recommendation acceptance target falls five percentage points; neither 100% acceptance nor report resolution demonstrates actual corrective action. Note issued/resolved distinction in denominator wording. Numbered goals fall from 16 to 8; categories combined/refined by OIG, not a measured 50% reduction in oversight.

[5 USC 552(a)(6)(A)–(B)](https://uscode.house.gov/us/usc/t5/s552/) distinguishes the statutory determination and notification deadline, permitted tolling and extensions from production of records; published OIG service metric is not a count of adjudicated violations. No request-specific determination made. ED OIG and ED department-wide FOIA performance are different populations.

## Funding and report-count comparator

January report p.1 and snapshot report 31 audit-related reports and 120 recommendations. FY2027 congressional justification p.2 reports 31 reports and 125 recommendations for FY2025. Difference five; source counts retained without assuming common report/recommendation scope, revision or error. Both report 58 investigation closures. January report's roughly $21.3m questioned and unsupported costs is compatible with budget's more than $21.2m; do not infer a $100k correction. These are agency-wide, not federal loan loss. Budget pp.3–4 requests $60.750m FY2027 vs $67.500m FY2026 appropriation (-10%); request is not enacted appropriation, available staffing or executed spending. P.2 projects funding minimum 175 FTE; no imputation of current staffing.

Reproduction (JS, eight assertions executed; percentages in points, budget in $1000):
```js
const checks=[39-92===-53,39-75===-36,75-90===-15,85-90===-5,125-120===5,16-8===8,67500-60750===6750,60750*10===67500*9];
if(!checks.every(Boolean))throw Error("arithmetic");
```

## Missing record and operative boundary

[FY2026 OIG report catalog](https://oig.ed.gov/reports/other/fy2026-performance-results-report) and [CIGIE mirror](https://www.oversight.gov/reports/other/fy2026-performance-results-report) confirm December 15, 2026 issue; both direct retrievals failed. Actual FY2026 results remain null. Catalog $0 questioned costs is a metadata field, not measured absence of loss. Next gate: original FY2026 report, metric definitions and counts, request receipt/determination/production vintages, recommendation IDs and closure evidence, actual appropriation, staffing and delegation. HM87/JM76: distinguish acceptance, performance and remedy; rights-first Delta Bingo; lawful claims, market claims and operational payments separate. GH83/Î_N, security ownership/recourse/CUSIP and borrower-specific effects unrecovered, no exposure imputed or backdated Round 7 inputs. OIG/CIGIE reporting, ED FOIA administration and congressional appropriations oversight distinct. No filing or contact.

Coverage: README, review protocol/corrections, evidence inventory, related records, spot files and recent main commits inspected. Fresh targeted federal court, DOJ, ED/FSA, OIG/GAO, SEC, advocacy and Kansas, Missouri, Nebraska, Arkansas, Iowa and South Carolina searches; no additional urgent operative event verified, incomplete direct docket, SG, issuer and state coverage. Havens latest recovered opinion November 18; AANP docket reproduction still November 12, December 18 reply per November 4 order, not confirmed current. FRED Dec 15 observation 4.84%, displayed Dec 16 15:16 CST release, next listed release Dec 17; Treasury Dec 16 4.90% separate observation. NY Fed ACM landing page and daily workbook separately attempted; workbook inaccessible. No spot revisions or other task changes. No source-byte hashes.
