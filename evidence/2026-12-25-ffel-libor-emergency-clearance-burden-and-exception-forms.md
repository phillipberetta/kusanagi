# FFEL LIBOR waiver — clearance chronology, burden and exception forms

Reviewed 2026-12-25; historical recovery, not a new election or market event. Supplements [SAP code transition](2026-12-25-ffel-sap-code-transition-and-clearance-gates.md) at f8aca1a2f3738a94485c9317f4d44c9dc84767f8 and [SLM 2003-1 election](2026-12-25-slm-2003-1-2012-sap-election-vintages.md). Earlier records remain intact.

## Evidence and date boundaries

- [ED emergency memorandum, dated February 28, 2012, p.1](https://omb.report/icr/201202-1845-004/doc/original/30742401.pdf), archived source copy, page image checked: requests clearance by March 9 to avoid missing April 1 statutory deadline. [Official FSA Federal Register rendition, March 5, 2012](https://fsapartners.ed.gov/knowledge-center/library/federal-registers/2012-03-05/subject-federal-family-education-loan-ffel-program-london-inter-bank-offered-rate-libor-waiver) corroborates the emergency request, tracking 04806 and burden estimates. [20 USC 1087-1(b)(2)(I)(vii)](https://uscode.house.gov/us/usc/119-120/t20/s1087-1/) establishes the statutory election deadline and holder/beneficial-owner distinction.
- [Archived Reginfo ICR 201202-1845-004, OMB 1845-0112](https://omb.report/icr/201202-1845-004), ICR Details and inventory: received February 29, requested March 9, recorded OIRA approval without change March 19, 2012; emergency term six months, expiry September 30. Direct [OIRA record](https://www.reginfo.gov/public/do/PRAViewICR?ref_nbr=201202-1845-004) and mobile equivalent inaccessible; exact approval date is mirror-reported, not independently verified from the original notice of action. The mirror's supporting ED documents independently corroborate the request, not the OIRA conclusion. First availability to lenders, distribution of cleared forms, receipt and actual decision dates remain null.
- [ED Supporting Statement, rev. Feb 28, 2012](https://omb.report/icr/201202-1845-004/doc/30741201.pdf), items 1–3, 12–16, pp.1–2,6–7; page images pp.6–7 checked. One-time waiver, extra documentation only for exception path; electronic delivery permitted. ED staff review and maintenance specified; management reports contemplated, not statistical publication. Distinguish proposed submission from implemented receipt, and estimated cost from paid cost.

## Monitoring and bonding cost reconciliation

| Field | Amount | Type |
|---|---:|---|
| Responses | 75 | estimated, not actual |
| Hours per response | 40 | estimated |
| Total hours | 3000 | estimated |
| Hourly wage | 150 USD | assumption |
| Respondent labor cost | 450000 USD | item 12 |
| Additional non-hour respondent cost | 0 USD | item 13 / inventory |
| Federal staff cost | 11250 USD | item 14 |
| Actual respondent and federal cost | null | unrecovered |

Zero in the inventory cost field does not eliminate labor costs monetized in item 12; no contradiction from these different categories. Derived 6000 USD labor and 150 USD government cost per estimated response; 461250 USD combined estimate across distinct bearers, not a payment, benefit, loss, or actual outlay. Do not allocate to SLM 2003-1 pro rata without actual coverage and cost records.

## Exception predicates

[Direct lender form, object 30740001](https://omb.report/icr/201202-1845-004/doc/30740001.pdf) and [beneficial holder form, object 30739901](https://omb.report/icr/201202-1845-004/doc/30739901.pdf), pp.1–2, paras.1–8 and certification, p.1 images checked. Mirror displays legacy document title March 24, 2008; body is the 2012 waiver process and archive modification date Feb 28, 2012. Do not treat legacy title as release date or 2026 conversion metadata as execution. Forms are blank specimens; final released form vintage unverified. Distinguish own-right lender from beneficial holder acting through an eligible lender trustee.

Both forms require a dated prior waiver, identified agreements/LIDs, options pursued and documentary evidence of the approval request and March 31 response or no-response certification for contractual exceptions; rating exception requires written downgrade opinion linked to obligations and LIDs. Signatory capacity and certification under penalty of perjury are distinct from ED acceptance. No actual SLM 2003-1 waiver, exception, consent solicitation, written rating opinion, LID configuration, or ED remittance established. A-5C (78442GFM3) is the note-side perimeter; do not identify it as the waiver filer or LID.

## Deterministic calendar and cost fixtures

```js
const d=(a,b)=>(Date.parse(b)-Date.parse(a))/86400000;
const checks=[d("2012-03-09","2012-03-19")===10,d("2012-03-19","2012-04-01")===13,d("2012-03-19","2012-03-31")===12,75*40===3000,3000*150===450000,450000/75===6000,11250/75===150,450000+11250===461250];
if(!checks.every(Boolean))throw Error("fixture");console.log(checks.length);
```

Eight deterministic checks passed. Approval date as mirrored is 10 calendar days after requested date and 13 days before the statutory deadline; neither equals actual access or processing time. No inference of timely filing, defect or loss from these intervals.

HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4: separate estimated monitoring and bonding costs and actual performance; GH83 / Î_N: no capitalization authorization inferred. Round 7: original statutory entitlement and consent, approval request, actual receipt, cleared form availability, signed election, exception adjudication, LaRS original period and correction, ED payment, holder and note cash allocation remain separate. Recover original OIRA notice of action, final form transmission and ED management reports, actual LID-linked submissions, decisions, billing and remittance. Competence: ED/FSA lender accounting and OIRA collection clearance; SEC trust disclosure separately. No finding of scienter, reliance, purchase/sale, causation, or borrower injury; no external filing.

## Checkpoint coverage

README, major-answers correction ledger, evidence inventory and relevant SAP records, recent commits, spot JSON and embedded HTML inspected. Targeted current searches for courts, agencies, issuers, six states and advocacy did not verify a new operative event; not comprehensive. [ED Sep 29](https://www.ed.gov/about/news/press-release/us-department-of-education-extends-enrollment-period-student-loan-interest-rate-reduction), [FSA](https://studentaid.gov/articles/prepare-for-payments/) and [CRI](https://cri.studentaid.gov/content/autodebit) reaffirm Dec 31 23:59 ET enrollment deadline and June 30 2028 duration; cancellation gate and active repayment separate. [Aidvantage holiday alert](https://aidvantage.studentaid.gov/aidvalertbox.html) confirms Dec 31 17:00 ET closure, unchanged. Expanded production FAQ and specific processing-delay cure not recovered. No individual account access. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) Dec 22 5.02%, updated Dec 23 15:16 CST, next release Dec 28. Treasury direct December page shows loading shell; no independently recovered newer row; existing Dec 24 vintage retained, not live. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) landing page and workbook separately checked, workbook inaccessible, primary value and dates null. No spot or application changes, no source-byte hashes or other task changes.
