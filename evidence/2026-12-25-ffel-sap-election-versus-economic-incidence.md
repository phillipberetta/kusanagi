# FFEL SAP election versus economic incidence — 2012 issuer and federal reporting

Reviewed 2026-12-25. Historical recovery, not a December 2026 event. Supplements [SLM 2003-1 election vintages](2026-12-25-slm-2003-1-2012-sap-election-vintages.md), [reporting code transition](2026-12-25-ffel-sap-code-transition-and-clearance-gates.md), and [clearance and burden record](2026-12-25-ffel-libor-emergency-clearance-burden-and-exception-forms.md) at d58aa646c3c3141278536a6cb0d741ecfb5d5675. No prior values overwritten.

## Issuer perimeter: historical SLM Corporation, CIK 1032033

| Report/measurement vintage | Amount (USD billions) | Meaning |
|---|---:|---|
| FY 2011 10-K, Dec 31 2011 | 130 | balance identified for intended election |
| Q2 2012 10-Q, election effective Apr 1 2012 | 128 | issuer-reported CP-indexed loans covered by election |
| Q2 2012 10-Q, quarter ended Jun 30 2012 | 84.2 | issuer-reported loans affected in that quarter under low rates |
| FY 2012 10-K, Dec 31 2012 | 125.6 | total FFELP portfolio at year end, not election denominator |

- [2011 Form 10-K accession 0001193125-12-081658](https://www.sec.gov/Archives/edgar/data/1032033/000119312512081658/d255703d10k.htm), Item 7, FFELP Loans net interest margin, printed p.53: intended election and expected alignment with funding costs.
- [Q2 2012 Form 10-Q accession 0001193125-12-333514](https://www.sec.gov/Archives/edgar/data/1032033/000119312512333514/d359027d10q.htm), Item 2, FFELP margin discussion immediately before Floor Income heading: reported election on $128bn, low-rate affected subset $84.2bn, no material effect on quarterly results in issuer's assessment. [Independent archive rendering](https://financialfilings.com/filings/slm-corp/interim-quarterly-report/2012/26412911/) corroborates text, not independent observation. Distinguish quarter-end, effective date, filing and first availability; exact acceptance times not recovered because filing index endpoints inaccessible.
- [2012 Form 10-K accession 0001193125-13-076990](https://www.sec.gov/Archives/edgar/data/1032033/000119312513076990/d440039d10k.htm), Item 7, FFELP margin immediately before Floor Income heading: repeats election and issuer assessment of no material effect for full year. [2013 Form 10-K accession 0001193125-14-058942](https://www.sec.gov/Archives/edgar/data/1032033/000119312514058942/d638950d10k.htm) repeats 2012 assessment, not a second election.
- Derived arithmetic: 84.2/128 = 65.8% (3 significant figures); difference 43.8bn. These are comparisons of rounded issuer-reported amounts, not a loan-level matched roll-forward. 130 minus 128 = 2bn is an unbridged difference between intention and reported election; no failed waiver, disposition, or loss inferred. Do not treat 43.8bn as excluded from election or as current exposure.

## Federal accounting perimeter (USD millions, FY 2012)

| Modification | Signed change in estimated subsidy cost |
|---|---:|
| Special Direct Consolidation Loan initiative | +352 |
| LIBOR SAP initiative | -199 |
| Net | +153 |

[ED FY2012 Agency Financial Report, November 2012, printed p.60](https://files.eric.ed.gov/fulltext/ED607146.pdf#page=68), Notes to Principal Financial Statements, loan modifications; [FSA FY2013 Annual Report, printed p.102](https://www.ed.gov/media/document/fsa-reportpdf-95237.pdf#page=114), Notes, repeats figures and states no FY2013 modifications. Both refer to FFEL cohorts 2010 and earlier. Separate reporting vintages corroborate the same accounting estimate, not independent cash measurements. PDF text recovered from both; page image retrieval failed for both. Original byte hashes, exact publication day and first availability unknown. ED reports separate $35m modification gain appropriation and $29m negative modification adjustment transfer loss; do not sum these into the subsidy bridge without reconciling accounting entries and discount conventions. No actual holder-specific remittance or Treasury financing effect established.

The aggregate federal downward subsidy modification does not contradict the issuer's assessment of immaterial earnings impact: distinct reporting entities, time horizons, discounting, floor/recapture economics and funding offsets are possible explanations. The government's projected liability change is not a realized transfer to or from SLM, and is not an amount attributable to Trust 2003-1. Nor is the $128bn an individual security's balance. Preserve A-5C 78442GFM3 as separate note-side perimeter.

## Deterministic fixtures

```js
const checks=[352-199===153,1280-842===438,Math.round(842/1280*1000)===658,130-128===2,44.3+81.3===125.6,Math.round((48.1+84.7)*10)===1328];
if(!checks.every(Boolean)) throw Error("fixture");
console.log(checks.length);
```

Six assertions passed in checkpoint. HPK–GER, HM87 pp.312–313 / JM76 Figs.2/4: separate public subsidy valuation, holder earnings, actual costs and flows. GH83 / Î_N: no borrower capitalization inferred. Round 7: election intent, execution and reporting, rate-dependent economic incidence, later estimates and actual remittance are distinct; no backdating. Required records: actual beneficial holder waiver, receipt, exceptions, LID-level LaRS, cohort subsidy model/cash-flow vectors and discount rates, actual payments/recaptures, trust waterfall and note funding terms. Competence ED/FSA lender accounting and federal credit reporting; SEC issuer/trust disclosures separately. No finding of misconduct, standing, scienter, purchase/sale, reliance, loss causation or borrower harm.

## Current checkpoint coverage

README, major answers and correction ledger, evidence inventory, relevant prior SAP record, recent commits and spot JSON/HTML reviewed. Targeted searches of court dockets including Havens (ECF 36 Nov 18) and professional degree (indexed ECF 71 Dec 23), Supreme Court, DOJ, ED/FSA, OIG/GAO, issuers, six named states and advocacy sites did not establish a newer operative event; coverage partial, not full docket or EDGAR validation. [ED Sep 29](https://www.ed.gov/about/news/press-release/us-department-of-education-extends-enrollment-period-student-loan-interest-rate-reduction), [CRI](https://cri.studentaid.gov/content/autodebit), and [indexed Aidvantage production FAQ](https://aidvantage.studentaid.gov/federal-loan-repayment-center) checked: cutoff Dec 31 23:59 ET, end June 30 2028, active repayment and retention gates; Aidvantage indexed 15 business days typical processing. No extension or delayed-processing cure verified; complete rendered FAQ not recovered. No individual account access or election. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) remains Dec 22 5.02%, published Dec 23 15:16 CST, next release Dec 28; [Treasury separate release](https://m.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve) Dec 24 5.04%, published Dec 24 19:48 UTC; [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) page and workbook separately tried, numerical release unrecovered; null retained. No fresh market inputs, no spot or application changes, no task changes.
