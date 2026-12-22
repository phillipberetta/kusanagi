# Consolidation: RAP cancellation count versus PSLF weighted credit

Reviewed 2026-12-21 (Central date). Cross-source recovery, not a new rule, judgment, account correction or evidence of actual payment-count reset. Parent bbd5dd6b059a819e569ce2742988eebc5ff9ff66. Extends [RAP nonpayment cutoff](2026-12-21-rap-nonpayment-credit-cutoff.md), [TEPSLF scope](2026-12-21-tepslf-guidance-scope-and-form-vintage.md), and [PSLF counter corrections](2026-12-15-pslf-counter-correction-performance-gates.md); does not duplicate their underlying findings.

## Dated representations and operative text

- [FSA SAVE FAQ](https://studentaid.gov/articles/save/), displayed publication October 2026, Q9: promises weighted credit on a new Direct Consolidation Loan for qualifying payments on constituent Direct Loans, excluding other loan types. The question covers both IDR and PSLF, but the consolidation example does not specify the forgiveness program. Its illustration is two $30,000 Direct Loans with 60 and 0 qualifying payments, yielding 30. Exact first availability and revision timestamp unknown.
- [FSA PSLF guidance](https://studentaid.gov/manage-loans/forgiveness-cancellation/public-service), Payment Credits on Consolidation Loans, retrieved December 21, repeats the same illustration specifically for PSLF and says consolidation on/after September 1, 2024 receives weighted credit on Direct Loans. Source is corroboration of scope, not an independent operational measurement.
- [NCLC December 2026 Student Loan Toolkit](https://www.nclc.org/wp-content/uploads/2026/12/2026.12_Student-Loan-Toolkit.pdf#page=17), PDF physical page 17 (image and text checked), warns that post-July consolidation loses previously earned IDR progress. Its [detailed consumer guidance](https://studentloanborrowerassistance.org/for-borrowers/dealing-with-student-loan-debt/repaying-your-loans/consolidating-loans/pros-cons-of-consolidating-loans/), section 5, describes a likely IDR reset but expressly preserves weighted PSLF credit. [NY AG November 4, 2026 alert](https://ag.ny.gov/press-release/2026/attorney-general-james-warns-student-loan-borrowers-about-risks-loan) independently identifies risk to accumulated IDR time, not an observed universal reset.
- [RISE final rule, GPO](https://www.govinfo.gov/content/pkg/FR-2026-05-01/html/2026-08556.htm), FR Doc 2026-08556, 91 FR 23768, published May 1, effective July 1, 2026; 685.209(k)(1)-(4), particularly (k)(4)(vi)(A)-(C), and separate (k)(7)-(8), printed pp.23891-93; technical correction explanation pp.23836-37; 685.219(c)(3), p.23898. [Federal Register HTML](https://www.federalregister.gov/d/2026-08556) and [Cornell reproduction](https://www.law.cornell.edu/cfr/text/34/685.209) corroborate the distinct clauses. The legacy-IDR route specifies qualifying Direct and FFEL payments and rounding upward; the RAP-specific list in (k)(8) does not explicitly repeat a consolidation-weighting rule. PSLF has its own explicit weighted-credit rule for qualifying Direct Loan payments. Do not apply the legacy formula automatically to RAP.
- [20 USC 1087e(d)(7), (q)(1)(D)-(F)](https://uscode.house.gov/us/usc/119-120/t20/s1087e/), as retrieved December 21; RAP requires 360 qualifying payments on the loan for cancellation, with historical payment categories and a final RAP payment; new borrowing on/after July 1, 2026 limits repayment-plan access. [FSA Big Updates](https://studentaid.gov/announcements-events/big-updates) and [CRI consolidation guidance](https://cri.studentaid.gov/content/loanconsolidation) separately identify disbursement (not application) and excepted Parent PLUS as gates.

## Reconciliation and materiality

The FSA example is explicitly supported for PSLF. It does not itself demonstrate weighted RAP credit after a new consolidation disbursement. The NCLC toolkit's categorical IDR loss statement is stronger than its own detailed risk language. The new RAP statutory and regulatory text recognizes qualifying historical payments but its treatment of payments on extinguished predecessor loans requires program-specific authority and implementation evidence. A plan switch without consolidation is not the same transaction as payoff of the old loans and origination/disbursement of a new loan. Nor is federal consolidation a private refinance. No blanket assertion that NCLC is incorrect, FSA is false, or all prior credit survives or disappears.

| Branch | Source-backed or illustrative count |
|---|---|
| FSA published equal-balance PSLF example | 30 qualifying months, assuming qualifying inputs |
| RAP weighted-credit scenario, IF authorized and same inputs eligible | 30; 330 of 360 payment-count units remain |
| RAP reset scenario, IF operative and no other credit | 0; 360 of 360 remain |
| Actual RAP consolidation count, notice and remedy | null |

30 months is the conditional count difference, not an adjudicated discharge-date difference, guaranteed future payments or financial loss. RAP's separate period and final-payment conditions, Parent PLUS exclusion and eligibility gates remain. No assignment of zero to unrecovered borrower data. PSLF credit and actual future eligibility are separate. FFEL credit under legacy IDR must not be conflated with the Direct-only PSLF example. Materiality lies in potentially irreversible plan-access changes and the alternative cancellation clocks, not a market valuation of debt.

## Reproducible illustrative controls

```js
// Synthetic counts and balance weights; ceiling used for legacy-IDR test,
// not an assertion of a RAP or PSLF rounding rule.
const calc=(a,b)=>{if(a.some(x=>x===null)||b.some(x=>x===null))return null;const d=b.reduce((x,y)=>x+y,0);return d>0?Math.ceil(a.reduce((s,n,i)=>s+n*b[i],0)/d):null};
const checks=[calc([60,0],[30000,30000])===30,calc([60,0],[30000,10000])===45,calc([60,0],[10000,30000])===15,calc([61,0],[30000,30000])===31,calc([null,0],[30000,30000])===null,calc([60,0],[0,0])===null,360-30===330,360-0===360,120-30===90];
if(!checks.every(Boolean))throw Error("fixture failure");
```
Nine deterministic checks passed. No application changes or full suite run.

## Next evidence gate

Recover final operative RAP consolidation-credit instructions/change requests and any corrected guidance; actual dated pre-disbursement notice, payoff/asset owner (Direct versus FFEL), authorized ED/servicer posting, predecessor-to-successor loan linkage and program-specific count before/after. Verify review/correction and completed cancellation separately. If actual private transaction arises, require its own agreement, owner, support/recourse and security/CUSIP; no link inferred here. ED/FSA has program interpretation and implementation competence; OIG oversight and state consumer-information correction are separate. No external action. Preserve HPK–GER nonmonetization, HM87/JM76, GH83/Î_N (unpaid interest versus capitalization posting), rights-first Delta Bingo and Round 7 ATM/no-backdating. No inference of scienter, injury, exposure or Treasury effects.

## Coverage
Main README, major-answers correction ledger, evidence directory, recent commits and both spot files inspected. Fresh targeted searches of SCOTUS order index, circuits/Havens/Missouri, DOJ/SG, FSA, GAO/OIG, SEC, Protect Borrowers/PPSL/NCLC/Debt Collective and six requested states. No additional urgent new operative event verified; full docket and state/issuer coverage incomplete. Iowa ARC 0764D published notice December 22 at 4:30 PM comment gate reconfirmed (previously recorded December 8, separate tracker conflict not resolved). DGS10 December 18 observation 4.98%, December 21 15:17 CST update, next release December 22; Treasury daily CMT separately checked; no changed market input established. NY Fed landing page and primary ACM workbook checked; workbook inaccessible, no proxy. OIG December 15 report metadata recovered but body inaccessible. No original source-byte hashes. No changes to spot or independent monitoring settings.
