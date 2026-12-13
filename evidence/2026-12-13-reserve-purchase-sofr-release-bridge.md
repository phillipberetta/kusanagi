# Reserve purchases, released short rates and SLM fixing boundary
Reviewed 2026-12-13; parent b74457c84c0fdea1d63d8c105c07cf82432d2f7a. December 11 releases newly recovered here, not events occurring after the preceding checkpoint. Extends [FOMC release separation](2026-12-09-fomc-treasury-release-separation.md) and [SLM 2006-7 fixing vintage](2026-12-11-slm-2006-7-fixing-vintage-bridge.md). No prior record overwritten.

## Authorization versus performance
[Board implementation note](https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a1.htm), December 9, effective December 10, authorizes SOMA reserve-management purchases (RMP) when appropriate in bills or, if needed, maturities up to three years; agency principal reinvestment in bills separately. [NY Fed Treasury Securities Operational Details](https://www.newyorkfed.org/markets/domestic-market-operations/monetary-policy-implementation/treasury-securities/treasury-securities-operational-details), Monthly Operation Amounts and Results table, records approximately $12.4bn reinvestment and $10bn RMP for Dec 14, 2026–Jan 14, 2027, versus $14bn reinvestment and no RMP for Nov 16–Dec 11. [Reuters Dec 11](https://www.reuters.com/business/ny-fed-restart-reserve-management-purchases-2026-12-11/) independently corroborates amounts and announced period. [Board November balance-sheet report](https://www.federalreserve.gov/monetarypolicy/November-2026-Federal-Reserve-Balance-Sheet-Developments.htm), Box 1, describes the reserve-demand rationale and earlier zero-RMP periods. Exact initial availability of the schedule and original bytes not recovered; schedule link did not expose detailed rows. New period results not yet available in Desk table.
Derived planned gross purchases $22.4bn vs $14bn, +$8.4bn, with reinvestments down $1.6bn. Not $22.4bn net balance-sheet growth; neither actual execution nor settlement established. No inference of long-term Treasury yield effect, student-loan funding support, borrower entitlement or liability. Separate mandate, announced operation, orders, accepted trades, settlement and reserve outcome.

## Released observations, not executable spot
| Series | Observation | Release | Percent |
|---|---|---|---:|
| EFFR | Dec 10 | Dec 11 | 4.14 |
| Overnight SOFR | Dec 10 | Dec 11 | 4.15 |
| 30-day Average SOFR | Dec 11 | Dec 11 | 3.94574 |
| 90-day Average SOFR | Dec 11 | Dec 11 | 3.91317 |
| DGS10 | Dec 10 | Dec 11 | 4.93 |

[H.15 Dec 11](https://www.federalreserve.gov/releases/h15/), effective federal funds and nominal 10-year rows; [FRED EFFR](https://fred.stlouisfed.org/series/EFFR) updated 8:02 CST Dec 11, previous 3.89% Dec 9. [ALFRED SOFR release 445](https://alfred.stlouisfed.org/release?rd=2026-12-11&rid=445) and [SOFR history](https://alfred.stlouisfed.org/series?seid=SOFR) updated 7:02 CST, previous 3.91% Dec 9. [ALFRED release 483](https://alfred.stlouisfed.org/release?rd=2026-12-11&rid=483) and separate [30-day](https://alfred.stlouisfed.org/series?seid=SOFR30DAYAVG) and [90-day](https://alfred.stlouisfed.org/series?seid=SOFR90DAYAVG) histories updated 7:02 CST. These are cross-checked publications of the same underlying NY Fed rates, not independently measured values. Exact first availability unknown. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) updated Dec 11 15:16 CST, unchanged from spot; next release shown Dec 14. [NY Fed ACM methodology](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) checked separately; primary numerical vintage still unrecovered (null). No substitute from other models.

EFFR increased 25 bp; overnight SOFR increased 24 bp; same-observation-day spread 1 bp. Rolling averages increased only 0.871 bp (30-day) and 0.596 bp (90-day) from Dec 10. These are separate series and not borrower or note rates. A policy target increase is not a mechanical instantaneous rolling-average increase.

## Instrument boundary
SLM 2006-7 A-6C (78443GAH8): [8-K item 8.01](https://www.sec.gov/Archives/edgar/data/1370218/000114036126047249/ef20087246_8k.htm) and [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1370218/000114036126047249/ef20087246_ex99-1.htm), accession 0001140361-26-047249, dated Dec 7, filed Dec 8. Intention to buy remainder, reported $27m affiliate holding out of $27.05m notes, implies $50k not affiliate-held as of reported prior auctions, not a verified purchase or loss. Dec 11 30-day average was unknown in previous fixing record, now recovered. Pure arithmetic for Dec 11 average +0.11448 percentage point +1.50 percentage points = 5.56022%; **not** the candidate Dec 10 determination (5.55151% in prior record), actual contractual fixing, order or clearing rate. Do not backdate the recovered observation or substitute the auction day for determination. Actual agent result, caps, current conformed terms, submitted orders, trustee settlement and cash payments remain unknown. No A-6B/A-6C outcome recovered in targeted SEC search.

HPK–GER; HM87/JM76: preserve signals, legal authority and performance gates; GH83/Î_N remains separate from funding interest; rights-first Delta Bingo and Round 7 at-the-money/no-backdating. No portfolio-wide spread or borrower burden imputed; no misconduct or liability finding.

## Deterministic reproduction
Amounts in USD millions; rates in integer bp or integer 0.00001 percentage-point units as appropriate.
```js
const checks=[12400+10000===22400,22400-14000===8400,12400-14000===-1600,
414-389===25,415-391===24,415-414===1,394574-393703===871,
391317-390721===596,394574+11448===406022,406022+150000===556022,
27050000-27000000===50000];
if(!checks.every(Boolean))throw Error("reconciliation");
```
Eleven assertions executed before commit. No change to existing spot schema or inputs; this evidence extends dated benchmark records only. Coverage limited to indexed court, agency, advocacy, issuer and six-state searches; no new operative student-loan disposition verified. Full dockets, state records, original ACM data and actual auction/operation results unresolved. No external action or independent task changes.
