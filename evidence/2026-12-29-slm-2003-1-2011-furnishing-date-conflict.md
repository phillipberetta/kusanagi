# SLM 2003-1 — June 2011 furnishing-date conflict and same-day controls

Reviewed 2026-12-29, Central time. Historical recovery, not a new 2026 filing or issuer correction. Parent cd6f19fd375b7d62ecb7cbe21d2403efee0bf058. Extends [the reset/auction bridge](2026-12-07-slm-2003-1-reset-auction-bridge.md) and [2016 cutoff qualification](2026-12-20-slm-2003-1-2016-cutoff-correction.md); the present issue concerns furnishing rather than measurement. Class A-5C, CUSIP 78442GFM3 (identity crosswalk in the reset/auction bridge).

## Source representations and date controls

All dates below are original representations in the cited documents; the actual furnishing date is not independently established by the filings.

| Accession / trust | Report and signature | Item 8.01 furnishing date | Represented pool cutoff |
|---|---|---|---|
| [0001193125-10-132089 / 2003-1](https://www.sec.gov/Archives/edgar/data/1321778/000119312510132089/d8k.htm) | 2010-06-03 | 2010-06-03 | 2010-05-01 |
| [0000914121-11-000131 / 2003-1](https://www.sec.gov/Archives/edgar/data/1321778/000091412111000131/sl20110526-8k_20031.htm) | 2011-06-03 | **2010-06-03** | 2011-05-01 |
| [0000914121-11-000133 / 2003-4](https://www.sec.gov/Archives/edgar/data/1321767/000091412111000133/sl20110526-8k_20034.htm) | 2011-06-03 | 2011-06-03 | 2011-05-01 |
| [0000914121-11-000135 / 2003-7](https://www.sec.gov/Archives/edgar/data/1321755/000091412111000135/sl20110526-8k_20037.htm) | 2011-06-03 | 2011-06-03 | 2011-05-01 |
| [0000914121-11-000285 / 2003-1](https://www.sec.gov/Archives/edgar/data/1321778/000091412111000285/sl20110831031-8k.htm) | 2011-09-02 | 2011-09-02 | 2011-07-31 |

Pinpoints: each Form 8-K cover, Item 8.01, Item 9.01/exhibit index and signature date. [SEC News Digest, June 6, 2011](https://www.sec.gov/news/digest/2011/dig060611.htm), Form 8-K listings for the three SLM trusts, confirms the 2011 reporting date and items 8.01/9.01 through a separately maintained regulator index. The same-day comparator trusts are separate instruments with a common administrator, not independent witnesses to 2003-1 delivery. The actual acceptance timestamp, exact first public availability, original 2011 Exhibit 99.1 bytes, tape cutoff and any amended filing are unrecovered.

The disputed year is 365 days earlier than the cover date and 332 days before the represented statistical cutoff. The contemporaneous comparator filings and the prior-year text support a stale-year inference; 2011-06-03 is an inferred intended date, not a recovered delivery event. Preserve original 2010-06-03 and actual furnishing null. No basis to presume anyone received 2011 information in 2010. No issuer correction established.

## Deterministic date controls

```js
const days=(a,b)=>(Date.parse(b)-Date.parse(a))/86400000;
const checks=[
  days("2010-06-03","2011-06-03")===365,
  days("2010-06-03","2011-05-01")===332,
  days("2011-05-01","2011-06-03")===33,
  days("2010-05-01","2010-06-03")===33
];
if(!checks.every(Boolean))throw Error("date reconciliation");
```

Four checks reproduced. No pool balance, actual remittance, price or exposure inferred from date arithmetic; no loss estimate. Source bytes not hashed.

## Evidence and materiality gate

The discrepancy affects the chronology of a preliminary memorandum supplied by the administrator for distribution to qualified institutional buyers; it does not establish final memorandum delivery, tender instructions, reset pricing, trade, settlement or noteholder receipt. A stale template year is a supported contrary explanation. The actual contemporaneous total mix, materiality, scienter, reliance, purchase/sale, standing and loss causation require distinct evidence. Obtain dated preliminary/final memoranda, agent acknowledgement, correction history and reset/settlement records. Keep the borrower entitlement, loan-level capitalization (GH83/Î_N), guaranty/remittance and security pricing branches separate; no backdating under Round 7 or conflation with lawful cash flows. No annex step closed: the TRUST trace concerns a different transaction (SLM 2012-2) and cannot inherit this finding. No spot input changed.
