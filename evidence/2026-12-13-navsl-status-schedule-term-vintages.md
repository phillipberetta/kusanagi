# NAVSL 2023-B / 2026-A — status, schedule and remaining-term procedure vintages

Reviewed December 13, 2026; parent 3da25ef9be8f2696981fd7c94fe2179fde2946c2. Historical cross-document recovery, not a new issuance or detected borrower account error. Supplements [2026-A capitalized-interest bridge](2026-12-07-navsl-capitalized-interest-bridge.md), [school-code/payment predicate](2026-12-11-navsl-school-code-payment-predicate.md) and [security crosswalk](2026-12-12-navsl-2026a-security-identifier-crosswalk.md).

## Source perimeter

- [2023-B SEC Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1179550/000092963823002684/navsl2023b_exhibit99-1.htm), accession 0000929638-23-002684, pp.1–5, Exhibit B pp.B-2–B-5. August 10, 2023 cutoff; August 18 tape receipt; September 26 signed report; 76,341 intended loans and 361 sampled.
- [2026-A SEC Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1179550/000092963826003414/exhibit99-1.htm), accession 0000929638-26-003414, pp.1–5, Exhibit B pp.B-2–B-5. July 15, 2026 cutoff; August 12 tape receipt; August 31 signed report; 86,236 intended loans and 361 sampled. August 5 supplemental capitalized-interest delivery remains separate. Both exhibits use $1, two-day first-payment-date and one-month remaining-term tolerances. Exact acceptance, first public availability, underlying supplied data and source-byte hashes not recovered.
- Independent downstream scope check: [Navient September 18, 2026 closing release](https://markets.financialcontent.com/prnews/article/gnwcq-2026-9-18-navient-completes-6125-million-securitization-backed-private-education-loans) (issuer release reproduced by distributor), pricing table confirms separate $612.5m note issuance; [issuer trust index](https://www.navient.com/investors/fixed-income-information/asset-backed-securities/navient-student-loan-trusts/) distinguishes trust obligations from corporate guarantees. No final collateral or executed terms recovered. The two AUPs are separate original reports from the same accountant, not independently audited source-account histories.

## Procedure differences and reproducibility

2023-B B-2 maps specified servicing status/repayment-type combinations to repayment or forbearance categories, otherwise compares the underlying status. 2026-A B-2 instead defines an active indicator through four alternative conditions, including a first-active date earlier than cutoff and a status-column prefix test. It includes certain forbearance codes paired with P0000. Do not equate active with current payment or federal active repayment. [FSA GENERAL-26-74](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-12-02/federal-student-aid-posts-updated-reports-fsa-data-center), December 2, 2026, key items on interpretation, independently excludes forbearance from its federal active repayment metric. Different portfolios and reporting definitions, not a contradiction or cross-portfolio estimate.

2023-B B-3–B-4 contains a separate method-override duration component for specified in-school/grace/deferment cases, a cycle-date substitution in certain cases, and a distinct #9 comparison for specified school/grace repayment types. 2026-A B-3 prints a shorter remaining-term calculation using maturity plus one month or a documented status-change date, divided by 30.4375, and deducts one month if cutoff is later than due date. The 2026 attribute table still lists method-override and #9 fields. Preserve the difference between table inputs and the written computation; do not infer how workpapers handled those fields. This is a procedural change, not evidence the same loan was repriced or incorrectly aged.

Both schedules (2023-B B-4–B-5 and 2026-A B-3–B-4) condition classification on the cycle after repayment commencement relative to cutoff. The specific method prefixes FBSSPP / FBSSFP yield P under step iii, while the broad FB predicate except FBFORP yields N under step v. Those predicates overlap syntactically. A first-match reading would choose P, but the exhibits do not give actual execution traces. Retain candidate outcomes rather than representing an unverified classifier as production code. The historical repetition is evidence of wording continuity, not independent confirmation of a processing error. Neither sample branch counts nor resulting collateral balances are available.

Nine deterministic checks passed; synthetic strings and durations only, no borrower records:
```js
const days=(a,b)=>(Date.parse(b)-Date.parse(a))/86400000;
const matches=m=>m.startsWith("FBSSPP")||m.startsWith("FBSSFP")?["P","N"]:m.startsWith("FB")&&m!=="FBFORP"?["N"]:[];
const term=(d,late)=>d/30.4375-(late?1:0);
const checks=[days("2023-08-10","2023-08-18")===8,
days("2023-08-10","2023-09-26")===47,
days("2026-07-15","2026-08-12")===28,
days("2026-07-15","2026-08-31")===47,
matches("FBSSPPX").join(",")==="P,N",
matches("FBSSFPX").join(",")==="P,N",
matches("FBFORP").length===0,
term(365.25,false)===12,term(365.25,true)===11];
if(!checks.every(Boolean))throw Error("fixture");
```
The term fixture uses a synthetic day difference, not a date-rounding rule or actual maturity. Null input, actual branch and amount remain unknown. No reported exceptions revised; no imputed losses, no raw code normalization.

## Accountability

HPK–GER / HM87 / JM76: dated loan agreement and authorized accommodation → status/event chronology and method-override authority → source selection and AUP computation → final collateral owner and servicing agreement → note/security representation → actual payment, correction and recourse. GH83/Î_N remains separate from classification; capitalization authority and actual interest events unresolved. Preserve theta uncertainty and gamma allocation, rights-first Delta Bingo and Round 7 no-backdating. Materiality would require actual branch counts, aggregate balances, downstream definitions, contemporaneous disclosure, operative payment terms and contrary explanations. No finding of fraud, breach, scienter, standing, or actual loss. SEC ABS disclosure and applicable state contract/consumer authority remain separate. No external action or spot change.
