# Subscription-based programs — regulatory amount versus disbursement timing

Reviewed 2026-12-10. Extends [Volume 8 loan-limit reconciliation](2026-12-10-fsa-handbook-loan-limit-text-reconciliation.md); no earlier data replaced. Parent 1912ab372e003a1582f3c83973502bd0e4b87daa. Historical rule, newly announced guidance, not a new statutory entitlement or observed payment failure.

## Source versions and precise conflict

- [Final rule, FR Doc 2026-08556, 91 FR 23829, 23885](https://www.govinfo.gov/content/pkg/FR-2026-05-01/pdf/2026-08556.pdf#page=118), published May 1, effective July 1, 2026. Printed pages 23829 and 23885 visually checked. Section 685.203(m)(1)(ii)(A) applies the proportional reduction in subscription periods 1–2; (B) explicitly treats period 3 onward as full-time non-term enrollment. The introductory (m)(1) excludes non-term programs. The preamble on p.23829 instead describes later coursework completion followed by measuring enrollment for the reduction, expressly rejecting non-term framing. Preserve the divergence, not a harmonizing edit.
- [eCFR §685.203(m)(1)(ii)](https://www.ecfr.gov/current/title-34/subtitle-B/chapter-VI/part-685/subpart-B/section-685.203), current display through Dec 8, and [Cornell LII](https://www.law.cornell.edu/cfr/text/34/685.203) independently reproduce (B). No superseding correction to (B) recovered by targeted search. The separate eCFR editorial note concerns incomplete amendments to (b)(2)(iv)(A)(1)–(C) and (e)(4)–(7), not (m); do not infer invalidity of statutory caps from that note.
- [FSA Handbook Volume 8 chapter 4, Subscription-Based Programs](https://fsapartners.ed.gov/knowledge-center/fsa-handbook/2026-2027/vol8/ch4-annual-aggregate-and-lifetime-loan-limits), [full PDF p.79](https://fsapartners.ed.gov/sites/default/files/2026-2027/2026-2027_Federal_Student_Aid_Handbook/_knowledge-center_fsa-handbook_2026-2027_vol8.pdf#page=79), image checked. Describes the later coursework gate and subsequent enrollment measurement for reduction; does not reproduce the full-time non-term classification. [PDF index](https://fsapartners.ed.gov/knowledge-center/fsa-handbook/pdf/2026-2027) records Dec 9 posting, [volume introduction](https://fsapartners.ed.gov/knowledge-center/fsa-handbook/2026-2027/vol8) last modified Dec 9 with legacy published metadata July 26, 2023; [ANN-26-27](https://fsapartners.ed.gov/knowledge-center/library/dear-colleague-letters/2026-12-09/2026-27-federal-student-aid-handbook-volume-8-now-available) displays publication Dec 10 despite Dec 9 URL path. Distinguish posting, announcement and first availability (unknown).
- [FSA FAQ as of July 2026, Q7 p.4](https://fsapartners.ed.gov/sites/default/files/2026-08/FAQReducingAnnualLoanLimitsLessthanFullTimeEnrollment.pdf#page=4), image checked; first availability unknown, August directory not publication date. Earlier FAQ emphasizes coursework gate without stating the later full-time classification, and expressly disclaims binding effect apart from underlying requirements. Not independent operational verification.
- [§668.164(b)(3), (i)(1)(iii)](https://www.law.cornell.edu/cfr/text/34/668.164) and [FSA Volume 3 chapter 1, Disbursement Timing in Subscription-Based Programs](https://fsapartners.ed.gov/knowledge-center/fsa-handbook/2026-2027/vol3/ch1-academic-years-academic-calendars-payment-periods-and-disbursements) distinguish disbursement eligibility and coursework completion from amount; later period requires cumulative hours associated with earlier attended periods excluding most recent. No automatic disbursement merely from classification. Actual enrollment, attendance, other aid, cost of attendance, academic progress and applicable limits still matter.

## Deterministic comparison (synthetic, not observed accounts)

For a qualifying later subscription period, assume an otherwise applicable annual limit of 20500 graduate or 50000 professional, no prior disbursements in the relevant academic year, sufficient COA, no tighter institutional/aggregate/lifetime constraints, completed coursework gate and a hypothetical 50% enrollment ratio. Comparison isolates the additional schedule-of-reductions factor; not a claim that an entire annual amount is payable in one installment or that the hypothetical professional classification applies to a particular student.

| Conditional annual limit USD | Graduate | Professional |
|---|---:|---:|
| No additional reduction, literal (B) | 20500 | 50000 |
| Hypothetical continued 50% reduction | 10250 | 25000 |
| Difference | 10250 | 25000 |

The second branch is a sensitivity implied by reading the guidance without (B), not an observed school policy, official correction or adjudicated interpretation. No affected cohort size or cash amount known. Guidance can be read consistently if the post-coursework eligibility check applies the deemed full-time classification; the explicit preamble rejection of non-term framing nevertheless warrants clarification.

Reproduction: nine assertions passed.
```js
const checks=[20500*50/100===10250,20500-10250===10250,
50000*50/100===25000,50000-25000===25000,
Math.round(12/18*100)===67,20500*67/100===13735,
3500*50/100===1750,2000*50/100===1000,
Math.max(0,1750-1750)+Math.max(0,1000-1000)===0];
if(!checks.every(Boolean)) throw Error("reconciliation");
```
Last five checks reproduce handbook examples 1 and 4 (the latter preserves prior valid disbursements and zero remaining eligibility in the stated example, not a missing-data default).

## Accountability gate

HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4: distinguish legal eligibility, coursework evidence, dated school/third-party servicer determination, cap calculation version, origination, COD acceptance, actual ledger credit or payment, correction and refund. Rights-first Delta Bingo and Round 7: no retrospective relabeling of known inputs or rights. GH83/Î_N: no interest or capitalized-interest amount inferred from limits. No asset owner beyond Direct Loan program identified, private refinancing, CUSIP, market claim, borrower harm or scienter quantified. ED/FSA and OIG competence: reconcile preamble, regulation, guidance, school award logic, dated notices, actual disbursement and corrected awards; Office of Federal Register codification clarification separately. No external action.

Coverage: README, review protocol/corrections, spot JSON and HTML, evidence listing and recent commits inspected. Targeted court, agency, issuer and six-state searches did not verify another urgent disposition; Sweet hearing result and Dec 9 SLM auction result unrecovered. Full docket/state/agency coverage and source-byte fingerprints incomplete. FRED DGS10 latest Dec 8 5.01%, published Dec 9 15:16 CST; NY Fed ACM landing page separately checked, current value and vintage unknown. No spot revision or other task changes.
