# FFEL SAP — code transitions, collection clearance and original-period adjustments

Reviewed 2026-12-25. Historical operational source recovery, not a new market or policy event. Extends [SLM 2003-1 2012 election evidence](2026-12-25-slm-2003-1-2012-sap-election-vintages.md), parent c51fddb7c8a1534615f39b44978f3a057b9b0f1a. No change to prior reported balances.

## Source lineage and controls

- [February 2012 FSA lender bulletin](https://fsapartners.ed.gov/sites/default/files/attachments/2019-05/LIBORLenderBulletinFeb2012.pdf), pp.1–2, LaRS Part III and adjustments; [FSA publications index](https://fsapartners.ed.gov/knowledge-center/topics/financial-partners/publications) identifies the bulletin as February 2012. Original exact day, first availability and bytes unknown. Indexed page tables recovered; direct PDF retrieval failed. A previously LIBOR-designated loan retains its designation upon purchase by a non-electing lender; the purchaser must report the LIBOR code and notify ED to enable its LID. Erroneous LIBOR billing by a non-electing lender is subject to report rejection. Tax-exempt X codes require separate guidance. [FP-12-02](https://fsapartners.ed.gov/knowledge-center/library/dear-colleague-letters/2012-02-27/fp-12-02-subject-libor-based-sap-under-consolidated-appropriations-act-2012), Feb 27, independently specifies scope, waiver and original-period adjustment rules.
- [77 FR 13103–13104, FR Doc 2012-5281](https://fsapartners.ed.gov/sites/default/files/attachments/fregisters/FR030512FFELProgramLIBORWaiver.pdf), dated Feb 29, filed Mar 2 08:45 as printed, published Mar 5, 2012. Both page images checked. Emergency PRA clearance requested by Mar 9 because ordinary clearance risked missing Apr 1 statutory waiver deadline. Regular comments due May 4. Estimated 75 responses and 3000 hours, not actual submissions, burden, or clearance. OMB number pending. [FSA HTML rendition](https://fsapartners.ed.gov/knowledge-center/library/federal-registers/2012-03-05/subject-federal-family-education-loan-ffel-program-london-inter-bank-offered-rate-libor-waiver) has an inconsistent volume/issue header (76/174 versus original PDF 77/43); use printed issue. Historical source recovery, not a new correction by ED.
- [GEN-22-12](https://fsapartners.ed.gov/knowledge-center/library/dear-colleague-letters/2022-08-09/replacement-london-interbank-offered-rate-libor-based-special-allowance-payment-sap-secured-overnight-financing-rate-sofr-under-adjustable-interest-rate-libor-act), Aug 9 2022; [attached SAP codes memo](https://fsapartners.ed.gov/sites/default/files/2022-08/SOFRSAPCodeMemo.pdf), p.1, indexed table recovered; full PDF unavailable. March 15 2022 enactment; early SOFR transition starts first quarter after ED acceptance/approval; mandatory SOFR from July 1 2023 for previously LIBOR-based SAP even without affirmative election, subject to statutory acceleration. Historical corrections retain original quarter's benchmark. 30-day average SOFR plus tenor spread adjustment 0.11448 percentage points (11.448 bp); separate from note-side term SOFR. [June 14 2022 PRA notice](https://fsapartners.ed.gov/knowledge-center/library/federal-registers/2022-06-14/comment-request-federal-family-education-loan-program-secured-overnight-financing-rate-election-form) corroborates mandatory transition, not actual acceptance. [July 2 2025 ED rate memo](https://fsapartners.ed.gov/sites/default/files/2025-07/SAPMemoQ22025.pdf#page=14), Attachment C, independently illustrates continued use of FA/FE and distinct negative/excess-interest treatments, not actual trust remittance.

## Typed crosswalk — ordinary taxable categories

| 3-month CP | 1-month LIBOR | 30-day average SOFR plus adjustment |
|---|---|---|
| CA | LA | FA |
| CB | LB | FB |
| CC | LC | FC |
| CD | LD | FD |
| CE | LE | FE |
| CF | LF | FF |
| CG | LG | FG |
| CH | LH | FH |
| CI | LI | FI |
| CJ | LJ | FJ |
| CK | LK | FK |
| CM | LM | FM |

Three vintage groups: Jan 1 2000–Mar 31 2006 (A–D), Apr 1 2006–Sep 30 2007 (E–H), Oct 1 2007–Jun 30 2010 (I,J,K,M). Each group in table order: Stafford school/grace/deferment; Stafford repayment/forbearance; consolidation; PLUS. Do not invent suffix L. Source tables do not provide actual loan-level code or payment. Current use of F codes cannot prove a timely 2012 waiver. An eligible loan that remained CP-based is not automatically included in the 2023 LIBOR replacement merely because its vintage matches. Prior-period correction preserves benchmark and status as applicable to measurement period, not posting date. Unknown original basis stays null.

```js
const s=["A","B","C","D","E","F","G","H","I","J","K","M"],r=s.map(x=>["C"+x,"L"+x,"F"+x]),d=(a,b)=>(Date.parse(b)-Date.parse(a))/86400000;
const c=[r.length===12,new Set(r.flat()).size===36,!r.flat().some(x=>x.endsWith("L")),r[11].join("/")==="CM/LM/FM",d("2012-03-09","2012-04-01")===23,d("2012-04-01","2012-05-04")===33,3000/75===40];if(!c.every(Boolean))throw Error("fixture");console.log(c.length);
```

Seven deterministic assertions passed. The 23 calendar days are between requested approval and statutory deadline, not actual availability; 33 days from deadline to regular comment close. 40 hours per response is an estimated average, not actual delay.

## Rights-first gates

HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4: distinction among statutory holder claim, actual authorization, ED acceptance, LID eligibility, reporting rejection, actual cash and trust/note obligations. GH83 / Î_N: SAP code does not authorize capitalization. Round 7: no retroactive benchmark election; correction of a historical amount is not backdating. SLM 2003-1 A-5C (78442GFM3 per preceding record) is a note, not a LaRS reporting unit. Retrieve OMB clearance/action and contemporaneous released exception forms, executed beneficial-holder waiver and receipt, approved exceptions and code eligibility logs, original quarter and adjustment submissions/rejections, and actual ED remittance and waterfall. No actual loss, fraud, reliance, scienter, security-level allocation or borrower remedy established. No complaint or other external action.

## Current coverage

README, major-answers corrections, evidence tree (441 entries), prior SAP record, recent commits and both spot files inspected. Repository search for bulletin filenames, FR Doc and transfer wording returned no matching prior evidence; search indexing limitations remain. Targeted current court, DOJ, agency, OIG/GAO, issuer/SEC, advocacy and six-state searches did not verify a new operative change; not comprehensive. [Aidvantage production indexed repayment center](https://aidvantage.studentaid.gov/federal-loan-repayment-center) shows 15 business days before ACH setup; direct render still navigation only. [ED September 29](https://www.ed.gov/about/news/press-release/us-department-of-education-extends-enrollment-period-student-loan-interest-rate-reduction) indexed text and [CRI](https://cri.studentaid.gov/content/autodebit) retain Dec 31 23:59 ET cutoff, June 30 2028 end, cancellation gate; no extension or delay cure verified. FSA IDR FAQ checked; [SC AG Nov 30](https://www.scag.gov/about-the-office/news/consumer-alert-act-now-to-lower-your-student-loan-interest-rate-deadline-is-december-31-2026/) already recorded. No account access. [FRED](https://fred.stlouisfed.org/series/DGS10) Dec 22 5.02%, update Dec 23 15:16 CST, next release Dec 28; [Treasury table](https://www.treas.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve) Dec 24 5.04%, published Dec 24 19:48 UTC, independently re-recovered indexed row already recorded. [NY Fed ACM landing](https://www.newyorkfed.org/research/data-indicators/term-premia-tabs) and [workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) checked separately; workbook inaccessible, ACM10 remains null. No spot or application change; no source-byte hashes. No changes to independent tasks.
