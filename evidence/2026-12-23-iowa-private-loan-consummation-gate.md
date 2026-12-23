# Iowa private education loan — self-certification before consummation

Recovered 2026-12-23; current institutional guidance vintage, not a verified new December event. Parent bf339b6752b86cff526a14237a2b9ac3d2b41818. Extends [Iowa PLUS rights comparator](2026-12-15-iowa-plus-apr-rights-comparator.md) and [statutory disclosure review](2026-12-21-iowa-hf703-plus-disclosure-review-chain.md). No prior observation replaced.

## Source-to-rule reconciliation

- [University of Iowa Office of Student Financial Aid, Private Loans](https://financialaid.uiowa.edu/types-aid/loans/private-loans), "Decisions to be Made Before Obtaining a Private Loan": describes the signed applicant self-certification requirement as applying "before disbursing a private student loan". Page expressly discusses AY 2026–27; publication, revision and first availability unrecovered, retrieved 2026-12-23. Under Steps to Borrow it separates lender underwriting from school certification and funding. No actual transaction chronology or executed contract recovered.
- [15 USC 1638(e)(3)(A), (7)–(8)](https://uscode.house.gov/us/usc/119-136/t15/s1638/): lender must obtain signed applicant form before consummation; separate cancellation and funding gates. [CFPB Regulation Z, 12 CFR 1026.48(d)–(e), April 8, 2026 version and official interpretations](https://www.consumerfinance.gov/rules-policy/regulations/1026/2026-04-08/48/): pre-consummation receipt of signed form for covered in-school-purpose loans; cancellation until midnight of third business day after receipt of final disclosures and no disbursement until expiry. Longer cancellation periods may be offered; timely later cancellation must be honored. [1026.2(a)(13) and commentary](https://www.consumerfinance.gov/rules-policy/regulations/1026/2/): consummation depends on when applicable law creates contractual obligation, not necessarily signature, approval or disbursement. The self-certification rule does not extend to all post-graduation refinance products (48(e), interpretation 1). [20 USC 1019d(a)(2)](https://uscode.house.gov/us/usc/t20/s1019d/) independently assigns school form availability upon applicant request.
- The UI statement is a weaker temporal predicate, not necessarily false as a consequence of the earlier requirement. As a description of the legal deadline it omits the intervening contract-formation gate. School's separate certification is not the applicant's signed self-certification. No conclusion about lender or school performance from this language alone.

## Deterministic illustrative negative control

Ordinal event times, not observed dates or business-day calculations. F = receipt of signed applicant form; C = actual contractual consummation under applicable law; D = funding. R = expiration of minimum cancellation window after final-disclosure receipt. For these examples assume covered purpose and no other impediment.

| F | C | R | D | F < D | F < C | D > R |
|---:|---:|---:|---:|---|---|---|
| 1 | 2 | 5 | 6 | true | true | true |
| 3 | 2 | 5 | 6 | true | false | true |
| 1 | 2 | 5 | 4 | true | true | false |
| unknown | 2 | 5 | 6 | unknown | unknown | true |

```js
const before=(a,b)=>a==null||b==null?null:a<b;
const r=[[1,2,5,6],[3,2,5,6],[1,2,5,4],[null,2,5,6]];
const actual=r.map(([f,c,x,d])=>[before(f,d),before(f,c),before(x,d)]);
const expected=[[true,true,true],[true,false,true],[true,true,false],[null,null,true]];
if(!actual.every((v,i)=>v.every((x,j)=>x===expected[i][j])))throw Error("gate mismatch");
```

Four row assertions (12 cell comparisons) passed. Calendar-based performance must use actual receipt, statutory business-day definition, cancellation method and any extended contractual period, not these ordinal numbers. This is not a model of actual borrower incidence.

## Preferred lender / platform perimeter

UI's Preferred Lender List Disclosures item 4 requires connection to ELM/ELMSELECT; items 1–6 describe institutional selection and annual review; page expressly preserves choice of other lenders. [ELM's own description](https://www.elmresources.com/lenders) independently identifies onboarding, certification/disbursement and product display services, including membership/affiliate terminology. Platform affiliation alone is not proof of inter-lender legal affiliation or market power. [34 CFR 601.10(d)](https://www.law.cornell.edu/cfr/text/34/601.10) specifies private-list minimum two nonaffiliated lenders, affiliation disclosures, selection rationale, loyalty and nonimpediment of choice; [601.20](https://www.law.cornell.edu/cfr/text/34/601.20) specifies annual reporting/public availability. [FSA 2026–27 Handbook vol.2 ch.6](https://fsapartners.ed.gov/knowledge-center/fsa-handbook/2026-2027/vol2/ch6-consumer-information-and-school-reporting) independently describes these duties. Linked [UI ELMSelect list](https://www.elmselect.com/v4/school/673/program-select) renders a shell; actual list, lender-level ownership, affiliations, pricing, dated annual review and report receipt remain unrecovered. No inference of missing disclosures or actual delay merely from retrieval failure. [ED OIG ongoing work](https://oig.ed.gov/ongoing-work) identifies preferred lender oversight as an audit objective, not a completed finding.

HPK–GER/HM87/JM76: federal entitlement and caps -> dated alternatives -> lender's offer and applicant form -> contractual obligation -> cancellation -> actual school certification/funding/credit/refund -> owner/servicer/security/recourse only if mapped. Preserve GH83/Î_N, theta uncertainty and gamma operational routing separate from operative authority. No backdating, no loan incidence, cash loss, collateral or CUSIP inferred. Next gate: public dated institutional procedures, actual lender form receipt and agreement chronology, final disclosures, cancellation and funding ledger, dated affiliate list and review, and off-list certification timing. ED/FSA oversight and applicable creditor TILA supervision (CFPB or prudential regulator, as applicable) distinct from Iowa institutional oversight and state contract/consumer jurisdiction. Proposed public guidance clarification, not a filed complaint or contact.

## Coverage

Targeted court (Havens reproduced docket last retrieved Nov 18; separate ECF 36 Nov 18 opinion), Missouri, Supreme Court, DOJ, FSA, SEC, OIG/GAO, advocacy and six-state searches; no additional urgent operative event verified, no complete docket or state coverage. [FRED](https://fred.stlouisfed.org/series/DGS10) Dec 21 5.02%, updated Dec 22 15:16 CST; [H.15](https://www.federalreserve.gov/releases/h15/) Dec 22 release agrees, next release Dec 23 not yet recovered. [ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) checked separately, [daily workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) inaccessible; observation and release unknown, not zero. No changed spot inputs, no application changes, no independent task changes. Original source-byte hashes unrecovered.
