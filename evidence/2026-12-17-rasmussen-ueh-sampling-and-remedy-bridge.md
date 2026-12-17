# Rasmussen UEH review: sample denominators, disbursement and appeal

Reviewed 2026-12-17. Historical positive-control recovery, not a newly occurring disruption. Parent 5e95d99a5a7092451013aa8d264fe23200c4f065. Extends [APEI institutional combination](2026-12-17-apei-institutional-combination-title-iv-performance.md) and [FAFSA identity correction](2026-12-17-fafsa-identity-reprocessing-remedy-gates.md). No earlier record replaced.

## Dated source and scope

- [ED OIG I25NY0282 final inspection](https://oig.ed.gov/sites/default/files/reports/2026-08/FY26%20I25NY0282%20%288.10.26%29v100_508_SECURED.pdf), issued August 10, 2026; printed pp. 1–5, especially p.3 n.2 and p.4 Sampling Methodology (page images inspected). Award year 2024–25; fieldwork February–June 2026; exit conference June 17. OIG concluded the institution appropriately resolved unusual enrollment history (UEH) flags within the inspection scope. First public availability and source-byte fingerprint unknown.
- [Oversight.gov federal report listing](https://www.oversight.gov/reports/federal?f%5B0%5D=agency-reviewed%3A61&f%5B1%5D=agency-reviewed%3A174&page=84) corroborates date, scope, conclusion and zero recommendations; same underlying inspection, not independent sampling. [SAR 93](https://www.oversight.gov/sites/default/files/documents/reports/2026-12/FY27%20SAR%2093%20%2812.10.26%29v100_508_SECURED.pdf), Table 3 printed p.41 (page image checked), issued Dec 10 per OIG index, reporting period through Sept 30, lists I25NY0282 as closed with $0 questioned costs, unsupported costs and better use of funds, and zero recommendations. Those are expressly reported zeros for that inspection, not portfolio losses or assurance on all transactions.
- Independent rule/implementation check: [2024–25 FSA Handbook vol.1 ch.3, Unusual Enrollment History](https://fsapartners.ed.gov/knowledge-center/fsa-handbook/2024-2025/vol1/ch3-nslds-financial-aid-history), and [2026–27 corresponding chapter](https://fsapartners.ed.gov/knowledge-center/fsa-handbook/2026-2027/vol1/ch3-nslds-financial-aid-history). Exact posting vintages unknown. Flags 2/3 (comment codes 276/277) trigger institutional review, not a fraud determination. For flag 2 prior aid at the reviewing institution can suffice unless further concern exists; flag 3 requires academic-credit/documentation review. Institutional appeal and eligibility restoration are preserved even though the stated administrative determination is not appealable to ED. Restored eligibility can extend back to current enrollment-period start for Direct Loans or current payment-period start for other Title IV aid; this is authorized effective-date treatment, not backdating evidence or strike authority.

## Original inputs and derived checks

| Flag | Reported population | Sample n | Derived sampling fraction |
|---|---:|---:|---:|
| 2 | 1,679 | 20 | 1.2% |
| 3 | 323 | 30 | 9.3% |

p.3 opening wording describes two samples of 50 students; its subsequent outcome denominator and p.4 establish 50 total, not 100. Preserve original wording and reconcile, not an official erratum. Nonstatistical random selection with unequal sampling fractions. Do not project results to the institution, professional-degree cohorts or federal portfolio; group-specific outcomes and overlap across underlying records not provided.

| Outcome within combined sample | Count | Derived share | Disbursed amount |
|---|---:|---:|---:|
| Received Title IV aid | 30 | 60% | $251,315 |
| No response to documentation request | 5 | 10% | $0 in inspected outcome |
| Other nonreceipt reasons including nonattendance | 15 | 30% | $0 in inspected outcome |

The grants/loans split and actual prevented improper payments are unknown. A nonresponse is not a fraud adjudication, a definitive denial, or proof of actual notice delivery. No imputation of hypothetical award amounts, lost principal or permanent loss. OIG p.1 reports approximately $211m in institution-wide Title IV payments, including $68.9m Pell and $142m Direct Loans; rounded totals, distinct from sample. No additive exposure. The audit predates August system consolidation and cannot resolve later implementation issues in APEI's November 9 10-Q (accession 0001201792-26-000016); conversely later issuer disclosures do not negate the earlier favorable inspection.

## Reproduction

```js
const checks=[20+30===50,30+5+15===50,50-30===20,30*100/50===60,5*100/50===10,15*100/50===30,30*1679>20*323,Math.round(1000*20/1679)/10===1.2,Math.round(1000*30/323)/10===9.3];
if(!checks.every(Boolean))throw Error("fixture");
```

Nine deterministic assertions passed. No application code changed. No statistical extrapolation.

HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4: lawful eligibility -> dated ISIR -> automated hold -> authorized institution review and documentation -> appeal/restoration if applicable -> award/COD and actual disbursement -> correction. Preventive hold, notice delivery, decision and payment distinct. Grant/Direct Loan distinctions, GH83/Î_N and rights-first Delta Bingo retained; no interest, borrower burden, recourse contract, facility or CUSIP inferred. Round 7: no backdated knowledge. No liability, scienter, reliance or loss causation inferred. Next gate: aggregate post-consolidation hold duration, notice receipt, dispositions, appeal/restoration, award-type split, COD acceptance and payment; FSA/OIG operational competence separate from SEC disclosure review. No private records.

## Coverage and unresolved records

README, major-answers correction ledger, evidence inventory, recent commits, relevant evidence and spot pair inspected. Fresh searches of Supreme Court order index (Dec 16 latest), circuits, Havens Nov 18 ECF 36, Missouri, DOJ/SG, FSA index, OIG/GAO, SEC/issuer, borrower advocacy and six state institutional terms found no further verified urgent operative change; direct dockets, issuer and state coverage incomplete. D.D.C. 26-1780 reproduction still lists Dec 18 reply (last retrieved Nov 12); Maryland calendar inaccessible. Missouri direct docket unavailable, no operative change inferred. FRED DGS10 remains Dec 15 4.84%, Dec 16 displayed update 15:16 CST; H.15 Dec 16 release agrees, Dec 17 release not yet available. Treasury monthly shell no numeric rows, home widget stale; no new CMT observation verified. NY Fed ACM landing page and XLS separately checked, numerical source unrecovered. Dec 15 OIG performance report body unavailable. No spot change, task changes or external action.
