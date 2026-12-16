# NAVRL 2026-A/B/C — original credit-score provenance and pool weighting

Reviewed 2026-12-16; base 22bdb84018f9fc338ba7c8b3958521e2345a6a3c. Historical procedure crosswalk, not a new issuer event. Extends [instruction vintages](2026-12-08-navrl-instruction-vintages.md), [rate benefits](2026-12-13-navrl-rate-benefit-provenance.md) and [first-sale clock](2026-12-14-navrl-first-sale-disclosure-clock.md). No prior evidence overwritten.

## Attribute source change

| Report | Cutoff | Tape delivered | Report signed | Intended / selected loans | Original FICO comparison |
|---|---|---|---|---:|---|
| A | 2025-12-30 | 2026-01-03 | 2026-02-02 | 7502 / 332 | HDI FICO INFO: EDS SCR01 or SCR02; application verification score also listed |
| B | 2026-05-11 | 2026-05-14 | 2026-06-04 | 7157 / 333 | Same sources as A |
| C | 2026-10-05 | 2026-10-16 | 2026-11-06 | 11357 / 359 | HDI FICO INFO: EDS SCR01 or SCR02 only |

Original SEC reports: [A Exhibit 99.1, accession 0000929638-26-000538](https://www.sec.gov/Archives/edgar/data/2057701/000092963826000538/exhibit99-1.htm), pp.1,3–5, C-1; [B Exhibit 99.1, accession 0000929638-26-002175](https://www.sec.gov/Archives/edgar/data/2057701/000092963826002175/exhibit99-1.htm), pp.1,3–5; [C Exhibit 99.1, accession 0000929638-26-004239](https://www.sec.gov/Archives/edgar/data/2057701/000092963826004239/exhibit99-1.htm), pp.1,3–5. Each table states a source priority. A's sole reported exception was payment frequency; B/C report no final exceptions. The C comparison table no longer names the application score fallback. No inference that this fallback was actually used previously, that it would have yielded a different score, or that a source was removed from operational underwriting. No individual records or identifiers reproduced. Exact field definitions, score creation dates, versions, which of the two fields was selected, underlying file bytes and actual source delivery timestamps remain unknown. Existing reporting thresholds concern dollars, dates and remaining term, not a stated FICO-point tolerance. AUP agreement does not independently validate the underlying score or the underwriting decision; the reports disclaim such assurance.

## Independent downstream record

[KBRA preliminary rating, November 12](https://www.kbra.com/publications/jDdqyJTp/kbra-assigns-preliminary-ratings-to-navient-refinance-loan-trust-2026-c), and [final rating, November 25](https://www.kbra.com/publications/HNrmSXPn/kbra-assigns-ratings-to-navient-refinance-loan-trust-2026-c?format=web), both identify Oct 5 statistical cutoff:

| Published metric | Preliminary | Final |
|---|---:|---:|
| Approximate collateral ($m) | 742.0 | 991.07 |
| Note principal ($m) | 682.80 | 911.98 |
| Weighted average borrower credit score | 776 | 776 |

[DBRS final rating, November 25](https://dbrs.morningstar.com/research/494487/morningstar-dbrs-finalizes-provisional-credit-ratings-on-navient-refinance-loan-trust-2026-c) independently corroborates note principal via exact class amounts: A $841,850,000, B $31,850,000, C $38,280,000. [Issuer December 1 closing announcement](https://www.globenewswire.com/news-release/2026/12/01/3412961/30821/en/navient-completes-912-million-securitization-backed-by-refinance-student-loans.html) reports rounded $912m. The published credit score is a downstream aggregate, not an independent recalculation from the AUP sample. Its unchanged display despite the $249.07m difference in approximate collateral and $229.18m difference in notes is compatible with many different distributions, selection rules and rounding. Do not infer nested pools, marginal-loan scores, concentration, or the exact weighting convention. Same aggregate is not proof of same collateral or underwriting quality. Dates are publication/report dates, not first availability, binding first sale or settlement; see earlier clock record. No CUSIP or actual asset-level allocation recovered.

## Operative credit-disclosure gate (independent authority)

[CFPB Regulation V §1022.72](https://www.consumerfinance.gov/rules-policy/regulations/1022/72/), [§1022.73(a)(1)(ix), (c)(1), (d)](https://www.consumerfinance.gov/rules-policy/regulations/1022/73/) and [§1022.74 exceptions](https://www.consumerfinance.gov/rules-policy/regulations/1022/74/) distinguish the score actually used for material terms, its creation date, model range and provider, timing before consummation for applicable closed-end notices, and use of one versus multiple scores. Determine trigger, exceptions and rule vintage before assessing compliance. A reported original score can agree to an internal servicing source without establishing that it was the actual decision input or that the required notice was delivered. No finding of inaccurate score, unfair pricing, missing notice or violation.

## Reproduction (seven assertions)

```js
const checks=[99107-74200===24907,91198-68280===22918,
841850000+31850000+38280000===911980000,
(700+852)/2===776,(750+802)/2===776,
(700+852)/2===(750+802)/2,
(Date.parse("2026-11-25")-Date.parse("2026-11-12"))/86400000===13];
if(!checks.every(Boolean))throw Error("fixture");
```

Dollar figures use units of $10,000 for the first two tests; differences retain approximation of published collateral. Equal-weight score pairs are synthetic counterexamples, not sampled scores. All seven passed. No exposure or loss calculated.

HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4: actual dated credit decision input → pricing and required notice → authorized agreement and disbursement → source transfer and cutoff comparison → final asset owner/servicer/recourse → exact class representation and weighting → correction and actual remedy. Preserve rights-first Delta Bingo, Round 7 no-backdating, GH83/Î_N, legal constraints versus operational allocation. No inferred capitalization, borrower burden, facility spread, standing, scienter, purchase/sale, reliance or loss causation. CFPB/state consumer-credit competence is distinct from SEC ABS disclosure. Most important missing record: aggregate privacy-screened field-selection counts, origination score provenance and decision/notice reconciliation, final pool weighting and actual agreement-to-security crosswalk. No external action.

Coverage: README, major-answers and correction ledger, both spot files, evidence directory, ten recent commits and relevant earlier evidence inspected. Fresh targeted searches for courts, DOJ, FSA, SEC, ED OIG, advocacy and grouped six-state institutional domains did not establish an additional urgent change; full docket, GAO, state and issuer coverage incomplete. ED OIG December 15 performance report index recovered but body inaccessible. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) and [H.15](https://www.federalreserve.gov/releases/h15/) confirm Dec 14 4.86%, Dec 15 publication, FRED update 15:16 CST; not a live quote. [ACM landing page](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) and [workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) separately attempted; numerical observation and release unrecovered. No spot or independent task changes.
