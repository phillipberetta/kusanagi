# JSM — fund-reported classification versus senior-note contract

Reviewed December 31, 2026; parent 8108f2ee4f84ac98e325eaed57a65e7b04b3cdca. Historical source reconciliation, not a new merger, current quote, loss or disclosure correction. Extends [December 18 successor identity](2026-12-18-navient-successor-identity-aup-governance.md); no second merger counted.

## Original fund record
[EDGAR accession 0000940400-26-039006](https://www.sec.gov/Archives/edgar/data/1559109/000094040026039006/0000940400-26-039006-index.htm), filing detail: filed September 29, 2026, acceptance 13:01:23 as displayed, period July 31, 2026. Search-result metadata suggesting December 30 publication is contradicted by the filing index. Exact first availability unverified. ETFis Series Trust I, series S000059080, Virtus InfraCap U.S. Preferred Stock ETF (PFFA). [Rendered N-PORT](https://www.sec.gov/Archives/edgar/data/1559109/000094040026039006/xslFormNPORT-P_X01/primary_doc.xml), A.2–3, B.1, C.1–4 and C.8, entry for 63938C405; [raw XML](https://www.sec.gov/Archives/edgar/data/1559109/000094040026039006/primary_doc.xml), indexed entry; [NPORT-EX schedule](https://www.sec.gov/Archives/edgar/data/1559109/000094040026039006/232586VIRTUSETF073126.htm), July 31, Financials within Preferred Stocks, Navient Corp. 6.00% row. The schedule and XML share the fund's inputs, not independent valuation.

| Field | Original fund value |
|---|---|
| Issuer / title | NAVIENT CORP / NAVIENT CORP 6% SENIOR NOTES DUE DECEMBER 15, 2043 |
| CUSIP / ISIN / ticker | 63938C405 / US63938C4050 / JSM |
| Balance / units | 619133 / Number of shares (NS) |
| Fair value / NAV percentage | USD 10,822,444.84 / 0.440900207279% |
| Asset category / issuer type | Equity-preferred (EP) / Corporate |
| Level | 1 |
| Schedule value / units | USD 10,822,445 / 619,133 shares |

## Contract and contrary context
[2003 prospectus supplement](https://www.sec.gov/Archives/edgar/data/1032033/000104746903039739/a2124337z424b5.htm), cover, specifies $25 denomination, unsecured senior debt, 6% coupon, December 15, 2043 maturity. [Original note form as later filed](https://www.sec.gov/Archives/edgar/data/1593538/000119312516520544/d164252dex420.htm), face, carries historical CUSIP 78442P304; retain it separately, not as an additional position. [Nasdaq ECA2026-772](https://nasdaqtrader.com/TraderNews.aspx?id=ECA2026-772), October 28 notice, confirms current JSM identifier 63938C405 unchanged at October 29 marketplace effectiveness; common stock NAVI is distinct. [Executed Ninth Supplemental Indenture](https://www.sec.gov/Archives/edgar/data/1593538/000119312526443748/d345634dex41.htm), October 28, recitals and §§2.1–2.2, 3.1, 3.4, assigns obligations to Navient LLC, for holders and trustee, not to Holdings by implication. BNY Mellon trustee's §3.4 limitation separates execution from authentication of issuer recitals. No new guarantee or actual payment inferred. The July predecessor name is correct for that vintage.

[Fund prospectus dated February 27, 2026](https://www.sec.gov/Archives/edgar/data/1559109/000199937126004481/virtus-485bpos_022726.htm), Additional Information Regarding the Principal Investment Strategy of the Virtus InfraCap U.S. Preferred Stock ETF, permits instruments economically similar to preferred stock in its 80% policy. This supplies a plausible explanation for the portfolio grouping, not authority to change the contractual senior-note ranking. Item C.4 separately offers debt and equity-preferred categories. The recorded classification differs from the legal instrument; whether the selected regulatory code was warranted requires applicable reporting instructions and fund classification methodology. The title itself discloses the debt character; no categorical policy violation, fraud, concealment, scienter or material omission inferred.

## Reproduction
```js
const n=619133, cents=1082244484, nav=245462457520;
const checks=[n*1748===cents,Math.round(cents/100)===10822445,
  Math.abs(100*cents/nav-0.440900207279)<1e-12,n*25===15478325,
  316086000356-70623542836===nav];
if(!checks.every(Boolean))throw Error("fixture");
```
Five checks passed. Implied July 31 reported value per unit $17.48; NAV share 0.441%; conditional face amount $15,478,325 if each unit corresponds to the $25 note. Face less fair value is not measured loss or a realized payment. Neither figure is a present-day quote, loan-level borrower burden, Treasury effect, or exposure additional to the same underlying position. Do not infer purchases, fund leverage allocation, custodian position, coupon receipt, or legal ownership beyond the disclosed fund holding.

HPK–GER/HM87/JM76: distinguish reporting category, contractual rank, issuer succession, fund/beneficiary and actual settlement; rights-first Delta Bingo; Round 7 no backdating; GH83/Î_N separate. Next records: authenticated current note identifier history, fund classification instruction and valuation/custody record, post-merger N-PORT full filing/index and actual cash distribution. SEC fund-reporting competence and New York indenture enforcement remain distinct from federal borrower entitlements. No private records or external action.

## Coverage
497 evidence entries enumerated via untruncated tree; README, major-answers/corrections, recent commits and spot files read. Exact annex source executed with V8 compatibility shims, all four calculations and rendered view parity passed; 53 open steps unchanged. Native Node workspace acquisition blocked by DNS, not a native test pass. Spot JSON/HTML embedded parity true. Targeted court, ED/FSA, DOJ/SG, SEC, OIG/GAO, advocacy and six-state searches partial; no later Havens ruling verified. [FSA FAQ](https://studentaid.gov/articles/save/), [ED September 29](https://www.ed.gov/about/news/press-release/us-department-of-education-extends-enrollment-period-student-loan-interest-rate-reduction), production indexed Aidvantage and [Help Topics](https://aidvantage.studentaid.gov/help-center/help-topics) reviewed: cutoff unchanged; service hours corroborate already recorded December 16 holiday schedule. Production repayment-center expanded text unavailable; no cure verified. [FRED](https://fred.stlouisfed.org/series/DGS10) retains December 29 observation 5.07%, December 30 15:16 CST release; next release December 31 not yet recovered. Treasury direct table and [ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) workbook numerical acquisition incomplete, no substitute. No changes to spot, annex or independent watches. No original-byte fingerprints recovered.
