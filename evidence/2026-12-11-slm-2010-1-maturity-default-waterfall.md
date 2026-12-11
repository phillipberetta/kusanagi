# SLM 2010-1 — matured senior principal and changed waterfall priority

Review: 2026-12-11. Historical recovery, not a new December 11 default. Companion to the 2010-2 and 2011-2 records; no correction to those separate trusts.

## Source vintages

- [2010 prospectus supplement](https://www.sec.gov/Archives/edgar/data/1482912/000119312510082654/d424b5.htm), accession 0001193125-10-082654, cover and Description of the Notes / Distributions of Principal: Class A legal final maturity March 25, 2025; B February 26, 2035. The senior principal is due at maturity; reserve availability differs at maturity. Original offering anticipated April 15, 2010; exact filing/first availability not independently recovered here.
- [March 2025 10-D](https://www.sec.gov/Archives/edgar/data/1482912/000114036125012527/ef20046734_10d.htm), accession 0001140361-25-012527, signed April 7, 2025; Item 1 distribution March 25, Item 4 says “None.” [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1482912/000114036125012527/ef20046734_ex99-1.htm), §§ I, VI–VIII, collection February 1–28, distribution March 25. Full exhibit recovered. First availability not established.
- [November 2026 Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1482912/000114036126047349/ef20086398_ex99-1.htm), accession 0001140361-26-047349, §§ I, IV, VI–VIII. Collection October 1–31; distribution November 25. Indexed SEC text corroborated against [PublicNow reproduction](https://www.publicnow.com/view/9DC1C37259BB12D88EF4D9B14066E9476345571E) dated by index December 8. The exhibit and current 10-D did not open directly in this review; exact EDGAR filing/acceptance and Item 4 of the current report remain unrecovered. Search metadata for exhibit is not a filing date.
- Independent corroboration: [Troubled Company Reporter, June 1, 2025, Fitch rating-action reproduction](https://www.bankrupt.com/TCR_Public/250601.mbx), SLM STUDENT 2010-1 section: reports failure to repay A at maturity, subsequent B default and diversion of B interest to senior principal. Original rating-action date/notice not independently recovered; do not treat this reproduction as current ratings.

## Contract maturity vs collateral parity

SLM Student Loan Trust 2010-1 is a Delaware issuer, CIK 1482912. A CUSIP 78445XAA4; B CUSIP 78445XAB2. The March report identifies Navient Funding as depositor and excess certificateholder, Navient Solutions as master servicer/administrator, Deutsche Bank National Trust Company as indenture trustee and Deutsche Bank Trust Company Americas as eligible lender trustee. These are reported roles, not findings of individual authority or ultimate liability.

| USD | March 25, 2025 | November 25, 2026 |
|---|---:|---:|
| A beginning principal | 72,535,483.34 | 51,634,389.42 |
| B beginning principal | 36,780,000.00 | 36,780,000.00 |
| Adjusted pool | 112,898,834.15 | 99,362,780.02 |
| Specified OC | 3,000,000.00 | 3,000,000.00 |
| Reported principal target | 72,535,483.34 | 51,634,389.42 |
| A principal paid | 1,984,086.01 | 551,645.97 |
| A ending unpaid principal | 70,551,397.33 | 51,082,743.45 |
| B ending principal | 36,780,000.00 | 36,780,000.00 |
| B interest paid | 153,517.39 | dash (no allocation shown) |
| B interest shortfall | dash | 3,397,614.60 |
| Reserve ending | dash | dash |
| § VI H default/insolvency flag | N | Y |
| § VI I senior priority flag | N | Y |

Ordinary OC-gap arithmetic alone would give zero in both periods: max(0, notes outstanding - (adjusted pool - specified OC)). This is not the maturity-adjusted contractual target. At legal final maturity the target equals all outstanding A principal; in November the exhibit still reports that target. The amount unpaid at maturity is $70,551,397.33, reduced by $19,468,653.88 by November 2026. These are repeated balance stocks, not additive shortfalls. November collateral minus aggregate notes is positive $11,500,036.57; this does not cure a dated payment default or demonstrate liquidity. Do not infer that federal FFEL guarantees of underlying loans guarantee the securities.

## Cash vs accounting

March § VI reports $772,834.01 ordinary waterfall A principal and leaves $1,211,252.00, equal to the reserve used in § VIII B. Together they reconcile § VII principal paid $1,984,086.01; the reserve use is inferred as the bridge from the two explicit figures, not added again to cash. March reports N at the trigger and Item 4 None despite post-distribution remaining matured A principal; timing of trigger measurement, grace/notice, prior disclosure or contractual amendments are unresolved. This warrants source reconciliation, not an allegation of a reporting violation.

November § VI: $803,743.60 available funds less $56,003.42 servicing, $6,667.00 administration and $189,427.21 A interest leaves exactly $551,645.97 for A principal. B and excess certificateholder display dashes. § VI H and I are Y; G ($51,082,743.45) is below F ($98,151,528.02), so the reported default/insolvency trigger, not the parity inequality, explains senior priority under the displayed Boolean rule. This is a reported allocation, not bank settlement confirmation.

B interest shortfall rose from $3,234,145.14 in the prior period to $3,397,614.60, an increase of $163,469.46. Section VII prior shortfall plus accrued interest is $3,247,357.57, leaving $150,257.03 of incremental current accrual by subtraction. The table's current-interest-due label also displays the cumulative total; do not add that total again. Exact accrual convention and default interest remain unresolved.

GH83/Î_N: October ending loan principal $98,056,180.55 plus interest awaiting capitalization $1,306,599.47 equals $99,362,780.02. Gross noncash capitalization $260,242.30 versus signed net noncash principal activity $(257,649.36) leaves $2,592.94 magnitude difference; nonreimbursable losses $2,989.85 exceed that difference by $396.91. Do not force allocation or infer lawful borrower-level capitalization.

## Reproduction

All arithmetic uses integer cents, including the following reproducible Python checks (no dependencies):

```python
pairs = [
    (7055139733, 7055139733),
    (198408601, 198408601),
    (55164597, 55164597),
    (5108274345, 5108274345),
    (8786274345, 8786274345),
    (1150003657, 1150003657),
    (9936278002, 9936278002),
    (9815152802, 9815152802),
    (1946865388, 1946865388),
    (16346946, 16346946),
    (15025703, 15025703),
    (259294, 259294),
    (39691, 39691),
    (0, 0),
    (0, 0),
]
assert all(a == b for a,b in pairs)
# Source-operand checks:
assert 7253548334 - 198408601 == 7055139733
assert 77283401 + 121125200 == 198408601
assert 80374360 - 5600342 - 666700 - 18942721 == 55164597
assert 5163438942 - 55164597 == 5108274345
assert 5108274345 + 3678000000 == 8786274345
assert 9936278002 - 8786274345 == 1150003657
assert 9805618055 + 130659947 == 9936278002
assert 9936278002 - 121125200 == 9815152802
assert 7055139733 - 5108274345 == 1946865388
assert 339761460 - 323414514 == 16346946
assert 339761460 - 324735757 == 15025703
assert 26024230 - 25764936 == 259294
assert 298985 - 259294 == 39691
assert max(0,8841438942-(9936278002-300000000)) == 0
assert max(0,10931548334-(11289883415-300000000)) == 0
```

## Outstanding evidence and incidence

Recover executed indenture/amendments and maturity-default notice, first flag transition and any 8-K or earlier disclosure satisfying Item 4 obligations; current 10-D Item 4 and EDGAR acceptance; investor/trustee directions, acceleration or waiver, reserve and cash receipts, beneficial holder positions and actual market transactions. Distinguish grace period, notice, prior-report exceptions and event vs reporting date before any disclosure inference. SEC/indenture trustee records are the appropriate source lane; no external action. No finding of fraud, scienter, loss causation, borrower injury, current market price, applicable capital weight or aggregate exposure. Preserve lawful claims, operational payments and market claims separately; dated inputs only, no backdating. 
