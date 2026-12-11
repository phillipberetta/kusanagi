# SLM 2010-2 — reconciled waterfall and denominator comparator

Reviewed December 11, 2026; parent 20e9b52f14b70a46af4655ef0f36e03165a4f4af. Historical comparator, not a new distribution. Extends [SLM 2011-2](2026-12-11-slm-2011-2-principal-capitalization-waterfall.md) and [NAVSL 2014-7](2026-12-10-navsl-2014-7-principal-shortfall-bridge.md); no aggregation across trusts.

## Sources and timing

- [Form 10-D](https://www.sec.gov/Archives/edgar/data/1482913/000114036126047350/ef20086399_10d.htm), CIK 1482913, accession 0001140361-26-047350, Items 1, 4 and signature. Signed December 8, 2026; October 1–31 collection, November 25 distribution. EDGAR index retrieval failed; exact acceptance, filing and first availability unrecovered.
- [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1482913/000114036126047350/ef20086399_ex99-1.htm), pp.2–3,5,7–9, §§ I, II, IV, VI–VIII. Administrator-reported distribution, not independent bank-level verification.
- [Original prospectus supplement](https://www.sec.gov/Archives/edgar/data/1482913/000092963810000587/slm2010-2_424b5.htm), August 18, 2010, accession 0000929638-10-000587, cover and glossary S-68–69: principal target = max(0, opening notes minus adjusted pool plus specified OC), subject to maturity and note-balance limits; specified OC $5m; reserve greater of 0.50% pool or $1,130,416, capped by outstanding notes. Current conformed instruments unrecovered.

## Negative control for principal-shortfall inference

| November 25 distribution (USD) | Reported or inferred |
|---|---:|
| Opening notes | 90,405,661.25 |
| Closing adjusted pool | 95,084,477.80 |
| OC target | 5,000,000.00 |
| Calculated and reported principal target | 321,183.45 |
| Class A principal paid (78446AAA3) | 321,183.45 |
| Inferred target gap | 0.00 |
| Closing notes | 90,084,477.80 |
| Closing OC | 5,000,000.00 |
| Cash after fees and both classes' interest | 342,031.60 |
| Residual to certificateholder | 20,848.15 |

Class B 78446AAB1 remains $22,379,000; both interest payments equal current due. Section IV prints dash for shortfalls; retain dash, not observed zero. Reserve $1,130,416, explicit zero utilization/reinstatement; original reserve floor exceeds 0.50% of closing pool ($475,422.389). The waterfall trigger adds and subtracts the same reserve balance. No insolvency/default reported in VI.H. This is a comparator to 2011-2, not evidence of legal compliance or performance by other trusts.

## GH83 / Î_N and cash

Opening principal $93,861,100.57, cash principal receipts $651,417.24, noncash principal activity printed ($292,470.99); inferred roll-forward adds $292,470.99. Closing principal $93,502,154.32 plus expected-capitalization stock $1,582,323.48 equals pool $95,084,477.80. Gross capitalization $297,444.54 exceeds net noncash activity by $4,973.55; nonreimbursable losses $6,348.18 differ by $1,374.63. Do not force allocation. T-bill and SOFR buckets $20,077,416.52 and $75,007,061.28 sum to pool inclusive of expected capitalization despite principal wording.

Available funds $728,767.90 reconcile from principal, interest receipts $116,261.11, investment income $8,345.17 and floor rebate allocation $47,255.62. Floor rebate account grows by allocation; remittance line dash, not proof of actual payment or nonpayment. SAP and subsidy cash both explicitly zero; accrued amounts $28,040.27 and $19,413.50, not evidence of overdue payments. Deduct servicing $33,411.36, administration $6,667.00, A interest $255,233.20 and B interest $91,424.74 before principal and residual. Trustee fee and reserve reinstatement lines dash; explicit reserve zeros separately recorded.

## Denominator identification

I.A lists closing-date original pool $697,000,437.97 and Sep/Oct 2026 factors 0.129859985 / 0.129422811. October pool divided by original closing pool gives 0.136419538, not the displayed factor. Conditional on nearest-nine-decimal rounding, the two rows are compatible with a common denominator of approximately $734,680,978.77–$734,680,984.23. [March 25, 2019 exhibit](https://www.sec.gov/Archives/edgar/data/1482913/000114036119006680/ex99_1.htm), indexed SEC excerpt §I.A, reports Jan/Feb pools $244,407,526.04 / $240,747,792.46 and factors 0.332671638 / 0.327690246. Direct full-document opening failed; this historical corroboration is excerpt-only. All four rows narrow the compatible denominator to about $734,680,983.13–$734,680,984.16. Inferred interval, not recovered original denominator or evidence of factor error. Original prospectus permits supplemental purchases through September 24, 2010; [October 25, 2010 exhibit](https://www.sec.gov/Archives/edgar/data/1482913/000095012310100888/w80229exv99w1.htm) indexed excerpt shows September increase in portfolio principal, but full report and purchase ledger unrecovered. Do not assign inferred difference to purchases without actual records. Note balance factor is distinct.

## Reproduction

18 deterministic cent/reconciliation checks and denominator-intersection check executed successfully. No source-byte authentication.

```js
const checks=[
9386110057-65141724+29247099===9350215432,
9350215432+158232348===9508447780,
9386110057+154456068===9540566125,
16167744+27225195+21748785===65141724,
8651294+1238885+975727+159+760046===11626111,
65141724+11626111+834517-4725562===72876790,
72876790-3341136-666700-25523320-9142474===34203160,
9040566125-9508447780+500000000===32118345,
34203160-32118345===2084815,
9508447780-9008447780===500000000,
6802666125-32118345===6770547780,
11540128+4725562===16265690,
688698565-688063747===634818,
29744454-29247099===497355,
2007741652+7500706128===9508447780,
Math.max(9508447780*.005,113041600)===113041600,
29744454-29247099!==634818,
9540566125-9508447780===32118345];
if(!checks.every(Boolean))throw Error("reconciliation");
const rows=[[95084477.8,.129422811],[95405661.25,.129859985],
[240747792.46,.327690246],[244407526.04,.332671638]];
const lo=Math.max(...rows.map(([p,f])=>p/(f+5e-10)));
const hi=Math.min(...rows.map(([p,f])=>p/(f-5e-10)));
if(!(lo<hi&&697000437.97<lo))throw Error("denominator");
```

HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4 / Delta Bingo / Round 7: source authority and delivery distinct; no backdating. Report identifies Navient Funding as depositor and residual holder, Navient Solutions master servicer/administrator, Deutsche Bank National Trust Company indenture trustee and Deutsche Bank Trust Company Americas eligible lender trustee. Original roles differed; succession chain, current conformed agreements, borrower notice and actual authorization, reimbursement and bank payment records remain open. No findings of material misstatement, scienter, reliance, purchase/sale, loss causation or legal liability. SEC structured-finance reporting and ED/FSA FFEL oversight distinct. No external action.

## Spot metadata correction and screening

[Previous Treasury record](2026-12-10-treasury-cmt10-separate-release.md) lacked Treasury publication timestamp. Dec 11 indexed [official Treasury table](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?data=yield&page=0) displays December 10 effective date, 20:48 UTC publication metadata, eight rows, 10-year 4.93%; Dec 9 4.92%. Direct HTML rendering did not expose rows; XML and exact first availability unrecovered. [Treasury Rate Watch](https://www.treasuryratewatch.com/daily/) corroborates 4.93%, not independent measurement. Prior spot note retained in parent; updated only metadata, no rate or policy change. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) still shows Dec 9 4.92%, released Dec 10 15:16 CST, [H.15](https://www.federalreserve.gov/releases/h15/) confirms Dec 10 release. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately checked; numeric input not recovered. No forward-fill or zero substitution.

Targeted Supreme Court order index, Havens docket reproductions, FSA What's New, SEC issuer searches, DOJ/OIG/GAO, advocacy and six-state institutional search terms did not establish a new urgent event. Coverage incomplete; no current PACER access or exhaustive sweep. Supreme Court lists Dec 11 conference and Dec 14 order list, not case-specific disposition. Havens latest directly recovered order ECF 36 Nov 18; no actual Dec 11 A-6C auction result or new 2003-1 corrective memorandum verified. Existing monitoring settings unchanged.
