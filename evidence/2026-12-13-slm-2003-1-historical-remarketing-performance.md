# SLM 2003-1 — actual historical remarketing and distribution cross-check
Reviewed 2026-12-13; parent d8ed9d7da838b726214bf1402a316f398942bb81. Historical recovery, not new 2026 remarketing. Extends the December 7 note-reset/asset-auction record (commit 7ef40ea8933954390cb246c48ae77e52663c99de); no prior values overwritten.

## Dated records
* [2005 8-K](https://www.sec.gov/Archives/edgar/data/1321778/000110465905028421/a05-10840_18k.htm), accession 0001104659-05-028421, item 8.01, signed June 14: preliminary/final memoranda furnished June 3/10 for distribution to QIBs; [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000110465905028421/a05-10840_1ex99d1.htm), May 1 statistical date, composition and borrower-rate distribution.
* [2005 outcome 8-K](https://www.sec.gov/Archives/edgar/data/1321778/000110465905029659/a05-11377_18k.htm), accession 0001104659-05-029659, item 8.01, signed June 24; [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000110465905029659/a05-11377_1ex99d1.htm), terms summary.
* [2007 8-K](https://www.sec.gov/Archives/edgar/data/1321778/000119312507196566/d8k.htm), accession 0001193125-07-196566, item 8.01, signed September 6: preliminary memorandum furnished September 5; [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000119312507196566/dex991.htm), August 1 statistical date, pp. A-1–A-3. [Outcome 8-K](https://www.sec.gov/Archives/edgar/data/1321778/000119312507202799/d8k.htm), accession 0001193125-07-202799, item 8.01, signed September 18; [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000119312507202799/dex991.htm), terms and footnote 1.
* [Original prospectus](https://www.sec.gov/Archives/edgar/data/949114/000104746903003223/a2100666z424b5.htm), accession 0001047469-03-003223, S-6, S-8–9, S-52–53: original balances/reset dates; retained holders entitled to higher clearing rate when above all-hold floor. Exact EDGAR acceptance, initial public availability, original bytes and investor delivery times not recovered.

| Class | Terms determination | Notice | Spread determination | Reported successful reset | Outstanding | Remarketed | All-hold margin | Reset margin |
|---|---|---|---|---|---:|---:|---:|---:|
| A-5A | 2005-06-03 | 2005-06-07 | 2005-06-10 | 2005-06-15 | 332650000 | 322650000 | 9 bp | 11 bp |
| A-5B | 2007-09-05 | 2007-09-07 | 2007-09-12 | 2007-09-17 | 430000000 | 410000000 | 35 bp | 45 bp |

Both reset to three-month LIBOR, actual/360, no further scheduled reset reported. A-5A residual $10m is inferred not remarketed; individual hold notices not recovered. A-5B $20m hold notices expressly confirmed in footnote 1. The 2 bp and 10 bp increments above all-hold floors are contractual pricing results, not damages or borrower costs. No assertion of settlement based on success announcement alone.

## Pool comparator, distinct from note principal
| Statistical date | Printed pool | Interest to be capitalized included | Derived principal excluding that component | Borrowers | Loan segments |
|---|---:|---:|---:|---:|---:|
| 2005-05-01 | 1757626354 | 8589931 | 1749036423 | 52212 | 86209 |
| 2007-08-01 | 1335518585 | 5496262 | 1330022323 | 39973 | 66488 |

Borrower-interest-rate rows in both exhibits sum exactly to printed pool balances; 2007 Treasury-bill and commercial-paper composition subtotals sum to $1 less than printed total, within ordinary whole-dollar rounding; 2005 subtotals sum exactly. These are selected historical controls, not correction of later discrepant tables, and pool decline is not actual cash collection. Segment counts are not distinct loans or persons. GH83/Î_N distinguishes accrued interest expected to capitalize from actual capitalization and note funding interest.

## Subsequent performance and benchmark evidence
[June 15, 2022 quarterly servicing report](https://images.navient.com/Investors/debtasset/SLM-Loan-Trusts/01-05/2003-1/0301QT0522.pdf), p. 9 image inspected, collection March 1–May 31; accrual March 15–June 15. Confirms CUSIPs A5A 78442GFK7 and A5B 78442GFL5, margins 11 and 45 bp, no next reset, reported interest paid equal to due ($228681.03 and $402982.23 respectively), and reported principal paid or allocated $3386976.36 and $4378174.77. Both floating-rate rows reconcile exactly to ending principal. Report p. 1 designates Navient Solutions servicer/administrator, Deutsche Bank National Trust Company indenture trustee, Deutsche Bank Trust Company Americas eligible lender trustee and Navient Funding depositor/residual holder. This is a later issuer performance representation, not independently authenticated payment receipts.
[June 20, 2023 amended benchmark notice](https://images.navient.com/Investors/debtasset/Benchmark-Replacement-Legacy.pdf), pp. 2, 5 (page 5 image inspected), identifies both CUSIPs and adjusted 90-day average SOFR, tenor adjustment 0.26161 percentage point, contractual margin unchanged under notice. December 7 repo record previously transcribed December 5, 2026 rates 4.01922% and 4.35922%; current issuer rate endpoint could not be retrieved this run. [Independent NPORT-P](https://www.sec.gov/Archives/edgar/data/29440/000119312526478172/primary_doc.xml), accession 0001193125-26-478172, indexed investment record for 78442GFK7 gives annualized rate 4.01922%, historical maturity field 2032-12-15; direct XML access failed and exact portfolio date not recovered. Corroborates indexed rate/identity only, not a new fixing. Historical margin difference 34 bp matches the previously transcribed rate difference. Algebraically both rates imply adjusted benchmark 3.90922% and unadjusted 90-day average 3.64761% if margins and adjustment apply without other changes; inferred, not observed, no publication or fixing date assigned. Do not substitute December 11 SOFR or redate earlier terms.

## Reproduction
```js
const sum=a=>a.reduce((s,x)=>s+x,0);
const a=[32197,47230,397845,751224,18803472,116228541,252992158,431018546,105356088,303117456,375755389,153126208];
const b=[16354,49516,18505,522334,14641934,91002364,201360627,345722345,79791271,223303246,284312525,94777564];
const checks=[sum(a)===1757626354,sum(b)===1335518585,315129421+1442496933===1757626354,207943873+1127574711===1335518584,1757626354-8589931===1749036423,1335518585-5496262===1330022323,332650000-322650000===10000000,430000000-410000000===20000000,11-9===2,45-35===10,45-11===34,9560243731-338697636===9221546095,12358048412-437817477===11920230935,93600-11000===82600,127600-45000===82600,435922-401922===34000,401922-11000-26161===364761,435922-45000-26161===364761];
if(!checks.every(Boolean))throw Error("reconciliation");
```
18 checks executed in review; cents and integer 0.00001 percentage-point units where applicable.

HPK–GER/HM87/JM76: evidence of observed historical branch, not assumed market conduct. Round 7 no backdating; preserve lawful borrower claims, note claims, guarantee/support and actual remittances. Next: actual settlement, dated hold notices and investor delivery, conformed agreements and current trustee distributions; SEC disclosure/Delaware trust-contract competence separate. No loss, scienter or misconduct finding. No private data or external action.
