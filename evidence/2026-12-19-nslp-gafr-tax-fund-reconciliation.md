# Nebraska NSLP — FY25 GAFR and nonprofit reporting perimeter

Reviewed 2026-12-19; historical reconciliation, not a new payment, authorization or disclosure event. Parent 4fb59ed091f947f639b41f183d2904e7b1a6d04b. Extends [NSLP VFA vintages](2026-12-09-nslp-vfa-incentive-assignment-vintages.md) and [ECMC GAFR comparison](2026-12-07-ecmc-gafr-compensation-reconciliation.md). No prior observations overwritten.

## Public records and vintages

- [FSA financial publications](https://fsapartners.ed.gov/knowledge-center/topics/financial-partners/publications), ED Forms 2000 heading dated August 5, 2026; FY24 and FY25 share the [FY24-named PDF URL](https://fsapartners.ed.gov/sites/default/files/2025-08/EDForms2000DataFY24AnnualReport.pdf). The Nebraska page (PDF page 6, visually inspected) explicitly labels each section FY25 and footer source GAFR 9/30/25. Use content vintage rather than URL; previously identified link issue is not a second discrepancy. Exact first availability and bytes unrecovered.
- [ProPublica IRS-derived entity return index](https://projects.propublica.org/nonprofits/organizations/363514573): NSLP EIN 36-3514573, FY ended 2025-09-30, return filed 2026-08-11, object 202632239349301343. FY24 filing dated 2025-05-27, object 202531479349300018. [FY25 line-level public extraction](https://philanthropy.org/990/report/363514573/nebraska-student-loan-program-inc), Parts VIII, X, XI, Schedule O, and [PlainCharity extraction](https://plaincharity.com/org/363514573), Part I, corroborate the tax-return totals; [Impala extraction](https://impala.digital/public/profiles/36-3514573/financials/income-statement) corroborates grant/program classification and expenses. These are separately rendered extracts of the same underlying filing, not independent audits; original XML/PDF download attempts failed. Source line XI-5 is presently recovered from the line-level extraction alone, independently checked against the GAFR arithmetic below. First public availability unknown.
- [FY25 FAC audit index](https://projects.propublica.org/nonprofits/display_audit/2025-09-GSAFAC-0000391934), report ID 2025-09-GSAFAC-0000391934; [FY24 index](https://projects.propublica.org/nonprofits/display_audit/2024-09-GSAFAC-0000344983). Both underlying audit PDF downloads failed; no audit finding or audit clearance asserted. The FY25 secondary FAC summary reports about $50.6m in federal awards expended (ALN 84.032), numerically consistent at displayed precision with GAFR AR-17, not proof of identical scope. Exact SEFA and notes unrecovered.

## Original reported amounts and arithmetic (USD)

| Measure | GAFR FY25 | IRS-derived FY25 |
|---|---:|---:|
| Opening operating fund AR-29 / net assets XI-4 | 21,105,332 | 21,105,329 |
| AMF AR-32 | 704,653 | null |
| Collection retention AR-34 | 24 | null |
| Investment income AR-35 | 846,206 | 798,908 (VIII-3) |
| Other revenue AR-36 | 9,221,470 | null |
| Government grants VIII-1e | null | 8,345,910 |
| Program service revenue VIII-2 | null | 1,580,236 |
| Gain on asset sales VIII-7 | null | 2,377 |
| Unrealized investment gain XI-5 | null | 44,922 |
| Operating expenses AR-38 / IX-25 | 6,628,782 | 6,628,780 |
| Closing operating fund AR-40 / XI-10 | 25,248,903 | 25,248,902 |

GAFR AR-30/31/33/37/39/41/42 each printed zero. All other nulls are unmapped rather than imputed. GAFR aggregate operating revenue = $10,772,353; tax revenue $10,727,431 plus unrealized gain $44,922 = exactly the same amount. Opening fund differs by $3; expenses by $2; ending fund by $1, consistent with whole-dollar reporting tolerance and the accounting bridge. GAFR operating fund increase $4,143,571 versus tax net asset increase $4,143,573. Investment-category comparison differs by minus $1 if the tax sale gain and unrealized gain are included; remaining operating-revenue categories differ by plus $1 under that conditional grouping. This is aggregate cross-source reconciliation, not evidence of the allocation of any individual receipt. The grant and service line totals cannot establish which amounts are SAMF/SRF or actual collections. The FY26 guide discussed in the earlier ECMC record is not retroactive proof of FY25 classification.

Federal Fund AR-15 6,244,927; AR-16 301,149; AR-17 50,628,589; AR-18 5,718; AR-19 0; AR-20 2,318,088; AR-21 50,441,253; AR-22/23/24 each 0; AR-25 2,318,088; AR-26 6,739,130. AR-27/28 both 0. Balance sheet AR-48 6,672,571; AR-51 494,374; AR-53 247,152; AR-54 180,663; all other inputs AR-49/50/52/55/56 zero; AR-57 6,739,130. Both federal fund identities reconcile exactly. Reinsurance less claims expense = $187,336, not margin or actual cash retained by NSLP. Separate fund ownership under [20 USC 1072a(e)](https://uscode.house.gov/us/usc/119-121/t20/s1072a/) and [1072b(e)](https://uscode.house.gov/us/usc/119-136/t20/s1072b/); [34 CFR 682.419](https://www.law.cornell.edu/cfr/text/34/682.419) separately states federal fund fiduciary obligations. Operating-fund ownership has statutory exceptions. Do not add federal fund to NSLP unrestricted net assets, or treat reinsurance as corporate income. [2 CFR 200.502(a)–(d)](https://www.law.cornell.edu/cfr/text/2/200.502) defines federal awards expended separately from cash or tax revenue; exact NSLP SEFA calculation remains unknown.

## Reproducibility

```js
const checks=[
6244927+301149+50628589+5718+2318088-50441253-2318088===6739130,
6672571+494374-247152-180663===6739130,
21105332+704653+24+846206+9221470-6628782===25248903,
704653+24+846206+9221470===10772353,
10727431+44922===10772353,
21105329+4098651+44922===25248902,
33760893-8511991===25248902,
25248903-25248902===1,
21105332-21105329===3,
6628782-6628780===2,
704653+24+9221470-(8345910+1580236)===1,
846206-(798908+2377+44922)===-1,
50628589-50441253===187336];
if(!checks.every(Boolean))throw Error("reconciliation");
```

13 assertions passed. No application code changed or full suite run. This is a negative control for mistaking source-specific accounting perimeters for unexplained losses. Neither guarantee claims nor published fee categories establish actual borrower payments, remedies, securities exposure or compensation authority. No misconduct or affirmative audit assurance inferred.

HPK–GER, HM87 pp.312–313/JM76 Figs.2/4, GH83/Î_N, rights-first Delta Bingo and Round 7 ATM/no backdating: distinguish reserve ownership, accrued lawful claims, collection authorization, actual remittances, borrower credits, fee entitlements and security-specific representation. Theta uncertainty and gamma allocation remain distinct from operative law. Next gate: original FY25 tax filing, audited statements and SEFA, signed Form 2000 and monthly itemization of AR-32/34/36, VFA certified fee bases, written authorization, actual refund and lender/servicer/guarantor account reconciliations. ED/FSA and OIG have federal program oversight competence; no external action or individual information. Nebraska institutional subject only.

Coverage: README, major answers correction ledger, both spot files, evidence directory and relevant records, recent commits and head inspected. Targeted Supreme Court, Eighth Circuit Dec18 opinion list, Havens, Missouri, professional-degree, DOJ, FSA, SEC, OIG/GAO, borrower groups and six-state searches found no independently verified new urgent disposition. Direct docket, appellate filings, hearing results and comprehensive state coverage incomplete. [FRED](https://fred.stlouisfed.org/series/DGS10) 4.99% Dec17 observation, Dec18 displayed update 15:16 CST, next release Dec21; [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) and [workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) checked separately; workbook inaccessible, value/dates null, no secondary substitution. No spot change. No independent monitoring settings changed.
