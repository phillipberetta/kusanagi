# SLM 2003-1 — collateral SAP election versus note benchmark, 2012

Reviewed 2026-12-25; historical recovery, not a new election, rating action or remarketing. Parent 0f708394cc64da53a85fab69ae9295f525f21b9b. Extends [benchmark/currency bridge](2026-12-07-slm-benchmark-currency-bridge.md); this concerns asset-side federal special allowance payments (SAP), not the 2023 note-side LIBOR transition. No earlier claim replaced.

## Original evidence and chronology

- [March 5, 2012 Item 8.01](https://www.sec.gov/Archives/edgar/data/1321778/000091412112000162/sl20120302-8k20031.htm), accession 0000914121-12-000162, administrator furnished A-5C preliminary remarketing memorandum on March 5. [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000091412112000162/sl20120302-ex99_20031.htm), Annex A-1/2, composition at January 31, 2012.
- [April 30, 2012 pool Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000091412112000341/sl20120605-ex99_20031.htm), accession 0000914121-12-000341, Annex A-1/3. The commercial-paper rows retain that label but a footnote states SAP on those loans is based on one-month LIBOR from April 1, 2012. The following prose still references a CP-indexed historical spread (2.64%); do not remove the footnote or treat that prose as evidence of an operative CP fixing. Both filing index requests and June cover report retrieval failed; exact acceptance, first availability, report furnishing date for April vintage, investor delivery, final pricing and settlement unknown.
- [FSA FP-12-02, February 27, 2012](https://fsapartners.ed.gov/knowledge-center/library/dear-colleague-letters/2012-02-27/fp-12-02-subject-libor-based-sap-under-consolidated-appropriations-act-2012), eligible loans, waiver, adjustment, exceptions and filing requirements: P.L. 112-74 §309(e), enacted Dec 23, 2011; eligible first disbursements Jan 1, 2000 through June 30, 2010. Executed waiver due April 1, 2012, by lender/beneficial holder CEO or duly authorized officer, receipt separate from exception approval. Pre-enactment contractual restrictions or written rating downgrade opinion can support an exception subject to ED approval, not automatic. Correction uses rate applicable to the original quarter even if submitted later. Do not backdate an election or move a prior-quarter adjustment to the submission-date rate. The letter's exception forms were pending OMB clearance in that vintage; subsequent clearance and actual waiver/exception receipt not recovered.
- [SLM Corporation FY2012 earnings exhibit](https://www.sec.gov/Archives/edgar/data/1032033/000119312513014684/d468374dex991.htm), accession 0001193125-13-014684, FFELP Loans segment SAP discussion: issuer states election for its $128 billion CP-indexed loans effective April 1, 2012. This is a distinct corporate perimeter, not an independently audited trust-level election or receipt.
- [ED quarterly SAP rates, July 5, 2012](https://fsapartners.ed.gov/knowledge-center/library/ffel-interest-rates/2012-07-05/during-quarter-ending-june-30-2012), measurement quarter ending June 30: CP 0.20%, one-month LIBOR 0.25%, 91-day T-bill 0.09%. Independent government rate data corroborate the permitted benchmark change and distinguish the measurement and publication dates. Not an April 30 fixing.

## Reconciliation — printed values (USD)

| Field | Jan 31 | Apr 30 |
|---|---:|---:|
| Outstanding balance including accrued interest described as to be capitalized | 969666894 | 951792563 |
| Treasury bill bucket | 137204987 | 134043959 |
| CP-labelled bucket | 832461907 | 817748604 |
| CP-labelled share | 85.85% | 85.92% |
| Accrued interest to capitalize | 4509105 | 4565293 |
| Borrowers | 28657 | 28012 |
| Loan segments | 48497 | 47470 |

April CP-labelled bucket is 85.92% of pool and footnoted as LIBOR-based for SAP. Both bucket totals reconcile. Preserve the original label, explicit footnote and unknown actual authorization/payment. The historical Q2 difference is 5 annual bp. A constant-balance, simple quarter-year illustration on the April CP-labelled amount yields USD 102,218.58; it is neither actual SAP nor a loss or entitlement estimate. The balance includes accrued interest described as to be capitalized, so it is not established as the actual SAP calculation base. The USD 56,188 increase in that disclosed accrued-interest component is a stock change, not capitalized cash. The USD 17,874,331 pool decline and USD 14,713,303 CP-labelled decline are changes between measurement dates, not identified collections. Neither the T-bill bucket nor the entire $128bn corporate pool is an additional amount to apply to this trust.

```js
const jan={"pool":969666894,"tbill":137204987,"cp":832461907,"cap":4509105,"borrowers":28657,"segments":48497},apr={"pool":951792563,"tbill":134043959,"cp":817748604,"cap":4565293,"borrowers":28012,"segments":47470};
const checks=[jan.tbill+jan.cp===jan.pool,apr.tbill+apr.cp===apr.pool,Math.round(jan.cp/jan.pool*10000)===8585,Math.round(apr.cp/apr.pool*10000)===8592,apr.cap-jan.cap===56188,jan.pool-apr.pool===17874331,jan.cp-apr.cp===14713303,Math.round(apr.cp*5/40000*100)===10221858,apr.pool-apr.cap===947227270];
if(!checks.every(Boolean))throw Error("fixture");console.log(checks.length);
```
Nine deterministic assertions executed and passed. No application changes, no source-byte hashes.

## Rights-first and performance gates

HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4: ED statutory SAP obligation, actual beneficial holder election, administrator, trust, guarantor/reinsurance, noteholder and hedge counterparty are separate claims. GH83 / Î_N: separate accrued amount, lawful capitalization and actual remittance. Round 7 ATM/no-backdating: preserve pre-election CP period, post-election LIBOR period, authorized signatory and receipt, approved exception and original performance dates. A-5C note identifier 78442GFM3 from the linked later benchmark record; not proof of a particular 2012 holder. Note benchmark, asset SAP rate, borrower rate, contractual spread, derivative terms and actual funding cost are separate. No inference of fraud, scienter, injury, reliance, purchase/sale, causation, or breach from the footnoted presentation. Next evidence gate: executed holder waiver and ED receipt/exception approvals, loan-level effective SAP code and base, quarterly LaRS/799 billings, adjustment records and actual ED payment, trust cash allocation and final note terms. ED/FSA lender accounting and SEC/trust disclosure are distinct competencies. No external action.

## Coverage this run

README, major-answers corrections, evidence inventory, recent main commits and both spot files inspected. Targeted current judicial, issuer, agency, advocacy and six-state searches did not verify a new operative change. December 24 article on December 17 ECF 67 is already cited in prior correction; linked RECAP and attempted PDF access failed again. Judicial, agency, issuer and six-state coverage not comprehensive. Aidvantage indexed production repayment center, ED September 29, FSA IDR FAQ Q14 and CRI instructions reaffirm December 31 23:59 ET cutoff and June 30 2028 duration; enrollment after processed plan remains explicit at Aidvantage, expanded FAQ inaccessible, no delay cure verified. No individual access. DGS10 displayed Dec 22 5.02%, Dec 23 update 15:16 CST, next release Dec 28. Treasury direct December table loading shell; no new row independently recovered. NY Fed term-premia page and workbook separately retried, workbook unavailable; ACM10 remains null. No spot or other task changes.
