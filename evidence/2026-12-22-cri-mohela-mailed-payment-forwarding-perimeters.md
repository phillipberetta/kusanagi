# CRI / MOHELA — mailed-payment forwarding perimeters

Reviewed December 22, 2026. Base 588ecfa9e5cb1e87bd364fcd70e76dc5cfacbf65. Supplements [December 7 routing record](2026-12-07-servicer-notice-payment-routing.md) and [December 22 Common Manual scope](2026-12-22-fsa-common-manual-initial-scope-and-oversight.md). Recovery of instructions with a December 2 effective date, not evidence of a new December 22 event. Publication and exact first availability of the servicer notices remain unknown.

## Public instructions and separate clocks

| Actor | Address as reported (public payment lockbox) | Effective | Legacy address handling |
|---|---|---|---|
| Central Research, Inc. (CRI) | US Department of Education, PO Box 4167, Binghamton NY 13902 | 2026-12-02 | Forward through 2027-01-31; thereafter return to sender for resubmission |
| MOHELA | US Department of Education – MOHELA, PO Box 4164, Binghamton NY 13902-4164 | 2026-12-02 | Six months forwarding; effective posting date is date received |

Sources: [CRI contact page](https://cri.studentaid.gov/content/contactus), Where to Send Your Payment; [CRI home](https://cri.studentaid.gov/), Important Announcements, independently retrieved indexed copies agree on January 31 and return/resubmission instructions. Direct page retrieval yielded no readable text, so exact page bytes, publication timestamp, and whether the home page's /content/contact link resolves for users are unrecovered. [MOHELA home](https://mohela.studentaid.gov/), Important Update, lines 21–23 in retrieved rendering; [MOHELA contact](https://mohela.studentaid.gov/DL/common/contactUs.aspx), Payments, and [FAQ](https://mohela.studentaid.gov/DL/FAQs/FAQ.aspx), payment methods, independently retrieved and agree on destination; the six-month rule and effective posting representation derive from the homepage only. No inference that CRI disclaims receipt-date credit, or that MOHELA necessarily accepts payments on June 2; exact end date and interpretation of receipt not specified. No actual payment observed. FSA's [payment routing guidance](https://studentaid.gov/manage-loans/make-payment?AreaStudy=PS&Program=BSN&abtestactive=true), Where to Send Payments, independently distinguishes ED-held Direct/FFEL from commercially held FFEL and Perkins. [FSA servicer list](https://studentaid.gov/manage-loans/repayment/servicers?os=f%2F) and [CRI entity description](https://cri.studentaid.gov/content/yourstudentloanservicer) corroborate servicer roles; the address change is not a transfer of title or guarantee.

## Audit perimeter

[GAO-26-107780](https://www.gao.gov/products/gao-26-107780), publication July 13, public release August 6, 2026; [HTML report](https://files.gao.gov/reports/GAO-26-107780/index.html), Table 1 and footnotes 5, 7–8, identifies September 2025 nondefaulted loan volumes of $52.0bn / 2.8m borrowers for CRI and $323.6bn / 6.5m for MOHELA. These are historical servicing perimeters, not mailed-payment volume, current balances, additive unique borrower counts, cash receipts or potential losses. GAO explicitly excluded CRI from its four-servicer interview/review cohort because CRI was not servicing loans in repayment at the end of the payment pause. GAO reviewed 68 of 76 supplied change requests for key program changes through December 2024; the report is not an audit of this December 2026 routing change. Its finding on early coordination and ED's disagreement with formal criteria are contextual, not a finding of fault here.

```js
const d=(a,b)=>(Date.parse(b)-Date.parse(a))/86400000;
const tests=[d("2026-12-02","2027-01-31")===60,
d("2026-12-02","2027-06-02")===182,
d("2027-01-31","2027-06-02")===122,
4167!==4164,52.0!==323.6];
if(!tests.every(Boolean))throw Error("control failed");
```

Five assertions passed. Date differences exclude start date; June 2 is illustrative six-calendar-month anniversary, not a recovered deadline. Different forward windows may reflect distinct transition contracts or operational arrangements; not a legal inconsistency per se. CRI cutoff is expressly dated. Do not interpret the difference as borrower grace, additional collection authority, default or forgiveness-counter change.

## Remedy / performance gate

ED/FSA contracting officer and COR oversight; OIG as separate review lane. Recover dated change request, approval and vendor responsibility matrix, notice transmission and receipt, old/new lockbox arrival timestamps and returned-item exception logs, bank settlement, allocation, effective posting, reversals/refunds, interest and delinquency/credit reporting and qualifying-payment reconciliation. Preserve timely payment branch independent of late processing branch. Trace ED owner and assigned servicer; no commercial FFEL trust/CUSIP or third-party guarantee mapping inferred. HPK–GER / HM87 / JM76 / GH83 Î_N / rights-first Delta Bingo / Round 7 ATM and no-backdating intact. No actual borrower loss, payment, fraud, standing, scienter or securities disclosure violation inferred.

Coverage: README, major-answers and corrections, 351 evidence-directory entries, recent commits and spot files inspected. Targeted court, ED/FSA, GAO/OIG, SEC, advocacy and six-state searches did not establish a further urgent operative event; public Havens docket mirror remains dated November 18, not comprehensive appellate coverage. FRED DGS10 December 18 4.98%, updated December 21 15:17 CST; H.15 December 21 release, next FRED release December 22. NY Fed ACM landing and workbook checked independently; numeric vintage not recovered. December 15 OIG report metadata recovered, body not. No spot changes, application changes, other task changes or external enforcement action.