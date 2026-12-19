# SLM 2003-1 — early revised report and capitalization/cash perimeters

Historical recovery, reviewed 2026-12-19; parent 3d17968f401bf2c3e2fa50f31677aaf4e6095a0d. Extends [January 2024 reconciliation](2026-12-19-slm-2003-1-2024-payment-status-reconciliation.md) with a historical positive control for different accounting objects; not a correction to that observation.

## Sources and dates

- SLM Funding LLC, CIK 949114, accession 0000950133-03-004355, [8-K Item 5](https://www.sec.gov/Archives/edgar/data/949114/000095013303004355/w92533e8vk.htm), dated December 23, 2003; reports distribution December 15 and delivery of reports dated November 30 to holders of record. [Exhibit 19.1](https://www.sec.gov/Archives/edgar/data/949114/000095013303004355/w92533exv19w1.htm), Trust 2003-1 printed pp.1–2, rendered lines 3858–4042, expressly headed REVISED. Unrevised version, reason for revision, timing and recipient delivery of revised version unrecovered.
- Same filer, accession 0000950133-04-001192, [8-K Item 5](https://www.sec.gov/Archives/edgar/data/949114/000095013304001192/w95308ae8vk.htm), dated March 25, 2004; reports March 15 distribution and delivery of February 29 report. [Exhibit 19.1](https://www.sec.gov/Archives/edgar/data/949114/000095013304001192/w95308aexv19w1.htm), Trust 2003-1 printed pp.1–3, rendered lines 4062–4284. Subsequent report opening values independently cross-check prior ending values (same reporting institution, not independent audit). Filing index/raw bytes and exact first availability of both documents unrecovered; signature dates are not assumed acceptance dates.
- [Fitch entity securities directory](https://www.fitchratings.com/entity/slm-student-loan-trust-2003-1-80430409), A-5C row corroborates CUSIP 78442GFM3, original amount $400m and 2032-12-15 maturity. Directory is a later vintage, not historical price or holding evidence. Early reports I.C.vii show A-5C $400m unchanged through March 15, 2004 and spread 0.250%; not current terms. A-1 78442GFE1 is the class with reported principal decrease in the February report.

## Stock identities (USD, original transcribed amounts)

| Item | November 30, 2003 | February 29, 2004 |
|---|---:|---:|
| Portfolio principal | 1923032334.43 | 1896520631.76 |
| Interest to be capitalized | 10951363.03 | 10512015.35 |
| Total pool | 1933983697.46 | 1907032647.11 |
| Specified reserve | 4834959.24 | 4767581.62 |
| Adjusted pool | 1938818656.70 | 1911800228.73 |
| T-Bill-indexed principal representation | 369044451.14 | 359757216.12 |
| Commercial Paper-indexed principal representation | 1564939246.32 | 1547275430.99 |

I.A–B identities and I.C.ix note balances (on separate December 15 and March 15 distribution dates) reconcile. The two benchmark categories sum to total pool, including the prospective capitalization component, not to principal alone. The commercial-paper label is in portfolio characteristics, not proof of issued ABCP or a single portfolio facility. March note paydown equals adjusted-pool decline, $27018427.97, all attributable to reported A-1 balance movement; not an inferred A-5C trade. Reserve floor $3083057.00 on both dates, I.D.iv.

## Flow and support identities

For quarter ending Feb 29, 2004, II.A–C reports $40085352.11 principal collections (regular 35068190.59, guarantor 4959253.24, reimbursement 57908.28, other system adjustment 0.00); other noncash adjustment $50063.53 and capitalized interest negative $13623712.97 in principal-reduction presentation (positive same magnitude in II.E interest presentation). Thus portfolio principal decreased $26511702.67, not the cash collections amount. November revised report similarly shows $39318285.12 collections, $395149.20 adjustment and negative $13715550.49 capitalization, yielding $25997883.83 principal decrease.

Separate March distribution support: I.E.ii capitalized interest account moves from $23750000.00 to a printed dash (preserved as null, not a numerical zero). III.J explicitly reports $23750000.00 released, 26.9% of $88248497.65 available funds. This is a cash-support account release, not capitalized borrower interest. Other available-funds components: principal 40085352.11, interest 22137566.39, other reimbursements 179326.68, reserve excess 67377.62, swap receipts 1871156.25, investment income 157718.60. III.E/F/H printed dashes remain null; the numeric components reconcile without assigning those entries zero. Net available $81698901.25 after previously remitted servicing $1601077.25 and consolidation rebate fees $4948519.15. These are issuer-reported amounts, not independently recovered bank statements.

## Deterministic checks (integer cents)

```js
const c=x=>Math.round(x*100), s=a=>a.map(c).reduce((x,y)=>x+y,0);
const checks=[
s([1923032334.43,10951363.03])===c(1933983697.46),
s([1896520631.76,10512015.35])===c(1907032647.11),
s([1933983697.46,4834959.24])===c(1938818656.70),
s([1907032647.11,4767581.62])===c(1911800228.73),
s([369044451.14,1564939246.32])===c(1933983697.46),
s([359757216.12,1547275430.99])===c(1907032647.11),
s([39318285.12,395149.20,-13715550.49])===c(25997883.83),
s([40085352.11,50063.53,-13623712.97])===c(26511702.67),
s([25248687.90,14778755.93,437.77,0,-490.20,57960.71])===c(40085352.11),
s([40085352.11,22137566.39,179326.68,67377.62,1871156.25,157718.60,23750000])===c(88248497.65),
s([88248497.65,-1601077.25,-4948519.15])===c(81698901.25),
s([74888656.70,-47870228.73])===s([1938818656.70,-1911800228.73])];
if(!checks.every(Boolean))throw Error("reconciliation");
```

All twelve assertions passed. No app code change or full suite run.

## Boundaries and next evidence

GH83/Î_N: distinguish prospective accrued interest stock, posted noncash capitalization, cash-support release, and security principal. Do not add these as losses or treat a support release as authorization to capitalize. HPK–GER, HM87 pp.312–313/JM76 Figs.2/4, rights-first Delta Bingo, Round 7 ATM/no-backdating unchanged. Preserve borrower entitlement, dated triggers and notices, servicer posting, guarantor and reinsurance claims, trustee accounts, legal waterfall, security and beneficiary separately. No loan-level authorization, execution, actual settlement, private holder reliance, loss causation, scienter, fraud or injury established. Need original unrevised report and corrective dissemination, executed trust/indenture and account-release provisions, contemporaneous tape, bank statements and note distributions. SEC disclosure review distinct from Delaware trust recourse and ED/FSA loan-level administration.

Coverage: README, major-answers corrections, evidence inventory, recent commits and spot files inspected. Targeted public search of court/DOJ, ED/FSA, SEC/issuer, OIG/GAO, advocacy and state subjects did not establish additional urgent operative change; direct dockets and six-state coverage incomplete. December 18 professional-degree hearing/brief outcomes still not recovered in original records. DGS10 [FRED](https://fred.stlouisfed.org/series/DGS10) observed Dec 17 4.99%, displayed update Dec 18 15:16 CST, next release Dec 21, [H.15](https://www.federalreserve.gov/releases/h15/) corroborates. NY Fed [ACM page](https://www.newyorkfed.org/research/data-indicators/term-premia-tabs) and [workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) separately attempted; primary row unavailable; no secondary proxy substituted. Spot unchanged. No external enforcement action or changes to independent monitoring settings.
