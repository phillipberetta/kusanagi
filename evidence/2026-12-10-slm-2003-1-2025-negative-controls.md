# SLM 2003-1 — 2025 selected-table negative controls

Reviewed 2026-12-10; historical recovery, not a new issuer filing or correction. Observed parent 8e108e2123611227a206797fa4c20de4d6932c41. Extends [April 2026 composition discrepancy](2026-12-09-slm-2003-1-april-composition-vintage.md) and [July/October 2026 reconciliation](2026-12-07-slm-2003-1-july-october.md); no prior values changed.

SLM Student Loan Trust 2003-1, CIK 1321778, A-5C Reset Rate Notes, CUSIP 78442GFM3 per prior instrument record. Navient Solutions LLC as administrator furnished preliminary remarketing materials; actual delivery to investors, trade and settlement unknown.

- July 31, 2025 cutoff: [September 3, 2025 Item 8.01](https://www.sec.gov/Archives/edgar/data/1321778/000114036125033815/ef20055053_8k.htm), [EDGAR index](https://www.sec.gov/Archives/edgar/data/1321778/000114036125033815/0001140361-25-033815-index.htm), accession 0001140361-25-033815, filed September 3, accepted at 16:24:14 as displayed (timezone not independently established). [Exhibit 99.1 Annex A](https://www.sec.gov/Archives/edgar/data/1321778/000114036125033815/ef20055053_ex99-1.htm), introductory paragraph, Composition and distributions by Borrower Interest Rates, Delinquency Status and Guaranty Agency (web locators 31,51–62,83–99,148–157,418–428).
- October 31, 2025 cutoff: [December 3, 2025 Item 8.01](https://www.sec.gov/Archives/edgar/data/1321778/000114036125044175/ef20060556_8k.htm), accession 0001140361-25-044175, report/furnishing date December 3; index inaccessible, acceptance and first public availability unknown. [Exhibit 99.1 Annex A](https://www.sec.gov/Archives/edgar/data/1321778/000114036125044175/ef20060556_ex99-1.htm), same named tables (web locators 31,48–59,82–95,142–150,394–403). Original source bytes and fingerprints not recovered.

| Cutoff | Headline USD | Expected capitalized accrued interest USD | Borrowers | Printed average USD |
|---|---:|---:|---:|---:|
| 2025-07-31 | 178927565 | 1376581 | 3240 | 55225 |
| 2025-10-31 | 174351335 | 1522418 | 3098 | 56279 |

| Sum of populated rows minus headline (USD) | July | October |
|---|---:|---:|
| Benchmark categories | 0 | 0 |
| Borrower interest rates | +1 | 0 |
| Delinquency status | +2 | 0 |
| Guaranty agency | 0 | 0 |

Each selected printed distribution total equals the headline; residuals within existing half-dollar-per-row-plus-total rounding envelope. Average per borrower reproduces printed amounts. These are negative controls on selected arithmetic, not proof of underlying validity or every table's correctness. Separate historical exhibits and cross-table sums provide independently reproducible arithmetic, not an independent account audit. No external independent transcription of the amounts recovered.

Reproduction (JavaScript, explicitly zero interest-rate rows omitted only; no blanks coerced):
```js
const rows=[
  {
    "cutoff": "2025-07-31",
    "total": 178927565,
    "bench": [
      25980548,
      152947017
    ],
    "borrowers": 3240,
    "average": 55225,
    "interest": 1376581,
    "rate": [
      15032,
      947217,
      11173331,
      23719553,
      41382942,
      11819107,
      32127465,
      47454630,
      10288289
    ],
    "del": [
      151775747,
      7298708,
      7667570,
      3192951,
      1446100,
      1359052,
      870654,
      5316785
    ],
    "guar": [
      4591776,
      275404,
      17876835,
      96102337,
      2585771,
      3327079,
      4445984,
      21460056,
      28262323
    ]
  },
  {
    "cutoff": "2025-10-31",
    "total": 174351335,
    "bench": [
      25148249,
      149203086
    ],
    "borrowers": 3098,
    "average": 56279,
    "interest": 1522418,
    "rate": [
      14238,
      921945,
      10871969,
      23101353,
      40095061,
      11348934,
      31321459,
      46830037,
      9846339
    ],
    "del": [
      148631192,
      6828720,
      5628575,
      3022876,
      2569728,
      1852741,
      674566,
      5142937
    ],
    "guar": [
      4417713,
      282673,
      17288749,
      94717646,
      2502899,
      3280701,
      4292783,
      20648613,
      26919558
    ]
  }
];
const sum=x=>x.reduce((a,b)=>a+b,0);
const checks=rows.flatMap((r,i)=>[...["bench","rate","del","guar"].map((k,j)=>sum(r[k])-r.total===[[0,1,2,0],[0,0,0,0]][i][j]),Math.round(r.total/r.borrowers)===r.average,r.total-r.interest===[177550984,172828917][i]]);
checks.push(rows[1].total-rows[0].total===-4576230,rows[1].interest-rows[0].interest===145837,(rows[1].total-rows[1].interest)-(rows[0].total-rows[0].interest)===-4722067);
if(!checks.every(Boolean))throw Error("reconciliation");
```
Fifteen assertions passed on the transcribed inputs.

## GH83 / Î_N and disclosure-control boundary
Headline declined $4,576,230 while expected capitalized accrued interest increased $145,837; definitional residual declined $4,722,067. Residual is not independently established lawful principal; changes not observed cash or actual capitalization. Unlike the April 2026 $5m headline discrepancy and October 2026 overlapping distribution discrepancies, two earlier cutoffs reconcile on selected measures. This narrows the tested chronology but does not establish the first defective filing, a control change or cause. Contrary explanations include isolated transcription errors, extraction changes, or common upstream errors even when tables agree. Never aggregate discrepancies across vintages as loss.

HPK–GER / HM87–JM76 / Delta Bingo / Round 7: separate dated entitlement/notice, authorized actor, loan transition, eligible lender trustee, separate guaranty agreements and federal reinsurance, preliminary representation, actual hold/tender or purchase, settlement, beneficiary and recourse. No backdating, inferred cash, loss, borrower burden, facility spread, scienter, reliance or materiality conclusion. Next gates: original tape extracts, validation/signoff and correction lineage, final investor memorandum, trustee balance and settlement records. SEC structured-finance disclosure and Delaware trust/contract review remain distinct. No external action.
