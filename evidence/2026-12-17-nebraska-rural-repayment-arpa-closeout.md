# Nebraska rural health loan repayment — ARPA use deadline and award-status denominator

Reviewed 2026-12-17; base 27c6112f7f91b972d91a4bf1510da9c1195c5a4f. Historical source recovery with prospective statutory closeout date, not new enactment. Extends the [Kansas service/reporting comparison](2026-12-16-kansas-slrp-reporting-form-vintage.md) without combining the programs.

## Funding authority and deadline

- [Nebraska Rev. Stat. §71-5668(2)–(6)](https://www.nebraskalegislature.gov/laws/statutes.php?statute=71-5668): for the July 1, 2022–December 31, 2024 agreement window, ARPA funding is used first and the local-match requirement does not apply to agreements using it. Committed federal funding must be used by December 31, 2026. [LB1007 final reading p.3](https://nebraskalegislature.gov/FloorDocs/107/PDF/Final/LB1007.pdf#page=3), image checked; [legislative history](https://nebraskalegislature.gov/bills/view_actions.php?DocumentID=47484) records governor approval April 18, 2022. [LB312 final reading pp.6–7](https://nebraskalegislature.gov/FloorDocs/109/PDF/Final/LB312.pdf#page=7), images checked; [history](https://nebraskalegislature.gov/bills/view_bill.php?DocumentID=59034) records April 7, 2025 approval and nurse anesthetist/dietitian expansion. The deadline survives in current subsection (6). Agreement window, legislative approval, statutory use deadline and actual expenditure dates are distinct.
- [RHAC November 6, 2026 public agenda packet](https://dhhs.ne.gov/RH%20Advisory%20Commission/RHAC-Meeting-Notice-Agenda.pdf), annual report draft printed pp.6–8, 14 and 19 (PDF pp.16–18,24,29), images checked: ARPA awards had no local match; FY2027–28 projected general-fund commitments exceed appropriations, with Program Cash Fund supplementation anticipated. Chart 5 mixes current expenditures with future obligations; its lack of a visible FY2026–27 ARPA bar is not a zero remaining cash balance or proof of final expenditure. Exact first availability and final approved report not recovered. The report describes a $5m ARPA funding allocation (printed p.4); no unreconciled amount inferred from chart pixels.
- [DHHS FAQ](https://dhhs.ne.gov/Pages/Loan-Repayment-FAQ.aspx), payments and eligibility headings, retrieved Dec 17: local contribution ordinarily remitted annually to state; state pays recipient quarterly and recipient separately pays lender, providing annual loan documentation. FAQ revision date unknown. Do not apply generic matching language to the ARPA exception. Current statute §71-5668(3) provides contingent state recovery of 150% of funds provided plus 8% annual simple interest from default and capped reimbursement to local entity; (4) cancels program practice/payment obligations upon qualifying disability or death. Distinct from underlying education debt discharge and federal loan rules.

## Draft report status denominator

Table B, printed p.19, 1994–2026, measurement November 1, 2026, labels counts as awards; narrative p.8 calls them recipients. Preserve both units pending de-duplication confirmation.

| Original status | Count |
|---|---:|
| In practice under obligation | 141 |
| Completed practice obligation | 659 |
| Default | 54 |
| Other | 14 |
| Total | 868 |

Narrative p.8 describes approximately 94% completed or serving and 6% default. All-table denominator yields 800/868 = 92.166%, 54/868 = 6.221%, other 14/868 = 1.613%. Excluding Other yields 800/854 = 93.677%, 54/854 = 6.323%, which rounds to the stated pair. This is a plausible inferred denominator, not a disclosed methodology. Completed only is 659/868 = 75.922%; active service is not completion. No inference about defaulted dollars or ARPA-specific cohorts. The source is a draft, not a final audited record.

Reproduce:
```js
const checks=[141+659+54+14===868,141+659===800,868-14===854,
Math.round(100*800/868)===92,Math.round(100*800/854)===94,
Math.round(100*54/854)===6,Math.round(100*54/868)===6,
Math.round(100*659/868)===76,
(Date.parse("2026-12-31")-Date.parse("2026-12-17"))/86400000===14];
if(!checks.every(Boolean))throw Error("arithmetic");
```
Nine assertions passed. No code changes or full source-byte hash recovery.

## Accountability and evidence gates

HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4: eligible debt and executed agreement → dated fund designation and authorized award → state/local/federal contribution → recipient cash receipt → actual lender payment and account application → service certification → applicable default, waiver/cancellation and reimbursement. Obtain final RHAC report, status data dictionary (including Other and unique-recipient reconciliation), ARPA award-level aggregate obligation/expenditure and closeout ledger, quarterly disbursement/recipient-lender reconciliation, and any recourse/waiver ledger. Distinguish federal funds, matching funds, contingent claims, loan assets and operational payments; no double counting. GH83/Î_N: simple statutory default interest is not automatic capitalization. Rights-first Delta Bingo / Round 7: no backdating authorization, no facility spread, CUSIP, actual loss or liability inferred. Nebraska DHHS/RHAC and state Auditor of Public Accounts are relevant for award and fiscal reconciliation; federal grant oversight separately. No external action.

Coverage: README, protocol/corrections, evidence inventory, recent commits and spot pair inspected. [FRED](https://fred.stlouisfed.org/series/DGS10) reconfirms Dec 15 4.84%, displayed Dec 16 15:16 CST update, next release Dec 17; [NY Fed ACM landing page](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) and [daily workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) checked separately, workbook inaccessible; numeric vintage remains null. Targeted court (Havens and DDC professional-degree docket included), DOJ/SG, FSA, OIG/GAO, SEC, advocacy and six-state indexed searches did not verify a new urgent federal operative development; incomplete direct docket, issuer and state coverage. Dec 18 DDC briefing deadline already recorded, reproduced docket still only through Nov 12. Dec 15 OIG performance report body not recovered from either official catalog. Spot and independent task settings unchanged.
