# FVT/GE reporting completeness and NSLDS modality — December 11 vintages

Reviewed 2026-12-11, parent 14aa6424e7946cfd47243fd71707f3976549607f. New guidance and refreshed administrative reporting count, not a new adjudicated liability or cash-flow change. Related: [COD schema provenance](2026-12-11-cod-xsd-nullability-and-cohort-provenance.md). No borrower records.

## Reporting deadline and count

[GENERAL-26-49](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-08-11/guidance-fvt/ge-data-reporting-stats-early-implementation-and-next-steps-publication-updated-dec-11-2026), posted August 11, updated December 11, 2026: opening dated updates, Minimum Reporting Requirements, Process for Submitting FVT/GE Data, and Data Publication. [FSA index](https://fsapartners.ed.gov/knowledge-center/whats-new) confirms update date. [National Student Clearinghouse, October 13](https://help.studentclearinghouse.org/compliancecentral/fsa-announces-new-fvt-ge-reporting-deadline-and-posts-refreshed-submission-list/) corroborates deadline and error-resolution requirement. [November 18 CAPPS reproduction](https://cappsonline.org/general-26-49-guidance-on-fvt-ge-data-reporting-stats-early-implementation-and-next-steps-for-publication-updated-nov-16-2026/) corroborates earlier count, not independent enumeration. ED cites 34 CFR 668.408 and 91 FR 40136 (July 1, 2026) for STATS transition; direct Federal Register link to latter access-blocked, no independent interpretation of full rule.

| Published update | Institutions lacking required reporting across 2024–26 cycles |
|---|---:|
| November 16, 2026 | approximately 1,475 |
| December 11, 2026 | approximately 1,200 |

Difference of displayed approximations: 275 fewer, about 18.6%. Not an exact completion count, matched cohort, student count or loss estimate. Measurement cutoffs and first availability not established. Institution workbook linked by ED but rows and original bytes not recovered. No state-specific attribution.

Final deadline January 15, 2027, across all three cycles; ED states no further extensions. Errors must be resolved by deadline, not merely submitted. Contemplated heightened cash monitoring or other sanctions are not imposed by this announcement. Batch/spreadsheet processing can take up to a week near deadline. List indicates file submission history, not accuracy or completeness of contents. No actual sanction, cash restriction, cancellation or remedy inferred.

ED describes program reporting keyed by six-digit OPEID, six-digit CIP and credential, with inclusion threshold of 30 Title IV completers pooled at four-digit CIP across four award years. This is a reporting population rule, not court-dependent professional-loan classification or cap. Early STATS election may omit designated 2026 elements, not prior-cycle elements. Distinguish omitted, unreported, reported, validated, corrected and published; do not impute zero debt/earnings.

## NSLDS enrollment modality

[GEN-26-07](https://fsapartners.ed.gov/knowledge-center/library/dear-colleague-letters/2026-12-11/implementation-distance-education-reporting-national-student-loan-data-system-nslds), December 11, 2026, Implementation Date and Required NSLDS Reporting. Original authority [90 FR 470, FR Doc 2024-31031](https://www.govinfo.gov/content/pkg/FR-2025-01-03/html/2024-31031.htm), Jan 3, 2025 (filed Dec 30, 2024), docket ED-2024-OPE-0050; DATES, implementation discussion, final amendment 34 CFR 668.41(h). General rule effective July 1, 2026; modality reporting implementation July 1, 2027. Guidance is new, requirement not operational today.

ED plans an instructional modality field on campus-level enrollment records only: in-person, distance, correspondence, mixed. Reports on/after July 1, 2027 require field; ED anticipates rejection without it. Program-level record is not planned location. [July 27, 2026 enrollment guide announcement](https://fsapartners.ed.gov/knowledge-center/library/guides-worksheets/2026-07-27/nslds-enrollment-reporting-guide-july-2026) is prior vintage, not new field specification. Schema, validation codes, deployment and actual acceptance/rejection logs remain unrecovered.

Campus modality does not establish program modality or attach automatically to a CIP or loan. Keep prior-vintage uncollected field null; distinguish legal scope, transmission, acknowledgement, correction, disbursement and entitlement. HPK–GER operational observability inputs, not changes to lawful contingent claims, market claims or GH83 capitalized interest. No valuation or strike backdating.

## Market release

[FRED DGS10](https://fred.stlouisfed.org/series/DGS10): Dec 10 observation 4.93%, updated Dec 11 at 15:16 CST; [Board H.15 Dec 11](https://www.federalreserve.gov/releases/h15/), nominal 10-year row, confirms Dec 9 4.92 and Dec 10 4.93. Display time, not proven first availability. +1 bp. [Treasury CMT](https://www.treas.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve) still shows Dec 10 4.93 and Dec 10 20:48 UTC publication metadata; no Dec 11 observation recovered. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) methodology page recovered, current number not recovered; null remains. No borrower rate/facility spread inference. Prior spot files retained by Git history.

Checks: 1475-1200=275; 493-492=1 bp; 275/1475*100 rounds to 18.6%. Approximate inputs stay approximate. Spot JSON and embedded HTML structurally equal before/after; policy block unchanged and ACM null retained. No browser execution or source-byte authentication.

Next: recover both dated institutional workbooks, match OPEID and cycle, distinguish acknowledgement/error status, early-election regime, exact coverage and actual enforcement. ED/FSA and OIG/GAO competence; no external action.
