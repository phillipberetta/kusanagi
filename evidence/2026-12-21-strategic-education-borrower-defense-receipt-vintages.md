# Strategic Education — borrower defense notices, receipts and contingent recoupment

Reviewed December 21, 2026. Historical disclosure recovery, not a new December event. Parent 76e1e57129a276d1cb83df3853a29caaae5c9157. Extends [borrower-defense access and recourse](2026-12-09-borrower-defense-access-recourse-bridge.md) and [Sweet performance](2026-12-11-sweet-dec10-hearing-performance-posture.md). Separate institutional issuer exposure from the federal portfolio.

## Source and measurement vintages

Strategic Education, Inc. (NASDAQ STRA, CIK 1013934), [June 30 10-Q](https://www.sec.gov/Archives/edgar/data/1013934/000101393426000018/stra-20260630.htm), Note 16 Litigation, printed pp.24–25; [filing index](https://www.sec.gov/Archives/edgar/data/1013934/000101393426000018/0001013934-26-000018-index.htm), July 29, 2026 acceptance displayed 16:06:08. [September 30 10-Q](https://www.sec.gov/Archives/edgar/data/1013934/000101393426000025/stra-20260930.htm), Note 16 Litigation, pp.25–26 and Part II Item 1A pp.47–48; [filing index](https://www.sec.gov/Archives/edgar/data/1013934/000101393426000025/0001013934-26-000025-index.htm), November 5 acceptance displayed 16:06:04. SEC displays acceptance times; exact first public availability not established. [Independent distributor transcription](https://financialfilings.com/filings/strategic-education-inc/interim-quarterly-report/2026/75737939/) matches November counts, but is not independent measurement.

| Institution | July filing: expected May–July 2026 claims | November filing: approximate May–October 2026 receipts | Arithmetic difference only |
| --- | ---: | ---: | ---: |
| Capella | 2,126 | 2,874 | 748 |
| Strayer | 2,125 | 3,053 | 928 |
| Total (derived) | 4,251 | 5,927 | 1,676 |

The second column is advance notification of intended deliveries, not verified actual receipt; third column includes October after the financial reporting cutoff, disclosed before filing. Difference equals 39.4% of earlier expected count; it is neither a same-window growth rate nor proven excess notices or administrative error. No assumption that each claim is unique, that all originally projected claims arrived, or that differences represent August–October arrivals. Exact delivery and response dates, duplication and classification remain unknown.

Separate 2024 notices: approximately 6,700 Capella / 1,900 Strayer for applications filed June 23–November 15, 2022; issuer reports approximately 6,770 / 1,870 subsequently received and responses within allowed time. The 8,600 and 8,640 derived totals are rounded source values; 40 difference is not evidence of unmatched claims. The distinct 2021 notice covered more than 1,000 Capella applications; about 500 received, with issuer-reported responses completed August 2021. Neither notice-to-receipt difference establishes disappearance or denial. Do not add these vintages as unique persons or liabilities.

## Authority, independent check, and contrary evidence

[FSA GENERAL-26-22](https://fsapartners.ed.gov/fsa-print/publication/1007076), March 30, 2026, Key Takeaways and FAQ: resumed non-Sweet adjudication under applicable regulatory vintages; 1994/2016 notices precede substantive review, responses optional, possible batches for institutions with more than 500 claims, default response period 60 days. ED acknowledges duplicate applications and occasional incorrect institutional tagging. Separate recoupment election and notice follow any approved claim; notice alone does not show entitlement, outcome, reimbursement, or amount. This independently corroborates process, not specific school counts.

The November 10-Q describes continuing responses and uncertainty about relief and recoupment; it expressly identifies potentially material adverse impact if recovery succeeds. It updates the risk-factor narrative from prospective to received claims. No finding of omission, scienter, actionable half-truth, purchase/sale, reliance, causation, breach, or amount. The November issuer release [Q3 results](https://sei.strategiceducation.com/about/investor-relations/investor-news-and-events/investor-news/investor-news-details/2026/Strategic-Education-Inc--Reports-Third-Quarter-2026-Results/default.aspx) separately reports healthcare enrollment growth of 9%; not a denominator for these claims or evidence of new professional-degree originations. No causal inference from interim CIP treatment, enrollment, or receipt counts. The filing's Note 17 acknowledges the interim nursing-degree classification and pending litigation.

## Reproduction

```js
const checks=[2126+2125===4251,2874+3053===5927,2874-2126===748,3053-2125===928,5927-4251===1676,748+928===1676,Math.round(1000*1676/4251)===394,6770+1870===8640,6700+1900===8600];
if(!checks.every(Boolean))throw Error("arithmetic");
```

Nine assertions passed. Arithmetic uses reported approximate counts, not exact population measurements.

## Rights-first next gate

Entitlement and rule vintage -> ED dated notice/input -> authorized institutional response and ED adjudicator -> actual discharge/refund/credit correction -> separate recoupment decision, notice, hearing and collection -> institution/issuer liability and any applicable support/insurance or recourse. Preserve actual cash, loan ownership, servicer, guarantor, security identifiers, provision and exposure as unknown where not established. No CUSIP recovered for any specific underlying obligation. Do not monetize federal borrower claims or use unrelated issuer reserves or market capitalization as recoupment proxies. ED/FSA and OIG oversight for matched notice/decision/receipt records; SEC disclosure review for issuer-specific contingent liability; N.D. Cal. Sweet enforcement separate. No external action. HPK–GER, HM87/JM76, GH83/Î_N, rights-first Delta Bingo and Round 7 ATM/no-backdating remain unchanged.

## Coverage

Current main, README, major-answers including correction ledger, evidence inventory, related records, recent commits and both spot files inspected. Targeted Supreme Court, circuit/district, Havens, professional-degree, FSA, OIG/GAO, DOJ, SEC, advocacy and six-state searches did not establish another urgent operative development. Not exhaustive; current full dockets, December 18 hearing/reply outcomes and December 15 OIG report body not recovered. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10/data) and [Board H.15](https://www.federalreserve.gov/releases/h15/) independently display Dec 17 observation 4.99%, released Dec 18; FRED 15:16 CST update. December 21 release not yet available in retrieved records. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately checked; daily workbook inaccessible; no numeric proxy or forward-fill. No new spot input verified. Raw source hashes not recovered. No application code or monitoring settings changed.
