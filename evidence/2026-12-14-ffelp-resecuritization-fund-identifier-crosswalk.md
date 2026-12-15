# FFELP resecuritization — fund holdings and security identifier crosswalk

Reviewed December 14, 2026. Historical recovery, not a December issuance, change of owner, default or cash event. Base b27acf67f1ff359e423a9869130bcb701696a8ba. No prior records overwritten. This extends the security/beneficiary leg of the existing trust research without asserting that any of the underlying collateral is SLM 2003-1.

## Source and date controls

- [Dodge & Cox Balanced Fund Form N-PORT XML](https://www.sec.gov/Archives/edgar/data/29440/000119312526373260/primary_doc.xml), accession 0001193125-26-373260, series S000011204, report date June 30, 2026; genInfo, fundInfo, and invstOrSec elements keyed by the three CUSIPs below. [SEC directory](https://www.sec.gov/Archives/edgar/data/29440/000119312526373260/) displays August 28, 2026 12:21:35 for filing files; exact acceptance and first public availability not independently recovered.
- [Dodge & Cox Form N-CSRS](https://www.sec.gov/Archives/edgar/data/29440/000002944026000005/8df07b5f1c23edd.htm), accession 0000029440-26-000005, Item 7(a), Balanced Fund, Portfolio of Investments (unaudited), student-loan debt securities, report date June 30, 2026. [EDGAR index](https://www.sec.gov/Archives/edgar/data/29440/000002944026000005/0000029440-26-000005-index.htm) reports acceptance August 31 19:28:26 and filing/effectiveness September 1, 2026; displayed time as recorded, exact first availability unknown. Different disclosure forms from same reporting entity, not independent beneficial-owner confirmations. XML values and HTML rows separately inspected through public indexed representations; original bytes/hashes not recovered.

## Source values (USD; no rounding of XML inputs)

| N-PORT CUSIP | N-CSRS class label (matched by amount, coupon and maturity) | XML par | XML value | N-CSRS par | N-CSRS value | XML annualized coupon % |
|---|---|---:|---:|---:|---:|---:|
| 79545WAD7 | 2026-1A 74A5 | 38,697,745.89 | 36,954,373.74 | 38,697,746 | 36,954,374 | 4.04029 |
| 79546QAB3 | 2026-2A 58A5 | 19,993,000.00 | 19,517,516.48 | 19,993,000 | 19,517,516 | 4.06029 |
| 79546QAD9 | 2026-2A 676A | 7,882,093.00 | 7,648,640.38 | 7,882,093 | 7,648,640 | 4.05029 |

All XML rows identify Sallie Mae Resecuritization FFELP Student Loan Trust, USD par, long position, ABS-O, CORP, fair-value level 2, floating coupon, no reported default, interest arrears or payment-in-kind. These are filer representations, not independent confirmation of trust performance. N-CSRS benchmark is US 90-day average SOFR, spreads 37.1, 39.1, 38.1 bp respectively; printed maturities April 26, 2076 for first and July 28, 2076 for latter two. N-PORT and N-CSRS maturities match. No executable pricing or actual settlement time inferred. LEI is N/A in XML.

Inferred aggregate par $66,572,838.89; value $64,120,530.60; difference $2,452,308.29 (par minus reported fair value, **not** realized loss, shortfall or borrower damage). XML fund net assets $14,748,917,539.53; selected holdings represent 0.4347473666% thereof, matching sum of reported row percentages. Whole-dollar N-CSRS values sum to $64,120,530, one dollar below rounding the XML aggregate; all individual rows reconcile by ordinary nearest-dollar rounding. This is a negative control, not a correction demand. Do not count the two disclosure forms twice. Do not add par to fair value or add collateral principal to resecuritized note exposure.

## Deterministic reproduction (integer cents)
```js
const rows=[[3869774589,3695437374,38697746,36954374],[1999300000,1951751648,19993000,19517516],[788209300,764864038,7882093,7648640]];
const sum=i=>rows.reduce((s,r)=>s+r[i],0);
const checks=rows.flatMap(r=>[Math.round(r[0]/100)===r[2],Math.round(r[1]/100)===r[3]]);
checks.push(sum(0)===6657283889,sum(1)===6412053060,sum(0)-sum(1)===245230829,sum(3)-Math.round(sum(1)/100)===-1,Math.abs(sum(1)/1474891753953*100-(0.2505565147+0.1323318571+0.0518589948))<1e-9);
if(!checks.every(Boolean))throw Error("reconciliation");
```
Eleven assertions on transcribed fixture; not independent audit of asset values.

## Accountability and limits

HPK–GER, HM87 pp.312–313/JM76 Figs.2/4: holder's portfolio disclosure supplies the security and valuation layer, not the originating entitlement, assignment, guarantor authorization or servicing performance. GH83/Î_N: no imputed capitalized interest. Rights-first Delta Bingo and Round 7: measurement June 30 is distinct from August/September filing and December discovery. No backdated knowledge or strike authorization. Market claims, lawful contingent borrower claims and operational cash remain separate. Preserve unknown theta branches, gamma allocations and operative legal constraints.

Missing: underlying indentures/placement memorandum, trustee collateral schedule and parent security CUSIPs, transfer and settlement records, guarantees/recourse, dated servicing and collection authorization, holdings at September 30 (targeted search recovered fund header only), actual principal paydowns, coupon receipts, purchase price, and downstream remedies. No current holding assertion, no SLM 2003-1 linkage, no blanket risk weight. SEC fund disclosure and issuer contract review distinct from ED/FSA guarantor oversight. No inference of purchase/sale date, standing, scienter, reliance, loss causation, fraud or good faith. No outside action.

Coverage: README, major-answers protocol and correction ledger, evidence directory, relevant VFA/SLM prior evidence, both spot files and twelve recent commits inspected. Targeted public searches of court, ED, SEC, grouped six-state institutional and advocacy/oversight records found no additional time-critical event verified; direct circuit/DOJ, full dockets and individual state/issuer coverage incomplete. Supreme Court order index lists Dec 14; Havens Nov 18 order recovered again; secondary docket report lists Nov 20 response, no new merits order established. [FRED latest graph](https://fred.stlouisfed.org/graph/?graph_id=321664) confirms Dec 11 DGS10 4.88%, update Dec 14 15:16 CST, next release Dec 15; older indexed series page retained Dec 10 vintage, not a correction. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately inspected; no numerical workbook vintage or release recovered. Spot unchanged, independent tasks unchanged.
