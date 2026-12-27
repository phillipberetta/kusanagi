# NAVEL first-payment date: agreement-directed priority is not a due-date determination

Reviewed 2026-12-27. Historical source comparison, not a new issuance or correction. Parent 4b3e13121b7691ee86c48bf8055cacad8811cd7a. Supplements [status/phase](2026-12-27-navel-loan-status-repayment-phase-perimeters.md), [frequency overlap](2026-12-23-navel-payment-frequency-overlap.md) and [remaining amortizing term and tolerance](2026-12-10-navel-2026a-amortizing-term-vintages.md). Repository search for the active-date field returned no results; search coverage is not exhaustive. Earlier records cite the priority provision but do not reproduce the following date fixture.

## Primary records and comparison

- [NAVEL 2025-A, SEC accession 0000929638-25-002193, Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/2071239/000092963825002193/exhibit99-1.htm), p.1 threshold, Procedure B, Exhibit B p.B-1 First Payment Date. Signed June 6, 2025; April 27 cutoff; May 30 data file; 23,871 intended loans.
- [NAVEL 2026-A, SEC accession 0000929638-26-001479, Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/2071239/000092963826001479/exhibit99-1.htm), p.2 threshold, Procedure B/C, Exhibit B p.B-1 First Payment Date. Signed April 13, 2026; March 2 cutoff; March 18 initial and April 12 revised files; 25,149 intended loans. Repeated sample is not an independent draw. Exact acceptance/first availability and source-byte hashes remain unrecovered. Two originals establish identical printed rules, not independent validation of underlying loan data.

Both exhibits specify an agreement-directed ordered procedure for the first-payment date, with a two-day comparison tolerance. Distinguish the four printed paths, paraphrased here:
1. For seven enumerated repayment types or an original blank in BS3 MISC FIELD 2, take the BS5 first-active date.
2. For the D-prefixed four-character pattern, if EDH repayment start is no later than the first-active date, take the first-active date.
3. For that pattern with repayment start later than first-active date, use the first cycle in the following month with the specified one-day increment.
4. For a cycle after repayment start, use the first subsequent cycle with the specified one-day increment.

The last two paths need not yield the same candidate date. The report explicitly describes progressing through instructions until agreement, rather than necessarily selecting an independently determined first applicable branch. Procedure B also lists the NM CC #12 field as a source. The report does not publish branch frequencies, failed earlier comparisons, actual calendar definition, or the underlying contract and dated receipt. Treat the direction and placement of the one-day adjustment in the following example as an illustrative reading, not recovered production code. A blank explicitly listed as a repayment type is not equivalent to an unrecovered type.

## Deterministic fixture (synthetic, not collateral)

Assume a D-pattern code, first-active March 1, repayment start March 10, and cycles March 20 and April 20, 2026. On the illustrative reading that the increment is applied to the selected cycle, path 3 produces April 21 while path 4 produces March 21, 31 days apart. Each is within tolerance of a different hypothetical tape value. This illustrates why the two-day threshold bounds differences from the chosen comparator, not from every eligible source candidate. It does not establish that path 4 was used after a failed path 3 in production. No sample identifiers, actual date changes, frequencies, dollar loss or implied authorization.

```js
const days=(a,b)=>(Date.parse(b)-Date.parse(a))/86400000;
const plus=(a,n)=>new Date(Date.parse(a)+n*86400000).toISOString().slice(0,10);
const agreement=(tape,candidate)=>tape===null||candidate===null?null:Math.abs(days(tape,candidate))<=2;
const active="2026-03-01", begin="2026-03-10", marchCycle="2026-03-20", aprilCycle="2026-04-20";
const c=plus(aprilCycle,1), d=plus(marchCycle,1);
const checks=[days(active,begin)>0,days(begin,marchCycle)>0,c==="2026-04-21",d==="2026-03-21",days(d,c)===31,agreement("2026-04-23",c)===true,agreement("2026-04-24",c)===false,agreement(d,c)===false,agreement(d,d)===true,agreement(null,d)===null];
if(!checks.every(Boolean))throw Error("fixture");
```

