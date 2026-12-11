# Nellie Mae SAP — settlement, audit closure and cash receipt vintages

Reviewed 2026-12-11; newly recovered historical reconciliation, not a new settlement or new overpayment. Supplements [external audit closure](2026-12-08-ed-external-audit-closure-reconciliation.md). Parent d2241591abb5a69c93e7cd16dfdf93e1e9fd937f. No prior record overwritten.

## Contract and quantified audit finding

[ED-OIG/A03I0006, issued 2009-08-03](https://www.oversight.gov/sites/default/files/documents/reports/2020-06/a03i0006.pdf), printed pp.1–2, 11, 15–17, Tables 6 and 9 (images checked for both tables). Audit period Oct 2003–Sep 2006; affected billing quarters June 2002–June 2005. The 9.5% statutory floor on lender yield for eligible pre-Oct 1993 tax-exempt funding is not borrower APR. OIG found compliance with TTPA and HERA but disputed continuing floor eligibility after particular bonds matured and funding was replaced. Sallie Mae disagreed, relying on the common indenture and agency guidance. OIG reported that ECFC loans associated with 93F were recoded in Feb 2005 with retrospective billing adjustments; NLMA 93B/G/H holding tanks commingled eligible and ineligible loans. [2019 administrative decision](https://www.ed.gov/media/document/2016-42-sa-1pdf-111886.pdf), pp.2–5, 19: NEELMC 1993 bonds were general unsecured obligations, not collateral interests in borrowers' loans; entity and funding source are distinct.

| Audit grouping | Floor SAP paid (93F) or estimated (B/G/H) | Estimated usual SAP | Printed estimated excess |
|---|---:|---:|---:|
| ECFC 93F | 14530092 | 2189599 | 12340492 |
| NLMA 93B/G/H | 10670551 | 632137 | 10038413 |

[Oversight recommendation register](https://www.oversight.gov/reports/audit/special-allowance-payments-sallie-maes-subsidiary-nellie-mae-loans-funded-tax-exempt) corroborates both printed estimates. Recommendation 1.3 seeks further identification; zero quantified there is not evidence of no additional exposure. Each printed aggregate subtraction differs by $1, consistent with rounding; retain printed values, not an inferred correction. No independent loan-level audit.

## Distinct procedural and accounting vintages

- 2013-09-25 FSA determination; 2019-03-07 administrative decision affirmed liability, reserved quantum and excluded pre-June 2002 claims from that proceeding; 2021-01-15 Acting Secretary affirmed liability. [E.D. Va. 1:21-cv-00324, ECF 78, 2022-12-16](https://law.justia.com/cases/federal/district-courts/virginia/vaedce/1%3A2021cv00324/505396/78/), pp.9–10, 17–18, 33–34: APA reliance analysis under Regents; agency decision vacated and remanded, not a holding of statutory entitlement to the subsidy. Other summary judgment arguments rejected.
- [OIG SAR 90, report highlight](https://oig.ed.gov/sites/default/files/reports/2025-08/FY25%20SAR%2090%20%285.27.25%29v100_508_SECURED.pdf#page=6): signed settlement 2024-12-05, agreed payment $15m, all report-related issues resolved. [Navient 2024 10-K/A, accession 0000950170-25-032042, Note 12 OIG Audit](https://www.sec.gov/Archives/edgar/data/1593538/000095017025032042/navi-20241231.htm): reserve initially established in 2014, increased in 2020, reduced to $15m in 2024; company maintained position that billing proper and stated settlement not material to company as a whole. Reserve is not cash receipt. [Secretary's 2025-03-24 dismissal order, 16-42-SA](https://www.ed.gov/media/document/2016-42-sa-dpdf-112219.pdf#page=1) confirms parties' settlement representation and grants joint dismissal.
- [ED management response SAR 90, July 2025, External Table 3 and legend, printed p.10](https://www.ed.gov/media/document/semiannual-report-no-90-110530.pdf#page=14): March 19 2025 data vintage still records $22,378,905 disallowed costs, status 4 (closure in progress), not a cash balance; aggregate recovery language does not identify this payment.
- [OIG SAR 93](https://www.oversight.gov/sites/default/files/documents/reports/2026-12/FY27%20SAR%2093%20%2812.10.26%29v100_508_SECURED.pdf#page=51), Table 5 printed p.45, April–September 2026 reporting period, issued Dec 10 per [OIG release](https://oig.ed.gov/reports/semiannual-report/semiannual-report-congress-no-93): still lists A03I0006, three open recommendations and $22,378,905 potential cost savings. Reconcile this administrative reporting vintage with settlement and dismissal; not an established new debt or breach. Table 5 text recovered; SAR 93 screenshot requests failed. [OIG FY2025 performance report p.5](https://www.oversight.gov/sites/default/files/documents/reports/2026-01/FY26%20Performance%20Results%20FY2025%20%281.14.26%29v100_508_SECURED.pdf#page=5) separately reports the agreed $15m settlement.

Reproduce in JS (integer USD):
```js
const a=12340492,b=10038413,s=15000000;
const checks=[a+b===22378905,a+b-s===7378905,
14530092-2189599-a===1,10670551-632137-b===1];
if(!checks.every(Boolean)) throw Error("reconciliation");
```
Four assertions passed. $7,378,905 is the difference between audit estimates and agreed settlement, NOT a current unpaid amount, realized taxpayer loss, borrower refund or securities loss. Settlement/closure may differ in scope and date. No assumption of either misconduct or completed performance.

HPK–GER / HM87/JM76: statutory subsidy -> dated funding/retirement and recoding -> authorized lender billing -> ED payment -> audit -> disputed reliance/agency determination -> settlement -> actual receipt and closure. GH83/Î_N: no imputed capitalized interest. Rights-first: preserve independent borrower rights, no inferred discharge. Round 7: no retroactive strike or current security exposure; CUSIPs, security linkage, signed settlement text, actual transfer/receipt, AARTS adjustments, recommendation completion and current allocation unrecovered. No inference of fraud, material securities omission, or present liability. ED FSA/CFO/OIG audit follow-up is the relevant competence; separate SEC disclosure review and APA reliance analysis. No contact or filing.

Coverage: targeted Supreme Court order index, Havens, FSA, SEC, OIG/GAO and combined six-state searches; incomplete judicial/agency/state coverage. No fresh auction result verified. FRED DGS10 December 9 4.92%, December 10 15:16 CST update, next release December 11; ACM page reached separately, numerical vintage unrecovered. No spot input revised. Source-byte fingerprints and exact first public availability unrecovered. Existing independent tasks unchanged.
