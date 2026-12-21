# SLM FFELP exit: carrying-value, ownership and remedy perimeters

Historical cross-document reconciliation, reviewed December 20, 2026 (US Central date). Parent a7d8d022d9752c728d64222217e11339ab21e4ba. Extends the [December 18 LaRS record](2026-12-18-ffel-lars-holder-concentration-and-gaap-perimeter.md), which already documented the Q4 2024 sale, and qualifies the [December 20 servicing survival record](2026-12-20-slm-bank-servicing-survival-and-indemnity-scope.md). The sale is not a new discovery or a new event; the new contribution is the exact transfer/balance bridge and its implication for the servicing term inquiry.

## Public sources / clocks

- [SLM Q3 2024 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1032033/000162828024043447/slm-20240930.htm), accession 0001628280-24-043447, reporting date September 30, 2024, filing date October 23, 2024 (issuer-host filing header corroboration); consolidated balance sheet p.2, Note 4 p.18, MD&A pp.57, 64–65. [SEC Note 4 rendering](https://www.sec.gov/Archives/edgar/data/1032033/000162828024043447/R12.htm) and [independent-host reproduction](https://companiesmarketcap.com/sallie-mae/sec-reports-10q/0001628280-24-043447/) corroborate the rounded held-for-sale balance and valuation adjustment.
- [SLM 2024 Form 10-K](https://www.sec.gov/Archives/edgar/data/1032033/000162828025006776/slm-20241231.htm), accession 0001628280-25-006776, filed February 20, 2025, year ended December 31, 2024; Item 7 loan-sale narrative and net loan activity, Note 5 loans held for investment, cash-flow statement; [SEC fair-value note](https://www.sec.gov/Archives/edgar/data/1032033/000162828025006776/R24.htm). [Independent-host reproduction](https://companiesmarketcap.com/sallie-mae/sec-reports-10k/0001628280-25-006776/) and [2025 10-K](https://www.sec.gov/Archives/edgar/data/1032033/000103203326000011/slm-20251231.htm) Item 7 confirm the reported sale in Q4 2024. These are corroborating disclosures, not independently witnessed settlements. Exact transaction date, buyer, cash allocation and first availability unknown; original bytes not recovered.
- [FSA 2024 Top 50](https://fsapartners.ed.gov/sites/default/files/2025-08/2024Top50CurrentHoldersofFFELP.pdf), p.1 rank 15, ED Form 799/LaRS cutoff September 30, 2024; publication index August 5, 2025 per December 18 record. Text re-recovered; page-image request failed. Prior LaRS observation retained, not counted twice.

## Original balances and roll-forwards

USD thousands as published, except LaRS reported in exact dollars. HFI = held for investment; HFS = held for sale. Dashes retained in the source description as reported nil for HFI ending balance, not unknown borrower debt.

| FFELP HFI activity | Q3 2024 | Nine months 2024 (also FY 2024) |
|---|---:|---:|
| Opening net HFI | 482733 | 534064 |
| Capitalized interest AND deferred origination cost/premium amortization | 5461 | 16796 |
| Consolidation to third parties | -7364 | -45467 |
| Allowance | 4060 | 4667 |
| Transfer to HFS | -466168 | -466168 |
| Repayments and other | -18722 | -43892 |
| Ending net HFI | — | — |

Both equations reconcile to zero. The FY column agrees for these FFELP rows with the nine-month 10-Q; do not read its nil HFI sales row as absence of an HFS sale. The $16.796m combined accounting line is not an isolated capitalization amount. Q3 balance sheet HFS is $485,701,000; Note 4 rounds to $486m and separately reports an $8m fair-value write-down. HFS minus the HFI transfer magnitude = $19,533,000. The $472,784,307 LaRS holder row is $12,916,693 below HFS and $6,616,307 above the net HFI transfer. Different bases, accruals, valuation and reclassification schedules are not interchangeable. No exact bridging schedule recovered; do not treat the differences as losses, proceeds, unauthorized interest or fraud, and do not add them together. The 2024 consolidated cash-flow statement aggregates net loan-sale proceeds at $4,246,602,000 across HFI and HFS, separately from $27,579,000 in FFELP claim-payment proceeds. Neither supplies the FFELP sale consideration alone.

## Correction / HPK–GER boundary

The December 18 record had already documented SLM's reported disposal; the later servicing inquiry did not explicitly carry that ownership fact into the December 31, 2026 historical term lead. The Q4 2024 exit materially narrows that inquiry: renewal cannot be presumed necessary for a continuing Bank-owned FFELP pool. Historical access to note/servicing records, surviving liabilities, contractual transfer/assignment and correction duties must be tested separately. The 2024 10-K Note 5 reports no FFELP HFI at year-end and reports no FFELP pledged to the Federal Reserve under its Borrower-in-Custody arrangements at December 31, 2023 or 2024. Pledge eligibility is not a pledge, advance, or sale. This is an evidenced sale report, not evidence of a particular borrower's repayment, a security issuance, or Treasury/Fed monetization. Do not link to SLM 2003-1 without the asset schedule. No finding of legal violation.

## Reproduction

```js
const checks=[482733+5461-7364+4060-466168-18722===0,
534064+16796-45467+4667-466168-43892===0,
485701-466168===19533,
485701000-472784307===12916693,
472784307-466168000===6616307,
Math.round(485701/1000)===486];
if(!checks.every(Boolean))throw Error("reconciliation");
```
Six deterministic assertions executed and passed.

Next gate: September 30 HFI/HFS valuation bridge, dated asset schedule and purchase agreement, borrower/guarantor transfer notice, buyer and settlement allocation, retained servicing/indemnity and correction obligations, signed LaRS LID schedule/corrections. FSA FFEL oversight and bank/SEC disclosure oversight are distinct. HPK–GER nonmonetization, HM87 pp.312–313/JM76 Figs.2/4, GH83 capitalized-interest accounting (no new Î_N interpretation), rights-first Delta Bingo and Round 7 ATM/no-backdating preserved. No spot or application-code changes, no full application suite run. No external enforcement action or other task changes.