Ten deterministic assertions executed.

## Performance and downstream perimeter

[Earnest first-payment help](https://help.earnest.com/hc/en-us/articles/360000523388-When-Will-My-First-Payment-be-Due-Repaying-Your-Loan) separately describes estimated versus billed dates for refinance loans and directs active private student loan customers to MOHELA. [Earnest payment reflection help](https://help.earnest.com/hc/en-us/articles/360061239433-When-Will-My-Payment-Reflect-in-My-Payment-Account-and-Online-Dashboard-Repaying-Your-Loan) distinguishes scheduling, credit and processing for its covered products. Undated operational pages, retrieved Dec 27; neither independently establishes historical NAVEL contract terms or actual performance. [DBRS final ratings May 4](https://dbrs.morningstar.com/research/480259/morningstar-dbrs-finalizes-provisional-credit-ratings-on-navient-education-loan-trust-2026-a) identifies NAVEL 2026-A notes and enhancement; no exact security-level first-payment representation recovered. No CUSIP inference.

HPK–GER/HM87 pp.312–313/JM76 Figs.2/4: separate agreement under a comparator from contractual entitlement, scheduled obligation, actual performance and market claim. GH83/Î_N: first-active, repayment-start, billing and actual payment dates are not independent capitalization triggers; no double counting. Rights-first Delta Bingo and Round 7: preserve contemporaneous instructions, applicable branch and tape vintage; no backdating. Need executed loan terms, original date fields and cycle calendars, ordered branch-attempt logs, original and final tape values, dated notices/actual receipts, owner/servicer/recourse agreements, final offering disclosures and correction records. Potential SEC disclosure review is separate from state consumer/contract claims. No legal injury, scienter, purchase/sale, reliance, causation or violation established.

## Current checkpoint coverage

Main head, README, major-answers correction ledger, evidence directory and targeted records, recent commits, spot JSON and rendered embedded JSON reviewed; full parsed parity confirmed. Targeted Supreme Court, district/circuit, DOJ, agency/oversight, SEC, advocacy and six-state searches did not verify a new operative judgment or funding event, but coverage remains incomplete. [Havens ECF 36](https://www.govinfo.gov/app/details/USCOURTS-dcd-1_26-cv-00816/USCOURTS-dcd-1_26-cv-00816-0) dated Nov 18 still separates interim relief and dismissal motion in recovered vintage; no subsequent ruling verified. No new Missouri §1082 judgment verified. [FSA](https://studentaid.gov/articles/prepare-for-payments/) and [CRI](https://cri.studentaid.gov/content/autodebit) reconfirm Dec 31 2026 23:59 ET (CRI), active repayment and enrollment continuity, benefit through June 30 2028; total 100 bp, 75 incremental above 25 standard. [Aidvantage repayment center](https://aidvantage.studentaid.gov/federal-loan-repayment-center) indexed yesterday retains typical 15-business-day processing; direct page extraction is navigation only. [ED Sept 29 announcement](https://www.ed.gov/about/news/press-release/us-department-of-education-extends-enrollment-period-student-loan-interest-rate-reduction) indexed statement recovered, direct retrieval failed. No new extension or delayed-processing cure verified; do not infer submission or actual acceptance. [FRED](https://fred.stlouisfed.org/series/DGS10) Dec 22 observation 5.02%, Dec 23 displayed update 15:16 CST; next release Dec 28. [Board H.15](https://www.federalreserve.gov/releases/h15/) Dec 23 release corroborates. [Treasury](https://home.treasury.gov/) Dec 24 separate CMT10 5.04%. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) landing page and daily workbook separately retried; workbook inaccessible, value and dates null. No new spot input or publication date inferred, no application changes, no full regression run. No account access or external action; independent tasks unchanged.
