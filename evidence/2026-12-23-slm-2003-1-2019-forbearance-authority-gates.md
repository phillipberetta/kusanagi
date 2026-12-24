# SLM 2003-1 — 2019 forbearance authority gates

Reviewed December 23, 2026; base 1a2deee053787b2d9e23d6ef93f61610a9726e84. Historical recovery, not new issuer event. Supplements [prior duration bridge](2026-12-23-slm-2003-1-2019-status-duration-bridge.md); no duplicate exposure.

## Sources
- [Official July 1, 2019 CFR edition](https://www.govinfo.gov/content/pkg/CFR-2019-title34-vol4/pdf/CFR-2019-title34-vol4-subtitleB-chapVI.pdf#page=86), printed pp.88–92, images inspected, §682.211. Recovers dated regulatory edition missing in earlier record. Complete intervening LSA check and exact first availability remain unresolved. [Cornell reproduction](https://www.law.cornell.edu/cfr/text/34/682.211) corroborates provisions, not historical vintage. [84 FR 49788, 49816](https://www.federalregister.gov/d/2019-19309), published September 23, 2019, effective July 1, 2020, expressly retains (i)(7).
- [SEC Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000114036119021937/ex99_1.htm), accession 0001140361-19-021937, A-1, A-6–7, October 31, 2019 measurement; [8-K](https://www.sec.gov/Archives/edgar/data/1321778/000114036119021937/form8k.htm) December 4 report/furnishing per earlier record. Reopened exhibit confirms 42.0 remaining scheduled forbearance months, excluding future grants, and $44,169,401 corresponding balance (includes designated interest under pool definition), pool $449,018,750. A-5C CUSIP 78442GFM3 per prior crosswalk. Exact acceptance, first availability, final memorandum and settlement unrecovered.

## Authorization predicates
| Provision | Required distinction |
|---|---|
| (a)–(c) | Ordinary agreed forbearance, documented basis, authorized official, up to one year per grant; oral agreement confirmation within 30 days |
| (d) | Guarantor-authorized post-default/pre-claim branch; oral request/affirmation limited to 120 days, nonconsecutive |
| (e) | Capitalization information at grant and contact at least every 180 days |
| (f)(11) | Documentation processing up to 60 days, interest in this interval not capitalized |
| (h)(2)(i) | Debt-burden mandatory branch, 20% of monthly income threshold, annual increments, three years collectively |
| (i)(5) | Mandatory administrative branch while making payments, up to three years for variable-rate effect, five years for income-sensitive installment effect |
| (i)(7) | Secretary-notified borrower-defense consolidation, annual increments or Secretary-designated period, ends on consolidation or discontinuation notice |

If each positive-weight input represents remaining duration of a single current ordinary grant, the nonnegative weighted mean cannot exceed 12 months. Reported 42.0 exceeds this ceiling by 30 months; under nearest-tenth rounding at least one positive-weight input must be at least 41.95 months. This is a conditional field-semantics test, not a violation finding. The debt-burden category's three-year cumulative limit is also insufficient alone; not a universal cap. Administrative periods, aggregation, production weighting, coding or disclosure error remain separate possible explanations. No share or dollar amount of unauthorized accounts inferred. Do not treat all forbearance as payment cessation.

## Deterministic reproduction
```js
const checks=[420/10===42,420-120===300,419.5>120,419.5>360,Math.round(44169401/449018750*1000)===98];
if(!checks.every(Boolean))throw Error("duration gate");
```
Five numerical checks and parsed spot JSON/HTML parity passed. Rounding convention assumed, not production verified. No spot or application change or full suite.

## Evidence gate
Recover lender/guarantor authorization dates, Secretary instructions, field definitions and weights, 30/180-day notices, actual interest journals including (f)(11) carveout, trustee asset tape and final remarketing/distributions. Trace entitlement, notice, actor, transition, asset owner, guarantee/reinsurance, security representation, beneficiary/liability bearer, correction and remedy. ED FFEL oversight and SEC structured finance disclosure review distinct. No loss, scienter, material misstatement, standing, purchase/sale, reliance or loss causation established. HPK–GER, HM87/JM76, GH83/Î_N, rights-first Delta Bingo, theta-stripping/gamma-steering, operative constraints and Round 7 ATM/no backdating preserved.

## Coverage
README, major-answers ledger, evidence inventory, recent commits and spot files inspected. Targeted court, FSA, SEC, OIG/GAO, advocacy and six-state institutional queries, incomplete direct docket/issuer/state coverage. No new operative disposition verified; Maldonado Dec 23 reconsideration text unrecovered. Previously logged SAVE and RISE reporting not counted again. FRED DGS10 Dec 22 5.02%, Dec 23 release, next Dec 28. NY Fed ACM separately checked, workbook inaccessible, primary value and dates null. No proxy, source-byte fingerprints, private data, external action or independent task changes.
