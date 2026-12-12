# NAVSL 2026-A — downstream security identifier and classification crosswalk

Reviewed December 12, 2026; parent 5540132bae63db62189243303e2bdbafb0bb37c2. Historical source recovery, not a new issuance or change in ownership. Supplements [capitalized-interest bridge](2026-12-07-navsl-capitalized-interest-bridge.md) and [school-code/payment predicate](2026-12-11-navsl-school-code-payment-predicate.md). Prior AUP findings and transaction arithmetic unchanged.

## Issuance perimeter and recovered identifiers

[Navient September 18, 2026 closing announcement](https://news.navient.com/news-releases/news-release-details/navient-completes-6125-million-securitization-backed-private), pricing table: issuer-reported $612.5m notes, Class A $448m at 30-day average SOFR +105 bp, Class B $82.8m at +145 bp; C/D/E $43.4m/$10m/$28.3m. Actual settlement date, original offering documents, executed retention, and final collateral membership remain unrecovered. [ABS-15G signed September 2, accession 0000929638-26-003414](https://www.sec.gov/Archives/edgar/data/1179550/000092963826003414/navsl2026a_abs15g.htm), Exhibit 99.1 [AUP](https://www.sec.gov/Archives/edgar/data/1179550/000092963826003414/exhibit99-1.htm): July 15 cutoff, August 12 main tape, August 31 report; 86,236 intended loans, 361 sampled. The two prior document-attribute exceptions relate to one sampled loan; no inference of final pool inclusion.

| Class | CUSIP | ISIN | Downstream reported maturity | Issuer initial principal | Initial margin bp |
|---|---|---|---|---:|---:|
| A | 63943QAA8 | US63943QAA85 | 2063-08-15 | 448000000 | 105 |
| B | 63943QAB6 | US63943QAB68 | 2063-08-15 | 82800000 | 145 |
| C/D/E | null | null | null | 43400000 / 10000000 / 28300000 | 180 / 235 / 450 |

Class-to-ID mappings are supported by independently filed N-PORT records below, not recovered issuer note forms. A/B represent 86.7% of initial note principal; this is identifier coverage by issuance amount, not current principal, investor holdings, actual risk retention, loss or exposure to the sampled exception.

## Indexed original SEC portfolio rows (not a complete XML acquisition)

Distinct institutional filings, locator invstOrSec identified by cusip; original XML, form header, exact period end, acceptance, publication/first availability, amendment lineage, and source hashes could not be recovered via direct open or index. The fields below are visible in indexed SEC XML excerpts retrieved December 12. Do not use search-engine relative publication labels as filing dates. Independent filer reports corroborate each identifier and trust title; class label explicit in A1 and B1, maturity visible in A3, B1 and B2. No extrapolation to other tranches.

| Row/source | CUSIP | Displayed title (shortened) | assetCat | issuerCat | Balance (PA, USD) | valUSD |
|---|---|---|---|---|---:|---:|
| A1 [CIK 1070222, accession 0002048251-26-010726](https://www.sec.gov/Archives/edgar/data/1070222/000204825126010726/primary_doc.xml) | 63943QAA8 | NAVSL 2026-A A | ABS-MBS | OTHER | 360000 | 360497.84 |
| A2 [CIK 1097519, accession 0001410368-26-121955](https://www.sec.gov/Archives/edgar/data/1097519/000141036826121955/primary_doc.xml) | 63943QAA8 | Navient Private Education Loan Trust 2026-A | ABS-O | CORP | 3956000 | 3964421.14 |
| A3 [CIK 12601, accession 0001410368-26-125157](https://www.sec.gov/Archives/edgar/data/12601/000141036826125157/primary_doc.xml) | 63943QAA8 | Navient Private Education Loan Trust | ABS-O | CORP | 400000 | 400553.16 |
| B1 [CIK 1221845, accession 0000940400-26-047634](https://www.sec.gov/Archives/edgar/data/1221845/000094040026047634/primary_doc.xml) | 63943QAB6 | NAVSL 2026-A B | ABS-O | CORP | 3095000 | 3098932.82 |
| B2 [CIK 2005563, accession 0001410368-26-122233](https://www.sec.gov/Archives/edgar/data/2005563/000141036826122233/primary_doc.xml) | 63943QAB6 | Navient Private Education Loan Trust 2026-A | ABS-O | CORP | 200000 | 200443.04 |

[SEC Form N-PORT reference version effective December 11, 2023](https://www.sec.gov/about/forms/formn-port.pdf), printed p.12 Items C.1(d/e), C.2(a–d), C.4(a/b), screenshot checked: separately requests security IDs, principal/other balance, USD value and asset/issuer categories. Asset categories distinguish MBS, ABCP and other ABS. The indexed A1 category differs from A2/A3 for the same CUSIP/ISIN; preserve both as reported metadata, not as a conclusion about collateral. Issuer describes private education loan collateral, not mortgages. Treat ABS-O as a candidate normalized category supported by issuer description and other filers, pending original XML, fund-specific conventions, explanatory notes and amendments; no overwriting any raw code. Common data vendors or indexing errors may affect independence. No finding of misfiling, misconduct or required correction. No sum of these rows, given unknown measurement dates and potential fund/position overlap. Neither marks nor balances are trade executions, final ownership or cash remittances.

## Reproduction

Seven deterministic checks passed (identifier checksums test syntax, not legal identity).
```js
function cusip(s){let n=0;for(let i=0;i<8;i++){
 let x=parseInt(s[i],36)*(i%2?2:1);n+=Math.floor(x/10)+x%10;}
 return (10-n%10)%10===+s[8]}
function isin(s){const d=[...s].map(c=>parseInt(c,36)).join("");
 return [...d].reverse().reduce((sum,c,i)=>{const n=+c*(i%2?2:1);
 return sum+Math.floor(n/10)+n%10},0)%10===0}
if(![cusip("63943QAA8"),cusip("63943QAB6"),isin("US63943QAA85"),
 isin("US63943QAB68"),4480+828+434+100+283===6125,
 4480+828===5308,Math.round(1000*5308/6125)===867].every(Boolean))
 throw Error("check");
```

HPK–GER/HM87/JM76: AUP agreement is upstream of final collateral, executed recourse and market representation; a portfolio classification is downstream, not evidence of a particular borrower obligation or entitlement. GH83/Î_N remains unknown at account level; no duplicate capitalization. θ uncertainty on loan-to-note linkage and γ allocation remains; rights-first Delta Bingo and Round 7 prohibit backdating and substitution of valuation marks for actual execution. Next gate: original N-PORT XML and amendments with period and acceptance dates, issuer note forms and C/E/D IDs, final collateral crosswalk, original loan/servicing authority, corrected representations and actual remedy. SEC investment-management reporting and ABS disclosure competence are distinct from borrower contract and consumer remedies. No allegation or external action.

Coverage: README, major-answers correction ledger, checkpoint protocol, spot files, evidence inventory, eight recent main commits, targeted prior AUP and maturity correction records inspected. Targeted Havens/Missouri, Supreme Court/DOJ, FSA, SEC, OIG/GAO, advocacy and separate six-state AG-domain searches did not verify an additional urgent event; no exhaustive docket or institutional registry review. Existing South Carolina Dec 31 deadline is already recorded. December 11 A-6C outcome not verified. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) direct: Dec 10 4.93%, displayed Dec 11 15:16 CST, next release Dec 14. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) independently reached; [daily workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) not recovered. Primary numerical observation and release remain null; secondary 239 bp as-of Dec 11 already recorded as a lead. No new spot input, no other task changes.
