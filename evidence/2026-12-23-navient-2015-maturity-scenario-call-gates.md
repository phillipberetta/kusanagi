# Navient 2015-1 and 2015-2 — modeled maturity and call denominator

Reviewed 2026-12-23. Historical cross-document recovery; no new distribution, default, rating or deadline asserted. Parent d9da3f3eac4d7795a1cc8b19ccb04a3a822d6cd3. Extends the [2015-1 waterfall](2026-12-14-navient-2015-1-capitalization-and-waterfall.md), [2015-2 OC reconciliation](2026-12-18-navient-2015-2-available-funds-oc-reconciliation.md) and [rating identity resolution](2026-12-18-navient-rating-cusip-attribution-resolution.md).

## Original prospectuses and subsequent reporting

- 2015-1 [424B5 accession 0000929638-15-000246](https://www.sec.gov/Archives/edgar/data/949114/000092963815000246/a67690_424b5.htm), Annex A composition and Exhibit I expected maturity tables: both A2 and B show December 25, 2026 at 100% PPC and 4% CPR; February 25, 2030 at 0% CPR. Cover legal maturities A2 April 25, 2040 and B July 25, 2052. S-72 defines initial pool as closing pool plus initial supplemental purchase deposit, not adjusted pool. The distribution-day convention moves nonbusiness days to the next business day.
- 2015-2 [424B5 accession 0000929638-15-000452](https://www.sec.gov/Archives/edgar/data/949114/000092963815000452/a68613_424b5.htm), Annex A and Exhibit I: A3 and B expected maturity May 25, 2024 at 0% CPR, December 25, 2023 at 4% CPR; legal maturities November 26, 2040 and August 25, 2050. S-71 defines the same closing-plus-deposit denominator. Both model exhibits assume exercise of optional redemption when pool falls to 10% of initial pool, and other specified assumptions. Neither promises modeled dates; original prospectus warns outcomes vary.
- [2015-1 monthly report accession 0001140361-26-047346](https://www.sec.gov/Archives/edgar/data/1633023/000114036126047346/ef20086394_ex99-1.htm), [2015-2 monthly report accession 0001140361-26-047347](https://www.sec.gov/Archives/edgar/data/1636459/000114036126047347/ef20086395_ex99-1.htm), I.A, I.B, VI and VII, October 1–31 2026 collection, November 25 distribution. Associated 10-Ds dated December 8. Exact filing acceptance/first availability not recovered. Distinct measurement/distribution dates; report is not independent cash settlement evidence. Independent identity check via Fitch [2015-1](https://www.fitchratings.com/entity/navient-student-loan-trust-2015-1-96130490) and [2015-2](https://www.fitchratings.com/entity/navient-student-loan-trust-2015-2-96164717) entity ratings, December 18 entries, previously recovered; not a fresh rating or proof of settlement. Original source bytes/hashes unavailable.

## Denominator recovery (USD, original values preserved)

| Item | 2015-1 | 2015-2 |
|---|---:|---:|
| Prospectus statistical-cutoff pool | 992722180 | 1000039179 |
| Monthly report closing-vintage pool | 977128086.96 | 967569820.57 |
| Oct 31 2026 pool | 246408286.51 | 219162124.61 |
| Printed pool factor | 0.248214749 | 0.219153538 |
| Recomputed statistical-cutoff ratio (9 decimals) | 0.248214749 | 0.219153538 |
| Recomputed closing-only ratio (9 decimals) | 0.252176035 | 0.226507814 |

Both published factors reproduce using prospectus statistical-cutoff balances, not the closing-only amounts. This supports statistical-cutoff denominator provenance, not a correction to a printed factor. Prospectuses specify supplemental purchase deposits based on excess statistical-cutoff pool over estimated closing pool, capped at 10%; actual closing account deposit and purchases not recovered. The contractual call denominator may reconcile to statistical-cutoff balance; do not assume equivalence. Both October pools exceed 10% of either candidate base. No evidence that an optional call was triggered or exercised; current conformed terms and actual deposit remain unknown.

## Outstanding face versus model output

| Trust / class | CUSIP | Original face USD | Nov 25 reported face USD |
|---|---|---:|---:|
| 2015-1 A2 | 63939FAB6 | 629700000 | 216012162.21 |
| 2015-1 B | 63939FAC4 | 26700000 | 26700000 |
| 2015-2 A3 | 63939GAC2 | 475500000 | 189559297.61 |
| 2015-2 B | 63939GAD0 | 27500000 | 27500000 |

2015-2 remains outstanding after even the 0% CPR scenario date; this is model-versus-performance divergence, not a missed contractual maturity. 2015-1 December 25 model date is prospective at review; no December distribution yet recovered, no contractual deadline or prediction asserted. November reports show interest paid equal to interest due for the four classes; B principal dashes preserved as dashes. Prior OC finding not additive. No causal attribution to prepayment, policy, servicing or capitalization without model inputs and dated actual cohort rollforward. Neither face nor pool is loss or borrower burden.

## Reproduction

```js
const rows=[{"p":24640828651,"s":99272218000,"c":97712808696,"f":248214749,"a":21601216221,"b":2670000000,"ai":62970000000},{"p":21916212461,"s":100003917900,"c":96756982057,"f":219153538,"a":18955929761,"b":2750000000,"ai":47550000000}];
const checks=[...rows.flatMap(x=>[Math.round(x.p/x.s*1e9)===x.f,Math.round(x.p/x.c*1e9)!==x.f,x.p*10>x.s,x.p*10>x.c,x.a>0,x.a<x.ai]),rows[0].a+rows[0].b===24271216221,rows[1].a+rows[1].b===21705929761];
if(!checks.every(Boolean))throw Error("fixture");
```

14 deterministic assertions passed. Dollar inputs in integer cents, factor in billionths; no application changes or full suite run.

HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4 / GH83 Î_N: retain expected capitalization in defined pool, separate lawful borrower accrual, contingent guarantee, actual collections, note waterfall and call rights. Rights-first Delta Bingo; preserve theta uncertainty, gamma steering, operative constraints and Round 7 ATM/no-backdating. Next evidence: actual closing supplemental deposit, subsequent purchases, conformed indentures and call instructions, current pool and distribution, dated model assumptions and actual cash/remedy performance; SEC ABS disclosure separate from ED guarantee oversight and trustee obligations. No scienter, purchase/sale, reliance, loss causation, standing or misconduct established.

Coverage: README, major-answers corrections, evidence inventory, spot JSON/HTML, recent commits and relevant evidence inspected. Targeted fresh Supreme Court/circuit, Havens/Missouri, DOJ/SG, ED/FSA, OIG/GAO, SEC/issuer, advocacy and six-state institutional searches did not recover another urgent operative development; full dockets, current Missouri order and comprehensive state coverage incomplete. [DGS10](https://fred.stlouisfed.org/series/DGS10) and [H.15](https://www.federalreserve.gov/releases/h15/) Dec 21 observation 5.02%, Dec 22 release, unchanged; no later released observation recovered at review. Separate Treasury Dec 22 CMT already logged. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) and [daily workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) checked separately; workbook inaccessible, primary observation/release remain null. No market input substitution or spot change. No independent monitoring settings changed.
