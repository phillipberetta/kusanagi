# NSLDS — effective, certification, acceptance and roster clocks

Reviewed 2026-12-14. Historical source recovery and synthetic example transcription, not a new event or actual borrower record. Extends [December 12 instructional type identification](2026-12-12-nslds-instructional-type-identification.md) and [December 11 reporting vintages](2026-12-11-fvt-ge-stats-nslds-reporting-vintages.md). No prior value changed. Parent inspected: 8a78bec4c6d5f42b418e5861c1f788573c4c8d02.

## Authority and time semantics

[FSA July 27, 2026 publication notice](https://fsapartners.ed.gov/knowledge-center/library/guides-worksheets/2026-07-27/nslds-enrollment-reporting-guide-july-2026) and [July 2026 Enrollment Reporting Guide](https://fsapartners.ed.gov/sites/default/files/2026-07/NSLDSEnrollmentReportingGuideJuly2026.pdf), printed pp.7,21–23,159–160 (images of pp.7,22–23,159–160 checked). First availability and source-byte fingerprint unrecovered.

Section 4.4.2 distinguishes effective date of status, school's certification date and NSLDS acceptance/loading date. The 60-day reporting cadence is not a maximum elapsed time from a retroactively established effective date; subject to applicable exceptions and school policy, the next scheduled reporting cycle can incorporate an earlier effective date. A superseding record may inactivate a previously reported status. That is an authorized correction mechanism, not proof that a later certification was available earlier. Campus and program effective dates need not coincide. Section 2.3 requires roster response within 15 days and returned error correction within 10 days. Section 7.14.4 distinguishes transmission, record matching, rejected records, and successful updates; the school remains the enrollment data authority even when using a reporting servicer.

## Published illustrative example, Table 4-1, printed p.23

These are the guide's example dates, not measured service performance. No real accounts or names.

| Certification | Campus status | Program status | Effective | Received | Roster outcome |
|---|---|---|---|---|---|
| 2018-05-01 | Full time | Full time | 2014-08-10 | 2018-05-14 | No action |
| 2018-06-01 | G | G | 2018-05-15 | 2018-06-13 | Program removed |
| 2018-07-01 | G | No Program Indicator | 2018-05-15 | 2018-07-14 | Student removed |

Source displays a program-indicator description in the third row; do not convert it to an invented program-status code. Program removal for X/Z/G/W requires one certification; student removal for X/Z/G/W/D requires consecutive certifications with distinct certification dates and matching effective date. Removal from reporting roster does not establish disbursement, repayment, cancellation, notice, servicer update or borrower remedy.

Elapsed day calculations: first graduation acceptance 29 days after effective date, second 60 days; certification-to-acceptance intervals 12 and 13 days respectively; roster-removal milestones 31 days apart. These are illustrations, not estimates of present delay or compliance. Reproduction (UTC calendar dates):
```js
const days=(a,b)=>(Date.parse(b)-Date.parse(a))/864e5;
const checks=[
 days("2018-05-15","2018-06-13")===29,
 days("2018-05-15","2018-07-14")===60,
 days("2018-06-01","2018-06-13")===12,
 days("2018-07-01","2018-07-14")===13,
 days("2018-06-13","2018-07-14")===31,
 days("2026-12-11","2027-07-01")===202
];
if(!checks.every(Boolean))throw Error("date checks");
```
Six assertions passed.

## Prospective failure path and evidentiary limits

[GEN-26-07](https://fsapartners.ed.gov/knowledge-center/library/dear-colleague-letters/2026-12-11/implementation-distance-education-reporting-national-student-loan-data-system-nslds), Dec 11, 2026, Required NSLDS Reporting: campus modality field required for submissions beginning July 1, 2027 (202 elapsed days from guidance); missing required information prevents reporting. [90 FR 470](https://www.govinfo.gov/content/pkg/FR-2025-01-03/html/2024-31031.htm), Jan 3, 2025, final 34 CFR 668.41(h), supports the reporting requirement; [AACRAO independent summary](https://www.aacrao.org/news-advocacy/advocacy/advocacy-issues/distance-education/) corroborates implementation date but does not enumerate the later four-category schema. [2026–27 FSA Handbook vol.2 ch.3](https://fsapartners.ed.gov/knowledge-center/fsa-handbook/2026-2027/vol2/ch3-title-iv-administrative-and-related-requirements), enrollment reporting subsection, explains relevance to repayment/grace/deferment. Missing field -> rejection -> possibly stale enrollment status -> potentially incorrect downstream status is a conditional branch, not an established failure. Exact new rejection granularity, acknowledgement code, replay rules, affected institutions/borrowers and remedy performance all unknown. Scheduled [Dec 15 BO05 NSLDS session](https://fsapartners.ed.gov/training/federal-student-aid-fsa-training-conference/program/sessions/2026/national-student-loan-data-system-nsldsr-update) is an acquisition target, not a compliance deadline.

HPK–GER/HM87/JM76: separate authoritative school input, system receipt and status changes, including legitimate retroactive effective dates with preserved certification/acceptance history. Round 7 no-backdating governs knowledge and strike authorization, not a prohibition on legally supported retroactive enrollment corrections. Delta Bingo rights first: require original status, corrected status, acceptance and delivery to actual loan servicer, dated borrower notice, account-level payment, adjustment/refund performance. GH83/Î_N, actual capitalization, monetary incidence, owner, guarantor, recourse, CUSIP, liability and damages remain unestablished. ED/FSA system and institutional oversight, OIG/GAO audit competence; no allegation or external action.

## Coverage

Current README, major answers and correction ledger, both spot files, recent commits and targeted VFA/NSLDS evidence diffs reviewed; directory listing failed. Targeted current Havens, court index, ED/FSA, DOJ, SEC, oversight, advocacy, and separate six-state AG searches; no additional urgent event verified; results sparse, no full docket coverage. Havens Nov 18 order remains indexed; no later operative disposition verified. [FRED](https://fred.stlouisfed.org/series/DGS10) and [Board H.15](https://www.federalreserve.gov/releases/h15/) separately confirm Dec 11 4.88%, Dec 14 release, FRED display update 15:16 CST. [NY Fed ACM](https://www.newyorkfed.org/research/data-indicators/term-premia-tabs) separately checked; primary numeric vintage unrecovered. A secondary site displays 238 bp dated Dec 14 but underlying observation/release lineage is not recovered; no acceptance or substitution. No spot changes or independent task changes.
