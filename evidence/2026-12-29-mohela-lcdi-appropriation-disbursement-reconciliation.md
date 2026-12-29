# LCDI — appropriation-year accounting and project disbursement reconciliation

Reviewed 2026-12-29; historical source recovery, not a new transfer or a 2026 event. Parent f52e3cc3256ce34268acbf653faf27951f13c06a. Extends [audited receipt bridge](2026-12-13-mohela-lcdi-audited-receipt-and-access-bridge.md) and the FUND trace in [traceability annex](../docs/traceability.md). The latter concerns the December 2007 installment only; this broader fund-level evidence does not close either open step.

## Sources and original values

A: Missouri Office of Administration, Division of Accounting, [Appropriation Activity Report 2008](https://oa.mo.gov/sites/default/files/AAR_FY08.pdf#page=42), transmittal dated September 22, 2008, reporting July 1, 2007 through July 31, 2008; PDF page 42, fund 0790. B: [Appropriation Activity Report 2009](https://oa.mo.gov/sites/default/files/AAR_FY09.pdf#page=41), transmittal dated September 22, 2009, reporting July 1, 2008 through July 31, 2009; PDF page 41, fund 0790. Both row images inspected. Both transmittals specify budgetary non-GAAP basis: receipts recorded on cash receipt, expenditures on recognition of liabilities. Exact original publication/first availability unknown. C: [State Auditor report 2010-87](https://auditor.mo.gov/press/2010-87.pdf#page=31), July 2010, Appendix A printed p.27 (PDF page 31 image inspected), as of June 30, 2009.

Original dollars and cents; printed dashes preserved, not silently replaced with zero.

| Appropriation year / department | Appropriations | Expenditures and appropriated transfers out | Rollover / reappropriation | Lapse |
|---|---:|---:|---:|---:|
| 2008 Economic Development | 15,000,000.00 | 15,000,000.00 | --- | --- |
| 2008 Higher Education | 335,311,000.00 | 67,738,230.56 | 267,572,769.44 | --- |
| 2009 Higher Education | 267,572,769.44 | 74,630,711.40 | 192,942,055.00 | 3.04 |

C Appendix A totals (whole dollars): appropriation 350,311,000; allocation after February 2009 prioritization 242,525,860; disbursements 157,368,942; remaining allocation 85,156,918; remaining unfunded 107,785,140. The $350m statutory transfer schedule in §173.385(2) is a different denominator; exact appropriations exceed it by $311,000, not a new liability. The $267,572,769.44 roll-forward is the same authorization balance, not new funding. The $3.04 lapse is not a cash payment.

The sum of the three expenditure/transfer-out rows is $157,368,941.96, matching the auditor's disbursement total when rounded to whole dollars. The four-cent numerical difference is consistent with displayed rounding. The dates and accounting bases differ, so matching totals do not establish identical underlying records or cash settlement. Separate source documents may draw on the same state accounting data; do not count as separate payments.

C additionally reports UMKC pharmacy and nursing building: appropriation and prioritized allocation $15,000,000; disbursements $7,279,064; remaining allocation $7,720,936. Dentistry equipment: appropriation and allocation $3,400,000; disbursements $3,386,368; remaining allocation $13,632. Both rows list zero remaining unfunded, not zero outstanding allocated funds. These capital-project payments do not measure student-loan originations, tuition, professional-degree classifications or borrower benefits.

## Deterministic reproduction

```js
const checks=[
 33531100000-6773823056===26757276944,
 26757276944-7463071140===19294205500+304,
 1500000000+6773823056+7463071140===15736894196,
 Math.round(15736894196/100)===157368942,
 335311000+15000000===350311000,
 350311000-350000000===311000,
 157368942+85156918===242525860,
 242525860+107785140===350311000,
 7279064+7720936===15000000,
 3386368+13632===3400000
];if(!checks.every(Boolean))throw Error("fixture");
```

Ten assertions executed successfully. The first four use integer cents. No additional exposure or loss inferred; no CUSIP, loan or payment attribution to the December 2007 transfer. No allocation of a specific fund deposit to the listed projects or vendor receipt established. Underlying vouchers, deposit/remittance matches, encumbrance-to-payment reconciliation and source-byte fingerprints remain unknown. The Missouri Office of Administration Division of Accounting and State Auditor are distinct record custodians. FUND bank and use remain open at the specific installment level; no annex revision, market update or independent watch changes. HPK–GER and Î_N constraints unchanged. No account access or external contact.
