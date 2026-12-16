# FSA holiday processing and settlement gates — 2026-12-16

Reviewed 2026-12-16; parent 1bac21c2a2ceb5fb4e54f80918648027deafbdc9. New dated operational announcement, not a substantive change in loan rights. Extends [COD reporting clock](2026-12-16-cod-disbursement-reporting-clock-discrepancy.md) and [FSA staffing oversight](2026-12-16-fsa-staffing-onboarding-oversight-vintages.md). No previous record overwritten.

## Source and calendar

- [FSA GENERAL-26-82](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-12-16/christmas-and-new-years-day-processing-and-customer-service-hours), posted December 16, 2026, sections FPS, COD, Websites and opening contact-center schedule. Full HTML inspected; exact first availability and performance dates unknown.
- [December 11 executive order](https://www.whitehouse.gov/presidential-actions/2026/12/providing-for-the-closing-of-executive-departments-and-agencies-of-the-federal-government-on-december-24-2026/), §§1–3 and 5: executive-office closure December 24, with agency-head exceptions for public need. Pay and leave scope does not independently amend loan or court deadlines. Independent corroboration of closure, not FSA system availability.
- [Federal Reserve Financial Services holiday calendar](https://www.frbservices.org/about/holiday-schedules/), holiday schedule and 2026 FedACH table, confirms December 25 and January 1 holidays. FedACH processing resumes December 27 at 17:30 ET after Christmas; this is a distinct rail and does not establish actual ED settlement. No assumption of a December 24 general banking closure.
- [FSA GENERAL-26-02](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-01-08/title-iv-aid-disbursement-reporting-excess-cash-and-reconciliation-requirements), January 8, reporting, excess cash, reconciliation sections: distinct 15-day reporting and three-business-day excess cash clocks, with conditional seven-calendar-day tolerance and monthly Direct Loan reconciliation. No automatic extension established by GENERAL-26-82.

| Scheduled date | FPS | COD | Funding requests / cash |
|---|---|---|---|
| 2026-12-25 | Intake only; processing and ISIR release Dec 28 | Data processing and acknowledgments continue | No federal funds received that day; funding requests and changes deferred to Dec 28 |
| 2027-01-01 | Intake only; processing and ISIR release Jan 4 | Data processing and acknowledgments continue | No federal funds received that day; funding requests and changes deferred to Jan 4 |

FSA offices close Dec 24, Dec 25 and Jan 1; contact centers close Dec 25 and Jan 1. On Dec 24 and Dec 31, Partner and School Relations closes 15:00 ET; federal servicers, Borrower Defense hotline, FSA information center and Ombudsman close 17:00 ET. Websites scheduled to remain operational on the holidays. The notice does not specify Dec 24 and Dec 31 FPS/COD funding status beyond these provisions. Unknown rather than inferred.

## Deterministic calendar checks

```js
const pairs=[["2026-12-25","2026-12-28"],["2027-01-01","2027-01-04"]];
const days=(a,b)=>(Date.parse(b)-Date.parse(a))/86400000;
const checks=pairs.flatMap(([a,b])=>[days(a,b)===3,new Date(a).getUTCDay()===5,new Date(b).getUTCDay()===1]);
checks.push(days("2026-12-24","2026-12-25")===1,days("2026-12-31","2027-01-01")===1);
if(!checks.every(Boolean))throw Error("calendar fixture");
```

Eight assertions passed. Three calendar days to each scheduled restart; not a measured queue latency or promised settlement date.

## Entitlement, authorization and performance

HPK–GER / HM87 / JM76 / rights-first Delta Bingo / Round 7: separate actual eligible school ledger credit/payment, COD transmission, acceptance or rejection, funding request and authorization, federal settlement, recipient credit and correction. A school may initially finance an eligible disbursement; COD acceptance does not establish receipt of federal funds or timely beneficiary performance. Preserve event times, notices, actual payment amounts, correction history and jurisdiction-specific applicable deadlines. No automatic suspension of reporting, repayment, collection or judicial deadlines; no conclusion that a pending request or right expires or is satisfied because of holiday closure. GH83/Î_N: no capitalized interest inferred from a funding delay. Unknown actual workload, cash receipts, delays, eligibility, account impacts, costs, liability allocation and security exposures remain null. No extrapolation to commercial FFEL/private refinancing, no CUSIP assigned. No finding of nonperformance or misconduct.

Next gate: dated COD acknowledgments, FPS/ISIR records, funding authorization and settlement timestamps, G5/SAS and school ledgers, actual beneficiary disbursement and correction, and any applicable deadline-specific instruction. Federal FSA and institutional reconciliation oversight, ED OIG for documented performance gaps. No external contact.

## Coverage

README, major-answers protocol and corrections, evidence inventory, both spot files, recent ten commits and linked COD record reviewed. Targeted indexed court, FSA, OIG, issuer, advocacy and six-state queries; direct court/SEC and state coverage incomplete. Havens November 18 order is not a new event. December 15 ED OIG performance report index recovered, body not recovered. [FRED](https://fred.stlouisfed.org/series/DGS10), [H.15](https://www.federalreserve.gov/releases/h15/) and ALFRED confirm December 14 DGS10 4.86%, released December 15; next release not yet recovered. [NY Fed ACM](https://www.newyorkfed.org/research/data-indicators/term-premia-tabs) checked separately; direct XLS/XLSX attempts unsuccessful; numerical value, observation and publication dates remain null. Separate SF Fed model not substituted. No spot changes or independent task changes. No source-byte hashes recovered.
