# USDS variable-quantity funding clause — source-vintage reconciliation

Reviewed 2026-12-15. Historical recovery, not a new contract action. Parent 7210fb54aaff17b27aae0fccd57add9039d64861. Extends [USDS invoice recourse](2026-12-09-nelnet-usds-invoice-recourse.md) and [FSA oversight](2026-12-07-fsa-oversight-cod-transition.md). No prior claims overwritten.

## Source comparison

- Nelnet Form 10-Q accession 0001258602-24-000050, signed Aug 8, 2024, [Exhibit 10.2](https://www.sec.gov/Archives/edgar/data/1258602/000125860224000050/exhibit102servicingamend.htm), contract 91003123D0005 modification P00020 effective March 26, 2024, [p.85 original page image](https://www.sec.gov/Archives/edgar/data/1258602/000125860224000050/exhibit102servicingamend085.jpg) checked. The clause headed [P00019 Added] EDAR 3452.232-73 (JAN 2024) lists CLINs 1,2,3,4,5,6,8,9,10,11,12 and presents paragraphs (a)–(e), followed by an express end-of-clause marker and section F. The filing's first availability, standalone P00019 execution date and source bytes are unrecovered.
- ED [Acquisition Alert 2024-03 attachment B](https://www.ed.gov/sites/ed/files/about/offices/list/ofo/oaga/202403attachmentb.pdf), pp.1–2, recovered text of the same titled fully funded variable-quantity clause, includes (a)–(e) AND (f)–(i). The [ED acquisition regulation index](https://www.ed.gov/about/doing-business-ed/contractor-requirements/department-of-education-acquisition-regulation-edar) independently identifies the class deviation; direct index open and both attachment page-image requests failed. Exact alert approval, first availability and original bytes unrecovered. The January clause label is not an established execution date.

| Additional model-clause paragraph | Subject absent from the displayed p.85 clause |
|---|---|
| (f) | Estimated-price payment ceiling; stop work when paid/payable amount reaches estimate unless written CO increase and additional allotment |
| (g) | Absent written authorization, limits on compensation and waiver/release; references 31 USC 1342 |
| (h) | Written CO authorization and change-order price increase |
| (i) | After performance/final invoice, lower actual quantity may lead to price reduction and deobligation rather than termination |

The discrepancy is documentary, not a finding that the additional model provisions are legally inoperative, deliberately omitted, or applicable by incorporation. Different operative versions, negotiated terms, subsequent modifications, other contract or statutory funding controls may explain it. Obtain signed P00019, signed deviation authorization and applicable task orders, conformed modifications and incorporation terms. No actual stop-work, unpaid work, improper compensation, unlawful obligation or amount of liability established.

## Distinct authorization clocks

P.85 (c)(1) forecasts prior quantity plus anticipated next 60 days, multiplied by the unit rate, against a strictly greater-than-75% estimated price trigger. (c)(2) separately requires notice when estimated total quantity is expected to exceed or fall below the contract estimate. Neither forecast equals cash paid. Model (f) separately concerns paid/payable ceiling and CO written authorization. CLINs include separate operational services; neither the estimate nor the number of line items measures borrower principal or actual compensation.

P00020 [p.87](https://www.sec.gov/Archives/edgar/data/1258602/000125860224000050/exhibit102servicingamend087.jpg) image checked; 3452.232-72 incremental-funding task-order provisions distinguish the 30-day advance notice and approximately 75% of allotted funding including termination costs. The paragraph (l) allocation schedule in the master is blank, not zero. [2024 CFR title 48 ch.34](https://www.govinfo.gov/content/pkg/CFR-2024-title48-vol7/xhtml/CFR-2024-title48-vol7-chap34.html), 3452.232-72 and 3432.705, corroborates the separate incremental-funding structure (standard notice interval and percentage may be tailored). Contract p.81 and 3452.201-70 distinguish COR monitoring from CO authority to change price, terms or obligations. No actual delegate, allotment, forecast, CO response, invoice or disbursement inferred.

## Deterministic checks (hypothetical, not source amounts)

```js
const a=[1,2,3,4,5,6,8,9,10,11,12];
const forecast=(prior,next,rate,estimate)=>4*(prior+next)*rate>3*estimate;
const checks=[a.length===11,new Set(a).size===11,!a.includes(7),
 !forecast(700,50,100,100000),forecast(700,51,100,100000),
 999!==1000,1000===1000,1001!==1000];
if(!checks.every(Boolean))throw Error("failed");
```

Eight checks passed. With illustrative 1000 units at 100 cents each, prior 700 plus 50 is exactly 75%, not above; plus 51 triggers the modeled forecast test. For the separate total-quantity notice, 999 and 1001 differ from 1000, exact equality does not. No actual estimate, units, obligation, funding or payment supplied by this example.

## Accountability bridge

HM87/JM76: entitlement → authorized service direction → dated quantity estimate and forecast → CO funding authorization (not merely COR acceptance) → actual service performance → invoice/acceptance → payment/deobligation/recoupment → separately verified account remedy. HPK–GER: distinguish public contract obligation and borrower entitlement; no inference of security ownership, guarantor support or CUSIP-level cash flows. GH83/Î_N capitalized interest remains separate. Round 7 no backdating: actual authorization and later recognition remain distinct. Materiality may arise from a different funding/stop-work gate; total mix includes actual contract, incorporation, statutory limits and subsequent actions. No scienter, purchase/sale, reliance, loss causation or borrower injury established. FSA contracting and ED OIG/GAO oversight are distinct from SEC disclosure competence; no referral made.

Coverage: README, major-answers corrections, checkpoint protocol, both spot files, 196 evidence directory entries, recent commits and related evidence inspected. Targeted fresh public court, ED/FSA, issuer, GAO/OIG, advocacy and six-state searches yielded no additional urgent disposition verified; direct circuit/SG and institutional docket coverage incomplete. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) and [H.15](https://www.federalreserve.gov/releases/h15/) reconfirm Dec 11 observation 4.88%, Dec 14 release; [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) checked separately; daily workbook inaccessible, numerical vintage remains null. No spot changes or independent task changes; no external action.
