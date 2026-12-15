# SoFi Digital Assets — Delaware register expiry-field vintages

Reviewed 2026-12-15; base 6c7b96ac4547c2bd9aa13daf39cfc9725257e8c4. Historical source recovery, not a new license action. Extends [December 12 identifier crosswalk](2026-12-12-sofi-regulator-identifier-disclosure-vintages.md).

Original Delaware Office of the State Bank Commissioner records, category Check Seller, Money Transmitter, entity printed as Sofi Digital Assets, LLC, D/B/A Sofi Crypto:

| Printed report date | Identifier | Filing status as printed | Expires Date as printed | Source |
|---|---|---|---|---|
| 2019-11-21 | 027270 | Current - Licensed | 2019-12-31 | [PDF p.16](https://banking.delaware.gov/wp-content/uploads/sites/73/2019/11/WEB-NOV-22-All-Non-Depository-Institutions.pdf#page=16) |
| 2020-01-30 | 027270 | Current - Licensed | 2019-12-31 | [PDF p.14](https://banking.delaware.gov/wp-content/uploads/sites/73/2020/02/WEB-FEB-All-Non-Depository-Institutions.pdf#page=14) |
| 2020-02-27 | 027270 | Current - Licensed | 2020-12-31 | [PDF p.14](https://banking.delaware.gov/wp-content/uploads/sites/73/2020/02/WEB-Feb-27-All-Non-Depository-Institutions.pdf#page=14) |

All three original page images checked against extracted rows; earlier and later independent report vintages establish persistence of entity and identifier. The previously recorded May 21 2020 register corroborates the later expiry field; separate Nebraska approval (July 31 2019, [original report p.10](https://ndbf.nebraska.gov/sites/default/files/reports/07%2019%20JULY%20FI%20Monthly%20Activity.pdf#page=10)) and [issuer 2021 prospectus](https://www.sec.gov/Archives/edgar/data/1818874/000162828021009507/ipoe-424b3.htm), accession 0001628281-21-009507, risk factors, corroborate entity-level money-transmitter authority, not Delaware renewal timing. Report dates are not grant or publication dates; exact first availability and original bytes/hash unknown. No contact fields retained.

January status and expiry fields are facially in tension; preserve both, not a finding of lapse. Other firms in the same reports also carry earlier expiry fields with current status. Possible renewal processing, reporting lag or operative continuation under applicable rules remains untested. February report changes displayed expiry, not proof of renewal effective date. Earlier Delaware listing predates the independently reported NY approval on December 3 2019 by 12 days, not evidence of NY authority on November 21.

Reproduction (four assertions passed):
```js
const d=(a,b)=>(Date.parse(b)-Date.parse(a))/86400000;
if(![d("2019-12-31","2020-01-30")===30,d("2020-01-30","2020-02-27")===28,d("2019-11-21","2019-12-03")===12,d("2019-12-31","2020-12-31")===366].every(Boolean))throw Error("assertion");
```
These are report/calendar gaps, not days of unauthorized activity. Delaware OSBC renewal application, disposition, effective date, contemporaneous continuation rule and later surrender are missing; original FR Y-3 Exhibit 12 remains unrecovered. No student-loan origination, assignment, servicing, CUSIP, payments, exposure, loss or liability established. HPK–GER / HM87 / JM76 / GH83 Î_N / rights-first Delta Bingo / Round 7: do not backdate authority or strip unknown branches. State licensing and federal bank-conformance/SEC disclosure competence distinct.

Coverage: README, major-answers correction ledger, spot files, recent commits and relevant prior evidence via commit patches inspected; evidence directory listing failed. Targeted fresh court, ED/FSA, SEC and borrower-organization searches and six-state institutional queries yielded no additional verified urgent development. Direct docket and state coverage incomplete; not exhaustive. FISAP deadline 2026-12-15 23:59 ET reconfirmed via [CB-26-17](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-10-30/fisap-edit-corrections-and-federal-perkins-loan-program-cash-hand-updates-due-dec-15-2026), already covered by commit a0bf1a5256b9fa77cc298a8259d39310dbdb8f34. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) 4.88% observed Dec 11, updated Dec 14 15:16 CST; Dec 15 release not yet recovered. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) checked separately; no verified numerical vintage. No spot or task changes, no external action.
