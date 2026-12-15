# Section 127 / ASLRP — 2027 tax vintage and remittance controls

Reviewed 2026-12-15. Historical recovery of a November release and prospective payroll-control comparator, not a new December tax event. Base ed35a111f9f4c8196e9bcc8665717e872bf1ab5a. Extends [December 8 DOJ ASLRP evidence](2026-12-08-doj-aslrp-pslf-refund-recourse.md), which explicitly left the 2027 amount unrecovered. No previous value overwritten.

## Original authorities and independent corroboration

- [26 USC 127(a)(2), (c)(1)(B), (d)](https://uscode.house.gov/us/usc/119-118/t26/s127/); [OBBBA enrolled text, sec. 70412](https://www.govinfo.gov/content/pkg/BILLS-119hr1enr/xhtml/BILLS-119hr1enr.html). Indexing applies to taxable years beginning after 2026. The loan-payment exclusion remains subject to qualifying program and loan predicates.
- [IRS IR-2026-133](https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2027-taxpayers-continue-to-benefit-from-the-working-families-tax-cuts), announced November 5, 2026, links [Rev. Proc. 2026-35](https://www.irs.gov/pub/irs-drop/rp-26-35.pdf#page=14), section 3.17, PDF page 14 (image inspected). [IRB 2026-48](https://www.irs.gov/irb/2026-48_irb), November 23, 2026, confirms $5,400 for taxable years beginning in 2027. [EY November 9 analysis](https://taxnews.ey.com/news/2026-2401-2027-inflation-adjustments-for-fringe-benefits-and-other-payroll-related-provisions) independently corroborates. First exact availability and source-byte hashes not recovered.
- [IRS educational-assistance FAQ Q3](https://www.irs.gov/newsroom/updates-to-frequently-asked-questions-about-educational-assistance-programs) confirms the combined loan-payment and other educational-assistance limit, $5,250 for 2026, no carryforward.
- [DOJ OARM FAQ](https://www.justice.gov/oarm/frequently-asked-questions-0), displayed update December 7, 2026, DOJ Policy and Impact of CARES Act/OBBBA sections: retains $5,250/$750 illustration and says inflation indexing begins in 2026. It is numerically consistent for 2026, not a valid unchanged 2027 example. [DOJ ASLRP policy](https://www.justice.gov/oarm/attorney-student-loan-repayment-program-policy), A.2–4, describes discretionary $6,000 annual and $60,000 lifetime gross ceilings and direct remittance to loan holder net of applicable withholding. Policy page currently describes 2026; no 2027 program authorization presumed. [DOJ key dates](https://www.justice.gov/oarm/key-dates) separately retains December 30, 2026 component corrective-action target for 2026 payments (previously recorded).

## Conditional comparator, not actual payment

| Tax year | Gross hypothetical award | Combined exclusion ceiling | Portion not excluded under section 127, assuming no other assistance |
|---|---:|---:|---:|
| 2026 | 6000 | 5250 | 750 |
| 2027 | 6000 | 5400 | 600 |

The increase is $150 (2.857% of the old ceiling); the residual subject to possible taxation falls $150, or 20% of $750. This is not $150 of additional lender cash, an AGI adjustment for every recipient, an increased award, a refund or actual withholding. Other qualifying assistance consumes the same cap. State conformity and actual payroll treatment are separate. If a 2026 payment is delayed, identify actual payment and income-recognition year before selecting the tax vintage; do not backdate. Private refinancing may extinguish ASLRP eligibility under DOJ FAQ Loan Eligibility, independently of section 127 loan treatment.

```js
const residual=(gross,cap,other)=>gross-Math.min(gross,Math.max(0,cap-other));
const checks=[5400-5250===150,residual(6000,5250,0)===750,residual(6000,5400,0)===600,residual(6000,5400,1000)===1600,residual(6000,5400,6000)===6000,750-600===150];
if(!checks.every(Boolean))throw Error("tax vintage checks");
```

Six assertions passed. HM87/JM76 / HPK–GER: service obligation and conditional award -> authorized dated payroll instruction -> exclusion capacity and withholding -> actual loan-holder remittance -> loan posting and PSLF/refund attribution -> correction and liability bearer. No change to section 5379 service/recoupment conditions or PSLF counting inferred. Preserve lawful contingent claims, market claims and operational payments separately; no GH83/Î_N capitalization, CUSIP, spread, trading or injury inference. Need 2027 program authorization, updated payroll instructions, combined-benefit ledger, actual remittance dates, tax reporting and corrections in aggregate. IRS and DOJ OARM/payroll oversight have distinct competence. No external action.

Coverage: README, major-answers correction ledger, spot JSON/HTML, evidence directory and recent commits inspected. Targeted Havens, Supreme Court, circuits, DOJ, ED/FSA, SEC, GAO/OIG, borrower-organization and six-state searches did not verify a new urgent disposition. Full appellate, Missouri section 1082 and state enforcement coverage incomplete. No completed Dec 15 SLM remarketing verified. FRED and H.15 agree 4.88% observed Dec 11, released Dec 14; Dec 15 release not yet recovered. NY Fed ACM separately checked; primary numerical vintage unavailable. Spot unchanged. No monitoring task changes.
