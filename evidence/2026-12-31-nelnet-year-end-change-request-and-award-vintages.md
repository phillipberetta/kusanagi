# Nelnet USDS · year-end change-request clocks and award reporting perimeter

Reviewed December 31, 2026 (Central date); parent b35d228f2e6bccc0796ebe9a148feb35d30906f5. Historical modification metadata recovered at year end, not newly executed modifications or verified performance. Extends [IBR implementation controls](2026-12-08-ibr-change-request-implementation-bridge.md), [training and CO authority](2026-12-27-usds-training-attestation-and-co-authority.md), and [year-end interest reporting](2026-12-17-nelnet-year-end-interest-reporting-gates.md). The latter concerns Form 1098-E, not the 1099 cancellation reporting branch here.

## Source and dates

Scope: Nelnet Servicing LLC, prime IDIQ 91003123D0005, O&M delivery order 91003125F0044; FSA Acquisitions Office, Nebraska place of performance.

- [USAspending award API](https://api.usaspending.gov/api/v2/awards/CONT_AWD_91003125F0044_9100_91003123D0005_9100/), retrieved Dec 31 from indexed HTTP 200 response, award id 125657650, fields date_signed (2025-09-24), period_of_performance (start 2025-10-01, end 2026-08-24, potential end 2026-12-31, last_modified_date 2026-12-11), total_obligation, base_exercised_options, base_and_all_options, total_account_obligation, total_account_outlay and account-by-DEFC fields. Index cache is not a verified live API vintage. The date of last modification is not an observation date for every financial field. Exact underlying measurement periods, publication/first availability and source bytes unknown.
- [SpendQuery transaction history](https://spendquery.com/award?id=CONT_AWD_91003125F0044_9100_91003123D0005_9100), labeled data as of Dec 24, rows P00007, P00009, P00013, P00018 and P00020; [HigherGov transaction history](https://www.highergov.com/contract/91003123D0005-91003125F0044/), last modification displayed Dec 11, rows P00018, P00020, P00021. Two separately retrieved distributors corroborate P00018/P00020 dates and zero incremental obligations, not independent performance observations. Both derive from federal award data. Official [award UI](https://www.usaspending.gov/award/CONT_AWD_91003125F0044_9100_91003123D0005_9100/) did not expose rows and transaction API retrieval failed. Executed modifications, signatures, actual effective dates, CR specifications and first availability remain unrecovered. Action dates below are metadata, not verified receipt dates.
- [Taxpayer Advocate Service, March 23, 2026](https://www.taxpayeradvocate.irs.gov/news/tax-tips/what-to-know-about-student-loan-forgiveness-and-your-taxes/2026/03/), heading on cancellation after Dec 31, 2025: distinguishes generally taxable IDR cancellation beginning 2026 from other exceptions and explains Form 1099-C reporting. This is independent corroboration of the tax-year transition, not the contract's scope, an individual liability finding, or a record of delivered forms.

| Reported modification | Action date | CR and subject | Prior implementation date | Revised date | Calendar shift | Incremental obligation |
|---|---|---|---|---|---:|---:|
| P00018 | 2026-10-20 | CR 7464, IDR/TPD/death 1099 revised requirements | 2026-10-31 | 2026-12-31 | +61 days | $0 |
| P00020 | 2026-12-08 | CR 7478 phase 3, RAP/tiered standard additional servicer changes (subject from P00007/P00013) | 2026-12-31 | 2026-12-30 | -1 day | $0 |

The Dec 31 date is a reported implementation milestone, not an individual borrower filing deadline. No completion or missed milestone established. Do not equate the delivery order's earlier current end date, later potential end date, or a change-request implementation date with termination of servicing or actual authorization. Determine whether outstanding work passed to a successor order, survived or was modified further. SpendQuery P00019 also reports later phase changes for CR 7443 and CR 7486; exact dates and phase terms not independently recovered in full, left as leads.

## Award-level financial fields

| Original API field | USD |
|---|---:|
| total_obligation | 155,084,651.60 |
| base_exercised_options | 155,084,651.60 |
| base_and_all_options | 157,484,651.60 |
| total_account_obligation | 154,823,317.08 |
| total_account_outlay | 219,569,006.81 |

HigherGov displays $155.1m obligated, $157.5m potential and $2.4m difference, consistent with rounding of these award-level fields. SpendQuery reports $154.87m obligated and $157.27m potential and omits P00021; HigherGov reports a Dec 11 P00021 positive $211.5k for envelope equitable adjustment. This supports a possible coverage/vintage explanation, not an exact bridge or a verified change since the prior checkpoint. P00021 exact amount and original transaction still needed. Account-level outlay and obligation fields are preserved as reported; no independent exact corroboration of these fields or common time window recovered. Do not characterize the numerical gap as excess payment, unlawful obligation or borrower exposure. Account-data attribution, cumulative timing, adjustments and successor/order overlap must be reconciled first.

Derived within-field arithmetic: potential less exercised $2,400,000.00. Diagnostic cross-field differences only: award obligation less account obligation $261,334.52; reported account outlay less reported account obligation $64,745,689.73. The latter is not a reconciled payment difference.

Reproduction (integer cents; date arithmetic in elapsed calendar days):
```js
const o=15508465160,p=15748465160,a=15482331708,c=21956900681;
const d=(a,b)=>(Date.parse(b)-Date.parse(a))/86400000;
const checks=[p-o===240000000,o-a===26133452,c-a===6474568973,
 d("2026-10-31","2026-12-31")===61,d("2026-12-31","2026-12-30")===-1,
 Math.round(o/1e7)/10===155.1,Math.round(p/1e7)/10===157.5];
if(!checks.every(Boolean))throw Error("reconciliation");
```

## Trace and consequence

HPK–GER/HM87 pp.312–313/JM76 Figs.2/4: dated CR and receipt → authorized CO instruction and operative order → system acceptance/test and exception records → correct loan-level repayment or discharge treatment → correct information return, delivery and any correction → distinct invoice acceptance and settlement. GH83/Î_N: actual capitalization, account principal, accrued interest and taxable cancellation are separate. Round 7: no backdated authority or presumed performance; retain contingent rights. Neither obligation nor account outlay proves completed deliverables. No CUSIP, security exposure, individual tax consequence, loss, scienter or liability established. FSA contracting and IRS information-return competence are distinct; no external action. Need executed P00018/P00020, later amendments and successor order, approval/acceptance artifacts, report issuance/correction and account-to-invoice allocation; original award-account period and disbursement reconciliation.

No change to existing CONTRACT trace, which is scoped to master modification P00020 (2024), not the similarly numbered task-order modification (2026). No annex step closed. No spot input changed. No independent monitoring settings changed.

Seven deterministic assertions passed before commit. Source-byte fingerprints unavailable.
