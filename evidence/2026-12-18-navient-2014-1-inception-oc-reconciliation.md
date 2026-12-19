# NAVSL 2014-1 — inception-vintage OC reconciliation

Reviewed 2026-12-18; historical recovery, not new payment or amendment. Parent 92cd5ceaea8540ae04ec6bac6784ae676bf8a2bc. Extends [OC definition vintages](2026-12-18-navient-2014-1-oc-definition-vintages.md), without overwriting. CIK 1607401, commission file 333-190926-02, distinct from SLM 2014-1 CIK 1594688.

## Inception and longitudinal source records

[May 20, 2014 final prospectus supplement, accession 0000929638-14-000488](https://www.sec.gov/Archives/edgar/data/1607401/000092963814000488/a60675_424b5.htm), glossary S-69 specifies greater of 1.25% of adjusted pool or $2.5m. [May 29, 2014 executed indenture Ex4.6, 0000929638-14-000507](https://www.sec.gov/Archives/edgar/data/1607401/000092963814000507/a60850_exhibit4-6.htm), Appendix A-23 and A-27, specifies greater of 1.00% or $1.25m. Both define ordinary principal as opening notes minus adjusted pool plus specified OC, floored at zero and subject to maturity and outstanding-face constraints. Reserve definitions agree. Conformed agreement, original instruction/approvals and any correction still unrecovered.

- [First distribution Form 10-D, accession 0001193125-14-295227](https://www.sec.gov/Archives/edgar/data/1607401/000119312514295227/d763366d10d.htm), Item 1 and signature dated Aug 5, 2014; issuer expressly identifies July 25 as first distribution, May 29–June 30 collection period. [Ex99.1](https://www.sec.gov/Archives/edgar/data/1607401/000119312514295227/d763366dex991.htm), I.B–D, VII and VIII.A.
- [Second Form 10-D, 0001193125-14-332181](https://www.sec.gov/Archives/edgar/data/1607401/000119312514332181/d777736d10d.htm), Item 1 and signature dated Sep 4, 2014; Aug 25 distribution, July 1–31 collection. [Ex99.1](https://www.sec.gov/Archives/edgar/data/1607401/000119312514332181/d777736dex991.htm), same sections. The opening face and A1 balances match the first report's closing balances. Both signed forms assert report delivery by administrator to indenture trustee on behalf of noteholders of record. No separate receipt proof; first availability and EDGAR acceptance times unknown (both index retrievals failed). Signature dates are not asserted as filing timestamps.
- [Oct 25, 2019 Ex99.1, 0001140361-19-020118](https://www.sec.gov/Archives/edgar/data/1607401/000114036119020118/ex99_1.htm), Sep 30 measurement, VIII.A.
- [Jun 25, 2024 Ex99.1, 0001140361-24-032618](https://www.sec.gov/Archives/edgar/data/1607401/000114036124032618/ef20031519_ex99-1.htm), May 31 measurement, VIII.A.
- [Mar 25, 2025 Ex99.1, 0001140361-25-012516](https://www.sec.gov/Archives/edgar/data/1607401/000114036125012516/ef20046720_ex99-1.htm), Feb 28 measurement, VIII.A. Filing and release dates for these three exhibits not recovered separately. Selected independent-period reports corroborate the applied formula, not independent settlement.

| Distribution | Opening notes USD | Adjusted pool USD | Reported target USD | Reported principal due and paid USD | Inferred original-indenture target USD | Conditional principal due USD | Formula difference USD |
|---|---:|---:|---:|---:|---:|---:|---:|
| 2014-07-25 | 747,000,000.00 | 747,684,178.71 | 9,346,052.23 | 8,661,873.52 | 7,476,841.79 | 6,792,663.08 | 1,869,210.44 |
| 2014-08-25 | 738,338,126.48 | 742,223,873.39 | 9,277,798.42 | 5,392,051.51 | 7,422,238.73 | 3,536,491.82 | 1,855,559.69 |
| 2019-10-25 | 355,136,351.96 | 356,392,867.70 | 4,454,910.85 | 3,198,395.11 | 3,563,928.68 | 2,307,412.94 | 890,982.17 |
| 2024-06-25 | 193,971,596.52 | 190,720,128.25 | 2,500,000.00 | 5,751,468.27 | 1,907,201.28 | 5,158,669.55 | 592,798.72 |
| 2025-03-25 | 170,186,897.37 | 171,834,058.50 | 2,500,000.00 | 852,838.87 | 1,718,340.59 | 71,179.46 | 781,659.41 |

First two periods report principal paid to A1 63938EAA2 only; other classes show dashes. Original $216m A1, $101m A2 63938EAB0, $350m A3 63938EAC8, $60m A4 63938EAD6, $20m B 63938EAE4. Closing adjusted collateral including supplemental purchase funds $753,759,293 vs $747m notes matches prospectus expected $6,759,293 OC. July and August ending note faces $738,338,126.48 and $732,946,074.97; report asset/liability difference equals the prospectus target. Early adjusted pool includes qualifying reserve; do not add it twice. Separate reserve release and floor rebate accounts; dashes remain nonnumeric. GH83/Î_N: reported adjusted pool is not a principal-only balance or capitalization authority.

The 1.25% formula was used from the very first reported payment, and selected 2019/2024/2025 reports align with it, as do 2026 reports in parent. This narrows the divergence to closing/first distribution rather than requiring a late change. It does not rule out an early amendment, erratum, execution-document discrepancy or other authority. Do not infer continuous identical practice between sampled months. All counterfactuals hold observed opening face fixed; not additive, not established overpayments or losses. Incidence: earlier senior-note paydown vs later junior/residual cash timing; current A3/A4/B maturity risk separate from A1 historical payment and borrower rights. No independent proof of cash settlement or individual recipient impact. No fraud, scienter, reliance, purchase/sale, standing or loss causation finding.

## Reproduction (integer cents)
```js
const rows=[
["2014-07-25",74700000000,74768417871,934605223,866187352,73833812648,747684179,679266308,186921044],
["2014-08-25",73833812648,74222387339,927779842,539205151,73294607497,742223873,353649182,185555969],
["2019-10-25",35513635196,35639286770,445491085,319839511,35193795685,356392868,230741294,89098217],
["2024-06-25",19397159652,19072012825,250000000,575146827,18822012825,190720128,515866955,59279872],
["2025-03-25",17018689737,17183405850,250000000,85283887,16933405850,171834059,7117946,78165941]];
const checks=rows.flatMap(([date,n,p,t,d,e,at,ad,g])=>[
Math.max(Math.round(p/80),250000000)===t,
Math.max(0,n-p+t)===d,
n-d===e,
Math.max(Math.round(p/100),125000000)===at,
Math.max(0,n-p+at)===ad,
d-ad===g,
p-e===t]);
checks.push(rows[0][5]===rows[1][1],
21600000000+10100000000+35000000000+6000000000+2000000000===rows[0][1],
21600000000-rows[0][4]===20733812648,
20733812648-rows[1][4]===20194607497,
75375929300-74700000000===675929300);
if(!checks.every(Boolean))throw Error("fixture");
console.log(checks.length + ' assertions passed');
```
40 assertions passed. Full application suite not run.

Next gate: closing binder/executed conformed indenture, initial trustee instructions, any July 2014 amendment/erratum and actual A1 remittances; compare subsequent signed certifications. SEC disclosure review, New York contract and Delaware trust issues, ED guarantee and servicing oversight distinct. HPK–GER, HM87 pp.312–313/JM76 Figs.2/4, rights-first Delta Bingo, GH83/Î_N and Round 7 ATM/no-backdating preserved; θ uncertainty and γ allocation separate from operative legal constraint. No inferred borrower burden or Treasury effect.

Coverage: README, docs/major-answers.md corrections, evidence inventory, related records, spot files and recent commits inspected. Targeted current court/SG, agency, OIG/GAO, SEC/issuer, four advocacy and separate six-state AG searches; no additional urgent operative development verified. Maryland hearing result and Dec18 reply documents unrecovered; Missouri §1082 Dec16 order text still missing, Havens latest recovered Nov18. Direct dockets and comprehensive state coverage incomplete. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) Dec17 4.99%, Dec18 15:16 CST update, [H.15](https://www.federalreserve.gov/releases/h15/) Dec18 release. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately checked; daily XLS inaccessible, numeric vintage and release null. No spot update, no proxy. No original source-byte hashes; no external contacts or changes to independent tasks.
