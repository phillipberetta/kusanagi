# TPD PRA renewal: paper burden, representative authority and performance clocks

Reviewed 2026-12-16. Institutional public record only. Extends [SSA matching correction](2026-12-14-ssa-tpd-matching-correction-and-refund-clock.md), not a new observed discharge or an individual case.

## Source lineage

- S1: FR Doc 2026-25595, docket ED-2026-SCC-3565, 91 FR 83015–83016; filed 2026-12-15 08:45 as printed, published 2026-12-16. [Public inspection PDF](https://public-inspection.federalregister.gov/2026-25595.pdf), all four page images checked, pp. 1–4. [Published issue indexed text, p. 83015](https://www.govinfo.gov/content/pkg/FR-2026-12-16/pdf/FR-2026-12-16.pdf#page=61) specifies comment deadline 2027-02-16, independently corroborated by [FRTracker](https://frtracker.app/fr/2026-25595). Direct published issue PDF and docket retrieval failed; first web availability and source-byte hashes unrecovered. The public-inspection version contains a date placeholder, not the final deadline.
- S2: [OIRA ICR 202306-1845-007](https://www.reginfo.gov/public/do/PRAViewICR?ref_nbr=202306-1845-007), conclusion 2023-06-28, ICR Summary of Burden and Short Statement; historical emergency clearance. [IC 22325](https://www.reginfo.gov/public/do/PRAViewIC?icID=22325&ref_nbr=202306-1845-007), annual responses and hours. These are estimates for forms, not actual account outcomes.
- S3: [RISE final rule, May 1, 2026](https://www.govinfo.gov/content/pkg/FR-2026-05-01/html/2026-08556.htm), Additional Information Collections impacted by RISE, row 1845-0065; confirms historical 61,629 / 30,814. [ICR 202307-1845-004](https://omb.report/icr/202307-1845-004) unofficial mirror corroborates historical figures and indexes 2024-02-16 approval with 2027-02-28 expiration, but direct OIRA successor record unavailable and mirror vintages conflict on status. Do not treat mirror status as current official disposition.
- S4: FSA [TPD application](https://studentaid.gov/sites/default/files/TotalandPermanentDisabilityDischargeApplication-en-us.pdf), pp. 1, 19; [representative designation](https://studentaid.gov/sites/default/files/TotalandPermanentDisabilityApplicantRepresentativeDesignation-en-us.pdf), pp. 1–4, sections 4 and 5. Retrieved 2026-12-16; page images verified. Both print OMB 1845-0065 expiration 2027-02-28. Original posting and revision dates unrecovered.
- S5: [34 CFR 685.213(a)(4), (b)(1), (b)(3)–(4), (d)–(e)](https://www.law.cornell.edu/cfr/text/34/685.213); [5 CFR part 1320](https://www.govinfo.gov/content/pkg/CFR-2026-title5-vol3/xhtml/CFR-2026-title5-vol3-part1320.html). Regulatory predicates, not evidence of completed performance.

## Denominator and renewal

S1 proposes extension without change, not a final OIRA approval. It explicitly recognizes the separate automatic VA/SSA route. S2 attributed the earlier reduction to elimination of the post-discharge earnings-monitoring form; the remaining estimate represents paper form use.

| Source vintage | Estimated annual responses | Estimated annual hours |
|---|---:|---:|
| S2 previously approved | 221629 | 110814 |
| S2 June 2023 approved | 61629 | 30814 |
| S3 May 2026 current burden | 61629 | 30814 |
| S1 December 2026 proposal | 61629 | 30815 |

S4 application p.19 estimates 30 minutes per response. Half an hour times 61,629 is 30,814.5 hours; the one-hour difference is consistent with rounding, not evidence of added reporting burden. Preserve both integers as published. The estimated 160,000 fewer responses and 80,000 fewer hours are historical program-change estimates, not discharges, measured savings or losses. The form count excludes at least the application-free route as a counting object; no denominator for total eligible population or automatic discharges is established. Current electronic/paper mix and representative-form frequency unknown.

Comment deadline precedes printed form expiration by 12 calendar days. Do not equate printed expiry, notice, actual submission, OIRA disposition, applicable continuation authority, or operational intake. No lapse or automatic loss of benefits established. Relevant procedural applicability and any continuation must be verified under part 1320 rather than inferred from the calendar.

## Authorized actor / receipt versus processing

S5 section 685.213(a)(4) recognizes representatives in application, notifications and receipt of notices. S1 describes the representative designation as optional. S4 section 4 requires the designation form when appointing a representative even where a power of attorney already exists; optional representation and a conditional form requirement can coexist. Section 5 item 4 ends prior representation at ED receipt of a change/revocation request; item 7 describes effectiveness at receipt and processing for written communications. Items 5–6 permit oral or written revocation. These statements expose a specific control question for the interval between receipt and processing: termination of old authority versus recognition of the new state, including suppression of correspondence and disclosures. No finding of unlawful disclosure, invalid power of attorney, or actual delay. Identity verification and separate termination/activation events are plausible explanations.

HM87/JM76 / rights-first Delta Bingo: record prior authority, request receipt, identity validation, termination, new authorization, processing, notice and actual discharge/refund separately. Section 685.213(b)(1) and (b)(3) contain distinct pre-application and application collection-suspension transitions. Do not substitute the processing date for the controlling input date in refund analysis; maintain the earlier SSA correction and separate VA, FFEL, Perkins, TEACH and holder-specific recourse. HPK–GER unknown branches remain open; GH83 capitalized interest requires actual journals. No identified security, CUSIP, asset-owner or guarantor cash flow; no attribution of securities liability or loss.

## Deterministic checks

```js
const d=s=>Date.parse(s+"T00:00:00Z")/86400000;
console.assert(221629-160000===61629);
console.assert(110814-80000===30814);
console.assert(61629*30===1848870);
console.assert(61629/2===30814.5);
console.assert(30815-30814===1);
console.assert(d("2027-02-28")-d("2027-02-16")===12);
console.assert(d("2027-02-16")-d("2026-12-16")===62);
```
All seven comparisons passed at review; date differences are calendar intervals, not actual processing durations.

Missing records (null, not zero): successor supporting statement, channel-specific form volume and actual time, official current OIRA disposition and any continuation authority, accommodation/representative intake and rejected authorization counts, receipt/processing timestamp reconciliation, suppression controls, aggregate match/discharge/refund actuals and holder-specific recourse. ED/FSA, OIRA and ED OIG have distinct oversight competence; no submission or contact undertaken.

Market inputs unchanged: FRED and Board H.15 confirm Dec 14 DGS10 4.86%, published Dec 15; NY Fed ACM landing page retrieved but numeric release unavailable. No intraday substitution. Spot unchanged. Targeted docket, issuer and six-state searches do not establish comprehensive coverage.
