# STATS — small-entity revenue unit, denominator and implementation clock

Reviewed December 18, 2026; base ed9ff05af67671821a007e50b8266bcbb907554f. Historical reconciliation, not a new rule or an actual loss. Extends [FVT/GE reporting vintages](2026-12-11-fvt-ge-stats-nslds-reporting-vintages.md) and [RISE CRA receipt analysis](2026-12-15-rise-cra-receipt-vote-vintages.md), not a replacement.

## Original representation and inferred reconciliation

[Final rule FR Doc 2026-13286, ED-2026-OPE-0100, RIN 1840-AE06](https://www.govinfo.gov/content/pkg/FR-2026-07-01/html/2026-13286.htm), published July 1, 2026, 91 FR 40269–70; [PDF Table 9.3 and Table 9.4](https://www.govinfo.gov/content/pkg/FR-2026-07-01/pdf/2026-13286.pdf#page=135), PDF indices 133–134 visually checked. [GAO B-338542, July 16, 2026](https://www.gao.gov/products/b-338542), enclosure (ii), repeats the ED prose denominator of $14,646 billion, alongside $132 million and 0.9%. GAO is an independent document, not independent measurement; the text matches the source error rather than corroborating its magnitude.

Original printed figures (USD millions except shares in percent; model estimates, not actual institutional receipts):

| Small entity subtotal | Current-regulation model | Final-regulation model |
|---|---:|---:|
| Annual Title IV volume (loans plus Pell) | 5273 | 5273 |
| Share of volume in failing programs | 35.8 | 33.2 |
| Total institutional revenue | 16531 | 16531 |
| Failing-program volume / total revenue | 11.4 | 10.6 |
| Revenue at risk, prose | 1885 | 1752 |

The prose says $14,646 billion; preserve this original string. Inferred baseline net-of-modeled-risk denominator is 16531 - 1885 = 14646 **million**, or $14.646 billion. On that denominator, 132/14646 = 0.9013%; literal printed units imply 132/14646000 = 0.0009013%, a thousandfold discrepancy. This is an inferred unit correction and denominator interpretation, not an official erratum. The printed rounded amounts differ by 133 million rather than 132; unrounded model inputs absent, rounding could reconcile this. Do not substitute the implied difference as an official correction. The table's gross revenue denominator is $16.531 billion, not the inferred post-risk baseline. No official correction recovered in targeted search.

Countervailing subgroups: Table 9.4 shows moderately small (500–749 FTE) failing-program volume share increasing 18.4% to 22.0%, despite the small subtotal declining. Table 9.3 all colleges program-weighted failure increases 4.6% to 5.2%, while enrollment-weighted failure declines 4.8% to 4.2%. This is a change of weighting, not a contradiction. For extremely small entities, prose 695 to 604 million modeled risk; gross revenue 2106 million; 91/(2106-695) = 6.45% (rounds to 6.4% at one decimal using exact fraction). Table notes identify 2023–24 IPEDS and PPD:2026; unmatched institutions excluded, counts and volume rounded. Neither modeled revenue at risk nor total aid volume is a realized institutional revenue change, federal credit loss or borrower entitlement. The volume contains Pell grants as well as loans; no CUSIP or private refinance exposure inferred.

## Procedural gates

Final rule DATES and section V, 91 FR 40138–39: general effective date July 1, 2027; Part 685 instructions 13–14 August 31, 2026; optional specified reporting reductions from July 1, 2026 under HEA 482(c). GAO B-338542 introductory paragraphs explicitly identify unresolved interaction between optional early implementation and CRA 60-day delay. GAO receipt July 6, not congressional receipt. [House Congressional Record July 15, EC-4083](https://www.govinfo.gov/content/pkg/CREC-2026-07-15/html/CREC-2026-07-15-pt1-PgH4543-2.htm) records House receipt July 1. Senate receipt not recovered; 61 days from publication/House receipt to August 31 is conditional, not a complete CRA compliance finding. [FSA STATS topic](https://fsapartners.ed.gov/knowledge-center/topics/student-tuition-and-transparency-system-information) distinguishes FVT/GE through June 30, 2027 from STATS thereafter. [GENERAL-26-43, July 1](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-07-01/one-big-beautiful-bill-act-nslds-professional-access-updates-july-2026) describes optional fields for reporting; no actual election, valid data delivery or program sanction established. Exact first availability and original source byte hashes unrecovered.

## Deterministic reproduction (11 assertions passed)

```js
const checks=[16531-1885===14646,1885-1752===133,
Math.round(132/14646*1000)/10===0.9,
Math.round(132/14646000*100000)/1000===0.001,
2106-695===1411,695-604===91,
Math.round(91/1411*1000)/10===6.4,
Math.round((22-18.4)*10)===36,
Math.round((5.2-4.6)*10)===6,
Math.round((4.2-4.8)*10)===-6,
(Date.parse("2026-08-31")-Date.parse("2026-07-01"))/86400000===61];
if(!checks.every(Boolean))throw Error("fixture");
```

HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4: distinct reporting election, verified source delivery, determination, appeal, program participation agreement and actual disbursement. Preserve CIP/credential and court-dependent professional limits separately. GH83/Î_N no imputed capitalization; rights-first Delta Bingo, Round 7 ATM/no backdating; theta uncertainty, gamma allocation and operative legal constraints distinct. Next evidence: unrounded Table 9.4 model inputs, official correction, Senate receipt, dated institutional elections, actual program-level determinations and COD disbursements, liability/recourse and asset/market mapping if evidenced. ED/FSA regulatory and program oversight distinct from GAO congressional review. No finding of misconduct, standing, loss, securities misstatement or unauthorized payment; no external action.

Coverage: README, major-answers/corrections, recent main commits, both spot files, evidence directory and related records inspected. Fresh targeted Supreme Court (order index through Dec 16), circuits/DOJ, Havens (Nov 18 opinion), Missouri 1082, FSA (index through Dec 16), OIG/GAO, issuer/SEC, advocacy and six-state AG searches; no additional urgent disposition verified. Direct docket/issuer and six-state coverage incomplete, Missouri Dec 16 order and OIG Dec 15 report body unrecovered, SG filings and individual advocacy channels incompletely checked. [Maryland court calendar](https://www2.mdd.uscourts.gov/MDD_Internet_Site_Apps/Calendar_App/DisplayCalendarWeeklyWeb_app.asp?loc=Baltimore&week=this) still lists Dec 18 2 PM ET hearing in 26-1957; no disposition recovered. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) and [H.15](https://www.federalreserve.gov/releases/h15/) still Dec 16 4.90%, Dec 17 release at displayed 15:16 CST FRED update. [NY Fed ACM landing](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately checked; [daily workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) inaccessible; primary value and release null. No spot or independent task changes.
