# SoFi Digital Assets: Nebraska historical money-transmitter licensing provenance

Reviewed December 25, 2026. Historical recovery, not a new licensing event. Supplements [December 7 pre-exit entity authority](2026-12-07-sofi-pre-exit-entity-authority.md). Parent 30772eabe5e2e75bc78fd91a588de196230a5ac3. The exact March 2021 application Exhibit 12 remains unrecovered; this record narrows one state/entity/authority branch rather than reconstructing that exhibit.

## Dated original regulator evidence

| State record | Date or period end | Source observation |
|---|---|---|
| Nebraska Department of Banking and Finance, Financial Institutions Division, July 2019 Monthly Activity Report, PDF p.10, NE Money Transmitter License | 2019-07-31 | Approved — Sofi Digital Assets, LLC |
| NDBF 2022 Annual Report, PDF p.50, printed p.49, Money Transmitter Licensees | 2022-06-30 | Sofi Digital Assets, LLC listed |
| NDBF 2024 Annual Report, printed p.50, Money Transmitter Licensees (continued) | 2024-06-30 | Sofi Digital Assets, LLC listed in extracted table |

Original sources: [July 2019 monthly activity](https://ndbf.nebraska.gov/sites/default/files/reports/07%2019%20JULY%20FI%20Monthly%20Activity.pdf#page=10); [FY2022 report](https://ndbf.nebraska.gov/sites/default/files/reports/2022%20Annual%20Report.pdf#page=50); [FY2024 report](https://ndbf.nebraska.gov/sites/default/files/reports/2024%20Annual%20Report_1.pdf#page=50). The first two rows were checked against rendered page images and extracted text. The third was recovered from the indexed original report table; page rendering failed. Report publication and first availability dates, license number, actual certificate/effective date, conditions, renewal history and surrender/termination order are unknown. Original entity typography retained above. Approval and subsequent report listings are distinct observations; continuous authority between snapshots is not established.

## Independent issuer cross-check; keep authority, operations and disclosure separate

[SoFi Technologies FY2024 Form 10-K](https://www.sec.gov/Archives/edgar/data/1818874/000181887425000016/sofi-20241231.htm), accession 0001818874-25-000016, Item 1A pp.57 and 63 and accounting policy Safeguarding Asset and Liability, reports that digital-asset trading services ceased in all states by end-January 2024, closure process completed in Q1 2024, state money-transmitter licenses relinquished and MSB license retained. The [EDGAR index](https://www.sec.gov/Archives/edgar/data/1818874/000181887425000016/0001818874-25-000016-index.htm) gives period end 2024-12-31, filing date 2025-02-24 and acceptance 16:09:10 as displayed. Independent issuer disclosure corroborates the legal entity and activity category, not the specific Nebraska approval date or surrender. See also [FY2022 Form 10-K](https://www.sec.gov/Archives/edgar/data/1818874/000181887423000018/sofi-20221231.htm), Item 1A, state licensing discussion, which reports licenses in most states and DC.

June 30, 2024 is 91 calendar days after Q1 ended. The later regulator listing does not establish continued trading, a late surrender, violation of federal conformance conditions, a contradictory disclosure, or an actual account failure. Administrative lag, license retention during runoff, or later surrender are unresolved alternatives. No retroactive attribution of the FY2024 report or FY2024 10-K to earlier knowledge. Do not use modern licensing classifications as proof of 2019 authority.

Deterministic checks (UTC calendar dates; four passed):
```js
const days=(a,b)=>(Date.parse(b)-Date.parse(a))/86400000;
const checks=[
  days("2024-03-31","2024-06-30")===91,
  days("2022-06-30","2024-06-30")===731,
  days("2019-07-31","2022-06-30")>0,
  days("2024-06-30","2025-02-24")>0
];
if(!checks.every(Boolean))throw Error("date arithmetic");
```

## Remaining evidence gates

Nebraska NDBF: dated certificate, renewal/surrender order, applicable historical statutory provisions and any conditions or runoff obligations. Federal Reserve: original Exhibit 12, entity mapping and conformance records. Kansas, Missouri, Arkansas, Iowa and South Carolina: dated license-specific records for this entity remain unrecovered in this check; no negative inference. The historical money-transmitter category does not establish student-loan origination, servicing, collection, securities or custody authority for any affiliate. Trace each separate legal entity, authorization, dated transaction and agreement before attributing a market claim, security/CUSIP, liability or remedy. No balances, payments, enforcement gaps, credit exposures, scienter, loss or fraud findings inferred. HPK–GER, HM87/JM76, GH83/Î_N and Round 7 constraints unchanged. No actual account access or external action.

No source bytes or source hash recovered. No spot input changed; no application code changed. This is a supplemental evidence record, not a replacement or correction of the December 7 record.
