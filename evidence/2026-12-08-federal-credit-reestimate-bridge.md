# FY2026 federal credit re-estimates — model reliability and actual cash

Historical recovery reviewed 2026-12-08; not a new financial statement, correction or adjudication. Supplements [FSA oversight/COD evidence](https://github.com/phillipberetta/kusanagi/commit/a1cce3b16d8f9f99f4b6f9de9d2fc4e238c106c0), [ECMC VFA authority](2026-12-07-ecmc-vfa-authority-bridge.md) and prior state/guarantor records. No previous values changed.

## Source and scope

[ED FY2026 Agency Financial Report](https://www.oversight.gov/sites/default/files/documents/reports/2026-11/fy-2026-agency-financial-report-114872.pdf), dated Nov 16, 2026, FY end Sep 30, printed pp.84–86, 90–92, 118 (page images checked); [OIG A26FS0007](https://oig.ed.gov/reports/other/fiscal-year-2026-consolidated-financial-statements-us-department-education), issued Nov 16, independently confirms audit scope, unmodified opinion, one material weakness, three significant deficiencies and seven recommendations. Exact first availability and original byte fingerprints unrecovered. FY25 comparative flow data in Note 5 is identified as unaudited; do not equate with audited FY25 ending balances.

KPMG Exhibit A p.118 specifically scopes the finding to Direct Loans: inadequate input reliability controls for ED's Student Loan Model (not the SLM private trust issuer), whose future cash flows feed OMB's Credit Subsidy Calculator. ED's broader management assurance on p.47 names Direct and FFEL; do not silently extend the auditor's specific scope. [GAO-26-108534](https://www.gao.gov/products/gao-26-108534), publicly released Mar 11, separately documents gaps in servicer accuracy/call quality oversight, not a validation of these subsidy figures. A clean financial statement opinion does not establish operational accuracy for individual accounts; a control weakness is not itself a quantified misstatement or fraud finding.

## Original reported FY2026 amounts, USD millions

| Direct Loan subsidy expense (p.84) | Amount |
|---|---:|
| Current-year disbursement subsidy | 12282 |
| Loan modifications incl. adjustment transfers | 9826 |
| Interest-rate re-estimate | 3069 |
| Technical/default re-estimate | -27665 |
| Net re-estimate | -24596 |
| Total subsidy expense | -2488 |

Printed pp.85–86 attribute rounded standalone model effects (USD billions) to IDR updates -10.2, deferment/forbearance -12.6, defaults +8.2, collections +3.7, repayment-plan volume +3.3, discount rates +3.1, interaction +0.4 and interest on re-estimate -16.4, among other changes. The model assumes 10% IBR-eligible borrowers do not consolidate later, and includes a one-time RAP/IBR choice and 2026 SAVE forbearance. Assumption not observed behavior. Re-estimate covers sufficiently disbursed 1994–2025 cohorts. Individual sensitivity runs and interactions are not separately realized cash; do not add selected effects to the already combined total. Interest on re-estimate is a cohort-level fiscal accounting adjustment, not borrower capitalized interest (GH83/Î_N), a change in the Treasury market yield or facility spread. The auto-pay narrative p.85 still names Sep 30 enrollment; [SC AG Nov 30 alert](https://www.scag.gov/about-the-office/news/consumer-alert-act-now-to-lower-your-student-loan-interest-rate-deadline-is-december-31-2026/) corroborates later Dec 31 deadline. The accounting narrative is not current operational instruction; incremental modification effect of extension unknown.

| FFEL subsidy expense (p.90) | Amount |
|---|---:|
| VFA modifications before transfer adjustment | 233 |
| Transfer adjustment | -5 |
| Net modification costs | 228 |
| Guarantee re-estimate | 2323 |
| Loan purchase commitment re-estimate | -1522 |
| Loan participation purchase re-estimate | -2616 |
| Net re-estimate | -1815 |
| Subsidy expense | -1587 |

ED attributes modification cost to signed VFAs with waivers, dedicated funding and reverse-assignment arrangements. This is a modeled aggregate cost, not actual SAMF paid, ECMC allocation, or evidence that reverse assignments or refunds occurred. The guarantee-liability reconciliation p.91 reports claim payments to lenders of 2702 and interest supplements paid of 866; those flows are not borrower receipts. Ending FFEL guarantee liability -7037; combined with HEAL +263 gives -6774, classified as an asset based on expected discounted future collections exceeding default disbursements, not cash on hand or a permission to collect. Acquired FFEL p.92 separately reports ABCP conduit ending subsidy allowance 162, distinct from loan purchase commitment 4815 and participation purchase 2885. ABCP re-estimate is printed dash; retained as dash, not an imputed raw zero. No claim the entire portfolio is a conduit.

## Deterministic checks

All calculations in displayed integer USD millions (not underlying unrounded dollar precision):
- 27199+2215-1822-15310=12282; -280+361+9745=9826; 3069-27665=-24596; 12282+9826-24596=-2488.
- -5+233=228; 2323-1522-2616=-1815; 228-1815=-1587.
- -8966+228-866-2702+399-786+3325+2323=-7045 (post-1991 guarantee roll); -7045+8+263=-6774 (incl. pre-1992 and HEAL).
- ABCP pre-reestimate allowance 162+31-29-2=162 (fee line printed dash); ending allowance 162 as separately printed; 4815+2885+162=7862. Eleven assertions passed. No inferred correction to original values.

## Accountability and next gate

HPK–GER/HM87/JM76: preserve statutory entitlement and effective-date conditions, dated borrower/servicer source records, model input vintage, assumptions and independent validations, modeled cash flows, OMB discounting, subsidy accrual, authorized transfer, actual Treasury settlement, and separate borrower receipt/remedy. No backdating, no assignment of lawful payment or actual loss from model sensitivities, no security/CUSIP allocation or blanket risk weight. Recover cohort transition matrix and model/version files, independent control testing, OMB authority and transfer vouchers, VFA allocation and actual performance records. ED CFO/FSA, OMB and OIG/GAO have separate federal oversight competence.

[OIG FY2027 annual plan](https://oig.ed.gov/sites/default/files/reports/2026-11/FY27%20OIG%20Annual%20Plan%20%2811.20.26%29v100_508_SECURED.pdf), printed pp.4–5, agency index date Nov 20, independently corroborated by [NASFAA Dec 7 coverage](https://www.nasfaa.org/news-item/40337/ED_OIG_Outlines_New_Priorities_for_FSA_in_FY_2027): planned PSLF buyback and contract invoice review; continuing USDS oversight, repayment transitions and preferred lender reviews. A plan is not a completed audit or actual correction.

Coverage: DGS10 verified Dec 7 5.01%, released Dec 8 at 15:16 CST (FRED); ACM separately accessed but numeric primary data and vintage unrecovered; no spot change. Targeted court/SEC/FSA/OIG/GAO/borrower-organization and six state AG searches incomplete. AFT v MOHELA D.D.C. 1:24-cv-02460 Dec 8 motion deadline reported by secondary source but operative scheduling order and filing not recovered; not presented as verified. No external action or personal data.
