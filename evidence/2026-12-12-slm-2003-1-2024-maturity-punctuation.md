# SLM 2003-1 — October 2024 punctuation and maturity reconciliation

Reviewed 2026-12-12; historical source recovery, not a new issuer event. Parent 0cdc8c4bea0523c28cd4aec4fb51ffbde5169f6d. Extends [2023 disclosure vintage](2026-12-12-slm-2003-1-2023-disclosure-vintage.md) and [2025 selected negative controls](2026-12-10-slm-2003-1-2025-negative-controls.md). No prior data or spot changed.

## Sources and dates

SLM Student Loan Trust 2003-1, CIK 1321778, accession 0001140361-24-048383. [Item 8.01](https://www.sec.gov/Archives/edgar/data/1321778/000114036124048383/ef20039501_8k.htm) indexed text confirms report and furnishing on 2024-12-04 by Navient Solutions LLC as administrator to the remarketing agent, A-5C Reset Rate Notes (CUSIP 78442GFM3 per prior instrument record); cutoff 2024-10-31. [Exhibit 99.1 Annex A](https://www.sec.gov/Archives/edgar/data/1321778/000114036124048383/ef20039501_ex99-1.htm) direct rendered text and separate indexed representation agree on both malformed strings below. These are two retrieval representations of the same document, not independent source bytes or a separate trustee audit. Filing index and direct cover retrieval failed; exact filing/acceptance, first public availability, source bytes, final delivery, trade and settlement unknown. Three additional cover notices recovered for [January 31 cutoff, March 5 furnishing](https://www.sec.gov/Archives/edgar/data/1321778/000114036124011478/ef20023225_8k.htm), [April 30 cutoff, June 5 furnishing](https://www.sec.gov/Archives/edgar/data/1321778/000114036124029030/ef20030632_8k.htm) and [July 31 cutoff, September 4 furnishing](https://www.sec.gov/Archives/edgar/data/1321778/000114036124040088/ef20035359_8k.htm), all 2024; their exhibits remain unrecovered.

## Original strings, conditional inferences and controls

Headline USD 195898257 including expected capitalization 3397256, 3644 borrowers and 6362 segments. Composition (web lines 29–43), benchmark amounts 28489995 and 167408262 reconcile, as does rounded average 53759. Borrower principal distribution (lines 77–105), 30000–34999.99 band, 232 borrowers: original rendered amount "7,522.423", printed 3.8%. Maturity distribution (lines 126–167), 37–48 months, 340 segments: original "2,731.349", printed 1.4%. Original numeric values remain null pending source bytes. Replacing periods with commas is a hypothetical normalization, not an issuer correction.

| Table | Normalized candidate USD | Sum minus headline USD | Balancing candidate USD | Rounding envelope USD |
|---|---:|---:|---:|---:|
| Borrower principal | 7522423 | -10 | 7522433 | 11 |
| Remaining maturity | 2731349 | +10001 | 2721348 | 16.5 |

Both candidates in each row round to the displayed share. Borrower residual is within conservative whole-dollar rounding envelope, so no unique correction even if punctuation is the only issue. Maturity residual exceeds the envelope: punctuation normalization alone does not reconcile that table. A balancing figure is conditional on every other amount and headline being exact; neither cell attribution nor actual corrected disclosure established. Do not add the two residuals or treat them as losses. Independently transcribed same-cutoff distributions (lines 52–74, 108–123, 172–189, 290–302, 336–351) give borrower interest rates 0, delinquency -1, guaranty -1, payment status 0, repayment terms +1 dollars versus headline. The 2024 coronavirus-forbearance footnote has a well-formed 5116760 and 2.61%, consistent with the headline; it is a subset of 39433807 forbearance, not additive. It does not correct the 2023 malformed amount at a different cutoff.

GH83/Î_N: headline less expected capitalization = 192501001, a definitional residual only. Separately, the [original 2003 prospectus supplement](https://www.sec.gov/Archives/edgar/data/949114/000104746903003223/a2100666z424b5.htm), S-15 and Distributions—Capitalized Interest Account, describes a 23750000 initial trust liquidity deposit funded from note proceeds, not borrower interest capitalization; no replenishment and residual release to the excess distribution certificateholder in March 2004. [Closing 8-K](https://www.sec.gov/Archives/edgar/data/949114/000104746903004229/a2102386z8-k.txt), Item 5 and exhibit list, separately confirms January 31 2003 issuance and execution of trust, indenture, sale and servicing agreements; not actual deposit or release performance. Do not transfer the historic liquidity account into 2024 collateral principal or assume its current balance. Executed amended agreements and actual trustee account movements unrecovered.

## Reproduction

JavaScript; arrays exclude exactly the one malformed cell each, without treating it as zero. Checks use conditional candidate insertion, not source-value replacement.
```js
const T=195898257, sum=a=>a.reduce((s,x)=>s+x,0);
const b=[1001533,2984309,3326544,4185931,5204407,6816313,7109487,5705184,5760120,5290650,5192079,4860356,5334775,5229102,4861994,5353247,4549698,3894216,2914229,98801650];
const m=[10480,217269,899434,2516126,2834494,3703588,5725706,8475654,6086349,5666362,8638412,8962375,9053687,7691344,6466175,7259853,6684503,5455809,3925592,4548680,5335081,5134312,3250276,3390822,20404374,37948165,8291731,156354,563744,2148984,1731174];
const checks=[28489995+167408262===T,Math.round(T/3644)===53759,T-3397256===192501001,T-sum(b)===7522433,T-sum(m)===2721348,sum(b)+7522423-T===-10,sum(m)+2731349-T===10001,10<=(b.length+2)/2,10001>(m.length+2)/2,...[7522423,7522433].map(x=>Math.round(x/T*1000)===38),...[2731349,2721348].map(x=>Math.round(x/T*1000)===14),Math.round(5116760/T*10000)===261,5116760<39433807];
if(!checks.every(Boolean))throw Error("reconciliation");
```
15 assertions passed. Independent cross-table sums checked separately; not underlying tape validation.

## Accountability

HPK–GER / HM87 / JM76: distinguish authorized borrower terms, dated servicing input, actual account transitions, trust ownership, separate guaranty/reinsurance, preliminary remarketing representation and actual investor delivery, noteholder settlement and remedies. Rights-first Delta Bingo and Round 7: no backdating, no inferred trade or cash. Maturity classification affects liquidity analysis in principle, but observed residual is small relative to pool and not evidence of loss or materiality by itself; repeated formatting/extraction errors, different source vintages and ordinary rounding remain alternatives. SEC structured-finance disclosure review and Delaware trust/contract competence distinct. Need raw complete submission, original tape/validation, final memorandum, corrected dissemination, actual trustee waterfall and dated guaranty/recourse; no scienter, standing, purchase/sale, reliance, causation, fraud or borrower injury finding.

## Coverage

README, major-answers including corrections, checkpoint protocol, evidence inventory, recent commits and spot files read. Targeted Havens/SAVE, Supreme Court, FSA, issuer, GAO, borrower-group and six-state AG searches yielded no additional verified urgent event; not exhaustive, and direct circuit, DOJ/SG, OIG and complete state docket coverage not refreshed this pass. [FSA index](https://fsapartners.ed.gov/knowledge-center/whats-new) repeats previously recorded GEN-26-07. [DGS10](https://fred.stlouisfed.org/series/DGS10) separately reconfirmed via indexed FRED page: Dec 10 4.93%, updated Dec 11 15:16 CST, next release Dec 14. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately checked, numerical observation and release unrecovered. Dec 7 SLM 2006-7 8-K and exhibit describe intended Dec 11 A-6C bid, not actual auction outcome. No spot change, external action or task change.
