# SLM 2003-1 — 2014 uninsured and forbearance bridge

Reviewed December 20, 2026; historical recovery, not a new event. Base ff13506f739537b5a6a67770e48980ac64a6fb65. Extends [uninsured recourse vintages](2026-12-20-slm-2003-1-uninsured-recourse-vintages.md) and [2015 repayment-mix record](2026-12-20-slm-2003-1-2015-repayment-mix-capitalization.md), without overwriting either.

## Evidence and dates

- SEC CIK 1321778, accession 0000914121-14-000426: [8-K Item 8.01](https://www.sec.gov/Archives/edgar/data/1321778/000091412114000426/sl20140903-8k_20031.htm), states September 3, 2014 furnishing of preliminary memorandum to remarketing agents for Class A-5C; [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000091412114000426/sl20140903-ex99_1.htm), Annex A, statistical date July 31, composition, delinquency, current payment status, repayment terms and guarantor tables.
- SEC accession 0000914121-14-000541: [8-K Item 8.01](https://www.sec.gov/Archives/edgar/data/1321778/000091412114000541/sl20141201-8k_20031.htm), states December 3 furnishing; [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000091412114000541/sl20141201-ex99_1.htm), same table titles, October 31 cutoff. [Independent host reproduction](https://getfilings.com/sec-filings/141203/SLM-Student-Loan-Trust-2003-1_8-K/sl20141201-ex99_1.htm) corroborates the October composition, capitalization-designated component and payment-status/repayment rows; not an independent collateral measurement.
- [January 2015 exhibit](https://www.sec.gov/Archives/edgar/data/1321778/000091412115000140/sl32269359-ex99_1.htm) as recovered in the linked uninsured record, March 4 furnishing, January 31 cutoff. [Fitch February 22, 2023 rating action](https://www.fitchratings.com/research/structured-finance/fitch-affirms-slm-student-loan-trust-2003-1-2004-1-outlooks-maintained-22-02-2023) independently identifies A-5C CUSIP 78442GFM3. Not proof of the 2014 reset result or price.

SEC indexed exhibit text and independently hosted indexed mirror inspected; direct exhibit rendering failed. Original bytes, exact SEC acceptance/first availability, QIB receipt, actual remarketing results, settlement and account performance dates remain unknown. Cover/stated furnishing dates are not assumed to be exact publication timestamps.

## Transcribed values (USD; counts are reported loan entries, not unique borrowers)

| Measure | July 31, 2014 | October 31, 2014 |
|---|---:|---:|
| Reported pool | 788667273 | 771429098 |
| Accrued interest designated for capitalization included in pool | 3433282 | 3279899 |
| Reported loans | 38263 | 37291 |
| Forbearance count | 3146 | 3062 |
| Forbearance balance | 103283196 | 106042746 |
| >210 days delinquent count | 343 | 304 |
| >210 days delinquent balance | 9965631 | 8291492 |
| Level repayment balance | 311460790 | 301051838 |
| Other repayment options balance | 477206483 | 470377260 |
| Interest-only balance (subset of other) | 50453921 | 48394813 |
| Interest-only count | 1272 | 1192 |
| Uninsured count | null | 1 |
| Uninsured amount | null | 15117 |

The July uninsured row is not recovered in the indexed guarantor excerpt; no assertion of zero or exhaustive row reconciliation. October's asterisk denotes a positive share below 0.05%. October and January 2015 report the identical uninsured amount and count, extending the observed reporting interval backwards three months; not proof of same loan identity, continuous uninsured status, failure to cure or knowledge date. The October row is 0.196 bp of pool, not funding spread or loss. The original guarantee criterion refers to a different date. Apply the executed agreement and cure/recourse gates in the linked record; no inference of actual breach, purchase or cure.

Pool declined $17,238,175 while forbearance balance rose $2,759,550 and reported count declined by 84. The forbearance share rose from 13.0959% to 13.7463% (65.0 bp of pool composition), mean balance per entry from $32,830 to $34,632. The >210-days delinquency balance declined $1,674,139; the bucket is not a legal default classification or evidence of matched transitions to forbearance. The two classifications may overlap; no addition of exposures. Payment-status and delinquency table residuals are +$1 in July and -$1 in October, consistent with rounding. Level/other balances reconcile; no separate IDR balance recovered. Interest-only is nested within other repayment options. No actual borrower receipts, interest capitalizations or facility proceeds inferred from stocks.

## Deterministic checks

```js
const sum=a=>a.reduce((x,y)=>x+y,0);
const j=[788667273,3433282,38263,3146,103283196,343,9965631,311460790,477206483,50453921,1272];
const o=[771429098,3279899,37291,3062,106042746,304,8291492,301051838,470377260,48394813,1192];
const checks=[
106953268+681714005===j[0],104041996+667387102===o[0],
sum([61428212,103283196,34168007,30314201,26446529,533027129])-j[0]===1,
sum([56965649,106042746,32575700,27717835,28014463,520112704])-o[0]===-1,
sum([711388895,29836187,15351739,9492811,6938904,3719675,1973432,9965631])-j[0]===1,
sum([693030250,31567010,15457506,9512042,5879134,4785765,2905898,8291492])-o[0]===-1,
sum([2254,3146,667,657,678,30861])===j[2],
sum([2160,3062,648,613,695,30113])===o[2],
j[7]+j[8]===j[0],o[7]+o[8]===o[0],j[9]<j[8],o[9]<o[8],
o[0]-j[0]===-17238175,o[4]-j[4]===2759550,o[3]-j[3]===-84,
o[6]-j[6]===-1674139,o[1]-j[1]===-153383,
Math.round((o[4]/o[0]-j[4]/j[0])*10000)===65,
Math.round(o[4]/o[3])===34632,Math.round(j[4]/j[3])===32830,
15117*2000<o[0]];
if(!checks.every(Boolean))throw Error("reconciliation");
```

21 arithmetic assertions passed. No app code changed or full suite run.

## Accountability boundary

Preserve HPK–GER nonmonetization objective; lawful contingent claims, attainable claims and actual payments separate. HM87 pp.312–313/JM76 Figs.2/4, GH83 capitalized-interest stock versus actual cash flow, rights-first Delta Bingo and Round 7 ATM/no-backdating retained; no new Î_N interpretation. A status change or repayment term is not authorization, a cash receipt, investor purchase/sale or a finding of fraud. Source to next gate: original loan history/dated guarantee rejection or reinstatement, authorized servicer and eligible lender action, claim and reimbursement or purchase/deposit record, trustee distribution, specific investor representation and recipient correction. Obtain underlying cohort transition records and contemporaneous A-5C remarketing outcome; no private-person data. SEC disclosure, ED/FSA FFEL oversight and contractual recourse remain distinct. Reconcile the earlier 2013–2015 observations rather than counting overlapping stocks as cumulative exposure.

Fresh targeted federal judiciary, agency, issuer, advocacy and six-state searches did not establish an additional urgent operative development; live dockets, state coverage and December 15 OIG report body remain incomplete. FRED DGS10 4.99% observed December 17, displayed update December 18 at 3:16 PM CST, next release December 21; [FRED](https://fred.stlouisfed.org/series/DGS10). [NY Fed ACM](https://www.newyorkfed.org/research/data-indicators/term-premia-tabs) separately inspected; daily workbook unavailable, primary value/date remain null. No market-input or independent monitoring settings changed.
