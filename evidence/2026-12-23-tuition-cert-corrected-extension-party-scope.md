# Tuition intervention cert-stage correction — party scope and filing acceptance

Reviewed 2026-12-23; base 9df2a070201d2d5b3c6f426ecc4d747f2033a82e. Supplements [December 20 second-extension and Kansas appeals record](2026-12-20-tuition-cert-second-extension-and-kansas-appeals.md). New December 22 procedural event, not a judgment, stay, or loan transition.

## Sources and correction lineage

- [Official Supreme Court docket 26A734](https://www.supremecourt.gov/docket/docketfiles/html/public/26a734.html), Proceedings and Orders, retrieved December 23: November 20 first application submitted; December 2 grant to January 6, 2027; December 18 second application marked not accepted for filing on December 22; December 22 further extension application submitted. No grant on corrected request displayed. Exact first public availability and time of rejection unknown. An alternative Court search rendering still shows the older submission status; prefer the direct docket with linked corrected document.
- [Corrected unopposed second application](https://www.supremecourt.gov/DocketPDF/26/26A734/438476/20261222214822501_26A734%20-%20Corrected%20Second%20Extension%20motion.pdf), cover, corporate disclosure p.i, printed pp.1–3 (cover, p.i, pp.1 and 3 page images inspected), dated December 22 per p.4. Both LUPE intervenors and Students for Affordable Tuition (SAT) now request extension to February 5, 2027; document represents consent of United States and Texas. Contrast December 18 version, previously recovered in December 20 record, where SAT took no position and the request was for LUPE intervenors. Earlier PDF could not be reopened this run; comparison is with prior documented transcription, not new byte-level comparison. Corrected document includes appendix; do not infer reason for nonacceptance, joint petition or judicial acceptance from changes. Still assigns November 20 to earlier grant (p.1), contrary to December 2 direct docket; date discrepancy remains, no effect on last granted date.
- [Supreme Court Rules effective March 16, 2026](https://www.supremecourt.gov/filingandrules/2026RulesoftheCourt_WEB.pdf#page=14), printed p.10 Rule 13.3 and 13.5 (image inspected): 60-day maximum extension, ordinarily at least 10 days in advance, party-specific scope. [Cornell reproduction](https://www.law.cornell.edu/rules/supct/rule_13) corroborates. [Presidents' Alliance tracker](https://www.higheredimmigrationportal.org/in-state-tuition-litigation-updates/) independently corroborates separate Texas intervenor groups and September 8 rehearing denials, not new extension disposition. [Fifth Circuit opinion reproduction](https://law.justia.com/cases/federal/appellate-courts/ca5/25-10898/25-10898-2026-07-09.html), July 9, No.25-10898, affirms denial of intervention and dismisses remaining claims for lack of appellate jurisdiction. No new merits holding.

| Event date | Original record / status | Current interpretation |
|---|---|---|
| 2026-12-02 | First extension granted | January 6, 2027 remains last verified granted deadline |
| 2026-12-18 | LUPE second request submitted | Not accepted for filing, marked December 22 |
| 2026-12-22 | Corrected second request submitted | Both LUPE group and SAT; February 5 requested, not granted |

## Deterministic calendar checks

```js
const day=(a,b)=>(Date.parse(b)-Date.parse(a))/86400000;
const checks=[day("2026-09-08","2026-12-07")===90,day("2026-12-07","2027-01-06")===30,day("2027-01-06","2027-02-05")===30,day("2026-12-07","2027-02-05")===60,day("2026-12-22","2027-01-06")===15,day("2026-12-18","2026-12-22")===4,day("2026-12-23","2027-01-06")===14];
if(!checks.every(Boolean))throw Error("calendar check");
```

Seven assertions passed. December 22 is 15 calendar days before January 6; requested extension would exhaust the nominal 60-day extension interval. These checks do not establish acceptance, jurisdiction or good cause. No party's actual petition or new stay verified.

## Entitlement and incidence

Texas tuition classification and Rule 24 intervention remain distinct from federal aid eligibility and account-level relief. Kansas Tenth Circuit 26-3201 and 26-3204 [public docket reproduction](https://dockets.justia.com/docket/circuit-courts/ca10/26-3201) and [companion](https://dockets.justia.com/docket/circuit-courts/ca10/26-3204) checked; live orders not recovered. Do not infer that a Fifth Circuit cert-stage filing stays Kansas judgment, creates an intervention right, or changes Kansas tuition. Proposed research: monitor actual SCOTUS disposition and separate Tenth Circuit briefing/merits orders. Recover institutional classification, dated billing notices, tuition adjustments, enrollment and any lawful incremental aid or separately documented private-credit origination/payment. No CUSIP, obligor/asset ownership, guarantor, recourse, capitalized interest, loss or security-price effect established; unknown remains unknown. HPK–GER, HM87/JM76, GH83/Î_N, rights-first Delta Bingo, theta uncertainty and gamma allocation distinct from operative law; Round 7 no backdating.

## Coverage

README, major-answers corrections, evidence inventory, eight recent commits, both spot files and prior relevant evidence reviewed. Fresh targeted Supreme Court, Havens, Missouri, DOJ/SG, ED/FSA, SEC, GAO/OIG, advocacy and six-state institutional searches; not comprehensive. December 22 reporting on SAVE response and professional-degree briefing already recorded in [SAVE response](2026-12-22-save-response-counter-correction-gates.md) and [reply attribution](2026-12-22-professional-degree-reply-attribution.md); no duplicate event. Havens GovInfo latest recovered November 18 order, Missouri 01316 December 16 order body remains unrecovered. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) still December 21 observation 5.02%, December 22 15:16 CST update, next release December 23. Treasury separate December table accessed without newer recovered row. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) checked separately, daily workbook inaccessible, numeric observation and release null. No spot or application change, no source-byte fingerprints, no private information or external action, no independent monitoring changes.
