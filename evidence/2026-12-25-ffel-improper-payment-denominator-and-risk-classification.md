# FFEL improper-payment denominator and risk-classification vintages

Reviewed 2026-12-25; historical recovery, not a new audit or payment event. Base 29f009e4a2097655c58e4caed4e1e3ae0f1726d6. Extends [SAP election and economic incidence](2026-12-25-ffel-sap-election-versus-economic-incidence.md) and [FSA estimation](2026-12-08-fsa-improper-payment-estimation.md). No earlier values overwritten.

## Source findings and contrary evidence

- [ED-OIG/A03N0001](https://oig.ed.gov/sites/default/files/reports/2024-04/a03n0001.pdf), issued March 15, 2013 ([Oversight.gov catalog](https://www.oversight.gov/reports/audit/us-department-educations-compliance-improper-payments-elimination-and-recovery-act-0)), printed pp.12–13, Finding 2, recommendation 2.2: FY2012 FFEL contractor estimate 1.93%, 90% interval 1.41–2.46%; sample 362 accounts across two lenders and seven servicers. OIG objected to including lender-to-ED negative SAP in outlays and inadequate reinsurance-claim estimation. Separate nonstatistical audit-based estimate displayed 0.00%. ED agreed to work with OMB on negative SAP and include guaranty agencies for FY2013 (pp.13–14). No exact corrected FY2012 estimate inferred.
- [ED-OIG/A19O0002](https://oig.ed.gov/sites/default/files/reports/2024-05/a19o0002.pdf), memorandum April 15, 2014, printed pp.7–8, 14–15 (Tables 1–2): FY2013 OMB-approved FFEL methodology accepted by OIG as accurate and complete for estimating that year's rate. Preserve this contrary evidence; it does not verify every payment or resolve each historical exception. FY2012 FFEL and Direct Loan methodologies were proposed, not OMB-approved at reporting. Both audit reports' relevant page images (FY12 pp.12–13; FY13 pp.8,14–15) checked against text.
- [FSA FY2014 estimation methodologies](https://www.ed.gov/media/document/improperpay2014pdf-89697.pdf#page=5), FFEL section pp.5–6: FY2014 uses additional final program review determinations, nine servicers and fourteen guaranty agencies; unserviced lenders deemed immaterial to population. Underpayment estimate stated $0.005 million (less than 0.0001%); overpayment estimate below $0.005 million. Preserve stated footnotes separately from rounded table fields; don't infer an exact total. [FY2017 Student Aid Administration budget request](https://www.ed.gov/media/document/y-saapdf-92072.pdf#page=52), Goal: ensure program integrity, improper payment measure note: FY2013 and FY2014 FFEL estimates below 0.005%, OMB approved low-risk designation in FY2015, FFEL then omitted from blended measure. These two ED documents recovered as text; image retrieval failed. Exact first availability, original byte hashes, OMB decision instrument and date unknown.

## Reproduction (original published rows; dollars millions)

| Metric | FY2012 published | FY2012 point-estimate comparator (OIG Table 2) | FY2013 |
|---|---:|---:|---:|
| FFEL outlays | 28,620 | 28,620 | 10,817 |
| FFEL improper rate | 1.93% | 1.93% | 0.00% |
| FFEL improper dollars | 552 | 552 | 0 |
| Direct Loan improper rate | 0.58% | 1.21% | 1.03% |
| Direct Loan improper dollars | 614 | 1,280 | 1,056 |
| Four-program aggregate improper rate | 1.11% | 1.47% | 1.15% |

The direction of the Direct Loan reported-rate change reverses from +45 bp to -18 bp when the FY2012 point estimate replaces the lower confidence bound. The aggregate direction reverses from +4 bp to -32 bp. This is a reporting-vintage comparison, not a causal effect or recovered money. FY2012 FFEL reported estimate reproduces to rounded $552m; its denominator was criticized and cannot be treated as corrected. Reported FFEL outlays fell $17,803m (62.2%), not a matched loan-level flow. FY2013 displayed zeros are source values, not imputation or proof of zero errors. Low-risk designation changes surveillance/reporting scope, not underlying entitlements. No transfer of a FFEL rate to Direct Loans, securities, or individual guarantors.

```js
const checks=[103-58===45,103-121===-18,115-111===4,115-147===-32,Math.round(28620*193/10000)===552,28620-10817===17803,Math.round(17803/28620*1000)===622,1280-614===666];
if(!checks.every(Boolean)) throw Error("fixture");
```

Eight deterministic assertions passed. HM87/JM76: reporting scope and monitoring costs distinct from underlying performance. HPK–GER and GH83/Î_N: separately preserve authorized SAP receivable, lender-to-ED negative SAP, borrower capitalized interest, guarantees, actual remittances and correction. Round 7: do not retroactively substitute later approved methodology or risk designation for earlier knowledge. Next evidence gates: OMB approval and low-risk decision, corrected gross outlays by category, sample frame/weights and original estimates, guaranty-agency GAFR and LaRS reconciliations, actual receipts/refunds, ownership/recourse and trust-specific linkage. No liability, scienter, investor loss or borrower harm inferred; no automatic external action. ED/FSA CFO and OIG have distinct oversight competence.

## Current checkpoint coverage

README, review protocol/corrections, evidence inventory, relevant prior records, recent main commits and spot files inspected. Targeted searches of courts including Havens and professional degree, DOJ, ED/FSA, OIG/GAO, issuer/EDGAR, six named states and advocacy sites did not verify a new operative event. Direct ECF 67 link (https://www.courtlistener.com/docket/73379341/67/american-association-of-nurse-practitioners-v-mcmahon/) from Dec 24 secondary reporting remained inaccessible. Coverage partial, not full docket or issuer validation. [ED Sep 29](https://www.ed.gov/about/news/press-release/us-department-of-education-extends-enrollment-period-student-loan-interest-rate-reduction), [FSA](https://studentaid.gov/articles/prepare-for-payments/), [CRI](https://cri.studentaid.gov/content/autodebit) checked: Dec 31 23:59 ET cutoff, June 30 2028 end, active repayment/retention. Aidvantage public help topics returned shell, no extension or processing-delay cure verified. No account access. [DGS10](https://fred.stlouisfed.org/series/dGs10) Dec 22 5.02%, published Dec 23 15:16 CST, next release Dec 28. [Treasury](https://home.treasury.gov/) Dec 24 5.04% separate observation; prior published timestamp retained. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) page and workbook separately attempted, workbook inaccessible; numerical value remains null. No fresh market input, spot or application changes, no task changes.
