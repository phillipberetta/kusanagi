# NAVRL remaining term: due-date predicate versus reporting tolerance

Reviewed December 25, 2026. Parent ed8a9d5a48095ba649e8f6f9e4ef5022bdc87459. Historical control recovery, not a new issuance or error. Supplements [NAVSL term vintages](2026-12-13-navsl-status-schedule-term-vintages.md) and [NAVRL 2026-C tranche vintage](2026-12-24-navrl-2026c-provisional-class-b-display.md). No historical record overwritten.

## Original sources

- [NAVRL 2026-A, SEC accession 0000929638-26-000538, Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/2057701/000092963826000538/exhibit99-1.htm), opening, signed report and Exhibit B Remaining Term: cutoff December 30, 2025; tape supplied January 3, 2026; report February 2, 2026; 7,502 intended loans. 
- [NAVRL 2026-B, SEC accession 0000929638-26-002175, Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/2057701/000092963826002175/exhibit99-1.htm), pp.1, 3–5 and B-2: cutoff May 11, tape May 14, Earnest mapping May 26, report June 4, 2026; 7,157 intended loans, 333 sampled. [EDGAR index](https://www.sec.gov/Archives/edgar/data/2057701/000092963826002175/0000929638-26-002175-index.htm): filed June 8, accepted 11:03:40 (displayed timestamp). 
- [NAVRL 2026-C, SEC accession 0000929638-26-004239, Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/2057701/000092963826004239/exhibit99-1.htm), pp.1, 3–5 and Exhibit **A** (instructions), A-2: cutoff October 5, tape supplied October 16, Earnest mapping October 27, payment-frequency support November 5, report November 6, 2026; 11,357 intended loans, 359 sampled. Instructions are labeled A, not B, in this vintage. A and C filing index unavailable; filing/first availability distinct from report signature and unknown here. No source bytes or hashes recovered.

All three instructions calculate months using the difference between cutoff and either maturity plus a month or a documented status-change date, divided by 30.4375, then deduct a month if cutoff is later than due date. B and C explicitly accept differences within one month and report no exceptions under the specified procedures. Thus the entire one-month due-date adjustment can fall within the comparison tolerance even with a wrong predicate. This is a logical limitation of the comparison, not evidence that it occurred. The cutoff-date due-date comparison is strict, not inclusive. Source order, calendar-month rollover, rounding and actual field vintages must be preserved; no assumptions for unknown inputs.

## Independent downstream comparator

[KBRA preliminary November 12, 2026, doc 1018007](https://privatecredit.kbra.com/publications/jDdqyJTp/kbra-assigns-preliminary-ratings-to-navient-refinance-loan-trust-2026-c) and [final November 25, doc 1018266](https://www.kbra.com/publications/HNrmSXPn/kbra-assigns-ratings-to-navient-refinance-loan-trust-2026-c?format=web) both use October 5 statistical cutoff but report different collateral sizes (~$742.0m and ~$991.07m), and weighted-average original/remaining terms of 163/160 and 162/159 months respectively. Preserve both as originally stated. The one-month aggregate change is not attributable to the tolerance; pool composition, weighting, rounding and other changes are plausible explanations. AUP expressly excludes assurance on underlying data reliability and payment performance; not a validation of either published rating aggregate. Do not combine or subtract those pools as realized losses.

## Synthetic deterministic checks

487 days is exactly 16 average months under the stated convention; the due-date branch yields 15 instead. A tape of 16 passes the one-month reporting threshold against either. Synthetic equal-weight examples do not establish actual weighted averages or a bound on errors relative to true contractual term.

```js
const months=(days,late)=>days===null||late===null?null:days*16/487-Number(late);
const agrees=(tape,calc)=>tape===null||calc===null?null:Math.abs(tape-calc)<=1;
const tests=[months(487,false)===16,months(487,true)===15,agrees(16,15)===true,agrees(17,15)===false,months(487,null)===null,agrees(16,null)===null, (16+16)/2-(15+15)/2===1, 160-159===1];
if(!tests.every(Boolean))throw Error("fixture");
```

Eight assertions executed. Missing due-date or comparison value remains null. No code or spot changes.

## Accountability

Originator Earnest; responsible party Navient Refinance Funding LLC; sponsor Navient Refinance Solutions LLC; private refinance trust NAVRL 2026-C, three note classes. Executed CUSIP mapping, definitive rights and recourse not recovered in this check. Next gate: cutoff-vintage EDH/CIS fields, actual contracts and modification authorizations, precise maturity rollover and weighted loan-level terms, original versus upsized tapes, rating model inputs and executed class schedules. SEC disclosure competence and NRSRO reconciliation separate from borrower remedies. HPK–GER, HM87/JM76 and Round 7: no retroactive information attribution, no rate claim from duration, no federal portfolio extrapolation; separate lawful cash flow, market claim and actual collection, including Î_N. No actual borrower error, valuation loss, scienter, standing or misconduct inferred.

AutoPay production indexed page reaffirmed December 31 23:59 ET, June 30 2028 and 15-business-day sequence; expanded production FAQ not recovered. ED September 29 release and CRI terms agree on cutoff; no new delay cure identified. FRED DGS10 December 22 observation 5.02%, December 23 release remains latest retrieved; NY Fed ACM workbook unavailable. No new spot input. No private data or other task changes.
