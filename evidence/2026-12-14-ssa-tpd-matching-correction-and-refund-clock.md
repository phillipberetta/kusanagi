# SSA–ED TPD matching notice: correction and performance clocks

Reviewed 2026-12-14. New published correction, not evidence of new matches or discharges. Public institutional record only; no individual information.

## Source lineage

- S1: 91 FR 54862–54863, FR Doc 2026-17302, docket ED-2026-FSA-2773, filed 2026-08-24 08:45 as printed; published 2026-08-25. [Official PDF](https://www.govinfo.gov/content/pkg/FR-2026-08-25/pdf/2026-17302.pdf), [GPO text](https://www.govinfo.gov/content/pkg/FR-2026-08-25/html/2026-17302.htm). Dates, Purpose(s), Categories of Individuals, Systems of Records.
- S2: 91 FR 82222, FR Doc 2026-25344, same docket, filed 2026-12-11 08:45 as printed; published and applicable 2026-12-14. [Official PDF](https://www.govinfo.gov/content/pkg/FR-2026-12-14/pdf/2026-25344.pdf), [Federal Register rendition](https://www.federalregister.gov/d/2026-25344), [public inspection version](https://public-inspection.federalregister.gov/2026-25344.pdf), pp. 2–4; [FSA posting](https://fsapartners.ed.gov/knowledge-center/library/federal-registers/2026-12-14/privacy-act-1974-matching-program), posted 2026-12-14. Official page images S1 p.54863 and S2 p.82222 checked against text; exact first web availability and source-byte hashes not recovered.
- S3: [34 CFR 685.213(b)(2)(iii), (b)(4)(iii), (d), (e)](https://www.law.cornell.edu/cfr/text/34/685.213), Direct Loan discharge and refund; [FSA TPD program instructions](https://studentaid.gov/manage-loans/forgiveness-cancellation/disability-discharge), undated live page retrieved 2026-12-14. [SSA SORN index](https://www.ssa.gov/privacy/sorn.html), entry 60-0050, confirms the system identifier and lists the 2025 notice citation; not verification of each routine use.

## Original versus agency correction (paraphrase)

| S1 location | Original | S2 correction |
|---|---|---|
| Supplementary information | VA named as partner | SSA |
| Categories of individuals | Veterans with specified VA service-connected disability/unemployability rating | SSA Medical Improvement Not Expected (MINE) cohort with covered Title IV obligations |
| Systems of records | VA determination referencing routine use 39 | SSA determination referencing applicable routine uses without specifying a number |

S2 itself prints page 548663 three times; the actual S1 page is 54863, independently verified visually. Preserve the original erroneous locator and inferred locator separately. S1 already named SSA in its summary, participating agencies, purpose and data-source paragraphs. S2 says all other information remains unchanged. This is evidence of a public notice correction, not of an actual incorrect match or a change in statutory TPD eligibility. The matching cohort is not exhaustive of SSA-based TPD eligibility under S3.

S1 lists a September 24 comment deadline, conditional effective date as the later of October 1 and 30 days after August 25, and 18-month term (potential 12-month renewal). No comment disposition, signed matching agreement, actual start or subsequent data delivery recovered. The correction does not expressly reopen comments or reset the matching term. No determination about sufficiency of notice or actual lawfulness of disclosures.

## Rights-first / Round 7

S1 specifies a 60-day election/opt-out period from ED notice and ordinarily no processing before day 61; earlier discharge can be elected. Distinguish that notice date from SSA data receipt. S3(e)(2)(i) routes automatic SSA-based Direct Loan discharge through (b)(4)(iii), with refund of payments received after ED received the qualifying SSA data, to the person who paid. VA-based treatment is separately governed. Do not generalize a Direct Loan refund rule across commercial FFEL, Perkins, FISL or TEACH without checking applicable program and holder terms.

Reproducible calendar arithmetic (UTC date-only, elapsed days, not proof of event):
```js
const d = s => Date.parse(s+"T00:00:00Z")/86400000;
const add = (s,n) => new Date((d(s)+n)*86400000).toISOString().slice(0,10);
console.assert(add("2026-08-25",30)==="2026-09-24");
console.assert(d("2026-12-14")-d("2026-10-01")===74);
console.assert(d("2026-12-14")-d("2026-08-25")===111);
console.assert(add("2026-10-01",60)==="2026-11-30");
console.assert(add("2026-10-01",61)==="2026-12-01");
```
All five comparisons passed on 2026-12-14. The hypothetical October 1 individual notice is NOT an observed notice; 74 days is elapsed since the conditional program start, not a measure of delay or nonperformance.

HM87/JM76: distinguish disclosure authority, data delivery, eligibility, dated election, account correction and cash performance. HPK–GER: preserve the election/opt-out and missing-data branches rather than treating silence or a publication as a match. GH83: actual interest and capitalization entries must be reconciled separately. Lawful contingent claims, market claims and operational payments are not interchangeable; no security linkage or valuation established.

Missing records (all null, not zero): executed matching agreement and Data Integrity Board approvals, actual activation and versioned specifications, aggregate SSA-to-ED delivery/acceptance counts and dates, match quality/rejections, individual notice counts (aggregate only), election/opt-out counts, account discharge and refund settlement aggregates, holder/guarantor recourse and any actual security representation. No private records requested. ED/FSA and SSA program/privacy oversight and respective OIGs are appropriate institutional review lanes. No external action authorized or taken.

Market check: FRED DGS10 and Board H.15 still show Dec 10 4.93%, Dec 11 release, next FRED release Dec 14; no new released observation recovered. NY Fed ACM page inspected separately; current number unrecovered. Spot unchanged. No claim of full court/state/issuer coverage.
