# Direct Loan rehabilitation — PRA clearance clocks and burden vintages

Reviewed 2026-12-16. Historical source recovery and current calendar boundary, not a new OIRA decision. Parent 489e4299bce79a12120634e698d0d33ea08e5d5f. Extends [rehabilitation instruction evidence](2026-12-16-direct-loan-rehabilitation-instruction-vintages.md); prior file remains unchanged.

## Distinct dates and authorizations

- [91 FR 15605–15606, March 30, FR Doc 2026-06054](https://www.govinfo.gov/content/pkg/FR-2026-03-30/html/2026-06054.htm), docket ED-2026-SCC-0859: extension without change, estimated annual responses 129,027 and hours 35,094. [FSA reproduction](https://fsapartners.ed.gov/knowledge-center/library/federal-registers/2026-03-30/comment-request-federal-direct-loan-program-regulations-forbearance-and-loan-rehabilitation) independently confirms notice vintage.
- [91 FR 36813, June 18, FR Doc 2026-12318](https://www.govinfo.gov/content/pkg/FR-2026-06-18/html/2026-12318.htm), docket ED-2026-SCC-2213: emergency revision, 1,238,097 estimated responses and 4,543,816 estimated hours; public comment deadline July 20. [June 23 correction, 91 FR 37398–37399, FR Doc 2026-12587](https://www.govinfo.gov/content/pkg/FR-2026-06-23/html/2026-12587.htm) changes the June 26 wording from past request date to requested approval deadline. Preserve both notices. [NASFAA July 20 comments listing](https://www.nasfaa.org/ed_regulatory_or_process_issues) independently corroborates stakeholder response; actual comment text not inspected.
- [Reginfo OIRA conclusion, ICR 202606-1845-001, OMB 1845-0119](https://www.reginfo.gov/public/do/PRAViewICR?ref_nbr=202606-1845-001), Brief and OIRA conclusion, Terms of Clearance and Burden: receipt June 18, approval without change June 25, displayed expiration December 31, 2026, six-month emergency clearance with normal resubmission required for continued use. Separate [mobile record](https://mobile.reginfo.gov/public/do/PRAViewICR?ref_nbr=202606-1845-001) agrees. Notice of Action bytes not recovered. [Official document index](https://www.reginfo.gov/public/do/PRAViewDocument?ref_nbr=202606-1845-001) lists June 25 revised emergency memo and June 15 blueprint; contents not recovered.
- [44 USC 3507(j)(2)](https://uscode.house.gov/us/usc/t44/s3507/) limits emergency collection without ordinary statutory compliance to 180 days from receipt, not approval. June 18 + 180 days = December 15; displayed December 31 is 196 elapsed days from receipt. [5 CFR 1320.13(f)](https://www.law.cornell.edu/cfr/text/5/1320.13) still displays 90 days; the statutory amendment history identifies the 1996 change to 180. Do not resolve the legal authority question by choosing the later administrative date. Verify actual NOA, any separate ordinary clearance, extensions or other applicable authority. This is a source-clock reconciliation, not a finding that the collection is invalid. The underlying repayment regulation, right to seek rehabilitation and authority to collect money are separate questions.
- [OMB.report reproduction, ICR 202612-1845-002](https://omb.report/icr/202612-1845-002), Details and Abstract, reports regular resubmission December 2, status Received in OIRA, unchanged form and requested burden, and retention of historical manual application alongside online access. Direct [Reginfo successor record](https://www.reginfo.gov/public/do/PRAViewICR?ref_nbr=202612-1845-002), mobile and supporting document routes were inaccessible; successor status remains provisional, no final approval independently established. The reproduction's [supporting statement object 175453500](https://omb.report/icr/202612-1845-002/doc/175453500) and [application object 175453700](https://omb.report/icr/202612-1845-002/doc/175453700) identify attachments but their text was not recovered. No separate combined IDR application approval or production availability established. Manual channel retention is a plausible explanation for parts of prior FAQ, not a resolution of the formula discrepancy.
- Ordinary renewal rules distinguish [5 CFR 1320.10(e)](https://www.law.cornell.edu/cfr/text/5/1320.10) and [1320.12(a), (b), (c)](https://ecfr.io/Title-5/Section-1320.12), including submission 60 days before expiration for already approved collections and provisions regarding continued collection while pending. The reported December 2 filing is 29 days before displayed expiration; determine applicable lane, actual receipt, notice, and any OIRA transition authorization before concluding noncompliance or interruption. Neither a pending filing nor an expired display alone decides the validity of particular borrower agreements.

## Reproduction and materiality

| Annual estimated burden | Prior | June approved | Change |
|---|---:|---:|---:|
| Responses | 129027 | 1238097 | 1109070 |
| Hours | 35094 | 4543816 | 4508722 |
| Non-hour cost USD | 0 | 111368930 | 111368930 |

These are PRA estimates, not unique borrowers, measured application volume, actual expenses, government expenditure or repayment loss. Source explains expected uptake and revision of time estimates. Federal Register and OIRA agree on estimated responses/hours; no actual throughput inference. Preserve zeros as published only; actual outcomes, costs, combined-form release and correction receipts null. The source reports cost as adjustment in estimate; do not reclassify as payments or incremental facility spread. No source-byte hashes recovered.

```js
const days=(a,b)=>(Date.parse(b)-Date.parse(a))/86400000;
const checks=[days("2026-06-18","2026-12-15")===180,
days("2026-06-18","2026-12-31")===196,
days("2026-12-02","2026-12-31")===29,
1238097-129027===1109070,4543816-35094===4508722,
days("2026-06-18","2026-06-25")===7,
days("2026-12-15","2026-12-31")===16];
if(!checks.every(Boolean)) throw Error("reconciliation");
```

Seven assertions executed successfully. No application, personal data or operational transaction submitted.

## Rights-first next gate

HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4: OIRA collection clearance → dated form/version and authorized ED/BFS actor → valid inputs and calculation → accepted agreement → actual qualifying receipts → rehabilitation and repayment transition → credit correction/refund, if required. Regulatory collection of information is distinct from operational collection of money and from lawful contingent and market claims. Preserve GH83/Î_N, unresolved entitlement branches and Round 7 no-backdating. No security-level exposure assigned. ED/FSA and OIRA should reconcile the clearance basis, displayed expiration, December submission, applicable continuation terms, form versions and publication dates. ED/Treasury OIG can assess actual performance and any borrower impact. No finding of fraud, injury, invalid debt or collection suspension.

Coverage: README, major-answers correction ledger, spot files, evidence inventory, recent ten commits and related REFORM and rehabilitation files inspected. FRED DGS10 Dec. 14 4.86%, released Dec. 15 15:16 CST, independently checked against Board H.15; no new released input. NY Fed ACM page separately checked; workbook unrecovered, null retained. Supreme Court index through Dec. 14; targeted judicial, agency, issuer, advocacy and six-state searches incomplete. REFORM FederalRegister.gov XML rendition now accessible; no new operative rule. No other material operative change established. Independent monitoring tasks and spot files unchanged.
