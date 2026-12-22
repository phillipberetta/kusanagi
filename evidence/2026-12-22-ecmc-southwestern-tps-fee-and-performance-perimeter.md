# ECMC — institutional third-party servicing perimeter (historical recovery)

Reviewed December 22, 2026. This is historical contract/board-record recovery, not a new event, violation, or actual collection. Separate from ECMC's federal FFEL guaranty and VFA activities. Parent inspected: 966d0cfc7d4726551525983dabb643eaeeb2ff31. No prior observation overwritten.

## Source records and dates

- [Southwestern Community College District, July 21, 2025 meeting minutes, item 21.9, PDF p.25](https://swccd.diligent.community/document/83372dfe-065a-41f1-8277-ee89c22ef121#page=25): board record marks ratification carried for agreement 14245.25, default prevention of federally guaranteed student loans, effective July 1, 2025 through June 30, 2028, not to exceed $45,300. The public copy bears a draft watermark.
- [August 18, 2025 minutes, item 8.2](https://swccdedu.community.diligentoneplatform.com/document/e145a397-4268-4ab3-9370-c74a2fc26159/#page=4) separately records adoption of the July 21 minutes, 4–0. The August 18 agenda item independently identifies the draft as the public attachment. No executed signature dates or exact first publication timestamps recovered.
- [Public board attachment, ECMC #25-0417, agreement 14245.25](https://swccd.diligent.community/document/5fb79dd6-688c-48b6-b776-e312af24f55f/#page=10), p.1 effective date and legal entity, pp.9–10 order form, p.10 §§II–IV: $15,100 annual fee for contracted services; school data-delivery or written data-provider authorization alternative. Signature/date fields in the publicly posted order are blank. This attachment is marked proprietary; only minimum public institutional accountability facts are summarized here, not the attachment, individual information, underlying borrower records or software details. No signature, authorization, data delivery, invoice, disbursement or performance inferred. PDF page images of July minutes and order fee reviewed; August approval recovered from parsed minutes. Original bytes/hash and publication vintages not established.

## Reconciliation (USD; fee object only)

| Field | Published | Derived |
|---|---:|---:|
| Annual fee | 15100 | — |
| Board not-to-exceed amount | 45300 | — |
| Three annual fees | — | 45300 |
| Unexplained difference in base fee vs cap | — | 0 |
| Actual paid amount | null | null |

The arithmetic is a reconciliation of the stated base fee against the board authorization, not a payment finding. Change orders and any other charges require their own evidence. The board ratification is 20 calendar days after stated effective date, and minutes adoption 28 days after ratification. These are event gaps, not a finding of missed notification; contract entry date and reporting trigger remain unknown.

```js
const annual=15100,cap=45300,start="2025-07-01",ratification="2025-07-21",approval="2025-08-18";
const checks=[annual*3===cap,cap-annual*3===0,Date.parse(ratification)-Date.parse(start)===20*86400000,Date.parse(approval)-Date.parse(ratification)===28*86400000];
if(!checks.every(Boolean))throw Error("reconciliation");
```

Four deterministic assertions passed at review. No application code changed.

## Accountability chain and limits

Attachment §13.1–2 (p.6) acknowledges ECMC's third-party servicer (TPS) status for certain contracted services and states shared liability for violations arising solely from those ECMC services. [34 CFR 668.25(c)(1)–(5), (e)](https://www.ecfr.gov/current/title-34/subtitle-B/chapter-VI/part-668/subpart-B/section-668.25) provides the governing contract predicates, including liability to the Secretary for violations by the servicer, return of records and funds upon applicable cessation, institutional notification within ten days of specified contract changes, and provision of the contract on request. The agreement wording is not a determination that any violation occurred, a direct borrower damages right, or a waiver of operative regulatory obligations. [2026–27 FSA Handbook, vol.2 ch.3, Third-Party Servicer](https://fsapartners.ed.gov/knowledge-center/fsa-handbook/2026-2027/vol2/ch3-title-iv-administrative-and-related-requirements) specifically identifies default-aversion functions; [FSA TPS oversight page](https://fsapartners.ed.gov/title-iv-program-eligibility/third-party-servicers) describes servicer reporting. Do not rely on rescinded GEN-23-03 (rescission dated November 14, 2024).

Keep school fee authorization distinct from VFA compensation, guarantee funds, federal borrower-payment authority and loan servicing. Documented chain: institution -> board authorization and school contract/order -> authorized NSLDS reports (SCHPR1/DELQ01) or written authorization alternative -> actual delivery unknown -> counseling/repayment assistance -> authorized loan servicer or holder determination -> account transition/actual payment -> correction and remedy. Ownership, loan-by-loan guarantor, actual report access, outreach, repayment selection, account adjustments, fees paid, and performance outcomes remain null. No security/CUSIP assigned, no asset or fee aggregation with the federal guaranty fund. See [VFA performance controls](2026-12-14-vfa-performance-and-outsourcing-controls.md) and [FY2025 tax-return perimeter](2026-12-22-ecmc-cy25-tax-return-aggregate-perimeter.md). A completed procurement action or reduction in measured defaults is not proof of correct account-level treatment.

Next records: executed agreement and amendments; E-App/TPS notice timestamps; provider-approved authorization and input receipt control totals; invoices and public disbursement ledger; applicable independent TPS compliance audit; deidentified reconciliation of counseling and actual authorized account transitions. California district procurement/financial-aid oversight and ED/FSA TPS Oversight/OIG competence distinct from FFEL financial-partner oversight. No external contact. No fraud, standing, reliance, scienter, security loss or borrower injury inferred. HPK–GER, HM87/JM76, GH83/Î_N, rights-first Delta Bingo and Round 7 ATM/no-backdating preserved.

Coverage: targeted current court, agency, issuer, advocacy and six-state public searches did not establish a new urgent operative development; not comprehensive docket or state coverage. DGS10 Dec 18 observation 4.98%, Dec 21 3:17 PM CST displayed update [FRED](https://fred.stlouisfed.org/series/DGS10); separate Dec 21 Treasury CMT 5.02% [Treasury](https://home.treasury.gov/) corroborated. NY Fed ACM landing page checked and primary workbook not recovered; no inferred input. December 15 OIG report body remains inaccessible. Spot files and independent task settings unchanged. Full application tests not run.
