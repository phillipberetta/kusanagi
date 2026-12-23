# NAVEL 2025-A and 2026-A — payment-frequency predicate overlap

Reviewed 2026-12-23; historical recovery, not a new issuer correction. Parent ac902d05123fb393a5f80fd87300d620b77e9859. Supplements [2026-A tape revision](2026-12-10-navel-2026a-amortizing-term-vintages.md) and [NAVSL payment predicate](2026-12-11-navsl-school-code-payment-predicate.md); distinct frequency issue, not another delinquency discrepancy.

## Public records
- [NAVEL 2025-A SEC Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/2071239/000092963825002193/exhibit99-1.htm), accession 0000929638-25-002193, signed June 6, 2025, Exhibit B Payment Frequency, B-1; cutoff April 27, tape May 30, population 23,871. [Issuer closing announcement](https://news.navient.com/news-releases/news-release-details/navient-completes-inaugural-securitization-backed-earnest), June 27, 2025, describes $536m issuance. Closing is not actual repayment.
- [NAVEL 2026-A SEC Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/2071239/000092963826001479/exhibit99-1.htm), accession 0000929638-26-001479, signed April 13, 2026, Exhibit B B-1 and Procedure C p.6; cutoff March 2, initial tape March 18, updated tape April 12, population 25,149, same 360 selected records. Both tapes reported agreement within instructions. [DBRS final ratings May 4](https://dbrs.morningstar.com/research/480259/morningstar-dbrs-finalizes-provisional-credit-ratings-on-navient-education-loan-trust-2026-a), aggregate class balances $549.7m as recorded previously. Exact SEC acceptance and first availability not recovered in this run.
- The two exhibits give identical frequency conditions: biweekly if MISC 13 position 45 on #NM CS equals B OR PREV AUTO PAY FLAG on #CMS equals 0; monthly if that position is not B OR the flag equals A or J. Unlike the immediately following first-payment-date instructions, no express priority-until-agreement appears in this frequency row. Read the alternatives as predicates, not as an allegation of inconsistent production code. Ordered if/else semantics or mutually constrained fields could resolve the ambiguity.
- [Earnest biweekly Auto Pay help](https://help.earnest.com/hc/en-us/articles/360020461534-What-is-Biweekly-Auto-Pay-Repaying-Your-Loan) distinguishes every-14-day payments (26 annually) from semimonthly (24) and describes switching frequency. This is an independently retrieved operational description, not assurance about these pools or historical implementation; it directs active private student loans serviced by MOHELA to MOHELA. Page publication/first availability unknown. Actual contractual amounts, authorization dates, field dictionary and switch processing not recovered.

## Deterministic reproduction
For nonmissing inputs, let b indicate the position equals B, f be one of the three explicitly mentioned flag values. No assumption that these are exhaustive or all combinations feasible. Literal outcomes:
| b | f | Biweekly | Monthly |
|---|---|---|---|
| true | 0 | true | false |
| true | A | true | true |
| true | J | true | true |
| false | 0 | true | true |
| false | A | false | true |
| false | J | false | true |
Three of six synthetic combinations satisfy both predicates, not 50% of loans. Null inputs remain unresolved. Ordered branches may yield unique results, but precedence is not established by this row. Illustrative cash schedule only: 26 payments of $50 vs 12 of $100 totals $1,300 vs $1,200, a $100 difference conditional on those assumed amounts and all payments occurring. No annualized balance, income, spread, loss or actual debit inferred; actual amounts may be adjusted. Eight deterministic checks passed:
```js
const cases=[true,false].flatMap(b=>["0","A","J"].map(f=>({b,f,bi:b||f==="0",monthly:!b||f==="A"||f==="J"})));
const checks=[cases.length===6,cases.filter(x=>x.bi&&x.monthly).length===3,cases.filter(x=>x.bi&&!x.monthly).length===1,cases.filter(x=>!x.bi&&x.monthly).length===2,cases.every(x=>x.bi||x.monthly),26*50===1300,12*100===1200,1300-1200===100];if(!checks.every(Boolean))throw Error("fixture");
```
HPK–GER / HM87 / JM76: separate lawful scheduled obligation, actual payment cadence, AUP tape attribute, and model cash flow; GH83 Î_N and authorization to capitalize not inferred. Delta Bingo and Round 7: preserve dated borrower election, actor, actual field history, posting, correction, owner/servicer/recourse, security and investor delivery; no backdating. Next gate: valid field combinations and precedence specification, dated election and actual debits, aggregate overlap counts and exceptions, final offering materials, CUSIP-level waterfall and any corrected representation. No actual misclassification, legal injury, scienter, purchase/sale nexus, reliance or loss causation established. SEC disclosure review distinct from state consumer/contract oversight. No personal data inspected or external action.

Coverage: main README, protocol corrections, spot JSON/HTML, evidence directory and targeted records and recent commits reviewed. Current docket/ED/oversight/issuer/state searches not exhaustive. December 22 FAFSA reprocessing and professional-degree reply reporting already recorded; no new operative disposition verified. FRED Dec 21 observation 5.02%, Dec 22 update 15:16 CST, H.15 Dec 22 corroborates; no new released DGS10 observation. NY Fed ACM page and workbook checked separately; workbook inaccessible and observation unrecovered. No spot or application changes; no other task changes.
