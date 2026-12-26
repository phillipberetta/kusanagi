# NAVSL 2026-A — cosigner flag, issuer balance denominator and liability perimeters

Reviewed December 26, 2026 (Central). Parent 794c6d3c3b1626c8602fb109ceb9fee07176919b. Historical public-source recovery, not a new issuance, release, defect or borrower event. Extends [document exceptions](2026-12-14-navsl-document-exceptions-and-disbursement-vintage.md) and [security crosswalk](2026-12-12-navsl-2026a-security-identifier-crosswalk.md).

## Distinct observations

- [KPMG NAVSL 2026-A AUP, SEC Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1179550/000092963826003414/exhibit99-1.htm), accession 0000929638-26-003414, pp.1–5 and B-5, Cosigner Flag row: the specified comparison classifies a nonzero secondary identifier field on the #NM CR screen as Y and otherwise N. The text does not separately specify treatment of null, missing or malformed values. This is a screen-field predicate, not a test of the actual contractual obligation, release history or signatory requirements. P.3 excludes signature authentication and signatory requirements; p.5 excludes origination compliance and a broader collateral/payment assessment. July 15 cutoff; August 12 main tape delivery; August 31 signed report; 86,236 intended loans and 361 sampled. Actual input bytes, workpapers, acceptance timestamp and first availability unrecovered. No personal identifiers reproduced. Do not reinterpret the separate prior document exceptions as cosigner exceptions.
- [Navient Holdings 10-Q](https://www.sec.gov/Archives/edgar/data/2152623/000119312526447663/navi-20260930.htm), accession 0001193125-26-447663, signed November 4, 2026; Private Education Loan Portfolio Performance p.23, notes 4–5, and Note 4 pp.58–59, Cosigners rows. The issuer reports quarterly updating of cosigner existence among credit indicators. [Q3 earnings supplement](https://www.sec.gov/Archives/edgar/data/2152623/000119312526447477/navi-ex99_2.htm), accession 0001193125-26-447477, p.12, notes 4–5, independently retrieved, corroborates September and prior-year percentages and supplies a June comparator. Both are issuer disclosures, not independent measurements. Acceptance timestamps, exact first availability and source bytes unrecovered.

| Measurement date | Reported total cosigner % | Reported excluding refinance % | Note 4 with / without / total, USD millions |
| --- | ---: | ---: | --- |
| 2025-09-30 | 32 | 67 | 5071 / 10791 / 15862 |
| 2025-12-31 | 32 | 67 | not recovered here |
| 2026-06-30 | 29 | 66 | not recovered here |
| 2026-09-30 | 21 | 65 | 2692 / 10287 / 12979 |

The Note 4 gross balance denominators reproduce the printed 21% and 32% after rounding. The September 2026 reporting perimeter excludes $2.4bn held for sale and $235m in-school loans at fair value; the June earnings supplement excludes $528m legacy loans held for sale. Reported sequential changes are -8 percentage points overall and -1 excluding refinance; year-on-year -11 and -2. These differences do not measure release counts, probabilities of collection or a common cohort's change. Composition, sale classification, repayment and refinancing may change the denominator; their separate contributions and nonrefinance balance denominators are unrecovered. No subtraction of outstanding balances treated as cash received or loss.

## Independent legal predicate

[15 USC 1650(a)(1), (a)(8), (g), amendment effective-date note](https://uscode.house.gov/us/usc/119-118/t15/s1650/), also [2024 Code](https://www.govinfo.gov/content/pkg/USCODE-2024-title15/html/USCODE-2024-title15-chap41-subchapI-partB-sec1650.htm): the 2018 amendments apply to covered agreements entered into on or after 180 days after May 24, 2018 (November 20, 2018). The statutory cosigner definition includes qualifying uncompensated liability and contains an exclusion for obligations under private education loans consolidating preexisting private education loans; do not generalize the exclusion to every refinance. Subsection (g) bars default/acceleration against a student solely on cosigner death or bankruptcy; it separately requires covered holder release within a reasonable timeframe upon notice of student death and holder/servicer notification of the release. [CFPB cosigner-release guidance](https://www.consumerfinance.gov/ask-cfpb/if-i-co-signed-for-a-private-student-loan-can-i-be-released-from-the-loan-en-619/), reviewed September 24, 2024, describes separate contractual release possibilities. These predicates require loan type, executed agreement, applicable law vintage, event, notice and performance. No actual release, legal liability or default inferred from Y or N.

## Deterministic checks

```js
const checks=[2692+10287===12979,5071+10791===15862,
 Math.round(100*2692/12979)===21,Math.round(100*5071/15862)===32,
 21-29===-8,65-66===-1,21-32===-11,65-67===-2,
 (Date.parse("2018-11-20")-Date.parse("2018-05-24"))/86400000===180,
 100-25===75];
if(!checks.every(Boolean))throw Error("fixture");
```

Ten deterministic assertions passed. HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4, GH83/Î_N, rights-first Delta Bingo and Round 7 ATM/no-backdating: agreement and statutory vintage → dated event/notice → authorized holder and servicer → actual release or correction → field history and cutoff tape → final collateral, ownership and recourse → specific representation and security → beneficiary/liability bearer and actual payment. A/B CUSIPs 63943QAA8 / 63943QAB6 are prior recovered identifiers, not a linkage of these enterprise balances or sampled flags to either class. Do not count the same obligation for both obligors as two assets or infer capitalized interest from a flag. Obtain privacy-screened aggregate source definitions, release/notification performance, final collateral and disclosure crosswalk; no finding on misstatement, scienter, standing, reliance or loss. CFPB/state consumer-credit competence distinct from SEC ABS disclosure. No external action.

## Priority coverage

README, major-answers correction history, checkpoint protocol, both spot files, current tree (453 entries; 439 under evidence/), ten recent commits and relevant evidence inspected. Targeted current Supreme Court, Havens/Missouri, professional-degree, DOJ, ED/FSA, GAO/OIG, SEC/issuer, advocacy and Kansas, Missouri, Nebraska, Arkansas, Iowa and South Carolina searches yielded incomplete coverage. Havens ECF 36 November 18 preliminary-relief denial remains prior evidence; final dismissal disposition and complete dockets unrecovered. No new SLM 2003-1 corrective filing or actual remarketing result established. No new verified urgent development from these searches; not exhaustive coverage.

[Aidvantage repayment center](https://aidvantage.studentaid.gov/federal-loan-repayment-center), [ED September 29 extension](https://www.ed.gov/about/news/press-release/us-department-of-education-extends-enrollment-period-student-loan-interest-rate-reduction), [FSA SAVE FAQ](https://studentaid.gov/articles/save/) and [CRI Auto Debit](https://cri.studentaid.gov/content/autodebit) checked. Indexed Aidvantage wording retains typical 15-business-day processing and plan-display gate; direct renderer did not expose expanded answers. Existing December 24 production capture remains the stronger historical record. December 31 23:59 ET cutoff and June 30 2028 duration unchanged in recovered instructions, 100 annual bp total/75 incremental. No new extension, delay cure or actual enrollment/rate performance recovered; prior stale specimen and dispatch discrepancy not counted again.

[FRED DGS10](https://fred.stlouisfed.org/series/DGS10) Dec 22 5.02%, Dec 23 15:16 CST update, next release Dec 28; [Board H.15](https://www.federalreserve.gov/releases/h15/) Dec 23 release corroborates. Treasury dynamic rendering did not expose new rows; last recovered Dec 24 CMT10 5.04% remains dated, separate observation. [NY Fed ACM landing](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) and [daily workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) separately checked; workbook inaccessible, value and dates remain null. No new spot inputs; no application edits, full test-suite claim, or independent task changes.
