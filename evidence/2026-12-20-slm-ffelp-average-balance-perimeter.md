# SLM FFELP exit: average-balance reporting perimeter and time reconciliation

Historical source reconciliation reviewed December 20, 2026 (US Central date). Parent ad8344b5e7fe42fc1aa3afb743fce98e3828c95b. Extends [carrying-value and remedy perimeter](2026-12-20-slm-ffel-exit-carrying-value-and-remedy-perimeter.md); does not repeat the sale finding as new or identify the buyer. No new transaction is alleged.

## Source and date ledger

- [2024 Q2 Form 10-Q/A](https://www.sec.gov/Archives/edgar/data/1032033/000162828024033081/slm-20240630.htm), accession 0001628280-24-033081, [filing index](https://www.sec.gov/Archives/edgar/data/1032033/000162828024033081/0001628280-24-033081-index.htm), filed July 26, 2024, accepted 08:45:46 as displayed; period June 30. Note 3 average-balance table, six-month FFELP row. The explanatory note limits the amendment to typographical errors in private-education-loan extended-grace and hardship/other-forbearance percentages on p.70 and associated prose; original July 24 filing accession 0001628280-24-032836. Do not claim this amendment corrected FFELP averages.
- [2024 Q3 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1032033/000162828024043447/slm-20240930.htm), accession 0001628280-24-043447, filed October 23, 2024, period September 30. Note 3 p.17 (average balances), Note 4 p.18 (HFS), Item 2 Financial Condition / Average Balance Sheets (FFELP row), p.63 average HFI portfolio-composition table and following activity table. [SEC note rendering](https://www.sec.gov/Archives/edgar/data/1032033/000162828024043447/R12.htm) reproduces the nil-display rows; [independent-host filing reproduction](https://companiesmarketcap.com/sallie-mae/sec-reports-10q/0001628280-24-043447/) also reproduces the positive average-assets row. Same issuer data, not independent loan-level audit.
- [Q4/FY 2024 results, Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1032033/000162828025002391/slm01232025ex991.htm), accession 0001628280-25-002391, January 23, 2025 results, measurement December 31, 2024: average balance sheets and p.18 HFI portfolio table. [Independent-host reproduction](https://financialfilings.com/filings/slm-corp/earnings-release/2025/10847846/) corroborates Q4/FY composition. [2024 10-K](https://www.sec.gov/Archives/edgar/data/1032033/000162828025006776/slm-20241231.htm), accession 0001628280-25-006776, filed February 20, 2025, year ended December 31, Note 5 and Item 7 average-balance tables confirm FY amounts.
- [2025 Q3 10-Q](https://www.sec.gov/Archives/edgar/data/1032033/000103203325000033/slm-20250930.htm), accession 0001032033-25-000033, filed October 23, 2025, period September 30, 2025; Item 2 Average Balance Sheets repeats 2024 comparative positive FFELP balances/rates, while Average Loans Held for Investment Balances retains private-only portfolio comparisons for that period. This is later comparative disclosure, not an identified correction or restatement. Exact first public availability and original source-byte hashes remain unknown for all documents.

## Original values and perimeter

USD thousands, rates annual percent as displayed. Em dash preserves the source representation; it is not an estimate of zero average economic exposure.

| Period | FFELP average in Q3 2024 Note 3 / HFI mix | FFELP in consolidated average-assets table | Rate in consolidated table |
|---|---:|---:|---:|
| Q3 2024 | — | 477869 | 7.48 |
| 9M 2024 | — | 502018 | 7.48 |

The same filing gives positive Q3 opening net HFI of 482733 and records a 466168 transfer to HFS at quarter-end. Note 3 and the HFI composition table show private education loans alone at 20497173 (Q3) and 20805777 (9M), each 100% in the latter table. Consolidated average-assets disclosure gives those same private balances plus FFELP. Combined two-loan-category averages, inferred only: 20975042 and 21307795; FFELP shares approximately 2.28% and 2.36%. The earlier six-month reported FFELP average is 514225; Q4 and FY 2024 reports show 149225 and 413338 respectively. Q4/FY HFI portfolio composition itself includes FFELP, notwithstanding the Q3 transfer and Q4 sale. This supports a reporting-perimeter/presentation question rather than a missing consolidated asset amount. The 2025 comparative disclosure repeats the split; no express correction recovered.

Calendar-day weighting reproduces the displayed nine-month and full-year averages to the nearest USD thousand (2024 leap year). It does not authenticate the daily balance series or imply a precise sale day. Period averages cannot be substituted for point-in-time LaRS, net HFI/HFS carrying values, cash sale price or actual interest receipts. An average-assets row at 7.48% is not a borrower coupon or funding spread. Do not add the average amounts to the preceding carrying-value differences or infer loss. The 2024 Q3 simultaneous disclosure is substantial contrary evidence against an inference that the positive amount was concealed from the total mix. A quarter-end classification-based presentation is plausible, but precise average-table policy, source workpapers and rationale for the FY inclusion remain unverified.

## Deterministic controls

```js
const checks=[20497173+477869===20975042,
20805777+502018===21307795,
Math.round((514225*182+477869*92)/274)===502018,
Math.round((502018*274+149225*92)/366)===413338,
22061986+149225===22211211,
21121545+413338===21534883,
Math.round(100*477869/20975042)===2,
Math.round(100*502018/21307795)===2];
if(!checks.every(Boolean))throw Error("reconciliation");
```

Eight assertions passed. The combined averages are arithmetic comparators, not restated GAAP. The underlying legal claim, account-level payment, cash settlement, actual purchaser, retained rights and liabilities remain independently unresolved. Next evidence gate: contemporaneous HFI/HFS averaging policy, daily ledger and exact sale settlement, transfer schedule, remittance and correction records. No specific security/CUSIP or federal portfolio linkage inferred. SEC issuer disclosure and ED/FSA FFEL oversight are distinct.

## Checkpoint coverage

README, major answers and correction ledger, evidence inventory, prior FFELP record, recent commits and spot files inspected. Targeted public searches included Supreme Court, Eighth Circuit December 18 opinions, Havens and Missouri litigation, DOJ/SG, FSA, GAO/OIG, SEC issuer, borrower advocacy and six-state institutional queries; no additional newer urgent operative change established from recovered results. The Havens docket reproduction still ends November 18, 2026; comprehensive live court/state and issuer filing coverage and December 15 OIG report body remain unrecovered. Existing December 18 second cert-extension request in 26A734 is already recorded, not a new grant. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10): December 17 observation 4.99%, December 18 update 15:16 CST, next release December 21; unchanged. [Primary NY Fed ACM](https://www.newyorkfed.org/research/data-indicators/term-premia-tabs) separate check: landing page available, daily workbook [ACMTermPremium.xls](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) inaccessible; primary value and release remain null. No secondary proxy or forward-fill. No spot or application-code changes; full application suite not run. HPK–GER nonmonetization, HM87/JM76, GH83 capitalized-interest accounting without new Î_N interpretation, rights-first Delta Bingo and Round 7 ATM/no-backdating unchanged. No personal data, external enforcement action or independent task changes.
