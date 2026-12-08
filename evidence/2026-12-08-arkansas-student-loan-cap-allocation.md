# Arkansas — student-loan volume cap and private-credit transition

Reviewed 2026-12-08. Historical public-record recovery, not a new financing closing or borrower loss. Supplements [major answers](../docs/major-answers.md) and [Nebraska PLUS exception](2026-12-07-nebraska-plus-interim-exception.md). No prior values replaced.

## Dated records and legal constraint

- [15 CAR §73-104(a)(1)(D), (a)(2)–(3), (b)(2)](https://codeofarrules.arkansas.gov/Rules/Rule?chapterID=231&levelType=section&partID=1412&sectionID=63493&subChapterID=287&subPartID=9433&titleID=15), implementing Ark. Code §15-5-603: 10% of annual state volume ceiling initially for student loan financing; board reallocation before September 1, unreserved/unallocated amounts become available for all eligible issuers/purposes on September 1. This is tax-exempt issuance capacity, not cash, a loan entitlement or an irrevocable allocation.
- [ADFA December 3 committee book](https://adfa.arkansas.gov/wp-content/uploads/2026/11/ADFA-Board-Committees-Book_December-3-2026.pdf#page=25), PDF pp.25,27 (both images checked); [official index](https://adfa.arkansas.gov/documents/) dates posting November 25. The packet is not proof of a December 3 vote. Shortage declarations reported April 6 and September 1, 2026; latter resolves general category shortages. Memo reports no carryforward to IRS and $1,351,421 withheld toward resolution of self-reported 2025 volume-cap overissuance. Actual IRS settlement, accepted reservation certificates and closing records not recovered.

## Calendar 2026 volume cap reconciliation

Student-loan column of PDF p.27, USD, original displayed values:
| Allocation / use | Amount |
|---|---:|
| Initial student loan allocation | 42,049,679 |
| Weyerhaeuser, accepted Sept 1 | 39,680,905 |
| IRS settlement, accepted Sept 1 | 1,351,421 |
| Hot Springs Village, accepted Sept 1 | 950,322 |
| Remaining allocations | 67,031 |

The three non-student-loan entries consume $41,982,648 (99.8406%) of the initial category. The date and legal rule supply a plausible lawful reallocation explanation. This is not evidence of diverted cash or a legally impermissible allocation. The table reports statewide total remaining $67,031; memo p.25 prints $67,030. Sum of accepted allocations $420,429,754 against ceiling $420,496,785 supports $67,031 as the arithmetic candidate, not an issuer correction. Retain both. The $1 difference is not an economic loss. The IRS row's requested amount $1,352,421 differs from accepted $1,351,421; do not conflate request with allocation. No actual tax settlement payment inferred.

## Funding and operational performance

- [ADFA January 22, 2026 bond counsel RFP](https://adfa.arkansas.gov/rfp-bond-counsel-for-student-loan-revenue-bonds/) and [trustee RFP](https://adfa.arkansas.gov/rfp-trustee-for-student-loan-authority-revenue-bonds/) describe roughly $32m private loan assets and no then-outstanding student loan bond debt, with a fall 2026 financing plan of about $40m. [May 21 board packet](https://adfa.arkansas.gov/wp-content/uploads/2026/05/PUBLIC-ADFA-Board-Book-May-21-2026.pdf#page=49), April 16 minutes record bond counsel and underwriter selection; May 12 staff memo, PDF p.49 (image checked), dates health-professions graduate loan applications from April 22 in response to scheduled Grad PLUS phase-out. No cosigner required; underwriting includes credit, debt and projected income, with program placement rate at least 90%. This is private underwriting, not federal professional-degree eligibility.
- [FY2025 activity report](https://adfa.arkansas.gov/wp-content/uploads/2026/02/Annual-Report-of-Program-Activity-FY-2025.pdf#page=23), p.23 (image checked), FY2024 and FY2025 originations $5,811,142 and $10,354,223; estimates roughly $60m Arkansas Grad PLUS funding in academic 2024–25, not a measured replacement gap. [October 15 board book](https://adfa.arkansas.gov/wp-content/uploads/2026/10/ADFA-Board-of-Directors-Book-October-15-2026.pdf#page=56), ASLA October 6 memo pp.1–5, PDF pp.55–59, posted October 12 per official index; indexed text/visual extraction recovered, direct PDF/page screenshots failed. Reports FY2026 originations $17,823,871; first quarter FY2027 $8,878,993 versus $6,856,774 (FY2026 comparable quarter), increase $2,022,219 or 29.5%. Memo calls FY2027 amount already funded; school-level settlement not independently verified. Forecast FY2027 $23–24m; September 30 acquisition fund/investments $22,030,514 and remaining-year forecast $15m imply conditional $7,030,514 residual before other flows; not unrestricted cash or guarantee of liquidity. Expected approximately $50m tax-exempt revenue bond issuance by May 2027; separately corroborated by [October 15 committee packet](https://adfa.arkansas.gov/wp-content/uploads/2026/10/ADFA-Board-Committees-Book-October-15-2026.pdf#page=41), draft financial discussion PDF p.41 (indexed text, screenshot failed), for academic 2026–27 and 2027–28 loans. Forecast differs from January plan; no causal attribution to cap reallocation or executed issue. Future 2027 volume cap, carryforward sources, security IDs, final terms, bond settlement and proceeds unrecovered. 
- September 30 program chart gives total $43,044,277, student $33,447,830, family/parent $4,721,388, health grad $735,697, refinance label blank in indexed graphic. Conditional balancing amount $4,139,362, not observed refinance balance. Separate status table total $43,044,295, difference $18; do not silently correct either or call this a loss. Health grad is balance stock, not disbursement flow. [ASLA health loan product page](https://asla.info/health-professions-loan) separately identifies ASLA as owner and Aspire Servicing Center as billing/servicing channel; describes capitalization at end of deferment. Current page publication date and executed agreements unknown. GH83/Î_N: contractual description is not measured capitalized interest or authorization of any individual entry.

## Deterministic checks

```python
assert 42049679-39680905-1351421-950322 == 67031
assert 420496785-420429754 == 67031
assert sum([100000000,176078333,23000000,100000000,1351421,20000000]) == 420429754
assert 8878993-6856774 == 2022219
assert round((8878993/6856774-1)*1000) == 295
assert 22030514-15000000 == 7030514
assert 43044295-43044277 == 18
assert 43044277-33447830-4721388-735697 == 4139362
```
Eight equivalent integer/rounding checks executed.

## Rights-first and next record

Federal entitlement, qualifying interim exception, CIP/credential and institutional cap → actual COD disbursement or denial → private application, credit and school certification → accepted agreement, cancellation window, actual disbursement → ASLA asset/servicing agreement → separate financing authorization, volume cap, executed indenture and security → settlement, recourse and correction. No assumed federal-to-private migration or refinancing, no overlap addition, blanket risk weight or misconduct finding. ASLA/ADFA board and Arkansas legislative audit: reconcile category reservations and dated authorization, future financing, actual loan funding and aid cohort denominators. IRS tax-exempt bonds oversight is distinct from ED/FSA entitlement oversight and municipal disclosure. No inferred scienter, reliance, standing, injury, purchase/sale or loss causation.

Coverage: README, review protocol, spot files, evidence inventory and recent commits inspected. Targeted judicial, SEC, DOJ, FSA and six-state AG searches did not verify a new urgent disposition; full dockets and state enforcement coverage incomplete. December board book direct access failed. [FRED](https://fred.stlouisfed.org/series/DGS10) and [H.15](https://www.federalreserve.gov/releases/h15/) show 5.01% December 4 observation released December 7 (FRED 15:16 CST); no new release shown. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) independently checked; primary numerical file and publication date unrecovered. Third-party [MacroMicro](https://en.macromicro.me/series/20480/us-10-treasury-term-premium) reports 0.63% December 4 and [Flash Finance](https://flashfinanceusa.com/data/treasury/treasury-term-premium/) reports 0.65% December 3; provisional leads only, not verified primary vintage. No spot revision, source-byte hashes not recovered.
