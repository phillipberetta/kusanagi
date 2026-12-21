# RAP: statutory versus regulatory historical nonpayment-credit cutoff

Reviewed 2026-12-21 (US Central date). Historical source reconciliation, not a new enactment, rule, account adjustment, or court disposition. Related: [RAP subsidy versus qualifying month](2026-12-13-rap-subsidy-qualifying-month-separation.md) and [IDR default guidance](2026-12-20-idr-default-preamble-clearance-and-routing.md). These are different issues; earlier observations retained.

## Source and date ledger

| Source | Publication / operative vintage | Original cutoff (exclusive) |
|---|---|---|
| [Pub. L. 119-21, 139 Stat. 343](https://www.govinfo.gov/content/pkg/PLAW-119publ21/pdf/PLAW-119publ21.pdf#page=273), HEA 455(q)(1)(F)(vii) | Enacted July 4, 2025; RAP begins July 1, 2026 under (q)(1) | Date of enactment of subsection |
| [20 USC 1087e(q)(1)(F)(vii)](https://uscode.house.gov/us/usc/119-120/t20/s1087e/) | House codification as retrieved December 21 | 2025-07-04 |
| [RISE proposed rule, 91 FR 4342](https://www.govinfo.gov/content/pkg/FR-2026-01-30/html/2026-01912.htm), proposed 685.209(k)(8)(i)(C)(8) | January 30, 2026; proposal only | 2026-07-01 |
| [RISE final rule, 91 FR 23892](https://www.govinfo.gov/content/pkg/FR-2026-05-01/html/2026-08556.htm), same paragraph, FR Doc 2026-08556, RIN 1840-AD98, docket ED-2025-OPE-0944 | May 1, 2026; relevant rule effective July 1, 2026 | 2026-07-01 |
| [Cornell LII reproduction of 34 CFR 685.209](https://www.law.cornell.edu/cfr/text/34/685.209), same paragraph | Retrieved December 21 | 2026-07-01 |

Enrolled law PDF printed page 343 visually checked; [enacted HTML](https://www.govinfo.gov/content/pkg/PLAW-119publ21/html/PLAW-119publ21.htm) agrees. First availability timestamps and original file hashes not independently recovered. The November 12, 2026 [CRS report R45931](https://www.everycrsreport.com/reports/R45931.html), section Repayment Assistance Plan / Maximum Repayment Period and Loan Forgiveness, independently summarizes the regulatory July 2026 cutoff. It is not independent evidence of actual credit posting or a resolution of the statute/rule difference. No superseding correction or specific judicial resolution was recovered in targeted searches. The direct current eCFR text was not independently recovered this run; GPO final amendatory text and LII checked.

## Conditional discrepancy and materiality

The statute incorporates the specified deferment/forbearance categories by reference to the regulation as it existed at enactment. The final rule instead uses the plan launch date as the month-end boundary. The same later date appeared in the proposed rule. The two branches therefore disagree for **12 calendar month-end labels, July 2025 through June 2026**, if the only qualifying basis is the historical nonpayment clause and the category is covered by both texts.

Examples include qualifying cancer-treatment and rehabilitation-training deferments, specified military deferments, and certain administrative forbearances under 685.205(b)(8) or (9); other enumerated forbearances carry additional conditions. Do not equate all administrative or litigation forbearance with these categories. Unemployment and economic-hardship deferments have a separate statutory (F)(vi) and regulatory (C)(7) route; do not count those again or treat them as necessarily disputed. Other qualifying payment routes likewise remain open.

For a RAP-eligible borrower with an otherwise qualifying nonpayment month and no independent credit basis, these alternative readings could yield different progress toward the 360-payment cancellation criterion. This is a difference in legal predicates, not a finding that every month in the interval qualifies, that credits must be reversed, that payment was withheld, or that a borrower has a particular discharge date. The rule's at-least-30-year language in (k)(7), the final RAP payment condition and PSLF eligibility/credit remain distinct. No extrapolation from calendar labels to borrowers, principal, accrued interest, payments or Treasury exposure. Actual counts, posting dates, and any monetary impacts are unrecovered (null).

The delayed program start and transition administration are plausible subjects for agency explanation; they do not by themselves reconcile the literal statutory enactment date. The identified text comparison is not an adjudication of validity, agency intent or material misstatement. No claim of a new public event.

## Reproduction (date-only, synthetic labels; no account inference)

```js
const monthEnds = Array.from({length:12}, (_,i)=>new Date(Date.UTC(2025,7+i,0)).toISOString().slice(0,10));
const law = d => d < "2025-07-04";
const rule = d => d < "2026-07-01";
const diff = monthEnds.filter(d=>rule(d)&&!law(d));
const checks = [monthEnds.length===12, new Set(monthEnds).size===12, diff.length===12, diff[0]==="2025-07-31", diff.at(-1)==="2026-06-30",law("2025-06-30")&&rule("2025-06-30"),!law("2025-07-04")&&rule("2025-07-04"),!law("2026-07-01")&&!rule("2026-07-01"),!law("2026-07-31")&&!rule("2026-07-31")];
if (!checks.every(Boolean)) throw Error("date checks failed");
console.log(diff);
```

Nine deterministic assertions passed. ISO date comparison uses calendar month-end labels, not timestamps or an assumption about partial-month servicing conventions.

## Next evidence gate

Recover ED's explanation of the cutoff and operative instructions, historical reason-code mapping under the July 4, 2025 regulation, matched loan-vintage/plan/status and actual qualifying-month postings, correction notices, appeals, and completed cancellation/remedy evidence. Separate lawful contingent claim, any market representation and operational receipt. Preserve HPK–GER nonmonetization, HM87/JM76, GH83/Î_N capitalized interest (no reinterpretation), rights-first Delta Bingo and Round 7 ATM/no-backdating; no unknown branch converted to zero. Proposed competence: federal ED/FSA rulemaking, implementation and oversight, with any statutory-authority question distinct from individual account or securities claims. No filing or referral executed.

## Checkpoint coverage

Main README, major-answers, evidence inventory, recent commits and corrections, spot files inspected. Targeted fresh judicial, agency, SEC, advocacy and Kansas, Missouri, Nebraska, Arkansas, Iowa and South Carolina institutional searches did not establish an additional urgent operative event; comprehensive docket and institutional coverage incomplete. OIG December 15 report body remains unrecovered. DGS10 unchanged at 4.99%, December 17 observation, FRED December 18 release (15:16 CST display; next release December 21). NY Fed ACM landing page and primary workbook checked separately; workbook unavailable, no primary numerical update or secondary proxy accepted. Spot inputs unchanged; no application-code changes or other task changes.
