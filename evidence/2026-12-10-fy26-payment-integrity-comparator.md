# FY26 payment integrity — cross-vintage comparator and display controls

Reviewed 2026-12-10. Historical reconciliation of the November report, not a new December event. Extends [FY25 payment-loss bridge](2026-12-10-fy25-direct-loan-payment-loss-bridge.md) and [auditor reporting and sampling](2026-12-08-fsa-improper-payment-estimation.md). No prior figures overwritten.

## Source and dates

- [ED FY26 AFR, Oversight.gov copy](https://www.oversight.gov/sites/default/files/documents/reports/2026-11/fy-2026-agency-financial-report-114872.pdf), title verso dated November 16, 2026; FY26 reporting period; printed pp.147–151 (PDF pages 149–153, one-based), Figures 8–11 and Table 1. Checked page images against text extracts. Payment-integrity section is explicitly unaudited. [ED OIG A26FS0007](https://oig.ed.gov/reports/other/fiscal-year-2026-consolidated-financial-statements-us-department-education), issued November 16, links the same AFR and reports an unmodified opinion on consolidated financial statements, one material weakness and three significant deficiencies; the opinion is not an audit opinion on this unaudited section. Direct ED PDF retrieval failed; first availability and original source fingerprints unknown. FY25 comparator as transcribed in linked prior evidence.
- Independent oversight: [A26DC0288 Recommendation 2.1](https://www.oversight.gov/reports/us-department-educations-compliance-payment-integrity-information-reporting-requirements-1) remains listed open; [OIG FY25 summary](https://oig.ed.gov/reports/inspection-evaluation/us-department-educations-compliance-payment-integrity-information) identifies unreliable confidence intervals due to some nonrandom student-level sampling. FY26 AFR p.147 describes a statistically valid plan using annual compliance audits covering nearly 5,200 eligible schools, with additional consolidation and refund tests. This is management's representation; the FY25 finding does not itself prove FY26 estimates unreliable, and the FY26 report does not establish closure. The December 8 [GENERAL-26-76](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-12-08/auditor-submission-requirements-omb-information-collection-improper-payment-estimation) is later than the AFR date; cannot infer causation of the reported reduction from that announcement.

## Source figures and inferred differences (USD millions)

| Direct Loan measure | FY25 | FY26 | FY26 minus FY25 |
|---|---:|---:|---:|
| Outlays | 90202.94 | 87040.68 | -3162.26 |
| Improper plus unknown | 893.01 | 609.28 | -283.73 |
| Monetary loss | 208.27 | 69.69 | -138.58 |
| Nonmonetary loss | 681.34 | 536.40 | -144.94 |
| Unknown | 3.40 | 3.19 | -0.21 |
| Made directly by ED | 53.09 | 0.02 | -53.07 |
| Made by recipients | 839.92 | 609.26 | -230.66 |
| Monetary loss within agency control | 12.22 | 0.00 | -12.22 |
| Monetary loss outside agency control | 196.05 | 69.69 | -126.36 |

FY26 proper Direct Loan payments 86431.40; statutory-requirement root cause 527.25, failure to access data 78.84, unable to determine 3.19. Source zeros are printed estimates, not zero actual errors or oversight liability. FY26 Pell outlays 39177.75, proper 39039.23, improper plus unknown 138.52; loss categories 13.97 monetary, 119.89 nonmonetary, 4.66 unknown. Figure 11 Pell labels 108.11, 25.76 and 4.66 sum to 138.53, one displayed unit above Table 1, consistent with rounding. Text-only chart extraction may swap the latter two labels: visual bar lengths/colors favor 25.76 as failure-to-access and 4.66 as unable-to-determine. Do not allege a 21.10m inconsistency based on the automatic extraction; source workbook needed for definitive mapping.

Figure 10 prints Direct Loan direct-payer 0.02 (0.01%) and recipient-payer 609.26 (99.99%). Conventional rounding of the displayed dollar amounts gives 0.00% and 100.00%; even using 0.025m numerator and 609.275m denominator gives less than 0.005%. Retain printed percentages. Possible nonzero-display floor with complementary adjustment, not evidence of a cash discrepancy. Dollar sums reconcile exactly. No confirmed erratum or underlying unrounded data.

## Deterministic reproduction

Integers below in units of $10,000. Fourteen assertions executed before commit.
```js
const checks=[8643140+60928===8704068,3903923+13852===3917775,
2+60926===60928,6969+53640+319===60928,1397+11989+466===13852,
52725+7884+319===60928,10811+2576+466-13852===1,
60928-89301===-28373,6969-20827===-13858,53640-68134===-14494,
319-340===-21,Math.round(60928/8704068*10000)===70,
Math.round(6969/8704068*10000)===8,2.5/60927.5*100<0.005];
if(!checks.every(Boolean))throw Error("fixture failure");
```
Estimated total improper/unknown payments per outlay: FY25 99.0001 bp; FY26 69.9995 bp. Monetary-loss estimates per outlay: 23.0890 bp and 8.00660 bp. Displayed changes are descriptive differences in point estimates, not confidence-tested reductions, recoveries, borrower rates, facility spreads or Treasury effects. Nonmonetary includes underpayments and procedural defects; actual underpayment share remains unknown.

## HPK–GER / HM87 / JM76 / rights-first Delta Bingo / Round 7

Separate dated eligibility, notices, authorized school/ED decision, COD and FMS posting, audit sampling, final determination, estimated reporting, actual receivable, and realized cash or student correction. Neither an accounting classification outside agency control nor a recipient-payer label determines legal duty, scienter, recourse or injury. No extrapolation to security or CUSIP, GH83/Î_N, actual collection, loss causation or blanket capital treatment without matched evidence. Preserve lawful claims, market claims, operational payments, unknown branches and contemporaneous authorization separately. Next gate: FY26 S&EMP exact version, second-stage sampling and inclusion probabilities, comparable audit populations, independent validation, source chart workbook, determinations and completed remedies. ED/FSA CFO and OIG distinct competencies. No external action.

## Coverage

README, protocol/corrections, both spot files, evidence directory and recent commit list inspected. Targeted court/Havens/Sweet/Missouri, DOJ, FSA, issuer, OIG/GAO, advocacy and six-state AG searches did not establish additional urgent developments; incomplete docket and state coverage. Sweet Dec 10 hearing outcome and SLM 2006-7 Dec 9 result not recovered. [DGS10](https://fred.stlouisfed.org/series/DGS10) 5.01% observed Dec 8, updated Dec 9 15:16 CST; [Board H.15](https://www.federalreserve.gov/releases/h15/) Dec 9 release confirms, next release Dec 10. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately checked; primary XLS inaccessible. Two secondary displays for Dec 8 disagree by 1 bp: [Flash Finance US](https://flashfinanceusa.com/data/treasury/treasury-term-premium/) 0.61%, checked by that site Dec 10 07:50 ET, and [MacroMicro](https://en.macromicro.me/series/20480/us-10-treasury-term-premium) 0.62%, first availability unrecovered. Neither is substituted for original ACM observation; published date and authoritative numeric vintage remain null. No spot change. No changes to independent tasks.
