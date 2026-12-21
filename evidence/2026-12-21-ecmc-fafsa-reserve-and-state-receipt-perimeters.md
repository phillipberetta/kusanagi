# ECMC FAFSA support — reserve authorization, state receipts and performance

Reviewed December 21, 2026; historical recovery, not a new funding event. Base fb5819ee4deffbf3e7c32d274d702abdd68018ce. Supplements [ECMC II reserve roll-forward](2026-12-21-ecmc-fy21-25-federal-fund-rollforward.md); no attribution of these grants to specific AR-20/25 entries.

## Federal authorization and accountability

[FSA GENERAL-24-09](https://fsapartners.ed.gov/fsa-print/publication/1005716), February 9, 2024, funding section, describes the February 5 College Support Strategy and $50m federal funding authorization through ECMC for institutional support. ED expressly distinguishes itself from the parties to ECMC's agreements with NASFAA and Partnership for Education Advancement. This is an authorization, not a disbursement total. [FSA Fast News](https://fsapartners.ed.gov/fsa-print/topic_page/1005809), May 17 and May 24, confirms the May 6 Student Support Strategy, up to $50m, and reports over 65 organizations receiving funds by May 24. Distinct purposes and announcement dates; actual obligations, overlap, entity-level accounting allocation and total payments remain null. Do not add two announcements as cash spent.

[Senate Report 118-207](https://www.govinfo.gov/content/pkg/CRPT-118srpt207/html/CRPT-118srpt207.htm), ordered printed August 1, 2024, heading FAFSA Student Support Strategy (HTML lines 16229–44), specifically identifies the Federal Student Loan Reserve Fund and requests an ED report within 120 days on obligations, awards, grantee selection, expenditures, measurement and incremental FAFSA completions. Committee report language, not a verified statutory deadline or evidence of noncompliance. The requested report and underlying signed authorization remain unrecovered.

## Kansas — different named funding entity, same-document discrepancy

[KBOR FY2026 budget request](https://kansasregents.gov/resources/PDF/Legislative_Reports/2024/FY_2026_Kansas_Board_of_Regents_Budget_Request.pdf#page=130), DA-404 printed p.125 (PDF p.130), agency 00561, fund 2525-2534, report generation 2024-09-30 11:11:54 (timezone unknown). Original USD as printed; [Division of Budget copy](https://budget.kansas.gov/wp-content/uploads/561-Board-of-Regents.pdf#page=130) agrees in indexed text. Page images verified for p.125 and [DA-405 printed p.142](https://kansasregents.gov/resources/PDF/Legislative_Reports/2024/FY_2026_Kansas_Board_of_Regents_Budget_Request.pdf#page=147).

| Field | FY24 actual | FY25 adjusted request | FY26 adjusted request | FY27 adjusted request |
|---|---:|---:|---:|---:|
| Cash forward 40007 | 0 | 55000 | 0 | 0 |
| Operating grants 441010 | 55000 | 0 | 0 | 0 |
| Total available | 55000 | 55000 | 0 | 0 |
| Total expenditures | 0 | 55000 | 0 | 0 |
| Balance forward | 55000 | 0 | 0 | 0 |

DA-405 receipt explanation instead records FY24 fund revenue $50,000 and FY25 $0, naming ECMC Foundation as grantor for FAFSA marketing. Difference $5,000 (10% of DA-405 amount). DA-404 reconciles internally; no unique corrected figure, cause, or cash loss established. DA-406/410 printed p.156 independently within the document corroborates FY24 zero expenditure and FY25 $55,000 request (indexed text). The two FY24 revenue values are conflicting representations of the same fund, not additive. The FY25 budget is not actual expenditure. Separate grant instrument, deposit ledger, adjusting entry, FY25 actual and closeout not recovered. ECMC Foundation naming does not prove that this fund was financed by the federal reserve or by either federal initiative.

## Iowa — distinct award and operation clocks

[Iowa Department of Education, August 14, 2024](https://educate.iowa.gov/press-release/2024-08-14/iowa-department-education-awarded-over-276000-federal-funds-aid-statewide-fafsa-completion-efforts) reports a federal award exceeding $276,000 administered by ECMC through the Student Support Strategy, and 21 summer transition associates, described as a 50% staffing increase. If exact, implied prior count 14 and increase 7; not independently measured. Amount is a lower bound, not exact payment or expenditures. [Iowa College Student Aid Commission meeting book, January 9, 2026](https://educate.iowa.gov/media/12233/download?inline=#page=85), p.85 (image checked), reports a PAI grant period beginning May 2024, funds received late June 2024, operational activity commencing and ending FY25; website and promotional materials reported. This independently located recipient-side chronology distinguishes award period, receipt and operation. PAI is a separate nonprofit established by the commission. Its amount and overlap with the department award remain unknown; no addition or inference of grant closeout from completed operations. Neither staffing nor marketing establishes incremental processed FAFSA forms, enrollment, or actual aid disbursement.

## Deterministic reproduction

```js
const checks=[0+55000===55000,55000-0===55000,55000+0-55000===0,
55000-50000===5000,(55000-50000)/50000===0.1,21/1.5===14,21-14===7];
if(!checks.every(Boolean))throw Error("reconciliation");
```
Seven assertions passed. Source printed zeros distinguished from missing actuals. Source-byte hashes and exact first availability unavailable.

## Missing-record and competence gate

ED/FSA financial-partner oversight and OIG: signed reserve authorization and account-level fund classification, executed awards, payments, returned balances, reconciled performance and congressional report. Kansas Board of Regents / Division of Budget: reconcile DA-404 vs DA-405 with actual FY25 ledger and grantor identity. Iowa Commission / PAI: separate grant receipts, expenditures and final report. FAFSA submission, processed eligibility, award, origination and disbursement are distinct transitions. No security/CUSIP linkage or issuer representation established here; no quantified effect on guarantee support, borrower burden, loss, scienter, standing, purchase/sale, reliance or causation. No automatic referral or external action. HPK–GER, HM87 pp.312–313/JM76 Figs.2/4, GH83/Î_N, rights-first Delta Bingo and Round 7 ATM/no-backdating constraints retained. No inferred capitalization or allocation of reserve expenses.

Coverage: README, major-answers corrections, evidence tree, recent commits and spot files inspected. Fresh targeted judicial, ED/FSA, DOJ, OIG/GAO, issuer, advocacy and six-state searches did not verify an additional urgent change; comprehensive dockets, professional-degree December 18 hearing outcome and December 15 OIG report body remain unrecovered. FRED [DGS10](https://fred.stlouisfed.org/series/DGS10) December 17 4.99%, December 18 displayed release 15:16 CST, H.15 agrees; next release December 21. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately checked, workbook inaccessible, numeric observation and vintage null. No spot or application changes; other tasks unchanged.
