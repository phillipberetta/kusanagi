# SLM 2003-1 — 2019 guarantor table vintage reconciliation

Reviewed 2026-12-19; historical recovery, not new 2026 event or correction. Parent 50f146dc8a63bd4be7ad4cef34a741ae16cd7737. Extends [2021 reserve-ratio record](2026-12-16-slm-ascendium-reserve-ratio-provenance.md) and [2024 payment-status reconciliation](2026-12-19-slm-2003-1-2024-payment-status-reconciliation.md); distinct table and vintages, not additive losses.

## Original records and dates

CIK 1321778, Class A-5C Reset Rate Notes; Navient Solutions LLC administrator furnished preliminary remarketing memoranda for QIB distribution per Item 8.01. Statistical cutoff, report/furnishing and actual investor delivery are separate.
- 2019-01-31 cutoff, 2019-03-05 report/furnishing: [8-K](https://www.sec.gov/Archives/edgar/data/1321778/000114036119004405/form8k.htm), [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000114036119004405/ex99_1.htm), Annex A composition A-2 and guaranty agency distribution A-13. Accession 0001140361-19-004405.
- 2019-04-30 cutoff, 2019-06-05 report/furnishing: [8-K](https://www.sec.gov/Archives/edgar/data/1321778/000114036119010443/form8k.htm), [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000114036119010443/ex99_1.htm), Annex A composition A-2 and guaranty agency distribution A-13. Accession 0001140361-19-010443.
- 2019-07-31 cutoff, 2019-09-04 report/furnishing: [8-K](https://www.sec.gov/Archives/edgar/data/1321778/000114036119016054/form8k.htm), [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000114036119016054/ex99_1.htm), Annex A composition A-2 and guaranty agency distribution A-12. Accession 0001140361-19-016054.
- 2019-10-31 cutoff, 2019-12-04 report/furnishing: [8-K](https://www.sec.gov/Archives/edgar/data/1321778/000114036119021937/form8k.htm), [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000114036119021937/ex99_1.htm), Annex A composition A-2 and guaranty agency distribution A-12. Accession 0001140361-19-021937.
Exact acceptance, first public availability, original bytes, final memorandum, trade and settlement not recovered. Four separate filed exhibits corroborate the changing presentation; not independent audit of collateral. [Fitch instrument record](https://www.fitchratings.com/entity/slm-student-loan-trust-2003-1-80430409) independently identifies 78442GFM3, maturity December 15, 2032, with October 21, 2026 affirmation (not a 2019 rating or new event).

## Reconciliation

| Cutoff | Headline USD | Guarantor row sum minus headline | Segment-count difference |
|---|---:|---:|---:|
| 2019-01-31 | 491206160 | -1 | 0 |
| 2019-04-30 | 474599980 | 0 | 0 |
| 2019-07-31 | 460978856 | 12531391 | 0 |
| 2019-10-31 | 449018750 | 1 | 0 |

July guarantor table exceeds headline by $12,531,391 (2.72%). Twelve April dollar amounts AND printed shares recur verbatim in July, totaling $434,921,026, while eleven of those rows' segment counts change. July Great Lakes row reports $262,445,759 and 55.3%; against July headline it is 56.9% rounded. ECMC $24,723,502 and 5.2% imply 5.4% at July denominator. July Texas amount changes; USAF appears as one segment, signed -$1 and asterisk (retain as printed, not zero or positive). July's other positive-row share mismatches: ASA, ECMC, Great Lakes Higher Education Corporation, ISAC, Michigan, New York, Oklahoma, PHEAA (list includes Great Lakes and ECMC). Both July benchmark subtotals and six payment-status rows reconcile exactly. Earlier/later guarantor tables reconcile within rounding. These cross-document controls favor stale amount/share columns as a hypothesis, not proven data lineage, and extraction or different perimeter remain competing explanations. October is a different cutoff, not a formal July correction.

January table keeps USAF/NELA separate; April combines legacy labels in presentation; July again shows residual USAF row; October omits it. April/July/October narrative reports NELA dissolution and USAF merger effective December 31, 2018, whereas January prose still describes the pre-merger relationship. [Ascendium institutional history](https://www.ascendiumeducation.org/who-we-are/our-history) independently corroborates 2017 combination and 2018 formation, not actual individual guarantees or transfer date. Do not equate legacy Great Lakes label with actual guaranty agreement, reserve ratio, recourse, or borrower billing geography. Arkansas, Iowa and Kansas are named in guarantor narrative as designated territories, not evidence of individual borrower identity or state liability. Independent executed transfer/guarantee records remain missing.

## Reproduction

Each tuple is printed segment count, USD, share in tenths of one percentage point (asterisk literal); null means row absent, not zero. Names abbreviated solely for indexing.
```js
const names=["ASA","College Assist","ECMC","Great Lakes Higher Education Corporation","ISAC","KHEAA","Louisiana","Michigan","New Jersey","New York","NELA","Oklahoma","PHEAA","Texas","USAF"];
const rows=[[[1519,19309987,39],[55,849517,2],[1026,25493066,52],[723,17436539,35],[957,19155411,39],[105,1960398,4],[353,6565520,13],[453,10359712,21],[220,5330697,11],[1175,25628469,52],[767,14054446,29],[608,11882012,24],[2235,51517158,105],[1882,41525612,85],[9546,240137615,489]],[[1444,18437873,39],[47,768234,2],[978,24723502,52],[10518,262445759,553],[918,18661900,39],[103,1929450,4],[341,6457579,14],[428,10134734,21],[218,5294629,11],[1113,24445986,52],null,[573,11530027,24],[2125,50091353,106],[1786,39678954,84],null],[[1392,18437873,39],[45,768234,2],[935,24723502,52],[10145,262445759,553],[885,18661900,39],[103,1929450,4],[328,6457579,14],[413,10134734,21],[214,5294629,11],[1068,24445986,52],null,[559,11530027,24],[2053,50091353,106],[1721,38589222,84],[1,-1,"*"]],[[1304,17296128,39],[37,705056,2],[897,23542229,52],[9815,248320358,553],[854,17958962,40],[99,1966678,4],[319,5987008,13],[390,9085627,20],[207,4757731,11],[1035,23262043,52],null,[543,10931617,24],[1976,47692352,106],[1655,37512962,84],null]];
const totals=[491206160,474599980,460978856,449018750], counts=[21624,20592,19862,19131];
const sum=a=>a.reduce((s,v)=>s+v,0);
const diffs=rows.map((r,i)=>sum(r.filter(Boolean).map(x=>x[1]))-totals[i]);
const cd=rows.map((r,i)=>sum(r.filter(Boolean).map(x=>x[0]))-counts[i]);
const repeat=rows[2].map((r,i)=>r&&rows[1][i]&&r[1]===rows[1][i][1]&&r[2]===rows[1][i][2]?i:null).filter(i=>i!==null);
const checks=[diffs[0]===-1,diffs[1]===0,diffs[2]===12531391,Math.abs(diffs[3])<=7,cd.every(x=>x===0),repeat.length===12,repeat.filter(i=>rows[1][i][0]!==rows[2][i][0]).length===11,sum(repeat.map(i=>rows[2][i][1]))===434921026,rows[2][14][1]===-1,60054719+400924137===totals[2],sum([18511899,48615553,11136478,10831265,12887243,358996418])===totals[2],Math.round(rows[2][3][1]*1000/totals[2])===569];
if(!checks.every(Boolean))throw Error("reconciliation");
```
12 assertions executed and passed. No full application suite run; no application code changed.

## Accountability gates

HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4, GH83/Î_N, rights-first Delta Bingo and Round 7 ATM/no backdating. Pool balance includes expected capitalization per Annex A; neither guarantees nor notes equal borrower principal or cash. Trace dated borrower entitlement/input → servicer posting → eligible lender trustee and actual guarantee agreements → ED reinsurance and trustee recourse → administrator memorandum → noteholder and actual transactions → correction/delivery/remedy. No inference of authorization, loss, scienter, purchase/sale, reliance, standing or liability from discrepancy. SEC structured-finance disclosure competence distinct from ED guaranty oversight and Delaware trust recourse. Next gate same-cutoff trustee tape, signed guaranty assignment and merger documents, original and revised memorandum bytes, actual QIB dissemination and settlement. Preserve negative and absent rows without imputation. No spot or independent monitoring changes.
