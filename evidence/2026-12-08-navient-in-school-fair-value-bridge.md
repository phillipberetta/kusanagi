# Navient Holdings — in-school commitments, disbursements and Level 3 valuation

Reviewed 2026-12-08. Historical recovery, not a new December transaction or correction. Extends [entity/recourse bridge](2026-12-07-navient-earnest-recourse-bridge.md) and [NAVSL AUP](2026-12-07-navsl-capitalized-interest-bridge.md) without amending their claims. No loan-level overlap established.

## Sources and dates

[Original 10-Q](https://www.sec.gov/Archives/edgar/data/2152623/000119312526447663/navi-20260930.htm), [EDGAR index](https://www.sec.gov/Archives/edgar/data/2152623/000119312526447663/0001193125-26-447663-index.htm), accession 0001193125-26-447663, CIK 0002152623. Measurement September 30, 2026; filing November 4, accepted 17:23:37 as displayed. Note 2 p.52, Note 3 p.54, Note 11 pp.73–75, consumer segment discussion p.13. [Issuer PDF](https://navientcorporation.gcs-web.com/static-files/1988ee5b-ce4f-4c2d-9a64-fbfc5287fb73) page images (zero-index 55,75,76) independently inspected against EDGAR HTML. [November 4 8-K](https://www.sec.gov/Archives/edgar/data/2152623/000119312526447477/navi-20261104.htm), Item 2.02 and [Exhibit 99.2](https://www.sec.gov/Archives/edgar/data/2152623/000119312526447477/navi-ex99_2.htm), corroborate publication date and reported origination totals and gain. [Independently reproduced earnings call](https://stockanalysis.com/stocks/navi/transcripts/726859-q3-2026/), slide 8 discussion, reports management's statement of graduate origination growth over 170%; this is management commentary, not independent validation of cohort-level disbursement. Exact first availability and source-byte hashes unknown.

## Reconciliation (USD millions, original reported precision)

| Field | Amount | Status |
|---|---:|---|
| Q3 in-school originations | 479 | Total includes commitments |
| Q3 disbursed | 226 | Reported actual funding |
| Future disbursement commitments | 253 | Not yet funded at cutoff |
| Principal settlements | 2 | Note 11, footnote 3: principal payments |
| Ending unpaid principal | 224 | Note 3 |
| Fair-value gain, funded loans | 11 | Included in earnings |
| Fair-value gain, undisbursed commitments | 12 | Other Assets; included in earnings |
| Ending fair value of funded loans | 235 | Excludes accrued interest receivable |
| Accrued interest receivable | 2 | Other Assets, not demonstrated capitalization |
| Total Level 3 private loans and commitments | 247 | 235 + 12, not 235 + 253 |

Effective July 1, 2026, ASC 825 fair-value election for newly originated in-school private education loans, replacing amortized-cost/CECL treatment for that cohort. Both funded loans and commitments are remeasured each reporting period. Note 11 p.75: modeled weighted average discount rate 6.7%, constant prepayment rate 12.7%, constant default rate 0.9%; significant unobservable inputs, not actual rates of performance. Third-party valuation assistance is not an independent market transaction. No new facility spread or Treasury effect inferred.

## Deterministic checks

14 assertions passed at published precision: 226+253=479; 226−2=224; 224+11=235; 226−2+11=235; 11+12=23; 235+12=247; 870+479+46=1395 (rounded headline $1.4bn); 99+63=162; 42−29=13; round((479/260−1)×100)=84; round((870/528−1)×100)=65; round(253/479×1000)=528; round(12/23×1000)=522; round((1+23/479)×100)=105. Thus 52.8% of the origination amount was undisbursed and 52.2% of the reported fair-value gain relates to commitments. The approximate 105% of par statement is consistent at displayed precision; no inferred correction. Do not compare commitment-inclusive Q3 originations with actual funded-only series as if definitions match.

Other distinct accounting events (Note 3 p.54): $42m allowance reversal on approximately $1bn in-school loans reclassified held for sale; $29m provision on approximately $1.4bn legacy loans reclassified held for sale. $99m gain on sale of approximately $600m legacy principal and $63m gain on sale of residual interests in three trusts containing approximately $150m of legacy loans; the latter described as noncash, primarily derecognizing net debt over assets. The $162m combined gain is not cash proceeds or underlying borrower collections. No CUSIP/trust mapping, executed purchase agreements, closing statements or actual proceeds recovered.

## Accountability

HPK–GER/HM87/JM76: federal eligibility and institutional cap → borrower choice and authorized loan contract → school certification and actual disbursement → owner/servicer and funding agreement → dated cash flows → valuation and investor representation → settlement or remedy. Origination is not disbursement; gain on a commitment is not borrower cash or funding received. GH83/Î_N: accrued interest receivable and principal separately recorded; lawful capitalized interest unknown. Round 7: preserve July 1 election, September 30 measurement and November 4 disclosure, no retroactive inference. Rights-first: the 170% graduate growth statement does not identify nursing/SLP CIP, federal counterfactual, Parent PLUS/Grad PLUS exception, or actual take-up caused by the new caps. No asserted accounting violation, fraud, loss, standing or scienter; disclosures explicitly explain the distinction and are internally reconcilable. Qualitative significance is prospective funding and valuation dependence; assess model controls and subsequent disbursement, cancellations, remeasurement, cash and capital separately.

Next gate: actual cohort-specific school-certified disbursements and cancellation/expiration of commitments, comparable prior-year definition, Note 11 model versions and subsequent backtests, funded loan transfer schedule and exact security/servicing/recourse terms. SEC financial reporting oversight distinct from ED/FSA federal eligibility and state contract/consumer oversight. No personal data or external action.

Coverage: targeted federal docket, agency, issuer, borrower-organization and six-state searches did not establish a new urgent event beyond previously recorded notices; docket coverage incomplete (professional-degree docket URL inaccessible; Havens reproduction last retrieved November 18). FRED Dec 7 5.01%, released Dec 8 15:16 CST unchanged; NY Fed ACM primary numerical vintage unrecovered. No spot revisions.
