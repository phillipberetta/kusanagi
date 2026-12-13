# SoFi Digital Assets — Delaware registry expiry and administrative finality

Historical source recovery, reviewed 2026-12-13. Parent 1110a8da78a5f9bc1fea13a41126db74d8fe0ed4. Extends [identifier vintages](2026-12-12-sofi-regulator-identifier-disclosure-vintages.md), [limited-license vintages](2026-12-09-sofi-limited-license-cessation-vintages.md) and [New York grant announcement](2026-12-10-sofi-nydfs-original-grant-announcement.md). No previous source values overwritten; no new license or enforcement event.

## Original regulator observations

Delaware Office of State Bank Commissioner, Licensees and Existing Branches, Check Seller, Money Transmitter section. Each row identifies Sofi Digital Assets, LLC, D/B/A Sofi Crypto, with identifier 027270 (retain leading zero). Page images checked against extracted text. No personal contact or address fields retained.

| Report timestamp as printed | Filing status as printed | Expires Date as printed | Source |
|---|---|---|---|
| 2019-07-25 1:22 PM | Current - Licensed | 2019-12-31 | [p.15](https://banking.delaware.gov/wp-content/uploads/sites/73/2019/07/WEB-JULY-25-All-Non-Depository-Institutions.pdf#page=15) |
| 2019-09-05 12:26 PM | Current - Licensed | 2019-12-31 | [p.15](https://banking.delaware.gov/wp-content/uploads/sites/73/2019/09/WEB-SEPT-5-All-Non-Depository-Institutions.pdf#page=15) |
| 2019-11-21 2:26 PM | Current - Licensed | 2019-12-31 | [p.16](https://banking.delaware.gov/wp-content/uploads/sites/73/2019/11/WEB-NOV-22-All-Non-Depository-Institutions.pdf#page=16) |
| 2020-01-30 12:31 PM | Current - Licensed | 2019-12-31 | [p.7](https://banking.delaware.gov/wp-content/uploads/sites/73/2020/02/WEB-FEB-Check-Seller-and-Money-Transmitter.pdf#page=7) |
| 2020-05-21 12:50 PM | Current - Licensed | 2020-12-31 | [p.7](https://banking.delaware.gov/wp-content/uploads/sites/73/2020/05/WEB-MAY-21-Check-Seller-and-Money-Transmitter.pdf#page=7) (previously recorded) |

PDT is the report's printed label; timezone not assumed. November file name says Nov 22 but report says Nov 21. February directory/file has January 30 report date. Publication, first availability, original issuance, renewal application receipt, final disposition and legal effective dates unknown. July 2019 is the earliest recovered Delaware observation in this lane, not established grant date. It precedes the December 3 NYDFS announcement by 131 calendar days; different jurisdictions and authority scopes. The January report has numerous other rows with the same past expiry and current status, a material contrary explanation to an entity-specific status anomaly. Do not infer a license lapse, unlawful transaction, or retroactive renewal from these dates. A changed expiry is not itself evidence of an actual renewal decision date.

## Operative legal and reporting gates

- [5 Del. C. §2310, 2019 edition](https://law.justia.com/codes/delaware/2019/title-5/chapter-23/section-2310/) required a renewal application and annual fee at least 30 days before expiration; late applications could be treated as new, and noncompliance with supervisory letters could support refusal. For a displayed Dec 31 expiry, Dec 1 is the arithmetic 30-day predecessor, not an adjudicated deadline after any applicable calendar rules.
- [29 Del. C. §10132(a)–(b), 2019 edition](https://law.justia.com/codes/delaware/2019/title-29/chapter-101/subchapter-iv/section-10132/) and [official code](https://delcode.delaware.gov/title29/c101/sc04/) distinguish a continuing activity with a pending renewal/new application from final denial, and proposed revocation from final order (emergency exception). [§10161(a)(2), 2019 edition](https://law.justia.com/codes/delaware/2019/title-29/chapter-101/subchapter-vii/section-10161/) and [official code](https://delcode.delaware.gov/title29/c101/sc07/) identify State Banking Commissioner as covered. This supplies a legally plausible continuation branch, conditional on actual application, applicability and any other operative conditions; not proof that this licensee applied or that any particular activity was lawful.
- Original regulator [2020 renewal application, p.2, items 7, 9, 11–14](https://banking.delaware.gov/wp-content/uploads/sites/73/2019/07/WEB-SC-Renewal-2020.pdf#page=2), image checked, distinguishes FinCEN registration, ownership chain, entity and parent financials, business plan, projected transaction amounts and authorized agents. Blank form, not actual application or measured activity. Projected dollar volumes not realized settlement or security exposure. Exact form publication date unknown. [Regulator licensing FAQ](https://banking.delaware.gov/faqs/licensing-help/) corroborates annual renewal practice but is undated and not a point-in-time instrument. The [2026 replacement act](https://www.legis.delaware.gov/SessionLaws/Chapter?id=42501), 85 Del. Laws c.338, is a distinct legal vintage; do not apply its new rules to 2019–20.

## Reproduction

```js
const d=(a,b)=>(Date.parse(b)-Date.parse(a))/86400000;
const rows=[
["2019-07-25","027270","Current - Licensed","2019-12-31"],
["2019-09-05","027270","Current - Licensed","2019-12-31"],
["2019-11-21","027270","Current - Licensed","2019-12-31"],
["2020-01-30","027270","Current - Licensed","2019-12-31"],
["2020-05-21","027270","Current - Licensed","2020-12-31"]];
const checks=[d(rows[0][0],rows[1][0])===42,d(rows[0][0],"2019-12-03")===131,
d(rows[3][3],rows[3][0])===30,d(rows[3][0],rows[4][0])===112,
d("2019-12-01","2019-12-31")===30,new Set(rows.map(r=>r[1])).size===1,
new Set(rows.map(r=>r[2])).size===1,new Set(rows.map(r=>r[3])).size===2,
rows[3][0]>rows[3][3],rows[4][0]<rows[4][3]];
if(!checks.every(Boolean))throw Error("fixture");
```

Date gaps are record comparisons, not legal intervals. Ten assertions passed. No source-byte fingerprints recovered.

HPK–GER/HM87 pp.312–313/JM76 Figs.2/4: registry state, legal authority, dated renewal input and finality are different observables. GH83/Î_N, rights-first Delta Bingo and Round 7: no borrower entitlement, capitalization, actual collection, loan owner/servicer/guarantor/recourse, CUSIP, market claim, facility cost or loss imputed from this state license. No backdating. Keep unknown branches and distinguish θ uncertainty, γ allocation and operative legal constraints. Delaware OSBC licensing competence and SEC disclosure review remain distinct. Next gate: original 027270 grant and scope, actual 2020 renewal application receipt and final disposition, original FR Y-3 Exhibit 12 (direct PDF retrieval failed again), state-specific transaction/settlement evidence and six-state license instruments. No allegation or inference of scienter or compliance.

Coverage: README, major-answers corrections, evidence tree, spot JSON/HTML and recent main commits inspected. Targeted Supreme Court, Havens/Missouri, FSA, SEC/issuer, DOJ, GAO/OIG and borrower-organization searches plus separate KS/MO/NE/AR/IA/SC AG queries did not verify a fresh urgent change. Direct docket and enforcement coverage incomplete. FSA What's New latest displayed entry Dec 11 already covered; SC Nov 30 alert already recorded. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) 4.93%, Dec 10 observation, Dec 11 15:16 CST update, next release Dec 14; [H.15](https://www.federalreserve.gov/releases/h15/) Dec 11 confirms vintage. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately accessed, numerical observation and publication unrecovered. No spot update or task changes; no external enforcement action.
