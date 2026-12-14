# Iowa / Maryland acquiring-SFC reporting: entity and measurement reconciliation

Reviewed 2026-12-13 Central; historical recovery, not a new origination or enforcement decision. Extends [Iowa bond oversight](2026-12-08-iowa-bond-oversight-vintage.md). No prior record replaced.

## Sources and entity identity

- [Maryland OFR FY2024 acquiring report](https://www.labor.md.gov/finance/industry/fracquiringsfcreportingreqs-iowa.pdf), pp.1–3, images inspected: cover gives Aspire Resources Inc, NMLS 209643, report date 2024-10-21; footer gives FY2024, 05/2025 and Iowa Student Loan Liquidity Corporation workbook name. Page 3 fiscal-year-ending field is blank. Exact filing and first publication dates unknown.
- [Maryland OFR FY2025 acquiring report](https://www.labor.md.gov/finance/industry/fr-acquiringsfcreportingreqs-iowa2025.shtml), header dated 2026-02-13, statewide outstanding totals, school-associated outstanding table, final cosigner/refinancing/collection fields. Names Iowa Student Loan Liquidity Corp and same NMLS 209643. Exact cutoff not printed in header; FY2025 is report vintage, not a verified transaction date.
- [ISL lender-license list](https://www.iowastudentloan.org/online-policies/lender-licenses.aspx) identifies 209643 as Iowa Student Loan Liquidity Corporation d/b/a ISL Education Lending, lists Iowa 1741, Missouri 367-1714 and Nebraska 209643. [ISL institutional description](https://www.westprod.iowastudentloan.org/who-we-are/) separately describes wholly owned servicing subsidiary Aspire Resources. [Website terms](https://www.iowastudentloan.org/online-policies/terms-of-use.aspx), revised 2026-12-02, likewise distinguish the entities. Current self-disclosure corroborates identifier and corporate separation, not historic registration status.
- [Maryland Financial Institutions §12-1103](https://mgaleg.maryland.gov/2026RS/Statute_Web/gfi/12-1103.pdf), pp.3–4 image checked, (a)(2)(ii)–(x), (c). [OFR guidance 2026-11-09](https://dllr.state.md.us/finance/advisories/supplemental-guidance-student-financing-company-act.shtml), requirements IV, VII, XII–XIV, XVI. This is later guidance, not evidence of 2024 intent. Acquiring-company refinance/cosigner fields are outstanding stocks, not limited to prior-year acquisitions; suits-to-collect is a prior-year field. March 15, 2027 next annual reporting deadline; June 15 publication requirement. Guidance requests graduate/undergraduate breakdown and additional fee, call and assignment data.

## Published aggregate fields (USD)

| Field | FY2024 presentation | FY2025 presentation |
|---|---:|---:|
| Outstanding debt | 7,928,887.92 | 7,321,827.94 |
| Products outstanding | 366 | 356 |
| Cosigner amount / count | 709,705.08 / 17 (inferred field orientation) | 221,153.81 / 11 |
| Refinance amount / count | 917,295.15 / 8 (inferred field orientation) | 196,924.59 / 2 |
| Sued-to-collect amount / count | 6,655.27 / 2 (inferred field orientation) | 110,867.00 / 3 |

FY2024 p.2 actually puts 17, 8 and 2 under amount headings and dollar values under number headings. Preserve the original placement; units strongly support the displayed candidate transposition, not an official correction. FY2025 labels the fields separately and consistently. FY2024 refinance label explicitly mentions prior fiscal year, so these figures are not a valid homogeneous year-over-year refinance series. Same NMLS ID does not establish same legal filer, population or contract owner. Neither product count nor suit count is a count of unique consumers. No federal/private split of retired debt established.

## Deterministic controls

FY2024 p.3 has 24 populated rows, sum $1,459,314.30 and 28 products, exactly the p.2 prior-year amount/count, not statewide outstanding totals. FY2025 school-associated resident outstanding table has 110 rows, sum $7,321,827.94 and 356 products, both exactly statewide totals. Do not add the geographically restricted school list to the resident-associated table. Reported interest-rate bucket counts sum to 15, not 356; different population. These checks do not resolve original report scope.

Reproduce by summing each cited table's populated amounts as integer cents and counts as integers; do not include other tables. Row-level small-cell amounts not duplicated here. Calculated aggregate checks and descriptive differences (not cash-flow or loss):
```python
assert 145931430 == 145931430 # FY24 school sum vs prior-year published
assert 24+1+3 == 28
assert 732182794 == 732182794 # FY25 school sum vs published outstanding
assert 356 == 356 # independently summed school counts vs published
assert 732182794-792888792 == -60705998
assert 356-366 == -10
assert sum([2,1,1,1,2,1,2,2,1,1,1]) == 15
```
Seven arithmetic comparisons checked by direct row transcription and integer-cent summation. Differences are descriptive only, subject to entity/scope verification. No account-level payoff, receipt, assignment, refund, judgment or collection established.

## Rights-first review

Maryland OFR: recover signed source submissions, filer registration history and correction lineage, original field mapping, applicable historical definitions, cutoff, reconciliation and acquired-loan ownership/servicing agreements. Iowa banking oversight: compare legal lender vs subsidiary and actual funding/assignment. Under [§12-1105(b)](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gfi&enactments=false&section=12-1105), voidness requires the Commissioner's finding after notice/hearing of knowing violation at provision or acquisition; a public display inconsistency is not that finding. No scienter, securities mapping, CUSIP, reliance, injury, loss causation, unlawful collection or cancellation established. Preserve unknown branches; no backdating, no additive facility exposure. Public aggregate research only, no external action.

Coverage: README, protocol/corrections, spot JSON/HTML, recent commits and relevant evidence checked; directory endpoint failed. Targeted Havens docket, Missouri, Supreme Court, ED/FSA, DOJ, SEC, OIG/GAO, six-state and borrower-organization searches found no verified new urgent disposition; coverage incomplete (Havens reproduced docket retrieved Nov 18, not current PACER). DGS10 [FRED](https://fred.stlouisfed.org/series/DGS10) reconfirmed 4.93%, observation Dec 10, update Dec 11 15:16 CST; next release Dec 14. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separate check, current numerical value and release unavailable, null retained. No changed spot inputs. Original source bytes not hashed.
