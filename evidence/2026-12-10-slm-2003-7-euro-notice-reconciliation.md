# SLM 2003-7 A-5B — March 2023 euro conversion and notice branch

Reviewed 2026-12-10. Historical recovery, not a new reset outcome or newly issued disclosure. Parent 1a96cfe200728c25bda5f01f308aac4535c9f928. Supplements [benchmark/currency bridge](2026-12-07-slm-benchmark-currency-bridge.md) and [pool composition](2026-12-08-slm-2003-7-composition-vintage.md); no prior data overwritten.

## Original notice and independent cross-checks

- [Administrator notice to Clearstream, dated March 3, 2023, hosted by RBC Investor Services](https://www.rbcis.com/assets/rbcits/docs/gmi/entitlements/SLM%20STUDENT%20LOAN%20TRUST.pdf), PDF pp.1–2 and 4, Annex I Remarketing Terms Summary and footnote (1). Page images 2 and 4 independently checked against text extraction. Original first publication, delivery to each holder and source-byte fingerprint unknown. The notice identifies Regulation S ISIN XS0172692914, non-U.S. Rule 144A ISIN XS0172693052, and U.S. Rule 144A CUSIP 78442GHJ8 / ISIN US78442GHJ85. These are identifiers for forms of the same class, not additive balances.
- [July 9, 2003 prospectus supplement, S-6, S-89–90](https://www.sec.gov/Archives/edgar/data/949114/000104746903024410/a2114910z424b5.htm), accession 0001047469-03-024410: initial EUR750m and USD equivalent $849.75m using 1.1330 USD/EUR; reset notes were not offered under that supplement. The separate original currency swaps' termination branches are described in S-90. This corroborates the stated original conversion convention, not the current outstanding amount or later operative terms.
- [RBC entitlement index](https://www.rbcis.com/en/gmi/global-custody/entitlements.page) independently matches both international ISINs to EUR-denominated A-5B, but the listing date and rate vintage are unrecovered. [PIMCO Low Duration Fund N-PORT index](https://www.sec.gov/Archives/edgar/data/810893/000109926326002950/0001099263-26-002950-index.htm), accession 0001099263-26-002950, observation 2025-12-31, filed 2026-03-02, accepted 10:55:49 as displayed. [Indexed XML](https://www.sec.gov/Archives/edgar/data/810893/000109926326002950/primary_doc.xml) reports ISIN XS0172692914, EUR373421.93 principal, USD413015.63 fair value, floating coupon 2.65%, maturity 2033-12-15. Its CUSIP field differs from the U.S. global note identifier; match by ISIN, do not silently normalize. Direct XML and rendered HTML failed; this is indexed fund-level evidence only, not proof of class balance, actual interest payment or current currency. No sum across holders.
- [December 3, 2026 event, Form 8-K Item 8.01](https://www.sec.gov/Archives/edgar/data/1321755/000114036126047048/ef20087108_8k.htm), accession 0001140361-26-047048, filed Dec 4, previously recovered acceptance 17:00:37, confirms preliminary A-5B memorandum furnished to agents. [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321755/000114036126047048/ef20087108_ex99-1.htm) has October 31 collateral measurement, not the 2026 note terms or actual reset. No inference from collateral total to note principal.

## Printed amounts versus conditional arithmetic

| March 2023 notice field | Printed USD | Printed EUR in footnote | Inferred USD using printed factor | Inferred less printed USD |
|---|---:|---:|---:|---:|
| Original principal | 847,112,257.22 | 750,000,000.00 | 849,750,000.00 | 2,637,742.78 |
| Outstanding principal | 235,986,407.56 | 224,950,379.04 | 254,868,779.45 | 18,882,371.89 |

Remarketed principal also printed $235,986,407.56. The footnote explicitly states 1.1330 USD/EUR for the dollar equivalent. Current-row inferred difference is 7.41% of the converted amount; the ratio of printed dollars to printed euros is approximately 1.04906, an implied ratio only (not a verified FX rate). The initial-row difference is a separate cross-vintage comparator, not additive harm. Later adjustments, differing reference dates, other conversion conventions or transcription error could explain part or all of the inconsistency; no corrected balance is selected, and actual payment or loss is null.

Six deterministic assertions passed; reproduce with integer cents:
```js
const round = x => (x*11330n+5000n)/10000n;
const e=22495037904n,u=23598640756n,i=75000000000n,p=84711225722n;
const checks=[round(e)===25486877945n,round(e)-u===1888237189n,
round(i)===84975000000n,round(i)-p===263774278n,
u+1888237189n===round(e),Math.round(10000*Number(round(e)-u)/Number(round(e)))===741];
if(!checks.every(Boolean)) throw Error("fixture failure");
```

## Operative branches / rights-first

March 2023 notice specifies mandatory tender of non-USD notes, with retention and three-month EURIBOR +55 bp if remarketing fails; Annex I successful-reset index instead three-month LIBOR with spread blank, actual/360, proposed March 15 reset and June 15 next reset. Spread determination by March 10; no all-hold rate in this mandatory-tender branch. These are conditional alternatives, not contradictory coupons on their own. Do not apply USD LIBOR statutory replacement to EURIBOR or infer actual conversion, clearing, or hedge termination from an intended tender. No March 2023 result, actual agent order records, definitive memorandum, amendments or subsequent correction recovered. Current December 2026 class principal, rate, currency for each global note, swap notional and settlements remain unrecovered.

HPK–GER / HM87 / JM76: trace authorized notice and actual dissemination through tender, reset/call/failure, operative terms, trustee cash and swap counterparty separately. GH83/Î_N: collateral expected capitalized interest is neither note principal nor FX adjustment. Preserve θ uncertainty, γ allocation, operative rights and Round 7 contemporaneous authorization; no backdating. Qualitative and quantitative relevance to tender notional and total mix merits checking final documents; no inference of scienter, purchase/sale, reliance, loss causation, disclosure violation, realized loss, borrower harm or default. Next gate: original and conformed indenture, 2023 definitive memorandum and actual class registry in native currency, conversion inputs, swap statements, final tender/payment records and correction lineage; compare 2026 preliminary/final terms when recovered. SEC structured-finance disclosure and Delaware trust/contract review remain distinct from European custody and national securities supervision. No external action.

## Coverage

Main README, review protocol/corrections, full 92-entry evidence directory listing, targeted earlier evidence, both spot files, ten recent commit IDs and latest commit file list inspected. Targeted judicial, ED/FSA, OIG/GAO, SEC, DOJ, advocacy and six-state institutional queries did not establish an additional urgent disposition; full dockets and regulatory coverage incomplete. PPSL still reports Dec 10 Sweet hearing, outcome not recovered. SLM 2006-7 Dec 9 result remains unrecovered; Dec 11 planned A-6C auction not a result. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) reconfirmed Dec 9 4.92%, updated Dec 10 15:16 CST, next release Dec 11; [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately reached, numerical vintage unavailable. No spot change. No original-source hashes, personal records or task changes.
