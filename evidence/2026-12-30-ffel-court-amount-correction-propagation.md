# FFEL court-amount correction and downstream quotation

Reviewed December 30, 2026, parent 6aa67c714d14976d86b75499de80cb8d02a51bc0. Historical court-text reconciliation, not a new court event, borrower-level finding or current collection instruction. Supplements [MANDATE](../docs/traceability.md#mandate) and [collection-cost methodology](2026-12-27-ffel-collection-cost-gross-up-and-compensation.md). No private account or personal records acquired. Published institutional legal reasoning and its numerical illustration only.

## Source statements and chronology

- S.D. Indiana, *ECMC v. Barnes*, 259 B.R. 328, 328–329 (Feb. 26, 2001), I. Background: [PlainSite reproduction](https://www.plainsite.org/opinions/igumgav2/educational-credit-management-corp-v-barnes/), independently checked against [Hall reproduction](https://hallapproved.com/in/cases/federal/district/2001/1540610/). The court describes a $9,108.01 proof of claim with $7,713.93 principal and interest and $1,394.08 costs. It reports 18.06%. Its order withdraws reference as to the regulatory question; it is not a post-2006 correction.
- S.D. Indiana, *ECMC v. Barnes*, 318 B.R. 482 (Dec. 15, 2004), factual background, docket NA4:00-241-C-B/S: [opinion reproduction](https://www.casemine.com/judgement/us/59147600add7b049343ba542). Again reports $9,108.01 total and $1,394.08 costs. No original proof-of-claim bytes recovered.
- Seventh Circuit No. 05-1102, *Black v. ECMC*, 459 F.3d 796, 798 (Aug. 16, 2006), part I: [Justia](https://law.justia.com/cases/federal/appellate-courts/F3/459/796/489611/), [OpenJurist](https://openjurist.org/459/f3d/796/black-v-educational-credit-management-corporation). Reports $7,714.88 principal and interest, $1,393.13 costs, total $9,108.01. Affirms, with instruction to correct the lower court's 95-cent difference after receipt of the mandate. No new disposition or mandate recovered.
- D. Kansas Bankruptcy Court, *In re Kennedy*, 568 B.R. 367, case 15-40351, II.B, paragraph discussing Black and nn. citing 459 F.3d at 798: [CaseMine](https://www.casemine.com/judgement/us/5c24c22e342cca0cfaa99a01), [law.co reproduction](https://law.co/app/cases/12269327/in-re-jennifer-marie-kennedy-debtor). Signed Aug. 29, 2016; [vLex header](https://case-law.vlex.com/vid/in-re-kennedy-case-891429560) separately gives Mar. 7, 2017 filing date; original docket stamp and relation of dates unknown. The two full-text mirrors reproduce a $7,714.88 principal/interest statement but $7,718.88 in the following quotation of Black. The 18.06% quotation is retained. This may be an opinion or transcription error; original signed text unavailable. Do not infer a new debt, fee, modification or a Kansas court's correction of an Indiana docket. Mirrors are separate reproductions, not independent adjudications. First public availability and source-byte hashes unknown for all documents.

## Reproducible reconciliation (published court figures only)

| Representation | Principal and interest | Collection costs | Sum |
|---|---:|---:|---:|
| 2001 district court | 7,713.93 | 1,394.08 | 9,108.01 |
| 2006 appellate court | 7,714.88 | 1,393.13 | 9,108.01 |

Both allocations have the same total. The 95 cents is a component reclassification in the reported figures, not additive exposure or observed payment. The later Kansas quotation differs from the appellate denominator by $4.00. Inferred intended quotation denominator is $7,714.88, not a corrected original record. Calculated rates rounded to the nearest basis point are 18.07% (2001 figures), 18.06% (2006 figures) and 18.05% (2006 fee against later quoted denominator). No change in the underlying legal holding inferred.

```js
const a=771393,f=139408,p=771488,g=139313,k=771888,total=910801; // cents
const bp=(n,d)=>Math.round(n*10000/d);
if(![a+f===total,p+g===total,p-a===95,f-g===95,k-p===400,bp(g,p)===1806,bp(g,k)===1805,bp(f,a)===1807].every(Boolean))throw Error("fixture");
```

Eight deterministic checks executed in V8 and passed. No legal or account-performance test implied. The MANDATE annex finding and its open steps are unchanged: actual mandate issuance, district receipt and amended entry are not evidenced by a later quotation. Missing original docket instruments remain the next records; do not infer current ECMC written collection authority, actual charge or refund, portfolio exposure, current rate or misconduct from these cases. No security/CUSIP linkage recovered. No new spot data or task settings changed.
