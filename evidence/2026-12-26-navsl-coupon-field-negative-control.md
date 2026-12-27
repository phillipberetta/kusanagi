# NAVSL 2026-A — coupon-field negative control and Class A reported fixing

Reviewed December 26, 2026 (US Central); parent b4128af85809e2881e01a1477cfdf603977e14ef. Supplements [A/B crosswalk](2026-12-12-navsl-2026a-security-identifier-crosswalk.md) and [C/D candidate coupon record](2026-12-26-navsl-2026a-cd-holder-coupon-display.md). Historical measurement/recent filing recovery, not a new rate reset or trade.

## Source rows

Indexed SEC original XML, locator invstOrSec/cusip 63943QAA8, ISIN US63943QAA85. Three reports identify couponKind Floating, annualizedRt 4.70000000, maturity 2063-08-15, no reported default, interest arrears or payment in kind. The first accession is newly recovered; the others are new field transcriptions from already known reports, not new holdings discoveries.

| CIK/accession | Principal amount USD | valUSD | annualizedRt % |
|---|---:|---:|---:|
| [1501825 / 0001410368-26-137124](https://www.sec.gov/Archives/edgar/data/1501825/000141036826137124/primary_doc.xml) | 530000 | 530709.56 | 4.70000000 |
| [1097519 / 0001410368-26-121955](https://www.sec.gov/Archives/edgar/data/1097519/000141036826121955/primary_doc.xml) | 3956000 | 3964421.14 | 4.70000000 |
| [12601 / 0001410368-26-125157](https://www.sec.gov/Archives/edgar/data/12601/000141036826125157/primary_doc.xml) | 400000 | 400553.16 | 4.70000000 |

[SEC CIK directory](https://www.sec.gov/Archives/edgar/data/1501825) lists first accession directory last modified 2026-12-23 14:10:41 (timezone not shown). This is directory metadata, not verified filing acceptance, first availability or measurement date. Full XML and index unavailable in direct open; all three exact period ends, report identity/vintage, amendments, source bytes and actual fixing dates remain unknown. Do not sum holdings; potential overlap and different measurement dates.

[Navient closing announcement](https://news.navient.com/news-releases/news-release-details/navient-completes-6125-million-securitization-backed-private), September 18 pricing table, Class A margin 105 bp, C 180 bp, D 235 bp. Conditional arithmetic only: if the reported A annualized rate is a contemporaneous contractual fixing with no other adjustment, its implied benchmark is 365 bp and hypothetical same-fixing C/D rates are 545/600 bp. No C/D reset, balance, accrual or remittance inferred; retain prior 0.000% displays verbatim.

## Negative control

[Diamond Hill October 31 unaudited Schedule of Investments](https://documents.diamond-hill.com/assets/pdfs/Holdings-Short-Duration-Income-Fund.pdf), printed p.10 (screenshot checked): candidate D 63943QAD2 0.000%, but unrelated U.S. Bank credit-linked note 90355PBB1 displays 10.138%. Two separate original indexed SEC reports for the latter identifier classify it Floating: [CIK 2000645 accession 0002000645-26-000016](https://www.sec.gov/Archives/edgar/data/2000645/000200064526000016/primary_doc.xml), annualizedRt 9.89589960; [CIK 1992148 accession 0001104659-26-131971](https://www.sec.gov/Archives/edgar/data/1992148/000110465926131971/primary_doc.xml), annualizedRt 9.9. Both report same ISIN US90355PBB13 and maturity 2033-09-25. Report dates and exact fixing dates not recovered. These rates are not direct like-date comparators. This is a control against the blanket hypothesis that all securities reported floating elsewhere necessarily display zero in Diamond Hill's coupon column; it does not exclude a security-specific or vendor convention. The p.13 FNMA 31364JZN6 also shows 0.000%; no assumption about its contractual rate. Page 13 expressly describes holdings as unaudited and directs readers to annual/semiannual reports for certified holdings. Do not treat website schedule as a Form N-PORT or certified report. Original publication, first availability, source hashes and field dictionary unrecovered.

## Reproduction
Nine deterministic checks executed (integer cents and basis points except positive display check).
```js
const checks=[470-105===365,365+180===545,365+235===600,
53070956-53000000===70956,396442114-395600000===842114,
40055316-40000000===55316,10138>0,9895.8996>0,9900>0];
if(!checks.every(Boolean))throw Error("fixture");
```

HPK–GER/HM87/JM76: loan-side AUP field agreement is distinct from note-side contract, rate fixing, portfolio display, actual holder cash distribution and borrower cash. GH83/Î_N remains unknown; preserve rights-first Delta Bingo, Round 7 ATM and no backdating. No change to provisional C/D mapping or principal-weighted coverage, no additive holdings, no fraud or harm finding. Next gate: dated original note reset and distribution records, fund's same-period regulatory report and data-field dictionary, exact C/D class-ID crosswalk. SEC fund reporting/ABS disclosure competence, not ED borrower entitlement.

## Standing coverage

README, major answers including corrections, evidence listing (453 files), spot JSON/HTML and eight recent commits checked. Targeted Supreme Court 26A734, Havens/Missouri, professional-degree, DOJ, FSA, OIG/GAO, SEC, advocacy and six-state institutional searches; no exhaustive docket or registry access and no new merits disposition verified. [Aidvantage production repayment center](https://aidvantage.studentaid.gov/federal-loan-repayment-center), [ED Sept 29 extension](https://www.ed.gov/about/news/press-release/us-department-of-education-extends-enrollment-period-student-loan-interest-rate-reduction), [FSA FAQ](https://studentaid.gov/articles/faqs-idr-plan/) retain Dec 31 23:59 ET cutoff, processed-plan prerequisite and June 30 2028 duration; no new cure or extension verified. Actual account transitions, receipt and rates unknown. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) Dec 22 5.02%, displayed Dec 23 15:16 CST, next release Dec 28; [Treasury](https://home.treasury.gov/) Dec 24 5.04%, separate daily series. [NY Fed landing](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) opened separately; [daily workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) inaccessible. Secondary [Flash Finance](https://flashfinanceusa.com/data/treasury/treasury-term-premium/) and [MacroDataHub](https://macrodatahub.com/data/us-treasury-term-premium-acm-daily-1337) both display Dec 24 ACM10 0.66%; primary vintage and exact publication unknown; no substitution. No spot changes, full application suite not run (no application code changes), no independent task changes or external actions.
