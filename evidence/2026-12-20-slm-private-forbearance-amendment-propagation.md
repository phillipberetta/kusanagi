# SLM private-education-loan forbearance: amendment and cross-channel propagation

Historical reconciliation reviewed December 20, 2026 (US Central date); parent 3ff797d433ce45a0c511577827d513ed3399a142. Extends the [average-balance record](2026-12-20-slm-ffelp-average-balance-perimeter.md), which already identified the existence and limited scope of the July 2024 amendment. New contribution is the original/corrected cell comparison, arithmetic and the separately furnished earnings-release discrepancy; not a newly occurring issuer correction. Private HFI loan portfolio, not FFELP or SLM 2003-1.

## Source / date ledger
- [Original Form 10-Q](https://www.sec.gov/Archives/edgar/data/1032033/000162828024032836/slm-20240630.htm), accession 0001628280-24-032836, July 24, 2024 filing as identified in the amendment explanatory note; Item 2 pp.70–71, delinquency table and notes 5–6. [Independent-host reproduction](https://companiesmarketcap.com/sallie-mae/sec-reports-10q/0001628280-24-032836/) corroborates original narrative. [Issuer PDF](https://slmcorp.gcs-web.com/static-files/b2bfde6b-3fba-4dd7-bc6e-107b273116f3#page=70) text corroborates original cells; page image retrieval failed.
- [Amended Form 10-Q/A](https://www.sec.gov/Archives/edgar/data/1032033/000162828024033081/slm-20240630.htm), accession 0001628280-24-033081, [SEC index](https://www.sec.gov/Archives/edgar/data/1032033/000162828024033081/0001628280-24-033081-index.htm): filed July 26, 2024, accepted 08:45:46 as displayed, period June 30, 2024. Explanatory note expressly limits correction to two forbearance metrics for both June 30 dates and adjacent MD&A paragraph.
- [July 24 Form 8-K](https://www.sec.gov/Archives/edgar/data/1032033/000162828024032834/slm-20240724.htm), accession 0001628280-24-032834, Item 2.02, and [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1032033/000162828024032834/slm072424ex991.htm), Private Education Loan Portfolio Trends and note 1, reproduce the original hardship trend. [Issuer earnings PDF](https://www.salliemae.com/content/dam/slm/writtencontent/Reports/investors/SLM_Corp_Q2_2024_Earnings_Release.pdf), printed pp.1,3, text agrees; page image retrieval failed. Item 2.02 identifies furnished rather than filed information for Section 18; this does not itself decide other legal predicates. No later replacement exhibit recovered in targeted search. Exact first availability of each document, original bytes/hashes, distribution and investor receipt unknown.

## Source values and reconciliation

Balances in USD thousands, category numerators approximate as disclosed, rates in percent.

| June 30 measurement | 2024 | 2023 |
|---|---:|---:|
| Total in repayment | 14231581 | 14652527 |
| Total in forbearance | 259192 | 183980 |
| Approx extended grace | 115000 | 30000 |
| Approx hardship and other | 145000 | 154000 |
| Extended grace original | 1.0 | 1.0 |
| Extended grace amended | 0.8 | 0.2 |
| Hardship original (also earnings release) | 0.8 | 0.2 |
| Hardship amended | 1.0 | 1.0 |

Both notes specify denominator repayment plus forbearance. Reconstructed denominators 14490773 and 14836507. From rounded numerators, inferred extended grace shares 0.793608% and 0.202204%; hardship 1.000637% and 1.037980%. All reproduce amended one-decimal display. Sum of approximate categories differs from reported total by +808 and +20 thousand, consistent with rounding to millions; do not replace exact totals with rounded component sum.

Original displayed hardship trend +60 bp year over year becomes 0 bp in the amended display. Extended grace trend instead changes from 0 to +60 bp. Sum of displayed category percentages unchanged (1.8% and 1.2%); exact aggregate shares independently round to these values. This is a category attribution error rather than additional total forbearance balance, loan count, yield, interest capitalization, borrower loss or security spread. The rounded-dollar numerator disclosures were already consistent with the corrected shares. The July 26 amendment is contemporaneous contrary evidence against an inference of deliberate concealment. The July 24 earnings release as currently archived still presents the incorrect hardship trend; archive preservation is not evidence of a later republication or absent separate correction. No assertion that the issuer was required to replace the historical archive. Qualitative total-mix issue: hardship deterioration versus extended-grace mix may matter to the assessment of repayment performance and collection risk even when aggregate forbearance is unchanged. Do not infer direction of investor price effect.

## Deterministic controls
```js
const a=14231581+259192,b=14652527+183980;
const v=[115000,145000,30000,154000].map((x,i)=>100*x/(i<2?a:b));
const checks=[a===14490773,b===14836507,
...v.map((x,i)=>Math.round(x*10)===[8,10,2,10][i]),
Math.abs(115000+145000-259192)<=1000,
Math.abs(30000+154000-183980)<=1000,
8-2===6,10-10===0,
Math.round(1000*259192/a)===18,Math.round(1000*183980/b)===12];
if(!checks.every(Boolean))throw Error("reconciliation");
```
Twelve assertions executed and passed. Separate legal rights, borrower-level statuses, actual grant/notice, subsequent payment, financing and liability. No private borrower record, security linkage, scienter, trade, loss causation, standing, or financing effect established. Next gate: contemporaneous disclosure control workpapers, correction distribution (including earnings call materials), category classification and actual remedial performance; SEC issuer reporting and bank supervisory authority distinct. HPK–GER nonmonetization, HM87/JM76, GH83/Î_N (no new interpretation), rights-first Delta Bingo and Round 7 ATM/no-backdating preserved.

## Checkpoint coverage
Main head, README, major-answers correction ledger, evidence inventory, related records, recent commits and spot files inspected. Fresh targeted judicial, FSA, OIG/GAO, SEC, advocacy and six-state institutional searches: no additional urgent operative event established. December 18 Fitch actions, tuition extension request and December 16 FSA holiday notice already documented. Havens docket reproduction last retrieved November 18; actual subsequent docket entries, Maryland hearing disposition and December 18 reply not verified. OIG December 15 report metadata recovered, body not recovered. FRED DGS10 4.99% observed Dec 17, displayed Dec 18 15:16 CST update; next release Dec 21. NY Fed ACM landing page and daily workbook separately attempted; workbook inaccessible, value/date unknown; no proxy. No spot change, no application-code change or full suite run. No independent monitoring changes or external enforcement action.
