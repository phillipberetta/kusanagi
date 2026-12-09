# SAIG access and disbursement-report provenance — two independent controls

Reviewed December 9, 2026. Extends [EDExpress interface vintages](2026-12-08-edexpress-exception-interface-vintages.md) and [FSA oversight/COD transition](2026-12-07-fsa-oversight-cod-transition.md). Newly recovered public message-class artifact and historical reporting rules, not a new outage or adjudication.

## Authorization and transport

- [GENERAL-26-70](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-11-06/saig-users-upgrade-edconnect-861-and-tdclient-350-software-dec-7-2026-updated-dec-1-2026), November 6, updated December 1: December 7 preparation deadline for EDconnect 8.6.1 or TDClient 3.5.0; gateway upgrade planned early 2027. Older clients will lose access; actual cutover and school-specific failure dates unknown. [Mapping Your Future November 10](https://mappingyourfuture.org/schools-need-to-prepare-for-student-aid-internet-gateway-saig-upgrade/) independently corroborates published requirements, not installation.
- [GENERAL-26-60](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-10-02/active-confirmation-required-dec-31-2026-maintain-access-fsa-systems), October 2: annual institutional access confirmation through December 31; primary/secondary administrators validate mailbox and service access, E&O/alternate administrators validate E&O access. [FSA FAQ](https://fsapartners.ed.gov/help-center/fsa-partner-connect-frequently-asked-questions-faq/active-confirmation-faq) describes automatic deactivation for unconfirmed users after period ends. [NASFAA October 8](https://www.nasfaa.org/news-item/39982/Complete_Active_Confirmation_Requirements_by_Dec_31_to_Retain_User_Access_to_FSA_Systems) independently reports this requirement. Authorization is distinct from software compatibility; neither establishes actual transmission. No institution-specific access or failure records recovered.
- [GENERAL-26-78](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-12-08/saig-message-class-file-update), December 8, reports December 4 dispatch. [Public artifact landing page](https://fsapartners.ed.gov/knowledge-center/library/software-system-access/2026-12-08/saig-message-class-file) and [actual MESSAGTB text](https://fsapartners.ed.gov/sites/default/files/2026-12/messagtb.20261204.txt) recovered; prior September version inaccessible, exact additions and first availability unknown. No inferred installation. Four calendar days from reported dispatch to public notice; 24 days between December 7 and December 31 requirements.

## Selected artifact rows and cross-checks

Public schema identifiers only; no payload or private records. Text locators are zero-based web extraction lines; use class and description on the original.

| Class | System field | Report meaning | Locator |
|---|---|---|---|
| D2DCSVOP | COD and NSLDS | IDR forgiveness CSV | 28–29 |
| FORCSVOP | COD and NSLDS | IDR forecasting CSV | 47–48 |
| FORFWIOP | COD and NSLDS | IDR forecasting fixed width | 49–50 |
| DLAD27OP | COD | Direct Loan Actual Disbursement List | 496 |
| ERCDCDOP / ERCDFWOP | NSLDS | NSLDS–COD program comparison, CSV / fixed width | 746–747 |
| EDSLDPIN / EDSLDPOP | NSLDS | Servicer submission / error response | 1502 / 736 |

The first three identifiers each have two selected rows with differing system fields. Six rows collapse to three keys if indexed only by class; class plus system distinguishes these six rows, not guaranteed unique across whole file (retain full row and vintage). This is an ingestion-design test, not evidence of a routing failure or duplicate borrowers. Neither forecasting nor forgiveness report names prove completed relief. [2016 announcement](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2016-12-05/general-subject-upcoming-quarterly-saig-message-class-file-update) already describes program-comparison classes; do not claim they were introduced in December 2026. [July 2026 NSLDS guide appendices](https://fsapartners.ed.gov/sites/default/files/2026-07/NSLDSEnrollmentReportingGuideAppendicesJuly2026.pdf), Appendix H printed p.190 (page image checked), cross-checks report SCHE10 and both formats. Comparison report is a discrepancy-control input, not legal classification.

## Actual disbursement is not a cash settlement

[COD Technical Reference 2026–27 Vol.6](https://fsapartners.ed.gov/sites/default/files/2026-02/2627CODTechRefVol6.pdf), retrieved July 2026 edition, printed p.436 (PDF index 434; image checked), describes DLAD27OP weekly report based on posting dates, including booked, unbooked and future-dated actual disbursement records and adjustments; excludes review-status records. No report generated without postings; distribution options and closeout can also suppress report. No file is not proof of zero cash. Page 437 layout inspected; no personal payload accessed. The p.436 box labels new fields as **Pending** Disbursement List fields even though on Actual List page; preserve label, do not infer field applicability without layout verification.

[GENERAL-26-06](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-01-27/reconciliation-information-direct-loan-federal-pell-grant-and-teach-grant-programs), January 27, Q6, and [FSA Handbook 2025–26 vol.4 ch.6](https://fsapartners.ed.gov/knowledge-center/fsa-handbook/2025-2026/vol4/ch6-reconciliation-direct-loan-program) distinguish school cash ledger and COD accepted booked amounts. Ending cash balance = beginning cash + net drawdowns/payments − net booked disbursements. Cash above net accepted and posted disbursements = ending cash − net unbooked disbursements. Booking requires accepted origination, linked accepted MPN and accepted actual/funded disbursement. Timing differences can be legitimate; internal ledger and actual recipient delivery still require reconciliation.

Synthetic arithmetic only: beginning cash 1000 + net drawdowns 800 − net booked 700 = ending cash 1100; less net unbooked 200 = 900 cash above NAPD. Not actual school or borrower data. Six deterministic checks passed (selected row count, class-only and composite cardinality, two date differences, two cash formulas jointly).

## Rights-first gate

HM87/JM76 and HPK–GER: applicable legal cohort and credential/CIP → dated source and institutional cap → authorized user and transport version → COD acknowledgment/SCHE10 correction → booked/unbooked and posting versus performance date → school ledger and G5 drawdowns/refunds → actual recipient credit → servicer/NSLDS reconciliation. For nursing/SLP distinguish court-dependent eligibility and actual program-level cap. No new finding of entitlement loss, capitalized interest (GH83/Î_N), downstream private refinance or security/recourse; unknown values remain null. No inference of misconduct or affected amount from report labels, client requirements or access deadlines. Round 7 no backdating.

Next evidence: original prior class table and full version diff; actual client/server cutover, aggregate confirmation/receipt and reject/replay metrics, school SAS and payment reconciliation, aggregate disbursements by credential/cap/exception, dated corrections. FSA institutional program review and OIG control oversight, not automatic enforcement. Source bytes/hashes not recovered; public document transcriptions only.

## Coverage

Main README, major answers protocol, evidence listing, recent commits and spot reviewed. Targeted Supreme Court slip opinions, Havens, Missouri section 1082, FSA, OIG/GAO, issuer, borrower organization and six-state searches incomplete; no new urgent event substantiated. Havens Justia docket last retrieved Nov 18; no current PACER confirmation. SEC December 7 SLM 2006-7 exhibit recovered again, no December 9 auction result established. DGS10 December 7 5.01%, FRED December 8 15:16 CST update and H.15 December 8 release; December 9 release not yet recovered (scheduled 4:15 p.m. Eastern). NY Fed ACM landing page checked separately, numerical observation and release still unrecovered. No spot change or other monitoring change.
