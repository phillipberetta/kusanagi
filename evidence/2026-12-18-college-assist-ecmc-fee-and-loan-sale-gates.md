# College Assist / ECMC — operating fees, loan-sale pricing and SRF tail

Reviewed 2026-12-18. Historical source recovery, not a new payment or collection directive. Parent 771a27dd3e7d29b458b8f617668670f28d925b7d. Extends [ECMC VFA](2026-12-07-ecmc-vfa-authority-bridge.md) and [VFA controls](2026-12-14-vfa-performance-and-outsourcing-controls.md). Colorado is an additional institutional comparator, not a replacement for the six-state coverage lane. No previous record overwritten.

## Primary sources and vintages

- Colorado Office of State Auditor [2608F publication index](https://content.leg.colorado.gov/content/colorado-student-loan-program-dba-college-assist-fiscal-years-ended-june-30-2026-and-2025), release Dec 7, 2026; [report](https://content.leg.colorado.gov/sites/default/files/documents/audits/2608F_college_assist_fye_26-25.pdf), auditor letter Nov 11, fiscal years ended June 30 2026/2025. Printed pp.1–5 (unmodified financial opinion, no material weaknesses identified or material noncompliance disclosed; federal awards opinions separately in statewide Single Audit), 55–57 (VFA and agreements), 71–72 (fund-level income and cash schedules). Parsed text recovered, page-image retrieval failed; exact first availability and source byte hash unknown. Do not treat filename as release date.
- [2508F prior report](https://content.leg.colorado.gov/sites/default/files/documents/audits/2508F_college_assist_fye_25_24.pdf), auditor letter Dec 6, 2025; [official release Jan 21, 2026](https://content.leg.colorado.gov/content/colorado-student-loan-program-dba-college-assist-fiscal-years-ended-june-30-2025-and-2024), printed pp.59–60, p.59 image checked. Corroborates prior fee formula, collection subcontracting and renewal. [College Assist website](https://www.college-assist.org/) independently identifies ECMC as its authorized servicing agent; does not establish specific cash settlements.
- [Executed redacted College Assist VFA](https://fsapartners.ed.gov/sites/default/files/2026-10/CollegeAssistRedacted2026.pdf), effective Aug 1, 2026, §§3–8, printed p.2 image checked; [FSA VFA registry](https://fsapartners.ed.gov/fsa-print/topic_page/1002713) corroborates effective date. Exact signing and initial availability not established in this review.

## Reported compensation and cash (USD)

| Object | FY2025 | FY2026 |
|---|---:|---:|
| SAMF received from ED (rounded, p.55) | 16.5m | 11.7m |
| Federal grants/contracts cash received (p.72, combined funds) | 124,876,277 | 107,428,996 |
| Provider amount in operating revenues (p.71, signed) | -11,088,642 | -10,199,999 |
| Provider cash outflow (p.72, signed) | -11,742,061 | -10,476,026 |

The annual fee floor implied by twelve months at $850,000 is $10.2m; the FY26 operating line is one dollar below that benchmark. This is a numerical comparison, not proof of payment shortfall: rounding, accruals and adjustments may explain it. Actual cash outflow magnitude exceeds the FY26 operating line magnitude by $276,027; FY25 difference $653,419. Do not classify these differences as a particular receivable or fee overpayment. SAMF reported receipts fall $4.8m (29.1% on rounded inputs). FY26 SRF reported receipt $1.5m (p.55), not a new loan balance or borrower collection. p.55 also reports $36.0m Fresh Start assignments cumulatively through June 30, 2025 and no FY26 assignments in that context; no inference about later reverse assignments. State and federal fiscal year bases differ.

## Agency contract / buyer / borrower separation

FY26 Note 17 p.56 reports a five-year renewal effective Nov 1, 2025; provider ECMC receives the larger of 55% of monthly operational revenue or $850,000 per month. Threshold is approximately $1.55m monthly, not a collection quota. Outside collection agencies began contracting with ECMC directly in Nov 2024. The same note identifies a separate calendar-2026 side letter with ECMC Group, Inc. covering rehabilitation and post-bankruptcy loan purchase agreements, expiring Dec 31, 2026 absent earlier termination. The stated price uses 99% of outstanding principal, collection costs and other allowed charges, and 80% of accrued unpaid interest not already capitalized. Exact treatment of charges within/outside the principal multiplier requires underlying side letter; do not impute. A sale discount or capitalized-interest treatment is not itself authority to assess borrower charges. Executed service contract, purchase agreements and side letter not recovered. No assumption that provider and purchaser are same legal entity. No security/CUSIP mapping or actual sale-level consideration inferred.

FY26 Note 20 p.57 describes SRF as ending upon the new VFA, but §5(c) of the signed VFA expressly retains SRF for qualifying cost-free consolidations applied for before Aug 1. The categorical summary therefore needs a cohort qualification; no accounting misstatement or missed payment established. §5(a) conditions borrower collection charges on written Secretary authorization and reasonableness; §4(e) makes involuntary activity direction-dependent. §5(b) provides 0.5% fee on specified federal fiscal-year-end net guarantees, quarterly, with a three-month termination tail. §6(b) permits only qualifying prior mandatory assignments still ED-held and defaulted, on an agreed schedule. No actual restart, authorization, reassignment, borrower charge, refund or tail payment recovered. Preserve unknown rather than zero. The audit's favorable conclusions are contrary evidence to any broad noncompliance inference, not loan-level assurance.

## Reproduction

```js
const checks=[850000*12===10200000,10200000-10199999===1,
10476026-10199999===276027,11742061-11088642===653419,
165-117===48,Math.round(48/165*1000)===291,
Math.round(850000/0.55)===1545455,
10476026-11742061===-1266035,107428996-124876277===-17447281];
if(!checks.every(Boolean))throw Error("reconciliation");
```
Nine assertions executed and passed. No application code changed.

## Next gate

ED/FSA financial partner oversight, ED OIG and Colorado State Auditor: monthly operational revenue bases, minimum-fee invoices/settlement, actual SAMF/SRF qualifying cohorts and post-effective tail payments, subcontractor approval/authorization and collection/refund logs, actual reassignment schedule, executed side letter and purchase tapes with principal/interest/cost segregation, closing proceeds, ownership and recourse. Dec 31 is the disclosed side-letter endpoint, not proof of renewal or termination of borrower rights. No SEC inference absent specific mapped security representation and legal predicates. HPK–GER, HM87/JM76, GH83/Î_N, rights-first Delta Bingo and Round 7: preserve lawful contingent claims, market purchase consideration and operational payments; no backdating or capitalization from a price convention; theta uncertainty and gamma allocation distinct from operative authority. No accusation or quantified borrower harm.

Coverage: README, major-answers correction ledger, evidence directory, related evidence, spot HTML/JSON, main and recent commits inspected. Supreme Court order index latest Dec 16, FSA index latest Dec 16, Havens GovInfo latest Nov 18; D.D.C. 26-1780 Dec 18 reply deadline confirmed in Nov 4 reproduced order; direct Missouri RECAP unavailable, Dec 16 §1082 order text unresolved. Targeted SEC/DOJ/OIG/GAO, advocacy and separate six-state AG queries did not verify additional urgent developments; direct circuit, docket, issuer and legislative coverage incomplete. [FRED](https://fred.stlouisfed.org/series/DGS10) Dec 16 4.90%, Dec 17 15:16 CST update; [H.15](https://www.federalreserve.gov/releases/H15/default.htm) Dec 17 agrees. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) and daily workbook checked separately, workbook unavailable; secondary Dec 16 readings conflict (MacroMicro 0.61%, yieldcurve.pro 247 bp); no accepted primary observation or release time. Treasury daily table loading shell; prior dated separate observation retained, not a live quote. No spot changes, other task changes or external enforcement action.
