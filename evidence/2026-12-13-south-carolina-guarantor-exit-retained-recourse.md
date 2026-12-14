# South Carolina — guarantor exit, retained recourse and dated remediation

Historical recovery reviewed 2026-12-13 (Central); parent 772e6902a390104bb318d4c2caad0c5894168b46. Extends [SC custody and private bond record](2026-12-08-south-carolina-teacher-loan-restatement.md) and [ECMC GAFR reconciliation](2026-12-07-ecmc-gafr-compensation-reconciliation.md). Not a new administrative decision.

## Sources and chronology

- [SC State Education Assistance Authority (SCSEAA) FY2026 audit](https://osa.sc.gov/wp-content/uploads/2026/10/SCSEAA-AFS-6.30.26.pdf), transmittal and opinion 2026-09-30; measurement 2026-06-30; printed pp.5,8,12,18–21, images checked pp.8,18–20. [FY2025 audit](https://www.osa.sc.gov/wp-content/uploads/2025/10/SCSEAA-AFS-6.30.25.pdf), pp.9,14,22, images checked pp.9,22. Prior-year report corroborates continuity, not independent verification of the ED administrative case file.
- [SCSEAA FY2020 audit](https://www.osa.sc.gov/wp-content/uploads/2020/10/H6320-Education-Assistance-Authority.pdf), transmittal 2020-10-01, pp.7,13–14 (images checked pp.13–14). State Fiscal Accountability Authority delegation and notice to ED 2016-06-22; coordination 2016-07-07; formal ED designation notice 2016-07-21; guarantor transfer/acceptance 2016-12-01. [SCSLC FY2017 audited statements](https://www.scstudentloan.org/sites/default/files/PDFs/SCSLC%20June%2030%202017%20Audited%20Financial%20Statements.pdf), p.7 (image checked), separately corroborate those dates. [ECMC FAQ dated 2016-10-07](https://www.ecmc.org/media/1939/southcarolina-newsbreakfaq.pdf), pp.1–2 (text; screenshot unavailable), and [ECMC transition archive](https://www.ecmc.org/lenders/updates-to-services-and-processes) corroborate receiving agency and effective date. FAQ specifies claims routed to ECMC from Nov 1 and held until conversion; earlier submissions paid by SCSEAA during November; recall routing uses submission date; codes 745 to 951 on Dec 1. These are instructions, not loan-level proof of execution or timeliness. Exact first public availability and original byte fingerprints unrecovered.

## Three distinct administrative review branches

FY2026 Note 6 reports ED's 2009-09-08 Final Program Review Determination (FPRD), concerning lender-of-last-resort (LLR) classification, bankruptcy-related lending decisions and affiliated default-aversion work. Original FPRD not recovered; describe the agency findings as reported in audited notes rather than new adjudications.

1. LLR classification from 1993: authority appealed 2009-10-23 contesting statutory/regulatory basis; ED sustained finding 2010-05-20; appeal to Secretary 2010-07-06 reported still pending at 2026-06-30 (also pending at 2025-06-30). ED's approximate calculation: authority $4.1m plus $654k interest; SCSLC $1m separately. These estimates are not exact current obligations. No later decision recovered; no conclusion regarding legal finality or collectibility.
2. Bankruptcy-related classification from 1994: letter 2010-01-16 reports discontinued practice and approximately $35k combined liability; ED accepted calculation 2010-02-22; entities reported payments to ED 2010-03-18. No independent remittance ledger, allocation or borrower corrections recovered.
3. Affiliated default aversion: request for meeting 2010-01-16; ED advised 2010-02-22 it would respond later; FY2026 Note 6 reports no response received. Not proof of present violation; guarantor role subsequently ended. [New America 2009-04-29 report](https://www.newamerica.org/insights/exclusive-questionable-federal-student-loan-practices-in-south-carolina/) independently documents contemporaneous ED confirmation of ongoing program review and historical LLR claim concerns, not verification of the eventual determination, appeal or repayment.

## Actual reported transfer performance vs remaining stocks

FY2020 Note 1 pp.13–14: after termination, $6,809,901 Federal Student Loan Reserve Fund balance returned to ED (specific payment date unavailable). Separate agreement: SCSEAA Agency Operating Fund reimburses ECMC for previously earned default-aversion fees subject to rebate to ED upon subsequent lender claims; $737,000 cap over 2016-12-01 to 2021-12-01, quarterly billing. Reported full $737,000 invoiced and paid by 2018-03-31. These are distinct reported fund transfers, not borrower refunds, loan balance reduction or security payments. ECMC onward remittance and underlying claims unknown. No inference that older compensation terms govern current VFAs.

| Measure | FY2025 original USD (also FY2024 for ED liability) | FY2026 comparative FY2025 USD thousands | FY2026 USD thousands |
|---|---:|---:|---:|
| Long-term due to ED | 4808722 | 4809 | 4809 |
| Restricted cash | 77746167 | 77746 | 80190 |
| Restricted Agency Operating Fund net position | 74055226 | 74055 | 76518 |
| Due from SCSLC | 39835008 | 39835 | 39835 |

FY2026 p.20 locates ED liability in Agency Operating Fund, while SCSLC receivable is in Eligible Lender Trust Fund. Restricted cash plus accrued investment income less liabilities yields reported operating-fund net position; p.21 reports investment income 2514 and operating expense 51 (thousands). Note 1 p.12 reports no active default-prevention participation at FY2026 year-end. Do not treat restricted cash as ECMC federal reserve, private collateral, available state cash or net ED claim. FY2026 Note 4 explains the historical $39.8m Authority and $20.9m SCSLC unencumbered loan contributions to support SCSLC's 2010 bond financing; residual sharing depends on redemption of all trust bonds. $60.7m combined approximate historic contribution, not current value or loss. Original trust agreement, bond CUSIPs, redemption and actual residual distribution not recovered. Authority reports no outstanding tax-exempt bond issues at FY2026 year-end; do not infer discharge of SCSLC debt. Note 6 exposure and recorded liability cannot be added; exact appeal assessment rollforward unavailable. FY2026 p.20 allowance label prints 13/10 thousand for 2026/2025 (second year truncated in source); p.8 prints 5/13 thousand, FY2025 p.9 prints 13,067/10,322 USD for 2025/2024. Likely stale supplemental label, not issuer-confirmed correction; preserve both. No net loan amounts revised.

## Deterministic checks

```js
const checks=[Math.round(4808722/1000)===4809,
Math.round(39835008/1000)===39835,Math.round(74055226/1000)===74055,
80190+1163===81353,26+4809===4835,81353-4835===76518,
76518-74055===2463,2514-51===2463,737000-737000===0,
4100000+654000===4754000,398+209===607];
if(!checks.every(Boolean))throw Error("reconciliation");
```

All 11 assertions passed. Approximate exposure arithmetic is not an exact residual vs book liability; zero cap remaining is conditional on reported payment and original cap, not proof of no further recourse. No double counting.

## Next gate and coverage

HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4 / GH83/Î_N / rights-first Delta Bingo / Round 7: preserve borrower entitlement and actual notice, classification input, agency authority, claim routing, actual payment, distinct ownership/guarantor/reserve, correction and remedy. No backdating or assumed capitalization. Federal ED/FSA program review and OIG: recover original 2009 FPRD, 2010 rulings/appeal and later docket or determination, written responses, reclassification and refund ledgers. South Carolina OSA/SFAA oversight: recover transfer agreement, invoiced fee rebates, ED reserve receipt, residual trust waterfall, reconciliation of supplemental allowance label, and restricted-fund authority. No evidence of current scienter, transaction reliance, securities loss, or individual injury; no external contact.

README, major-answers correction ledger, evidence inventory and related records, both spot files and recent commits inspected. Targeted Supreme Court, Havens, Missouri, FSA, SEC, advocacy, OIG/GAO and six-state searches did not verify an additional urgent event; direct full docket and issuer coverage incomplete. Havens public docket reproduction last retrieved Nov 18; FSA What's New through Dec 11. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) directly reconfirmed Dec 10 4.93%, updated Dec 11 15:16 CST; next release Dec 14. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately reached; numerical observation/release unavailable. No new spot input; independent monitoring tasks unchanged.
