# Missouri scholarship transfer reporting and LCDI cap-date lineage
Research date: 2026-12-13. Historical recovery, not a new payment, judgment, funding event or correction published today. Parent: c5997fe9bfacdc091ebebe1880316d14dc0c5e9d. Supplements the LCDI audited-receipt, conditional-cap and carryforward records already on main; no prior value overwritten.

## FY2023 cross-document reconciliation

Primary sources:
- [MOHELA FY2023 audited financial statements](https://www.mohela.com/dl/common/publicinfo/financialStatements.aspx?idx=2023#page=24), audit dated September 19, 2023; printed pp.21–22 (expenses and cash flows); p.9 historical discussion. FY ended June 30, 2023. Cash-flow units USD thousands. First public availability not recovered.
- [Missouri OA FY2026 DHEWD appropriations book](https://oa.mo.gov/sites/default/files/FY26_DHEWD_Appropriations_Book.pdf), printed pp.88–89 (Bright Flight), 102 (Access Missouri), 116 (A+); pp.112,114 (fund/transfer context). FY2023 actual history, not FY2026 actual performance; current FY2025 column as of September 27, 2024. Exact publication/first availability not recovered. Original figures in USD. Source pages visually inspected; separate issuer and state reporting systems.

| Program | State FY23 appropriation | State reported transfer expenditure | State unexpended | Issuer FY23 cash flow ($000, signed) |
|---|---:|---:|---:|---:|
| Bright Flight | 26,809,366 | 24,809,366 | 2,000,000 | -2,000 |
| Access Missouri | 73,219,920 | 71,169,920 | 2,050,000 | -2,000 |
| A+ | 58,563,927 | 56,563,927 | 2,000,000 | -2,000 |

Each state explanatory note attributes its FY23 unexpended amount to a technical reporting error: funds were received and expended but not reflected within the transfer appropriation. The three issuer scholarship cash outflows sum to $6m; the three state reporting differences sum to $6.05m. The $50,000 difference is an inferred reconciliation residual, not a missing payment, loss, or fourth MOHELA contribution. The state book p.112 describes a typical $50,000 Purdy gift and direct ACH routing to Access Missouri fund 1791 rather than fund 1272; it also notes no gift received for several years. This is a distinct possible record path, not evidence assigning the FY23 residual to that gift. Page 114 describes multiple funding sources and scholarship refund/transfer timing. FY23 Advanced Placement cash outflow of $40,000 is a separate issuer line, excluded from the matched three programs. No double counting of expense and cash flow. Issuer reported outflows corroborate size and direction, not bank-level matching, final recipient-level payment, eligibility, or correction of state reporting.

The issuer FY2023 MD&A p.9 describes Access Missouri contributions of $30m, $30m, $5m in 2011–2013, respectively ($65m); this is issuer historical description, not independent bank confirmation or automatic reduction of LCDI unfunded obligations. Distinguish scholarship contributions and Foundation funding from LCDI distributions. No netting against the $105.1m representation.

## Historical cap-date change
- [FY2014 statements](https://www.mohela.com/dl/common/publicinfo/financialStatements.aspx?idx=2014#page=24), printed p.22; [FY2015](https://www.mohela.com/dl/common/publicinfo/financialStatements.aspx?idx=2015#page=22), p.20; [FY2016](https://www.mohela.com/dl/common/publicinfo/financialStatements.aspx?idx=2016#page=23), p.21: issuer MD&A describes possible reductions beginning 2014.
- [FY2017 statements](https://www.mohela.com/dl/common/publicinfo/financialStatements.aspx?idx=2017#page=20), printed p.18, describes 2015 instead; p.19 separately reports five-year extension to September 30, 2024 and one-year extensions for each $5m Foundation funding. [FY2021](https://www.mohela.com/dl/common/publicinfo/financialStatements.aspx?idx=2021), p.18, retains 2015. Earlier record compared FY2007 and FY2024; these annual vintages bound the date wording change between the FY2016 and FY2017 reports, not the first public correction date. No causal attribution to the extension.
- [Mo. Rev. Stat. §173.385(4)](https://revisor.mo.gov/main/OneSection.aspx?section=173.385), effective August 28, 2007, prescribes 2014–2021 reduction and base computation referencing the 2005/2006 allocation average less 1.5 percentage points. The statutory period is not the observed allocation, amount of financing benefit, nor a blanket 30% assumption. Original allocation certificates and calculations, executed extension instruments and applicable historical terms remain missing.

## Deterministic reproduction (USD integer; issuer data converted from signed thousands)
```js
const r = [[26809366,24809366,2000000,-2000],
 [73219920,71169920,2050000,-2000],
 [58563927,56563927,2000000,-2000]];
const total = f => r.reduce((s,x)=>s+f(x),0);
const checks = [...r.map(x=>x[0]-x[1]===x[2]),
 total(x=>x[2])===6050000,
 total(x=>-x[3]*1000)===6000000,
 total(x=>x[2]+x[3]*1000)===50000,
 30000000+30000000+5000000===65000000];
if (!checks.every(Boolean)) throw Error("reconciliation failed");
```
Seven assertions executed before commit. Arithmetic verifies transcription relationships only.

## Responsibility and unresolved evidence
Entitlement and program appropriation → dated transfer authorization and fund routing → MOHELA and state accounting actors → reported issuer cash outflow and state technical-error note → actual fund receipt, expenditure, beneficiary and correction (not independently recovered). Missouri OA/DHEWD budget and fund accounting records and State Auditor competence are the next inspection lane: FY2023 journal entries, fund-level receipts/disbursements, appropriation corrections, and reconciliation of Access Missouri's $50k residual. Bond cap inspection remains a separate financing lane, not a borrower remedy or securitization cash-flow inference. No CUSIP, contract, loan-level remittance, or liability bearer established by these pages.

HPK–GER; HM87 pp.312–313 / JM76 Figs.2/4: distinguish signals and operative performance; GH83/Î_N: no capitalized borrower interest or borrower burden inferred. Rights-first Delta Bingo; Round 7 at-the-money/no-backdating: no revised spot input, no hindsight strike; θ-stripping, γ-steering and operative legal constraints remain separate. Unknown branches remain unknown. No finding of fraud, scienter, misuse, loss causation, or legal noncompliance; no private data, external demand or action.

Coverage note: targeted indexed checks did not verify a new urgent student-loan disposition or repayment instruction. Not comprehensive docket/agency/state/issuer coverage. FRED DGS10 remains the Dec 10 observation (4.93%, Dec 11 release); NY Fed ACM10 separately checked, current value not recovered. No forward fill or spot modification.