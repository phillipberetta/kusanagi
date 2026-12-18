# SLM 2004-1 — guarantor transition negative control and repayment perimeter

Reviewed December 18, 2026; base 5aa210e0f94ef372324803a1ad44416d4d00b5e5. Historical recovery, not new transaction news. Extends [2006-5 guarantor concentration](2026-12-18-slm-2006-5-guarantor-concentration-and-narrative-vintages.md) and [2004-10 identifier comparison](2026-12-17-slm-2004-10-guarantor-identifier-vintages.md). No correction to those records.

## Source chain and dates

* [July 15 Form 8-K, Item 8.01, accession 0001140361-26-028507](https://www.sec.gov/Archives/edgar/data/1321766/000114036126028507/ef20077999_8k.htm) and [Exhibit 99.1, Annex A pp. A-1–2, A-10, A-12](https://www.sec.gov/Archives/edgar/data/1321766/000114036126028507/ef20077999_ex99-1.htm): May 31, 2026 statistical cutoff; July 15 dated report and furnishing of preliminary memorandum to remarketing agent for QIB distribution.
* [October 14 Form 8-K, Item 8.01, accession 0001140361-26-039570](https://www.sec.gov/Archives/edgar/data/1321766/000114036126039570/ef20083677_8k.htm) and [Exhibit 99.1, Annex A pp. A-1–2, A-10, A-12](https://www.sec.gov/Archives/edgar/data/1321766/000114036126039570/ef20083677_ex99-1.htm): August 31 statistical cutoff; October 14 dated report and furnishing event. Exact EDGAR acceptance timestamp, first availability, actual QIB receipt and auction outcome not recovered.
* [ECMC August 10 announcement](https://dev.www.ecmc.org/who-we-are/news/2026/ecmc-assumes-responsibility-for-loans-guaranteed-by-ascendium-education-solutions-inc/) and [Ascendium history, 2018 and 2026 entries](https://www.ascendiumeducation.org/who-we-are/our-history): August 1 effective guarantor succession. [FSA VFA list, August 1 effective agreements](https://fsapartners.ed.gov/knowledge-center/topics/financial-partners/voluntary-flexible-agreements) independently corroborates the current program roster, not loan-level assignment performance. History page first availability unknown.
* [Fitch October 23, 2025, ratings table](https://www.fitchratings.com/research/structured-finance/fitch-takes-various-rating-actions-on-73-ffelp-slabs-23-10-2025): 2004-1 class A-6, CUSIP 78442GKW5. [SEC holder N-PORT accession 0001752724-22-047113](https://www.sec.gov/Archives/edgar/data/747677/000175272422047113/primary_doc.xml) independently corroborates trust/security identifier, not current holding, rating or price.

## Original transcriptions

Guaranty agency table (A-12), loan segments and USD, not borrower counts or actual cash. Dash = absent row, not a reported zero.

| Original identifier | May count | May balance | Aug count | Aug balance |
|---|---:|---:|---:|---:|
| American Student Assistance | 192 | 3047781 | 185 | 2997935 |
| ECMC | 757 | 11675156 | 5070 | 102984440 |
| Great Lakes Higher Education Corporation | 4431 | 94216598 | — | — |
| Kentucky Higher Educ. Asst. Auth. | 770 | 9276720 | 749 | 9109991 |
| Michigan Guaranty Agency | 193 | 2669205 | 181 | 2499879 |
| Oklahoma Guaranteed Stud Loan Prog | 169 | 2381866 | 161 | 2255965 |
| PHEAA | 656 | 12003088 | 640 | 11730118 |
| Texas Guaranteed Student Loan Corp | 3355 | 48119796 | 3243 | 46506391 |
| Published total | 10523 | 183390210 | 10229 | 178084719 |

Both tables sum exactly in counts and dollars. ECMC reported share 6.4% to 57.8%; May ECMC plus Great Lakes balance 105891754 (57.7412%); August ECMC 102984440 (57.8289%). Matched-label aggregate share changes only +0.087678 percentage points (8.77 bp), while matched balance declines 2907314. This is an inferred grouping, not a matched loan-level panel. Pool declines 5305491. The absent August Great Lakes row is null, not a zero-valued credit or a verified full transfer. The aggregate pattern is consistent with succession and runoff; no additional economic concentration shock established solely from the reported ECMC label change. The remaining legacy ASA and Texas identifiers also require exact agreement crosswalks; FSA names Britebound and Trellis.

A-10 repayment rows: May level 69778750, other 66011449, IDR 47600012 (1337 segments); August level 67146733, other 63094804, IDR 47843183 (1344 segments). Each sum exceeds its published total by exactly 1 dollar, inside the stated rounding envelope; no inferred correction. IDR balance increases 243171 despite runoff, reported share 26.0% to 26.9%. The footnote combines income-sensitive and income-based repayment. [FSA repayment overview](https://cri.studentaid.gov/content/idrplans) distinguishes FFEL IBR eligibility from Direct-only RAP. [Edfinancial comparison](https://edfinancial.studentaid.gov/income-driven-repaymentinformation-center/repayment-plan-comparison) separately describes FFEL income-sensitive repayment. Do not infer SAVE, RAP, PSLF or individual enrollment transitions from this category. No actual payments or forgiveness amounts recovered.

A-1 expressly includes accrued interest to be capitalized: May 654806; August 478714. Arithmetic exclusion from stated table totals gives 182735404 and 177606005, respectively, not verified borrower principal ledgers. GH83/Î_N: inclusion in disclosure does not establish capitalization authority, completed posting or payment. Both A-2 tables show borrower WAC 4.49% excluding SAP; neither the guarantor share nor the WAC is a funding spread or Treasury effect.

## Reproduction (Python, standard library)

```python
a=[3047781,11675156,94216598,9276720,2669205,2381866,12003088,48119796]
b=[2997935,102984440,9109991,2499879,2255965,11730118,46506391]
assert sum(a)==183390210
assert sum(b)==178084719
assert sum([192,757,4431,770,193,169,656,3355])==10523
assert sum([185,5070,749,181,161,640,3243])==10229
assert a[1]+a[2]==105891754
assert b[1]-a[1]-a[2]==-2907314
assert 178084719-183390210==-5305491
assert 47843183-47600012==243171
assert 183390210-654806==182735404
assert 178084719-478714==177606005
assert 69778750+66011449+47600012-183390210==1
assert 67146733+63094804+47843183-178084719==1
assert round(1000*(b[1]/178084719-(a[1]+a[2])/183390210))==1
print(10000*(b[1]/178084719-(a[1]+a[2])/183390210))
```

Thirteen equivalent integer/rational arithmetic assertions executed in JS on review. No executable repository code modified. No original-byte hashes recovered.

## Accountability gates

Entitlement under FFEL and actual loan agreement → dated application/notice and guarantee transfer input → authorized agency and servicer → account transition → trust-owned collateral / eligible lender trustee guarantee / federal reinsurance → A-6 security representation → cash incidence and recourse → actual corrections or remedies. Executed transfer schedule, successor trustee instruments, reserve and claim reconciliations, loan-level enrollment/migration/interest capitalization notices, guarantee and servicing agreements, actual remittances, current A-6 balance, remarketing outcome and current rate remain unrecovered. Lawful claim, market claim and operational collection are distinct. Preserve unknown branches and contemporaneous authorization. No actual guarantee impairment, borrower injury, securities loss, scienter, reliance, purchase/sale or causation established. FSA/OIG oversight of guarantee performance is separate from SEC disclosure and trustee remittance review. No blanket risk weight or addition to other pools' discrepancies.
