# ED OIG FY2026 performance: delivery versus recommendation acceptance

Reviewed 2026-12-31. Base c4cddc0aee39244168cc80cf0d7db331e2b14117. Historical source recovery: report issued December 15, 2026, measuring FY2026 (October 1, 2025–September 30, 2026), not a December 31 agency performance event. Extends [December 17 denominator vintages](2026-12-17-oig-performance-metric-denominator-vintages.md), which left FY2026 actuals unknown. No historical entry overwritten.

## Sources and acquisition

- [ED OIG catalog](https://oig.ed.gov/reports/other/fy2026-performance-results-report) and [Oversight.gov catalog](https://www.oversight.gov/reports/other/fy2026-performance-results-report) independently host matching December 15 issue metadata. They describe the same agency report, not two independent measurements.
- [FY2026 performance report](https://www.oversight.gov/sites/default/files/documents/reports/2026-12/FY27%20Performance%20Results%20FY2026%2812.15.26%29v100_508_SECURED.pdf#page=11), printed pp.3–5, 10–11: recovered page-indexed primary-report text and opened its full extracted text on December 31. Direct unfragmented PDF and page-image retrieval failed, so original bytes, visual verification and exact first availability remain unrecovered. Values below are transcriptions of the agency's report, not independently audited administrative counts.
- [FY2025 report](https://www.oversight.gov/sites/default/files/documents/reports/2026-01/FY26%20Performance%20Results%20FY2025%20%281.14.26%29v100_508_SECURED.pdf), printed pp.1, 5–7: earlier source rechecked; p.1 page image confirmed the audit totals. [FY2027 OIG congressional justification](https://www.ed.gov/media/document/fy-2027-congressional-justification-office-of-inspector-general-113547.pdf#page=30), printed p.29 n.2 independently documents the change to one FOIA metric and its 75% target. Budget PDF page-image request failed; extracted text recovered. These documents corroborate definitions and target history, not the later measured FY2026 rate.

## Recovered FY2026 results

| Report p.10 measure | Target % | Reported actual % | Difference (percentage points) |
|---|---:|---:|---:|
| 1 · Audit Services initiation | 85 | 100 | +15 |
| 1 · Investigation Services initiation | 85 | 96 | +11 |
| 2 · Acceptance of recommendations in resolved reports / agreement on corrective plans | 85 | 100 | +15 |
| 3 · Timely policy-conforming audit, inspection and flash review completion | 75 | 88 | +13 |
| 4 · Investigation/inquiry/assistance/hotline processing | 80 | 87 | +7 |
| 5 · Converted inquiries with specified outcomes | 70 | 89 | +19 |
| 6 · Timely approved congressional responses | 90 | 97 | +7 |
| 7 · FOIA processing and delivery within requirements | 75 | 42 | -33 |
| 8 · Budget resource execution measure | 85 | 90 | +5 |

Seven of eight numbered goals met, consistent with the report narrative; row 1 has two components. FY2027 p.11 splits those components into separate numbered measures, yielding nine rather than eight; the FOIA target remains 75%. Do not treat the increase in measure count as an increase in oversight capacity.

The combined FY2026 FOIA measure cannot be subtracted from the FY2025 simple-request delivery rate (39%) or complex-request acknowledgment rate (84%) as a matched year-over-year change. The gap to its own FY2026 target is 33 points; the complementary 58% is not a count of statutory violations, pending matters, or borrower requests. Underlying numerator, denominator, applicable time extensions, response content and actual delivery timestamps remain null. OIG FOIA is distinct from Department-wide FOIA and servicer notice.

## Reporting and scope controls

FY2026 p.3 snapshot lists 19 reports across audit-related, investigation-related and other categories and 67 recommendations; p.4 describes 17 audit-related reviews and approximately 65 recommendations. Keep both scopes, with arithmetic differences of 2 and 2, not presumed errors or identified additional assignments. FY2025 p.1 reported 31 reports/related reviews and approximately 120 recommendations, and 68 quality-control/desk reviews; FY2026 pp.4–5 reported 17, approximately 65, and 40, respectively. Raw differences are -14, -55 and -28; case mix, exact comparability and audit hours unknown. FY2026 audit completion metric 88% versus FY2025 92% (same published measure wording), -4 points; underlying case mix remains unknown.

FY2026 p.4 reports approximately $7.8m unsupported/questioned costs in audits (not loan losses). Catalog metadata shows $0 questioned costs for the performance report itself, not for the audits summarized. Do not infer a contradiction or add it to the separate $11.2m reporting financial-impact snapshot or $43.4m investigative-impact figure; those have different scopes and recovery/estimated-saving components.

## Deterministic reproduction

```js
const rows=[[85,100],[85,96],[85,100],[75,88],[80,87],[70,89],[90,97],[75,42],[85,90]];
const m=rows.map(([t,a])=>a-t);
const checks=[JSON.stringify(m)===JSON.stringify([15,11,15,13,7,19,7,-33,5]),m.filter(x=>x<0).length===1,rows.slice(0,2).every(([t,a])=>a>=t),rows.slice(2).filter(([t,a])=>a>=t).length===6,19-17===2,67-65===2,17-31===-14,65-120===-55,40-68===-28,88-92===-4,100-85===15,42-75===-33];
if(!checks.every(Boolean))throw Error("arithmetic");
```

Twelve assertions executed successfully. This checks arithmetic, not the source population or legal compliance.

## Traceability / accountability

HPK–GER / HM87 / JM76: acceptance of recommendations, agreed plans, timely audit completion and actual beneficiary correction have different evidentiary predicates. The 100% result on measure 2 concerns resolved-report recommendations; it is not a measured implementation or repayment-remedy rate. Neither these aggregate indicators nor the [OIG ongoing-work inventory](https://oig.ed.gov/ongoing-work), updated December 30 (repayment-transition, USDS oversight and ED/DOL higher-education IAA reviews), supplies the missing CONTRACT training or authorization record, NOTICE receipt/assignment, or specific borrower correction. Do not close an annex step; no new source-backed account event. No security/CUSIP, capitalization, lawful cash-flow or operational-payment amount inferred. No Round 7 backdating.

Next evidence: recommendation-level agreement, implementation, validation and delivery records; FOIA request-level deidentified timing aggregates and exclusions; actual delegated authority, servicer-level performance samples and remediation. ED OIG and congressional oversight have competence over those distinct processes. No external action.

## Checkpoint coverage

Pinned main, README, major-answers corrections, hourly protocol, evidence inventory and spot files inspected. Targeted judicial, FSA/ED, GAO/OIG, SEC, six-state and advocacy searches; original appellate/SG and state coverage incomplete. No newly verified urgent order or SLM 2003-1 corrective filing. Indexed Aidvantage, ED and FSA terms checked; production FAQ direct extraction returned navigation only, no new extension or cure verified. FRED still displays Dec 29 DGS10 5.07% released Dec 30; Treasury Dec 30 CMT10 5.06% independently rechecked, no later release recovered. NY Fed ACM landing page accessible, primary numerical series unrecovered; secondary Dec 29 0.70% already recorded, not promoted to primary. No spot changes. Native Node checkout attempted and blocked by DNS. Matching annex code, ledger and view evaluated with V8 assertion/URL compatibility shims: 9 active traces, 53 open steps, 4 calculations, exact rendered parity. Parsed spot JSON parity verified. No changes to monitoring settings.
