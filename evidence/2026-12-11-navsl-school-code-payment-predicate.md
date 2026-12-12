# NAVSL 2026-A — school-code vintage and payment predicate

Reviewed 2026-12-11. Historical source/procedure extension, not a new issuer event. Parent 99b16b44d99cdf342e64fb56912dc481706cdd0a. Supplements [capitalized-interest bridge](2026-12-07-navsl-capitalized-interest-bridge.md); no earlier finding or exception count revised.

## Independent date bridge

[SEC Exhibit 99.1, accession 0000929638-26-003414](https://www.sec.gov/Archives/edgar/data/1179550/000092963826003414/exhibit99-1.htm), report pp. 1–4 and Exhibit B p. B-5. Cutoff July 15, 2026; main tape August 12; report August 31. Intended population 86,236 loans; sample 361. The report's definition of the Title IV school-code list points to the August 2026 edition, whose publication date is July 29. The independent [FSA APP-26-10 announcement](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-07-29/2026-27-federal-school-code-list-participating-schools-august-2026) confirms the date and describes quarterly updates and school/location name and address changes. The [May edition](https://fsapartners.ed.gov/knowledge-center/library/application-processing-information/2026-04-29/2026-27-federal-school-code-list-participating-schools-may-2026) was posted April 29, with page modification July 29. August publication is 14 days after cutoff; May publication is 77 days before cutoff. Exact effective dates of individual school changes, original workbook bytes, download timestamps, first availability and filing acceptance are unrecovered. Do not backdate the later list.

Exhibit B, School Type 2, directs comparison to servicing school-type fields, school-type change documentation, and the federal list; a non-00 suffix triggers a branch-specific lookup. School Type 1 is a separate field. No school-specific discrepancy is reported. A post-cutoff directory may legitimately corroborate historical status, but neither its publication date nor its entries alone establish a particular school's cutoff or origination status. No CIP, credential, loan award or professional-degree classification follows from this check.

## Payment predicate versus obligation

Exhibit B p. B-5, Days Past Due: the printed first branch returns zero when a payment is posted in the billing cycle containing the cutoff; otherwise it uses elapsed days since the latest cycle date associated with a posted payment. The printed first branch does not explicitly specify the amount, satisfaction of arrears, or application order; underlying field semantics and posting rules may supply those conditions. Contractual Interest Rate on the same page uses a strictly pre-cutoff autopay start to add two servicing benefit fields to the displayed rate; otherwise it compares the displayed rate. This is a reconstruction instruction, not authorization of the interest or discount, and not the federal temporary auto-pay programme.

The separate [Navient Holdings Form 10-Q, accession 0001193125-26-447663](https://www.sec.gov/Archives/edgar/data/2152623/000119312526447663/navi-20260930.htm), September 30 measurement, November 4 filing, Private Education Loan Portfolio Performance footnote (3) and Note 4 (pp. 58–60), defines delinquency by contractual due dates and school type at origination. Corporate accounting perimeter differs from NAVSL trust collateral; the 10-Q is a downstream comparator, not independent assurance of the tape. Its exclusion of held-for-sale and fair-value balances further precludes a direct crosswalk. No contradictory offering representation recovered.

Synthetic sensitivity ONLY: if a $100 scheduled payment has passed due and a $1 receipt is posted within the same cycle, with no waiver, other credits or modifications, the remaining amount is $99. If the servicing field admits this partial receipt into the printed first branch, it returns zero days. The actual field might exclude such receipts; no evidence of an actual case. No borrower data. Do not infer a population defect or dollar exposure. Five deterministic checks passed:
```js
const day=(a,b)=>(Date.parse(b)-Date.parse(a))/86400000;
if(![day("2026-07-15","2026-07-29")===14,
 day("2026-04-29","2026-07-15")===77,
 day("2026-07-15","2026-08-12")===28,
 day("2026-08-12","2026-08-31")===19,
 10000-100===9900].every(Boolean)) throw Error("check");
```
Last check uses integer cents, not actual cash. Reported exceptions remain the two document attributes on one sampled loan, as in the prior record.

## Accountability

HPK–GER / HM87 / JM76: original agreement, dated change/notice, authorized actor and field semantics precede cutoff reconstruction, AUP comparison, final collateral owner/servicer and security representation. GH83/Î_N remains unknown; no duplicate capitalization. Rights-first Delta Bingo and Round 7: preserve correction rights, no backdating or market claim from a synthetic scenario. Needed: both dated FSA workbooks and historical school/branch status, actual payment field dictionary, partial-payment allocation and effective dates, final collateral crosswalk, executed agreements, CUSIPs, disclosure delivery and actual remedy. No violation, scienter, standing, loss or quantified exposure found. SEC disclosure competence distinct from state contract/consumer authority. No external action.