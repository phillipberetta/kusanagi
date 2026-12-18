# Navient — successor identity, governance and post-merger AUP provenance

Reviewed December 18, 2026; base a40bfa0386033ec177f6ceb2c708c30b8ae9e511. Historical source recovery and correction supplement, not a new merger, current trade, or allegation. Extends [December 7 recourse](2026-12-07-navient-earnest-recourse-bridge.md), [December 17 proxy calendar](2026-12-17-navient-proxy-access-and-sec-review-clock.md) and [December 18 NAVRL funding](2026-12-18-navrl-coupon-and-enhancement-perimeters.md). Earlier evidence retained.

## Operative entity and instrument mapping

[Holdings 8-K12B, accession 0001193125-26-436899](https://www.sec.gov/Archives/edgar/data/2152623/000119312526436899/d48172d8k12b.htm), Items 1.01, 2.01, 5.03; [EDGAR index](https://www.sec.gov/Archives/edgar/data/2152623/000119312526436899/0001193125-26-436899-index.htm) confirms October 29 filing, acceptance 06:20:05 as displayed. [Merger agreement Exhibit 2.1](https://www.sec.gov/Archives/edgar/data/2152623/000119312526436899/d48172dex21.htm), §§1–3, 6(f), 7–8 and Exhibit A SIXTH (form of certificate, not state-stamped original), provides for October 28 23:59 Eastern effectiveness and distinct succession of equity versus senior notes. [Nasdaq corporate actions alert ECA2026-772, October 28](https://nasdaqtrader.com/TraderNews.aspx?id=ECA2026-772) independently corroborates the effective clock and supplies instrument IDs and October 29 marketplace effective date. [November 4 Holdings 10-Q, Note 1](https://www.sec.gov/Archives/edgar/data/2152623/000119312526447663/navi-20260930.htm) confirms completion and November 2 E Parent stock distribution, not each asset transfer or settlement.

| Instrument | Before effective time | After marketplace effective date | Identifier |
|---|---|---|---|
| NAVI common equity | Navient Corporation | Navient Holdings, Inc. (CIK 2152623) | 63938C108 → 63943R108 |
| JSM 6% senior notes due Dec 15, 2043 | Navient Corporation | Navient LLC (CIK 1593538) | 63938C405 unchanged |

Issuer succession for registered common shares under Rule 12g-3 is not identity of the debtor for the senior notes. The share conversion was one-for-one, not new capital raised. Section 8 directs the surviving company to assume the 2000 and 2014 indentures; executed supplements were recorded December 7. No new guarantee by Holdings, cross-trust support, actual debt payment, trading price, beneficial holder or borrower remedy established. Delaware state-stamped certificate and exact first public availability remain unrecovered; no source-byte fingerprints.

## Correction supplement: governance actor

The December 17 proxy record left subsequent bylaws unresolved. [Original Holdings Exhibit 3.2](https://www.sec.gov/Archives/edgar/data/2152623/000119312526436899/d48172dex32.htm), adopted Oct 28, Article I §§1.10(b), 1.11(b), 1.13(d), corroborated by [issuer-hosted 8-K12B and exhibits](https://navientcorporation.gcs-web.com/node/12596/html), retains the 90–120-day annual meeting and 120–150-day prior proxy-material anniversary anchors and associated rescheduling exceptions. The merger agreement §3(a) explains continuity. Replace the historical corporation as the prospective governance subject with Holdings, while retaining original April 2026 proxy dates as predecessor observations. No calendar arithmetic changes: under the prior stated April 16 availability and June 4 meeting anchors, proxy access Nov 17–Dec 17, 2026 and ordinary notice Feb 4–Mar 6, 2027 remain conditional comparators. No reset of a deadline inferred from the merger; actual Holdings 2027 meeting date, any later amendment, notice receipt, holdings eligibility and determination remain unknown. Federal Rule 14a-8 proposal and Rule 14a-19 solicitation predicates remain separate; no submission or recommendation to acquire securities.

## AUP provenance across effective time

[Original NAVRL 2026-C Exhibit 99.1, accession 0000929638-26-004239](https://www.sec.gov/Archives/edgar/data/2057701/000092963826004239/exhibit99-1.htm), pp. 1–5 and Exhibit A; [cover ABS-15G](https://www.sec.gov/Archives/edgar/data/2057701/000092963826004239/navrl2026c_abs15g.htm), Item 2.01. The Nov 6 report retains the former corporation as the defined Company and engaging party, but identifies Navient Refinance Funding, LLC separately as Responsible Party (also the signed filing's securitizer). The original label is preserved, not silently relabeled. The agreement and 8-K12B explicitly establish cessation of the predecessor corporation on Oct 28; legacy labeling of a pre-merger engagement is a plausible explanation, not demonstrated assignment or a finding of unauthorized work.

| Dated event (2026) | Reported actor / significance |
|---|---|
| Oct 5 cutoff; Oct 16 main tape delivery | Responsible Party; 11,357 intended loans, not verified final collateral |
| Oct 27 supplemental ID mapping | Earnest Operations LLC, for Responsible Party |
| Oct 28 merger effective | Navient LLC survives; Holdings equity succession separate |
| Nov 2 stock distribution | E Parent stock to Holdings per 10-Q |
| Nov 5 payment frequency supplement | MOHELA, for Responsible Party; post-cutoff changes |
| Nov 6 report and ABS-15G signature | KPMG report, 359 sampled; former Company label, separate Responsible Party |

Page 2 expressly attributes the frequency support delivery to MOHELA, while the subsequent general Loan Files definition groups that support under information provided by Earnest. These two descriptions are retained; aggregation or routing on behalf of the Responsible Party may reconcile them. Do not infer exclusive servicing, control of source systems, or wrong delivery from the general label alone. Report p.4 assigns the engagement to the Company, p.5 limits assurance over the source data and legal compliance. Three frequency differences classified as nonexceptions remain as prior evidence; no new error count or loss inferred. Exact engagement execution date, successor assumption or acknowledgment, dated instruction versions, original delivery headers, final tape, actual borrower posting and first sale remain unknown. No later correction located; C EDGAR index still inaccessible. AUP report date is not filing or settlement date.

## Reproduction (10 assertions passed)

Calendar-day differences, not elapsed hours or actual legal receipt; check digits validate syntax, not security identity.
```js
const d=s=>Date.parse(s+"T00:00:00Z")/86400000;
function valid(s){let t=0;for(let i=0;i<8;i++){let v=parseInt(s[i],36)*(i%2+1);t+=Math.floor(v/10)+v%10}return (10-t%10)%10===Number(s[8])}
const checks=[d("2027-04-16")-d("2026-11-17")===150,d("2027-04-16")-d("2026-12-17")===120,d("2027-06-04")-d("2027-02-04")===120,d("2027-06-04")-d("2027-03-06")===90,d("2026-11-06")-d("2026-10-28")===9,d("2026-11-05")-d("2026-10-28")===8,d("2026-10-28")-d("2026-10-27")===1,...["63938C108","63943R108","63938C405"].map(valid)];
if(!checks.every(Boolean))throw Error("fixture");
```

HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4: dated actor identity and separate contractual and operational performance; distinguish Company, Responsible Party, servicer, trust and equity/debt issuer. GH83/Î_N no inferred capitalization. Rights-first Delta Bingo; Round 7 ATM/no backdating. Unknown pricing, legal and recourse branches retained; no NAVRL CUSIP assigned. SEC Corp Fin/ABS disclosure and Delaware corporate succession distinct from New York note-contract and borrower consumer/contract enforcement. No finding of material omission, fraud, scienter, standing, reliance, loss causation or injury. Next gate: actual engagement/novation or acknowledgment, delivery and authority logs, current trust asset and servicing agreements, actual note settlements and borrower corrections. No external action.

Coverage: README, major-answers and correction ledger, recent commits, evidence inventory and targeted prior records, spot JSON/HTML inspected. Targeted Supreme Court orders (index through Dec 16), Havens Nov 18 order, Missouri §1082, circuit/DOJ/SG, FSA index through Dec 16, OIG/GAO, issuer/SEC, advocacy and six-state AG-domain searches attempted; no additional urgent operative change verified. Direct [D. Md. weekly calendar](https://www2.mdd.uscourts.gov/MDD_Internet_Site_Apps/Calendar_App/DisplayCalendarWeeklyWeb_app.asp?loc=Baltimore&week=this) recovered, lists Dec 18 2 PM ET hearing in 26-1957, not proof hearing occurred; AANP Dec 18 reply remains scheduled, not verified. Missouri Dec 16 order text unavailable. OIG Dec 15 report body inaccessible. Direct docket, agency, issuer and six-state coverage incomplete. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) and [H.15](https://www.federalreserve.gov/releases/h15/) agree on Dec 16 observation 4.90%, Dec 17 release, FRED update 15:16 CST; Dec 18 release not yet recovered. [NY Fed ACM landing](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) and [daily workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) separately checked, workbook inaccessible, primary value and release remain null. No spot or independent monitoring changes.
