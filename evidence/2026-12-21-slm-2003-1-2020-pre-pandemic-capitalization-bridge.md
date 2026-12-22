# SLM 2003-1 — 2020 pre-pandemic baseline and capitalization perimeter

Reviewed December 21, 2026; historical recovery, not a new issuer event. Base 18ed9d04592c91cb4425e5db9a282fb4d09c5b7d. Extends [October 2020 maturity and disaster-forbearance reconciliation](2026-12-21-slm-2003-1-2020-maturity-and-disaster-forbearance-vintage.md) with earlier observations and a contemporaneous other-trust policy comparator. Directory (342 entries) and exact search for April capitalization amount found no separate matching record; indexing not exhaustive.

## Sources and dates
- [March 4, 2020 8-K](https://www.sec.gov/Archives/edgar/data/1321778/000114036120004773/form8k.htm), Item 8.01; [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000114036120004773/ex99_1.htm), A-1, A-2, A-6, A-7; accession 0001140361-20-004773. January 31 cutoff, March 4 report and preliminary memorandum furnished by Navient Solutions LLC as administrator for Class A-5C remarketing. [Independent distribution of 8-K](https://getfilings.com/sec-filings/200304/SLM-Student-Loan-Trust-2003-1_8-K/) confirms report and cutoff; exhibit mirror inaccessible. 
- [June 3, 2020 8-K](https://www.sec.gov/Archives/edgar/data/1321778/000114036120012955/form8k.htm) and [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000114036120012955/ex99_1.htm), same locators, accession 0001140361-20-012955; April 30 cutoff, June 3 report/furnishing. [Independent reproduction](https://getfilings.com/sec-filings/200603/SLM-Student-Loan-Trust-2003-1_8-K/ex99_1.htm) corroborates April figures and footnote, not an independent audit. Exact EDGAR acceptance clocks, first availability, final memorandum delivery and original source bytes not recovered for either filing. CUSIP 78442GFM3 per [Fitch](https://www.fitchratings.com/entity/slm-student-loan-trust-2003-1-80430409) and prior record; no trade or position inferred.
- [FSA April 3, 2020 guidance](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2020-04-03/updated-guidance-interruptions-study-related-coronavirus-covid-19), sections on federal and nonfederal holders: the automatic statutory payment pause and zero interest applied to ED-held loans; other FFEL holders could voluntarily offer the benefits. [September 22, 2020 FSA data announcement](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2020-09-22/federal-student-aid-posts-new-reports-fsa-data-center) confirms the ED-held perimeter, not trust performance.
- Distinct trust comparator: [SLM 2005-5 October 14, 2020 8-K](https://www.sec.gov/Archives/edgar/data/1330979/000114036120022965/brhc10015930_8k.htm) and [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1330979/000114036120022965/brhc10015930_ex99-1.htm), accession 0001140361-20-022965, free-writing prospectus pp. 38–39, COVID forbearance risk factor. Describes Navient's requested three-month maximum relief through June 30 and shorter program from July 1, with interest accruing but not capitalized during program forbearance. The other trust's disclosure is not the executed 2003-1 servicing agreement or proof of borrower-specific terms; exact acceptance and first availability unknown.

## Stock reconciliation (USD unless segment count)
| Printed or derived metric | Jan 31 | Apr 30 |
|---|---:|---:|
| Printed aggregate pool | 437500626 | 427552737 |
| Printed interest designated for capitalization, already included above | 2111971 | 5193094 |
| Derived balance excluding designated interest | 435388655 | 422359643 |
| Printed forbearance balance | 46251039 | 100139967 |
| Printed forbearance segments | 1133 | 2742 |
| Disaster-program balance (subset of forbearance) | null | 66708057 |
| Disaster-program segments | null | 1898 |
| Derived non-designated-disaster forbearance balance | null | 33431910 |

Jan lacks separate program row (pre-March 13 national emergency); retain null, not an observed zero. April forbearance rises by $53,888,928 despite pool declining $9,947,889. April's subset represents 15.6023% of pool and 66.6148% of forbearance. Its arithmetic complement is $33,431,910 / 844 segments, $12,819,129 below January's entire forbearance stock. This is not a matched transition or count of borrowers leaving relief. Designated capitalization stock rises $3,081,123 (+145.9%), from 0.483% to 1.215% of pool. Subtracting the designation from the printed pool gives a $13,029,012 decline, not actual principal collections. Six payment-status dollar rows sum exactly to headline in both vintages; this is a negative control for stale-total error, not corroboration of underlying account accuracy. Later July/October repeated disaster subset remains a separate already documented concern, not additive exposure.

## Reproduce
```js
const j={p:437500626,c:2111971,f:46251039,n:1133,rows:[14293683,46251039,10711174,8522113,12195038,345527579]},a={p:427552737,c:5193094,f:100139967,n:2742,d:66708057,dn:1898,rows:[16326209,100139967,8750806,6494489,10377452,285463814]};
const sum=x=>x.reduce((s,v)=>s+v,0);
const checks=[sum(j.rows)===j.p,sum(a.rows)===a.p,a.p-j.p===-9947889,a.c-j.c===3081123,(a.p-a.c)-(j.p-j.c)===-13029012,a.f-j.f===53888928,a.f-a.d===33431910,a.n-a.dn===844,a.f-a.d-j.f===-12819129,Math.round(a.d/a.p*100)===16,Math.round(a.d/a.f*1000)===666];
if(!checks.every(Boolean))throw Error("reconciliation");
```
Eleven checks executed successfully in this review. No original-byte hash recovered.

## Rights and materiality
GH83/Î_N: increase in aggregate designation is not evidence of capitalization within the disaster subset. Other status composition, preexisting interest, payoff, timing and reporting perimeter may explain the difference. The contemporaneous comparator supplies a specific noncapitalization representation to test against actual dated program authorizations, interest accrual and capitalization journals, exits and reversals. Trace FFEL borrower entitlement and dated request -> authorized servicer decision -> actual trust asset/eligible lender trustee, guarantee and federal reinsurance -> A-5C preliminary/final representation -> beneficiary and liability bearer -> actual cash and correction. Distinguish lawful contingent claims, market claims and payments; HM87/JM76 incentives, theta uncertainty, gamma steering and operative legal constraints remain separate; HPK–GER nonmonetization and Round 7 ATM/no backdating preserved. No inferred injury, fraud, legal breach, scienter, purchase/sale, standing, reliance or loss causation. Proposed evidence review by SEC structured finance and ED FFEL oversight, with trust recourse under actual executed contracts; no external action.

## Coverage
Fresh targeted searches across court/DOJ, FSA, SEC, OIG/GAO, borrower advocacy and six-state institutional lanes produced no verified further urgent event; complete dockets and state records not recovered. [Havens government opinion index](https://www.govinfo.gov/app/details/USCOURTS-dcd-1_26-cv-00816/context) still exposes November 18 ruling, not complete subsequent docket. OIG December 15 [report metadata](https://www.oversight.gov/reports/other/fy2026-performance-results-report) found, report body inaccessible. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) Dec 18 4.98%, updated Dec 21 3:17 PM CST, unchanged. [NY Fed ACM landing page](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) checked separately; daily workbook inaccessible, secondary estimate not substituted. No spot, application or independent task changes.
