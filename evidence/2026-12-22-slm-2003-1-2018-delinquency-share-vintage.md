# SLM 2003-1 — 2018 delinquency-share vintage reconciliation

Reviewed 2026-12-22; historical recovery, not a new issuer event. Parent 60c6c6928f11906b8e03183b26e258042b5a6e86. Extends [2017 IDR vintage](2026-12-20-slm-2003-1-2017-idr-and-furnishing-vintages.md) and [2019 guarantor reconciliation](2026-12-19-slm-2003-1-2019-guarantor-vintage-reconciliation.md). CIK 1321778, Class A-5C Reset Rate Notes; CUSIP 78442GFM3 per prior Fitch crosswalk, not a current balance or rating.

## Original sources
- [October 2017 Annex A](https://www.sec.gov/Archives/edgar/data/1321778/000114036117045011/ex99_1.htm), accession 0001140361-17-045011, A-2 and A-4 (delinquency). Report dated Dec 5, 2017; furnishing date internally inconsistent, see prior record.
- [March 5, 2018 8-K](https://www.sec.gov/Archives/edgar/data/1321778/000114036118011970/form8k.htm), Item 8.01, accession 0001140361-18-011970, [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000114036118011970/ex99_1.htm), Annex A A-1/A-2/A-4/A-10. January 31 statistical date; administrator reports furnishing preliminary memorandum to remarketing agent March 5.
- [December 5, 2018 8-K](https://www.sec.gov/Archives/edgar/data/1321778/000114036118044647/form8k.htm), Item 8.01, accession 0001140361-18-044647, [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000114036118044647/ex99_1.htm), Annex A A-1/A-2/A-5 and repayment-terms table. October 31 statistical date; administrator reports furnishing December 5.

Separate exhibits and composition/repayment totals provide cross-document and internal arithmetic controls; independent mirror and accession index unavailable, no independent verification of loan tape. Exact filing acceptance, first public availability, investor receipt, final memorandum, correction notice and actual remarketing settlement unknown.

## Original vs inferred
January 2018 delinquency table reports $495,417,208 and 93.0% for 0–30 days against $546,624,205 total. Recomputed 90.6321%, rounds to 90.6%. All other January delinquency row shares agree at printed precision. Printed detail shares total 102.3%; total row says 100.0%. Dollar rows sum to $546,624,206, only $1 above headline, and segment counts match. Prior October 2017 row prints 93.0% with $522,181,583 / $561,241,854, which rounds correctly to 93.0%. Later October 2018 row prints 92.8% with $463,715,401 / $499,959,036, which rounds correctly to 92.8%. Thus stale prior percentage is a supported candidate explanation, not verified data lineage; transcription/formatting error or another calculation basis remain possible. The different later cutoff is not a formal correction. No inferred missing cash or additional exposure. Do not translate percentage-point discrepancy into damages.

| Cutoff | Pool USD | IDR USD | IDR segments | Printed IDR share | Interest designated for capitalization USD |
|---|---:|---:|---:|---:|---:|
| 2018-01-31 | 546624205 | 144559846 | 3277 | 26.4% | 2142195 |
| 2018-10-31 | 499959036 | 146046926 | 3351 | 29.2% | 2302118 |

Pool falls $46,665,169 while reported IDR stock rises $1,487,080 and 74 segments; accrued-interest designation increases $159,923. These are different stock vintages, not flows, not a matched cohort. IDR includes income-sensitive and income-based categories, not SAVE or Direct Loan counts. Designated accrued interest is included in pool, not proof of actual lawful capitalization. Benchmark component sums reconcile exactly in both 2018 composition tables. No borrower-level identification.

## Reproduction
Rows in order 0–30, 31–60, 61–90, 91–120, 121–150, 151–180, 181–210, >210 days; amounts USD, counts segments, p in tenths of percentage point. No unreported row filled.
```js
const rows=[{"date":"2017-10-31","pool":561241854,"n":25312,"usd":[522181583,12626508,8715856,4648583,2904630,1986744,2571490,5606461],"counts":[24071,441,273,133,70,73,75,176],"p":[930,22,16,8,5,4,5,10]},{"date":"2018-01-31","pool":546624205,"n":24537,"usd":[495417208,20290061,8758285,6113946,2911770,3346506,2043314,7743116],"counts":[22967,634,304,167,99,98,60,208],"p":[930,37,16,11,5,6,4,14]},{"date":"2018-10-31","pool":499959036,"n":22083,"usd":[463715401,11435408,6232985,3868816,3507848,2817609,1034355,7346613],"counts":[21011,397,175,78,86,86,39,211],"p":[928,23,12,8,7,6,2,15]}];
const sum=a=>a.reduce((x,y)=>x+y,0);
for(const r of rows){
 const inferred=r.usd.map(x=>Math.round(1000*x/r.pool));
 console.log(r.date,sum(r.usd)-r.pool,sum(r.counts)-r.n,sum(r.p),inferred,r.p);
}
```

HPK–GER, HM87 pp.312–313/JM76 Figs.2/4, GH83/Î_N, rights-first Delta Bingo and Round 7 ATM/no-backdating preserved. Materiality: a 2.4 displayed percentage-point overstatement of the low-delinquency bucket may matter to QIB risk assessment in the total mix, particularly alongside other dated inconsistencies; contemporaneous offering terms, actual distribution, alternative data and corrective disclosures may change assessment. No scienter, reliance, purchase/sale, loss causation, legal violation, or borrower injury established. Entitlement and servicer input -> trust collateral and guaranty/reinsurance -> administrator representation -> agent/QIB delivery -> actual settlement, correction and recipient remedies remain separate gates. Next records: final March 2018 memorandum, actual notice/distribution timestamps, source delinquency tape and authorized classification, correction history, matched settlement and payment evidence. SEC disclosure review is distinct from ED guarantor oversight and any private remedy.

Coverage: README, major answers corrections, spot pair, evidence inventory and recent commits inspected. Targeted judicial, agency, issuer, advocacy and six-state indexed searches incomplete; no new urgent operative disposition verified. New reporting on Sweet revisits Dec 10 hearing; Henry proposed settlement originals still unrecovered. DGS10 Dec 21 5.02% release Dec 22 unchanged; separate ACM primary workbook inaccessible, no imputation; Treasury newer daily row not recovered. No spot or application changes. Fifteen deterministic preflight assertions passed, no application suite run. Independent tasks unchanged.
