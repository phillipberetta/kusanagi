# Nebraska installment-loan rate citation and repeat-fee gate

Reviewed 2026-12-17. Base 4af3c78a0996c61879e8d87d154eb7d92fa30973. New publication compared with historical enactment; no new rate law or finding of violation. Extends [December 9 refinance disclosure analysis](2026-12-09-nebraska-refinance-tangible-benefit-bridge.md), not a replacement.

## Dated source reconciliation

- [NCLC 2026 installment lending report](https://www.nclc.org/resources/predatory-installment-lending-in-the-states-2026/), displayed publication December 17, 2026; [Appendix C](https://www.nclc.org/wp-content/uploads/2026/12/2026.12_Report_APR_Appendix-C.pdf), printed p.19 (image and text checked). Nebraska entry cites §45-1024(1),(5) for 24% on the first $1,000, 21% on remaining unpaid principal, and origination-fee tiers of 7% on first $2,000 / 5% on remainder, capped at $500. Preserve that citation as printed.
- [Official §45-1024](https://nebraskalegislature.gov/laws/statutes.php?statute=45-1024) is repealed by 2025 LB474 §114. [Bill actions](https://www.nebraskalegislature.gov/bills/view_actions.php?DocumentID=59445) record approval May 20, 2025. [NDBF July 2025 compilation](https://ndbf.nebraska.gov/sites/default/files/doc/45-334%20to%2045-380%20Nebraska%20Installment%20Loan%20and%20Sales%20Act%20LB474%202025%20FINAL.pdf), p.18 identifies October 1, 2025 operation of the consolidated statute (indexed text; not independently used for numeric claims).
- [Current §45-349](https://nebraskalegislature.gov/laws/statutes.php?statute=45-349), subsections (1),(3)–(6), source history LB474 §70 and LB717 §30, operative February 26, 2026: corroborates the stated numerical tiers with additional transaction predicates. This is a superseded statutory locator in a new secondary report, not evidence its sample numerical maxima are incorrect. No correction by publisher recovered; original first availability of source pages unknown.
- [§45-336(1),(3),(6)](https://nebraskalegislature.gov/laws/statutes.php?statute=45-336) separates licensing of nonbank participants, conditional securitization-only affiliate exception and rate-limit exclusion for financial-institution-originated loans later serviced or bought by a licensee. [§45-345(5),(8),(9)](https://nebraskalegislature.gov/laws/statutes.php?statute=45-345), operative July 18, 2026, separately requires applicable refinance benefit disclosure, specified account records upon written request, and written payoff response within ten business days after receipt (normally free; limited repeat-request fee). Do not infer these from a rate table.

## Reproducible fee ceiling scenarios, not APR or actual charges

Under §45-349(5), assuming covered non-real-property origination, no other loan by same licensee within prior twelve months, and no other applicable exception: fee ceiling F(P)=min(500, .07 min(P,2000)+.05 max(P-2000,0)). For a successive loan within twelve months, the origination-fee base is restricted to new funds advanced, not automatically the refinanced balance. No assertion about treatment of a particular fee or exact APR calculation.

| Assumed eligible base (USD) | Formula ceiling (USD) |
|---:|---:|
| 500 | 35 |
| 2000 | 140 |
| 3000 | 190 |
| 9200 | 500 |
| 0 | 0 |

```js
const fee=p=>Math.min(500,(7*Math.min(p,2000)+5*Math.max(p-2000,0))/100);
const checks=[fee(500)===35,fee(2000)===140,fee(3000)===190,fee(9200)===500,fee(10000)===500,fee(0)===0,fee(500)-fee(0)===35];
if(!checks.every(Boolean))throw Error("fee");
```
Seven assertions executed. Zero is an explicit hypothetical input, not an imputed observation. Subsection (3) restricts compounding and permits certain accrued charges from the prior loan within a 60-day window; preserve principal, accrued charges, rebates and new funds separately. Subsection (4) specifies interest/charge forfeiture and refund rather than automatic principal voidance, with an express bona-fide-error defense; liability and actual payments remain unknown.

## Portfolio boundary

The NCLC samples are unsecured closed-end nonbank loans of $500/6 months or $2,000/24 months. Their APR comparison is not a student-loan quote, funding spread or universal statutory ceiling. The original and current loan, date, actor license, bank origination and exemption, prior-loan clock, eligible new advance, notices, actual fees/payoff, owner/servicer, asset eligibility/recourse, security and exact representation must be established before projecting borrower or investor incidence. No CUSIP, actual payments, damages or affected population established. Rights-first Delta Bingo; HM87/JM76 distinguish disclosure from performance; GH83/Î_N no automatic capitalized-interest authorization; preserve contemporaneous Round 7 inputs and separate lawful, market and operational claims. Nebraska NDBF examination and statutory remedy questions are distinct from SEC disclosure elements. No external action.

## Coverage

README, review protocol and correction ledger, evidence inventory and related Nebraska records, both spot files and recent commits inspected. Targeted fresh court, DOJ/SG, FSA, OIG/GAO, SEC, advocacy and six-state searches were incomplete; no further urgent operative event verified. FRED series page confirms Dec 16 observation 4.90%, displayed Dec 17 15:16 CST, next release Dec 18; separate Treasury record unchanged, not revalidated in original bytes. NY Fed ACM landing page retrieved separately; daily workbook inaccessible, no new numerical estimate. No spot changes. Missouri Dec 16 order and Dec 15 OIG report body not recovered. Source-byte hashes unavailable. Public institutional sources only; no settings changed.
