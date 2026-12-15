# Audit input population and liability gates

Reviewed December 14, 2026. Historical recovery, not a new event. Extends [December 8 collection evidence](2026-12-08-fsa-improper-payment-estimation.md) and [FY26 comparator](2026-12-10-fy26-payment-integrity-comparator.md). No prior figures revised.

## Collection perimeter

[OIRA ICR 202508-1845-007](https://www.reginfo.gov/public/do/PRAViewICR?ref_nbr=202508-1845-007), OMB 1845-0192, approved August 6, 2026, expires August 31, 2029. The separately retrieved instrument pages identify the following planned annual burden, not actual submissions:

| Instrument | Respondents/responses | Hours | Non-hour cost burden |
|---|---:|---:|---:|
| [Private nonprofit, IC 277155](https://www.reginfo.gov/public/do/PRAViewIC?icID=277155&ref_nbr=202508-1845-007) | 1599 | 520 | 0 |
| [Public, IC 277157](https://www.reginfo.gov/public/do/PRAViewIC?icID=277157&ref_nbr=202508-1845-007) | 1750 | 569 | 0 |
| Total | 3349 | 1089 | 0 |

Both pages classify the response as required to obtain or retain benefits, name the same Excel template, and specify 100% electronic reporting. This is administrative metadata, not verified response rates. The aggregate agrees with the independently published [March 16 notice, 91 FR 12593–94](https://www.govinfo.gov/content/pkg/FR-2026-03-16/html/2026-05109.htm). [FSA GENERAL-26-76](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-12-08/auditor-submission-requirements-omb-information-collection-improper-payment-estimation), December 8, separately identifies auditor workbook delivery and institutional annual audit submission; covers fiscal years beginning after June 30, 2024. No separate proprietary-institution instrument is listed in this ICR; no inference of exclusion from the entire estimation plan, statutory audit obligations, or actual participation. Do not divide 3349 by the approximately 5200 eligible schools in the AFR to claim response or sampling coverage: units, audit years, and population definitions have not been matched.

[OIRA document index](https://www.reginfo.gov/public/do/PRAViewDocument?ref_nbr=202508-1845-007) identifies Supporting Statement A uploaded March 10, 2026; burden statement August 21, 2025; comment responses March 10 and July 6, 2026; AICPA comment April 15, 2026. Contents and exact first public availability of attachments unrecovered; no view attributed to any commenter. The actual template bytes were not recovered.

## Separate operative constraints and remedy

[2 CFR 200.517(a)–(b)](https://www.govinfo.gov/content/pkg/CFR-2026-title2-vol01/xhtml/CFR-2026-title2-vol01-part200.html) establishes minimum audit-document retention of three years after report issuance, subject to extension and contested-finding provisions, and authorized oversight access. [34 CFR 668.23(e)–(g)](https://www.law.cornell.edu/cfr/text/34/668.23) separately provides access for Secretary/OIG, determination of institutional or covered third-party-servicer liability after findings and responses, notification and repayment rules. In applicable cases under (g)(1), repayment normally occurs within 45 days of Secretary notification, subject to appeal or extension; (g)(3) provides a distinct 30-day clock following an adverse final decision under subpart H, subject to specified exceptions. No such clock assigned absent a dated case-specific determination. The institution's responsibility for covered servicer liability under (g)(4) persists until payment; not a blanket attribution to all federal servicers or loan securities.

[31 USC 3352(a)(3)(A), (c)–(e)](https://uscode.house.gov/us/usc/t31/s3352/) (displayed through Nov 3, 2026) provides distinct risk-screen alternatives: more than $10m and 1.5% of outlays, or more than $100m. Illustratively FY26 Direct Loan reported improper plus unknown $609.28m / $87040.68m = about 0.70% satisfies the dollar-only comparator notwithstanding a rate below 1.5%; this is not a newly issued risk assessment or a reliable confidence interval. Statutory estimation treatment of missing documentation is not a determination of actual loss or borrower liability. Statute distinguishes corrective action, recovery and outstanding amounts. [Independent OIG FY25 report A26DC0288](https://oig.ed.gov/reports/inspection-evaluation/us-department-educations-compliance-payment-integrity-information), August 4, 2026, identified reduced-scale oversight; [Recommendation 2.1](https://www.oversight.gov/reports/us-department-educations-compliance-payment-integrity-information-reporting-requirements-1) remains listed open; exact register vintage unknown. Collection approval alone does not cure sampling defects or demonstrate recovery.

Reproduction (JS; seven assertions executed):
```js
const checks=[1599+1750===3349,520+569===1089,
Math.round(520*60/1599*100)===1951,
Math.round(569*60/1750*100)===1951,
Math.round(1089*60/3349*100)===1951,
60928>10000,60928/8704068<0.015];
if(!checks.every(Boolean))throw Error("fixture");
```
Burden averages 19.51 minutes per response in both strata to two decimals; no measured effort. Fiscal figures in integer units of $10,000.

HPK–GER / HM87 / JM76 / rights-first Delta Bingo / Round 7: preserve audit-year population, sample and inclusion probabilities, actual workbook delivery and acceptance, agency authority and separate determination, appeal, remittance and borrower correction. No inference to GH83/Î_N, asset owner, CUSIP, recourse, scienter, borrower burden or realized loss without matched records. Preserve lawful claims, market claims and operational payments separately. Next gate: approved instrument bytes, supporting statement, comment responses, actual response counts by institution class, sample weights, final determinations and completed remedies. ED/FSA CFO and OIG responsibilities distinct from OIRA approval.

Coverage: README, review protocol/corrections, both spot files, evidence listing (187 entries), recent commits and related prior evidence inspected. Targeted court, FSA, SEC, OIG, DOJ, advocacy and six-state AG searches did not establish additional urgent change; no exhaustive court or legislative coverage, no full Supreme Court order PDF inspection in this run. [H.15](https://www.federalreserve.gov/releases/h15/) December 14 release and [FRED](https://fred.stlouisfed.org/series/DGS10) confirm Dec 11 4.88%, FRED update Dec 14 15:16 CST; [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately checked, numerical release unrecovered. No spot changes, no other task changes, no external action. No source-byte hashes.
