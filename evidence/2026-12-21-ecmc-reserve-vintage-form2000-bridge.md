# ECMC reserve disclosure vintage and Form 2000 bridge — 2026-12-21

Historical source reconciliation, not a new funding event. Parent 6ac7b44277f8f889318fa3b1afc9b21c58d6c415. Extends [2006-5 guarantor concentration](2026-12-18-slm-2006-5-guarantor-concentration-and-narrative-vintages.md), [ECMC FY25 GAFR](2026-12-07-ecmc-gafr-compensation-reconciliation.md) and [FFEL trigger vintage](2026-12-13-ffel-trigger-rate-vintage-reconciliation.md); no prior values overwritten.

## Disclosure and official comparator

[SLM 2006-5 October 14 2026 8-K exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1358239/000114036126039581/ef20083685_ex99-1.htm), accession 0001140361-26-039581, Annex A-17, identifies ECMC reserve and operating fund assets of approximately $779.7m and $27.3m at September 30, 2019 and aggregate unpaid principal and interest of $19.7bn at December 31, 2019. These are separately dated and differently defined quantities. Its reserve table describes FY2014–18 as the last five published fiscal years. That characterization is inconsistent with the later published FY2019 and FY2020 official reports already available before the October 2026 exhibit.

| Fiscal year end | Exhibit ratio (%) | FY19 official (%) | FY20 official (%) |
|---|---:|---:|---:|
| 2014 | 1.433 | null | null |
| 2015 | 1.994 | 1.994 | null |
| 2016 | 2.532 | 2.532 | 2.53 |
| 2017 | 3.232 | 3.232 | 3.23 |
| 2018 | 3.878 | 3.878 | 3.88 |
| 2019 | null | 4.923 | 4.92 |
| 2020 | null | null | 5.56 |

Sources: [FY19 reserve report](https://fsapartners.ed.gov/sites/default/files/attachments/2020-09/FY15-16-17-18-19ReserveRatio.pdf), p.1, 951 ECMC; [FY20 reserve report](https://fsapartners.ed.gov/sites/default/files/2021-11/FY16-17-18-19-20ReserveRatio.pdf), p.1, 951 ECMC, denominator AR-1 through AR-12 original principal outstanding; [publication index](https://fsapartners.ed.gov/knowledge-center/topics/financial-partners/publications). FY20 published November 5, 2021 per index; FY19 exact publication day and first availability remain unknown. Reserve ratio report screenshots inspected; later FY20 Form 2000 page-image attempts failed, so the following Form 2000 amounts are parsed-text transcriptions cross-checked against the independent issuer and regulator ratio disclosures, not byte- or image-verified. The overlapping older ratios agree at displayed precision. The later recovery-rate table in the exhibit itself includes a partial FY2020 period, so the stale label is not evidence that every historical series has the same cutoff. Original source bytes/hashes and actual investor delivery not recovered.

## FY20 Form 2000, ECMC II, USD

[ED Forms 2000 FY20 Annual Report](https://fsapartners.ed.gov/sites/default/files/2021-11/EDForms2000DataFY20AnnualReport.pdf), PDF p.23, source date September 30, 2020. Do not aggregate ECMC I or FSB assets into ECMC II's guarantee reserve. AR-15 opening balance $779,676,471 and AR-29 $27,318,574 agree with rounded September 2019 amounts in the October 2026 exhibit. FY20 original principal denominator reconstructed from the cumulative AR-1–12 fields is $14,113,099,040; AR-26 $784,840,202 yields 5.561076%, reproducing the published 5.56% ratio. AR-13/14 excluded. Do not use the December 2019 $19.7bn principal-plus-interest figure as this denominator.

```js
const a=133842947572-20042274841+29784598234-224344413-275987416+7886846514-23305530946-19015982223-2171044796-2328712184-182992350-89854424111;
// AR15-20 revenues less AR21-25 expenses; negative AR23 as printed.
const f=779676471+6904994+921126824+3757187+511849612-920824930+1054567-518704522;
// AR29-37 revenues less AR38-39 expenses; AR30 negative.
const o=27318574-1054567+11041100+7800617+289102+269360923-288099637-4267670;
const b=755459334+24616102+55127158-508601-49853790;
const tests=[a===14113099040,Math.round(10000*784840202/a)===556,f-784840202===1,b===784840203,o-22388441===1,Math.round(779676471/100000)===7797,Math.round(27318574/100000)===273,784840202-45418129===739422073,4923-3878===1045];
if(!tests.every(Boolean))throw Error("reconciliation");
```

Nine assertions passed. AR-57 printed $784,840,203, agreeing with reconstructed federal fund; AR-26 is one dollar lower. AR-40 printed $22,388,441, one dollar below reconstructed operating fund. Preserve both original totals; no loss or unique correction inferred from these rounding-scale differences. Zero lines omitted in the arithmetic were printed zeros.

FY25 ECMC II AR-26 $45,418,129 per the earlier GAFR record. Difference versus FY20 AR-26 is $739,422,073 across five years; intervening flows, authorizations and portfolio changes are not bridged. Not a loss, cash transfer, or estimate of available 2026 guarantee support. The FSA publication index expressly says FY21–25 reserve/trigger ratios will not be published owing to waivers (August 5, 2026); unknown current official ratio remains null. FY25 balances precede the August 2026 VFA and guarantor migration.

## Materiality and next gate

October Annex A-12 reported ECMC $262,559,865 (76.7% of pool, August 31 cutoff) per prior 2006-5 record. Classes A-6B/A-6C, CUSIPs 83149EAJ6/83149EAK3, retain their separate remarketing/reset record. This increases the relevance of the guarantor-information vintage to that security-specific total mix, not an inference of claim nonpayment or note loss. Dated historical tables, attribution to ECMC, explicit information limitations and the separately disclosed guarantor migration are contrary context; actual investor distribution, template provenance, formal correction, current guarantee terms and reserve flows remain unrecovered. ED/FSA financial-partner oversight and OIG: reconcile annual federal-fund schedules, VFA authorization, actual claims, refund/reverse-assignment and compensation receipts. SEC/issuer review: source dates, actual delivery and any corrected remarketing disclosure. No finding of fraud, standing, purchase/sale, reliance, scienter, causation or quantified borrower injury.

HPK–GER, HM87 pp.312–313/JM76 Figs.2/4, GH83/Î_N, rights-first Delta Bingo and Round 7 ATM/no-backdating retained. Federal reserve, guarantor operating funds, security collateral, lawful borrower claim and actual cash are distinct; unknown branches retained. No current ratio derived, no new interpretation of capitalized interest, no external action.

Coverage: inspected README, docs/major-answers and correction ledger, evidence directory, spot JSON/HTML and recent commits. Targeted current judicial, agency, issuer, advocacy and six-state institutional searches yielded no new verified urgent operative development; full dockets, December 18 hearing outcome, December 15 OIG body and complete state/issuer coverage remain outstanding. FRED DGS10 December 17 4.99%, December 18 displayed release, unchanged; Treasury December 18 4.98% separately; NY Fed ACM landing page checked but daily workbook inaccessible, primary numerical vintage unrecovered. No spot changes, no application code changes or full-suite test. Independent task settings unchanged.
