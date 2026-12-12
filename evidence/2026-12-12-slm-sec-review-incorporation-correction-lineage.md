# SLM — 2016 SEC staff review and subsequent incorporation-by-reference corrections

Reviewed 2026-12-12. Historical discovery, not new enforcement or rating action. Extends [rating-action record](2026-12-12-slm-maturity-consent-and-rating-action.md) and [distribution crosswalk](2026-12-12-slm-rating-action-distribution-crosswalk.md). Three of the six trusts downgraded December 11, 2026 were within the earlier staff review: 2012-5, 2013-2 and 2013-4. This overlap is a research prioritization fact, not a causal inference.

## Dated source chain

- SEC Division of Corporation Finance, [2016-08-17 staff letter](https://www.sec.gov/Archives/edgar/data/1482913/000000000016089078/filename1.pdf), accession 0000000000-16-089078, pp. 1–3, comments 1–4. Seven trust FY2015 10-Ks filed March 30, 2016. Staff identified an apparent wrong-CIK reference under Item 1119 of Regulation AB, a filing-date error for 2010-2 agreements, an omitted servicing criterion in Great Lakes' assessment, and unavailable subservicing agreements.
- Navient Funding [2016-08-25 response](https://www.sec.gov/Archives/edgar/data/1575098/000114036116077835/filename1.htm), accession 0001140361-16-077835, responses 1–4, pp. 2–4. Confirmed prospective reference corrections; Great Lakes and accountants considered the aggregation criterion outside its contractual role. Depositor stated Navient Solutions and indenture trustee addressed the criterion where applicable; declined to amend the 2015 report and committed to future assessment or explicit nonapplicability. Described Great Lakes and Nelnet omnibus agreements and supplements, citing approximately 3% and 14% of original loan principal respectively as reason for nonfiling under Item 1108(a)(3). These are party representations, not independently verified actual shares or executed contracts.
- SEC [2016-08-29 closure letter](https://www.sec.gov/Archives/edgar/data/1482913/000000000016090346/filename1.pdf), accession 0000000000-16-090346, p. 1. Staff completed review and explicitly retained enforcement possibility. No adjudication, no blanket approval or evidence of underlying performance.
- Exact original EDGAR public availability, acceptance timestamps and bytes/hashes unrecovered. Letter dates are not assumed public availability dates. Screenshots of staff comment p. 2 and closure p. 1 checked against text.

## Subsequent disclosure performance: two independently read issuer pairs

| Trust / CIK | FY2015 Item 1119 cited date / registration | FY2016 Item 1119 cited date / registration |
|---|---|---|
| 2012-5 / 1551271 | 2014-05-22 / 333-190926 | 2012-07-13 / 333-166301 |
| 2013-2 / 1572987 | 2014-05-22 / 333-190926 | 2013-04-05 / 333-166301 |

2012-5: [FY2015 10-K](https://www.sec.gov/Archives/edgar/data/1551271/000119312516523124/d117048d10k.htm), accession 0001193125-16-523124, Part III Item 1119; [FY2016 10-K](https://www.sec.gov/Archives/edgar/data/1551271/000114036117013213/form10k.htm), accession 0001140361-17-013213, Part III Item 1119, signed 2017-03-24; [FY2025 10-K](https://www.sec.gov/Archives/edgar/data/1551271/000114036126011688/ef20067814_10k.htm), accession 0001140361-26-011688, Part III Items 1119, 1122, 1123, repeats revised reference and names MOHELA subservicer. [2012 offering prospectus](https://www.sec.gov/Archives/edgar/data/1551271/000092963812000616/slm20125_424b5.htm), same CIK, identifies trust and 333-166301 context; exact incorporated base-prospectus filing date and substantial equivalence still require verification.

2013-2: [FY2015 10-K](https://www.sec.gov/Archives/edgar/data/1572987/000119312516523205/d117048d10k.htm), accession 0001193125-16-523205, Part III Item 1119; [FY2016 10-K](https://www.sec.gov/Archives/edgar/data/1572987/000114036117013217/form10k.htm), accession 0001140361-17-013217, Part III Item 1119. Both pairs document revised reference wording; neither proves substantial equivalence or compliance across all seven trusts.

2010-2: [original 8-K](https://www.sec.gov/Archives/edgar/data/1482913/000092963810000611/currentreport8k.htm), accession 0000929638-10-000611, Items 1.01 and 9.01 and signature: event and execution August 26, 2010; signature September 1, 2010. [FY2016 10-K](https://www.sec.gov/Archives/edgar/data/1482913/000114036117013206/form10k.htm), accession 0001140361-17-013206, Item 15 exhibits 4.1/10.1, 10.2, 10.3, now identifies September 1 filing for original exhibits 4.7, 99.8, 99.7. Four rows represent three agreements, not four independent agreements. This corroborates the response to comment 2; exact initial EDGAR acceptance is still unknown.

## Deterministic provenance checks

```js
const a=(v)=>{if(!v)throw Error("assertion");};
const review=["2010-2","2012-3","2012-5","2013-2","2013-3","2013-4","2013-5"];
const downgraded=["2012-1","2012-2","2014-1","2012-5","2013-2","2013-4"];
const overlap=review.filter(x=>downgraded.includes(x));
a(review.length===7 && new Set(review).size===7);
a(downgraded.length===6 && new Set(downgraded).size===6);
a(overlap.join(",")==="2012-5,2013-2,2013-4");
a((Date.parse("2010-09-01")-Date.parse("2010-08-26"))/86400000===6);
a(new Set(["4.7","4.7","99.8","99.7"]).size===3);
```

Five assertions checked. Six calendar days between execution/event and cited filing date, not a finding of late filing. No dollar amount inferred from review or overlap.

## Accountability boundary

Item 1119 filing provenance, Item 1122(d)(1)(v) aggregation testing and Item 1108 agreement disclosure are distinct. Neither an omitted criterion nor a later explicit nonapplicability assertion proves that data were correctly aggregated or that the underlying servicing was unlawful. Verify platform-level assessment scope, original data and recipient-level conveyance; obtain executed subservicing agreements and trust supplements, contemporaneous allocation denominators, actual settlement and any corrections. Do not assume the historical shares apply to MOHELA or to other pools. Keep noteholder and borrower rights independent; HPK–GER, HM87/JM76, GH83/Î_N and Round 7 no-backdating constraints retained. SEC disclosure competence separate from Delaware trust-contract remedies. No finding of fraud, current noncompliance, loss, or individual borrower liability. Exact CUSIPs and payment amounts for remaining three downgraded securities are outside this record. No market input changed.
