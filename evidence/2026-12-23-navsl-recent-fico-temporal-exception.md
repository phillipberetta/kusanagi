# NAVSL — recent credit-score temporal exception and ordering predicate

Reviewed 2026-12-23; parent a0a33c7bf96d04ecde73fdd87d7356c699f9a8b3. Historical procedural recovery, not a new issuance or observed score error. Supplements [NAVSL status and schedule vintages](2026-12-13-navsl-status-schedule-term-vintages.md) and [NAVRL original score provenance](2026-12-16-navrl-credit-score-provenance.md); the present finding concerns recent-score temporal comparison, not origination score selection.

## Original records

| Trust | Cutoff | Main tape delivery | Report signed | Intended / sample |
|---|---|---|---|---:|
| NAVSL 2023-B | 2023-08-10 | 2023-08-18 | 2023-09-26 | 76341 / 361 |
| NAVSL 2026-A | 2026-07-15 | 2026-08-12 | 2026-08-31 | 86236 / 361 |

[2023-B SEC Exhibit 99.1, accession 0000929638-23-002684](https://www.sec.gov/Archives/edgar/data/1179550/000092963823002684/navsl2023b_exhibit99-1.htm), pp.1,4–5, Recent FICO row; [2026-A SEC Exhibit 99.1, accession 0000929638-26-003414](https://www.sec.gov/Archives/edgar/data/1179550/000092963826003414/exhibit99-1.htm), pp.1–5, B-4–B-5, C-1. The latter capitalized-interest supplemental delivery August 5 is distinct from the main tape. Both reports use dollar, first-payment-date and remaining-term tolerances ($1, two days, one month respectively), not a published score-point tolerance. Both recent-score instructions compare the NM CR score against REC_FICO and treat a difference as nonexceptional when the screen's score date is after cutoff or within six months before cutoff, on the premise that the screen score is more recent. Both explicitly report no such situations in the samples. The two 2026-A C-1 exceptions concern documentation attributes, not FICO. No actual score discrepancy newly found. 2026-A ABS-15G signed September 2 per [prior security record](2026-12-12-navsl-2026a-security-identifier-crosswalk.md); exact filing acceptance, first availability, raw input bytes and actual score history remain unknown. Same accountant, separate reports; not independent verification of loan-level history.

## Ordering counterexample (synthetic)

A window relative to cutoff does not alone establish ordering relative to a separate score used in the tape. For July 15 cutoff, the six-month window starts January 15. A May 1 screen score falls within that window, but is older than a hypothetical June 1 tape score. Against an April 1 tape score the same screen date is newer. This shows the additional predicate required for temporal ordering, not a finding that either scenario occurred. A source system might guarantee monotone refresh, or the tape might use a fixed earlier extraction; no such invariant or tape score creation field was recovered. The exact equality boundary and handling of missing dates are not specified here; no production classifier inferred.

```js
const cutoff="2026-07-15", floor="2026-01-15";
const exempt=d=>d===null?null:d>cutoff||(d>=floor&&d<cutoff);
const a={screenDate:"2026-05-01",tapeDate:"2026-06-01",screenScore:700,tapeScore:750};
const b={...a,tapeDate:"2026-04-01"};
const checks=[exempt(a.screenDate)===true, !(a.screenDate>b.tapeDate)===false,
a.screenDate<a.tapeDate,b.screenDate>b.tapeDate,
exempt("2026-08-01")===true,exempt("2025-12-01")===false,exempt(null)===null];
if(!checks.every(Boolean))throw Error("fixture");
```

Seven synthetic checks passed; two additional runtime checks on parsed spot parity and null ACM10 passed. No borrower or score data from the exhibits reproduced. The synthetic score difference is not an observed exception, exposure, valuation change or loss.

## Downstream and operative boundaries

[Issuer closing release reproduced by Nasdaq, September 18, 2026](https://www.nasdaq.com/press-release/navient-completes-6125-million-securitization-backed-private-education-loans-2026-09) confirms $612.5m NAVSL 2026-A note issuance; [DBRS provisional ratings reproduced September 7](https://www.marketscreener.com/news/morningstar-dbrs-assigns-provisional-credit-ratings-to-navient-private-education-loan-trust-2026-a-ce785bdbdf8ef022) independently corroborate A–D amounts. Prior crosswalk identifies A/B CUSIPs 63943QAA8 / 63943QAB6, not individual loan linkage. The credit-score statistic and final pool weights were not recovered from an original offering document. [17 CFR 240.15Ga-2(a), 2025 CFR](https://www.govinfo.gov/content/pkg/CFR-2025-title17-vol4/xhtml/CFR-2025-title17-vol4-sec240-15Ga-2.html) and [current reproduction](https://www.law.cornell.edu/cfr/text/17/240.15Ga-2) distinguish disclosed diligence criteria/results from the first binding sale; do not equate the AUP signature, furnishing, or closing with first sale or assurance about underwriting, legal enforceability or payment performance. No deadline violation inferred.

HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4: dated source score creation and authorized credit decision (if relevant) → tape snapshot → comparison and exception classification → actual collateral owner, servicing agreement and recourse → exact downstream representation → correction and beneficiary. Round 7 ATM/no-backdating: newer observation is not contemporaneous proof; preserve original source values and unknown branches. GH83/Î_N separate; no capitalization, borrower burden or market loss inference. Rights-first Delta Bingo; no liability, scienter, purchase/sale, reliance, standing or loss causation conclusion. Next evidence gate: dated tape score provenance, score-refresh version invariant, aggregate temporal exception counts and workpaper branch trace, original offering score definition/weighting and final pool reconciliation. SEC ABS disclosure and applicable consumer-credit oversight distinct. No external action.

## Coverage

README, major-answers corrections, both spot files, evidence directory, six recent main commits and related evidence inspected. Fresh targeted Supreme Court order index, Havens (November 18 order remains latest recovered), Missouri, federal agency/GAO/OIG, SEC, advocacy and six separate state AG-domain searches; incomplete direct docket, SG, OIG and state/issuer coverage. Professional-degree December 17 reply already recorded; no additional operative disposition verified. Sweet December 22 reporting repeats December 10 conference posture. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) Dec 22 5.02%, Dec 23 15:16 CST update, next release Dec 28; existing spot unchanged. [NY Fed ACM landing page](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) and [daily workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) separately attempted; numeric observation/release remain null. No source-byte fingerprints, spot or application changes; no independent task settings changed.
