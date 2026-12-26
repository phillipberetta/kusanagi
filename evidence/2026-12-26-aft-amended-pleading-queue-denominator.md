# AFT first amended complaint — queue denominator and operative pleading identity

Recovered 2026-12-26; historical filing, not new litigation activity. Supplements [ECF 63–65 reconciliation](2026-12-26-aft-ecf63-65-queue-reconciliation.md), parent 035bb2156ef82e6b69af74f8f47b703e5c15c81e. Resolves its missing-amended-pleading branch; does not create a second independent arithmetic discrepancy.

## Source and posture

D.D.C. 1:26-cv-03826-CJN, [ECF 9, filed Nov 13, 2026](https://clearinghouse-umich-production.s3.amazonaws.com/media/doc/177647.pdf), court-stamped copy, p.18 ¶¶61–62 and p.38 ¶140 visually checked. [Clearinghouse document index](https://clearinghouse.net/doc/177647/) identifies RECAP provenance; [case docket](https://clearinghouse.net/case/48617/) indexed through Nov 27 reproduces Nov 12 minute order requiring correction of the real-party/caption issue under Rules 10(a) and 17(a)(1), and Nov 13 ECF 9 with redline attachment. AFT is the organizational plaintiff in the amended caption, rather than its president suing in an official capacity. This is not a merits or standing adjudication. Exact first public availability, redline attachment, class-certification motion and later extension order not recovered.

The amended pleading retains both the 88,000 backlog at April 30 and the claim that clearance would exceed 18 months at the fastest demonstrated processing rate with no new arrivals (p.18 ¶¶61–62). It also retains 4,790 incoming and 6,870 decided in April and approximately 1,472 average monthly decisions in the earlier period. Compare original ECF 1 p.18 ¶¶62–63. The [ED May 19 status report, separate D.D.C. 1:25-cv-00802-RBW ECF 65 pp.2–3](https://storage.courtlistener.com/recap/gov.uscourts.dcd.278527/gov.uscourts.dcd.278527.65.0.pdf), visually checked, reports 6,600 approved, 200 denied, 70 nondecision closures, and an estimated 18,000–19,000 duplicate requests in the 88,000. Historical duplicate administrative denials and prospective deduplication are distinct. No verified unique-borrower denominator.

## Reproduction and inference

| Fixed-stock scenario, not forecast | Months |
|---|---:|
| 88,000 / 6,870 gross monthly exits, zero inflow | 12.8 |
| 88,000 / 6,800 approvals plus denials, zero inflow | 12.9 |
| 88,000 / (6,870 − 4,790), continuing April inflow | 42.3 |
| 88,000 / 1,472 earlier monthly mean, zero inflow | 59.8 |

For more than 18 months at zero inflow with that stock, the assumed monthly clearance must be below 4,888.89 requests (integer throughput at most 4,888). Neither displayed April throughput meets that condition. A different denominator, non-comparable units or a different operational definition could explain the pleading; no such bridge is stated in ¶62. This is a supported arithmetic inconsistency, not a finding of intent, fraud, damages or invalidity of the underlying delay allegations.

```js
const tests=[(88000/6870).toPrecision(3)==="12.8",
(88000/6800).toPrecision(3)==="12.9",
(88000/(6870-4790)).toPrecision(3)==="42.3",
(88000/1472).toPrecision(3)==="59.8",
Math.floor(88000/18)===4888,88000/4888>18,88000/4889<18,
6600+200+70===6870];
if(!tests.every(Boolean))throw Error("reconciliation");
```

Eight assertions executed successfully, no application-code changes or full suite run.

## Cash-flow/remedy distinction

ECF 9 p.15 ¶¶46–48 and p.38 ¶140 describe separate clocks: proposed class membership based on 90 days from application filing versus 90 days to pay after agreement date. [Current FSA buyback FAQ](https://studentaid.gov/manage-loans/forgiveness-cancellation/public-service/public-service-loan-forgiveness-buyback?os=fdf) separately specifies receipt of full agreed payment within 90 days, ongoing scheduled payments if due, application of excess to other outstanding loans before refunds, and regular-payment treatment of money paid under a voided agreement. Zero-dollar agreements need no extra payment. Its [separate court-actions FAQ](https://studentaid.gov/announcements-events/idr-court-actions?mod=article_inline) excludes SAVE formula from the applicable buyback calculation for periods beginning or ending on or after July 1, 2024. Guidance publication/first availability unknown; retrieved Dec 26. Do not infer a universal 90-day agency decision deadline from proposed class definition, actual receipt from agreement issuance, actual refund from approval, or cash benefit from the nominal face amount of a claim. No borrower-specific data retained.

Rights-first Delta Bingo / HPK–GER / HM87–JM76 / GH83 Î_N / Round 7: distinguish lawful contingent entitlement, operational receipts, and any separately verified market claim. An agreement-level fiscal comparison needs actual payment, application, offset, refund and discharge dates; certainty-equivalent comparison additionally needs a specified uncertainty model and preferences, not a queue count. No facility, security, loss, or individual entitlement inferred. ED/FSA and servicing COR competence: matched event and reason-code reconciliation; DOJ/D.D.C.: source-to-pleading reconciliation. 

## Current standing controls

Dec 26 production [Aidvantage](https://aidvantage.studentaid.gov/federal-loan-repayment-center), [ED Sept 29](https://www.ed.gov/about/news/press-release/us-department-of-education-extends-enrollment-period-student-loan-interest-rate-reduction) and [FSA IDR FAQ](https://studentaid.gov/articles/faqs-idr-plan/) still specify Dec 31 enrollment and June 30 2028 duration; Aidvantage specifies 23:59 ET and processing/display prerequisite. No late-processing cure recovered. No new rate or account inference. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) shows Dec 22 5.02%, updated Dec 23 15:16 CST, next Dec 28. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) landing page and daily workbook retried separately, primary numerical input unrecovered; null retained. No spot update. [SCOTUS 26A734](https://www.supremecourt.gov/docket/docketfiles/html/public/26A734.html) does not show further extension granted; [Havens Nov 18 ECF 36](https://www.govinfo.gov/app/details/USCOURTS-dcd-1_26-cv-00816/USCOURTS-dcd-1_26-cv-00816-0) remains latest recovered operative order. Targeted courts, oversight, issuer, agency, advocacy and six-state searches incomplete; no new urgent operative event verified. No source-byte hashes, account access, or independent monitoring changes.
