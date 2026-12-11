# SLM Corporation — private education warehouse and commitment step-down

Reviewed 2026-12-11; historical recovery, not a December financing event. Parent dd362526a0a8f40192a738d059572d17cb928263. Distinct from the legacy SLM student loan trusts and from the federal portfolio.

## Sources and dates

[SLM Corporation Form 10-Q, accession 0001032033-26-000052](https://www.sec.gov/Archives/edgar/data/1032033/000103203326000052/slm-20260930.htm), Note 8 pp.37–38 and MD&A pp.76–77, Note 16 p.51, Recent Developments. [EDGAR index](https://www.sec.gov/Archives/edgar/data/1032033/000103203326000052/0001032033-26-000052-index.htm): filed October 22, accepted 16:33:54 as displayed, reporting date September 30. [Independent host reproduction](https://www.companiesmarketcap.com/sallie-mae/sec-reports-10q/0001032033-26-000052/) corroborates the wording; not independent loan-level assurance. [October 22 earnings release, Exhibit 99.1 accession 0001032033-26-000051](https://www.sec.gov/Archives/edgar/data/1032033/000103203326000051/slm102226ex991.htm), Third Quarter Financial Results and Strategic Balance Sheet Actions; separate [issuer publication](https://news.salliemae.com/news-releases/news-releases-details/2026/Sallie-Mae-Reports-Third-Quarter-2026-Financial-Results/default.aspx). Exact first availability and source-byte hashes unknown.

## Contract summary versus observed funding

- Facility entered August 31, 2026. Reported maximum $1.5bn through February 28, 2027; $500m March 1 through August 31, 2027, subject to eligibility and borrowing-base conditions. Third-party lender maturity reported August 30, 2027; preserve the separate dates. Executed warehouse agreement and any amendments not recovered (not listed in this 10-Q exhibit index).
- September 30: reported principal drawn $900m, additional capacity $600m. Lender-dependent commercial paper benchmark or daily compounded SOFR plus 110 bp; reported weighted-average rate 4.75%, plus applicable fees separately. Not an intraday spot, federal borrower rate or Treasury effect; no allocation of lender funding mix or current facility utilization inferred.
- Consolidated funding vehicles table, USD thousands: warehouse debt carrying amount 898729, loan assets 972103, restricted cash 48986, other net assets 23909, total 1044998. Drawn principal versus carrying amount difference 1271 thousand; component cause not established from this row. Carrying assets are not independently verified borrowing-base collateral value or liquidation proceeds.
- Conditional scenario only: unchanged September draw against March ceiling implies $400m excess relative to the later ceiling; capacity decreases $1bn. No assertion of actual March paydown obligation, covenant breach, liquidity shortage or current draw. Executed provisions, subsequent draws, sales, repayments, waivers and funding-source allocation are missing.

## GH83 / Î_N / borrower-to-funding boundary

September reported strategic partnership sale $143m including $129m principal and $14m capitalized interest; October 21 reported separate sale to existing strategic partner of $113m principal, $3m capitalized interest and $0.1m accrued interest (sum $116.1m at displayed precision). Note 16 says the latter included some not fully disbursed loans, sale accounting and retained servicing. Neither amount is verified proceeds or traced warehouse repayment; no overlap assumption, no addition to warehouse balance. September sale corroborated by earnings exhibit. Earnings exhibit also reports 119% year-over-year Graduate Loan origination growth; issuer attributes growth to federal reform. No causal estimate, CIP/credential crosswalk, federal origination displacement, refinance volume or borrower payment burden recovered. Capitalization component is a reported classification, not independent proof of lawful authorization.

Reproduction in integer USD millions for capacity, thousands for carrying table, tenths of millions for October sale:
```js
const checks=[1500-900===600,1500-500===1000,900-500===400,
972103+48986+23909===1044998,900000-898729===1271,
129+14===143,1130+30+1===1161];
if(!checks.every(Boolean)) throw Error("reconciliation");
```
Seven deterministic assertions passed on source-transcribed inputs.

HPK–GER / HM87–JM76 / rights-first Delta Bingo / Round 7: program eligibility and institutional limits -> application and private contract -> dated disbursements -> ownership/warehouse eligibility and advance -> sale/settlement or securitization -> retained servicing and fee/recourse obligations -> actual borrower payments and correction. No CUSIP, underlying loan-level linkage, blanket Basel weight, misstatement, scienter or loss attribution established. SEC issuer disclosure and bank/consumer supervision distinct. Next gate: conformed warehouse agreement, borrowing-base certificates, current balances and counterparty/funding mix, sale schedules and settlement waterfall, actual disbursement by cohort, and March 1 ceiling application. No external action.

## Coverage

README, major answers including corrections, both spot files, evidence tree, recent commits and related records inspected. Targeted searches for Havens, Missouri, Supreme Court, ED/FSA, OIG/GAO, SEC, borrower organizations and all six state AG domains were incomplete; no additional urgent disposition verified. PSLF restart representation and Sweet hearing already recorded; no new auction outcome verified. [FRED](https://fred.stlouisfed.org/series/DGS10) still displays Dec 9 4.92%, updated Dec 10 15:16 CST; next release Dec 11. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately reached, numerical vintage unrecovered. Spot unchanged, no imputation. No independent task changes.
