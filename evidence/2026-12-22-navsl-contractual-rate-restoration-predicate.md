# NAVSL 2026-A — contractual-rate restoration and effective-benefit predicate

Reviewed December 22, 2026. Historical procedure recovery; not a new issuance, exception or rate event. Base c54268109f210e1c2ae7a0b53a026a2619301201. Supplements [NAVSL status/schedule](2026-12-13-navsl-status-schedule-term-vintages.md), [NAVRL rate provenance](2026-12-13-navrl-rate-benefit-provenance.md) (different trust), and [NAVSL cutoff principal](2026-12-21-navsl-cutoff-principal-allocation-predicate.md). Distinct issue: explicit reconstruction of contractual rate from the effective-rate field, not another generic autopay finding.

## Primary source comparison

- [NAVSL 2023-B Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1179550/000092963823002684/navsl2023b_exhibit99-1.htm), accession 0000929638-23-002684, p.4 Interest Rate row: servicing rate, original statement rate fields INT 1% and INT 2%, autopay flag, benefit information and calculated annual cash rate. No separate Contractual Interest Rate row in this report's attribute table. August 10 cutoff, August 18 main tape delivery, September 26 report (2023); 76,341 intended loans / 361 selected.
- [NAVSL 2026-A Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1179550/000092963826003414/exhibit99-1.htm), accession 0000929638-26-003414, p.4 and B-5: July 15 cutoff, August 5 capitalization supplement, August 12 main tape delivery, August 31 report (2026); 86,236 intended loans / 361 selected. Separate Interest Rate, Contractual Interest Rate, Autopay Discount and Interest Rate Index attributes. The contractual-rate row lists ODD RATE within DDDBenefit and IMP_RATE within DSCBenefit; the Autopay Discount row and B-5 contractual-rate instruction instead identify DDD_RATE. Preserve the printed strings, do not silently normalize ODD RATE to DDD_RATE or assume separate fields. B-5 step (a) adds both benefit fields to INT RT when AUTO-PAY STRT DT precedes cutoff; step (b) otherwise compares INT RT. The printed step does not expressly test benefit termination, suspension, concurrent applicability or equality of start date and cutoff. Upstream field semantics and execution could resolve all these concerns. General reporting thresholds: $1, two days first-payment date, one month remaining term; no separate rate threshold stated. No rate exception is reported in Exhibit C; unrelated document exceptions already recorded. Same accountant, not independent loan-history verification. Exact EDGAR acceptance, first availability, supplied bytes and branch workpapers unrecovered.

Independent contextual check: [MOHELA private-loan servicing](https://servicing.mohela.com/loan-servicing/private-student-loans/), Deferment, Forbearance, Rate Reduction Program and Earnest In-School Skip-A-Payment sections, distinguishes conditional suspension, noncombination with a specified reduction program, and a product-specific continuation exception. [CFPB private loan options](https://www.consumerfinance.gov/paying-for-college/repay-student-debt/private-student-loans/), repayment tips, separately illustrates conditional direct-debit reductions. MOHELA pages undated as retrieved December 22; these establish that benefit state can depend on the agreement and program, not that these particular benefits or policies applied at July cutoff to a NAVSL loan. The field-name difference is an original textual discrepancy, not an established data error.

## Reproducible negative control

All inputs below are synthetic, rates in integer annual bp, assumed positive benefit magnitudes and a strict pre-cutoff predicate. With effective rate 575 bp and 25 bp active discount (other benefit known zero), the printed addition restores 600 bp. With the same prior start and a suspended discount, effective rate already 600 bp; if the stored discount remains 25 bp, literal addition would yield 625 bp. If the system zeros the applied-benefit field during suspension, this difference disappears. If activation occurs exactly on cutoff and the effective rate is already discounted, strict earlier-than excludes the restoration branch. Alternative simultaneous benefit case is arithmetic only; eligibility unknown. Missing start or benefit values in the fixture remain null when required, not an interpretation of source null semantics. No actual rate or balance corrected; no capitalized interest, cash or loss estimate.

```js
const cutoff="2026-07-15";
const restore=(net,start,ddd,imp)=>net===null||start===null?null:
 start<cutoff?(ddd===null||imp===null?null:net+ddd+imp):net;
const checks=[restore(575,"2026-07-14",25,0)===600,
 restore(600,"2026-07-15",25,0)===600,
 restore(575,"2026-07-15",25,0)===575,
 restore(600,"2026-07-14",25,0)===625,
 restore(575,"2026-07-14",25,null)===null,
 restore(575,null,25,0)===null,
 restore(550,"2026-07-14",25,25)===600,
 restore(575,"2026-07-14",0,0)===575,
 restore(575,"2026-07-16",25,0)===575];
if(!checks.every(Boolean))throw Error("fixture");
```

Nine deterministic assertions passed. Not production code or an inference that any sampled loan follows the counterexample.

## Downstream and remedy boundary

[Issuer closing announcement](https://news.navient.com/news-releases/news-release-details/navient-completes-6125-million-securitization-backed-private), September 18, 2026, reports $612.5m note issuance; [existing security crosswalk](2026-12-12-navsl-2026a-security-identifier-crosswalk.md) identifies A/B CUSIPs 63943QAA8 / 63943QAB6. No actual sample-to-final pool match or rate-mix adjustment established. HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4: agreement, index and eligibility → dated election, activation, suspension/termination and benefit stacking → authorized actor and rate field at cutoff → accrual, payment and authorized capitalization separately (GH83/Î_N) → owner, servicer, recourse and final collateral → representation → beneficiary, liability bearer and actual correction. Preserve theta uncertainty, gamma steering, rights-first Delta Bingo and Round 7 ATM/no-backdating; rate benefits are not funding spreads or Treasury effects. Next gate: field dictionary for ODD RATE / DDD_RATE / IMP_RATE, units/sign, effective vs posting dates, actual branch and exception counts, dated contract and permitted benefit terms, actual accrual/remedy and final trust representation. SEC ABS diligence distinct from state contract/consumer-credit oversight and CFPB as applicable; no finding of misconduct, standing, scienter, purchase/sale, reliance, loss causation or loss.

## Coverage

README, major-answers including corrections, spot pair, 353 evidence entries and 12 recent commits inspected; related records checked for overlap. Fresh targeted court, ED/FSA, OIG/GAO, DOJ/SG, SEC, advocacy and six-state searches did not verify an additional urgent change; full live appellate/district docket and issuer/state coverage incomplete. In Maldonado, October 27 counsel letter in SCOTUS 26-491 p.2 identifies Dec 22 class-certification opposition but later scheduling orders remain unrecovered; prior December 8 record already flags this, do not reassert as current deadline. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) December 18 observation 4.98%, December 21 displayed update 15:17 CST; [Board H.15](https://www.federalreserve.gov/releases/h15/) Dec 21 release agrees. NY Fed [ACM landing page](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) and [workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) checked separately, numeric observation and release unrecovered. No substitute from another model. December 15 OIG performance report body remains inaccessible. No new spot input accepted, no application or monitoring changes, no external action.
