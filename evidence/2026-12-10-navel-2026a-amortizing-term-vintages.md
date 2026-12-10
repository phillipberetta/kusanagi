# NAVEL 2026-A — same-cutoff tape revision and principal tolerance

Reviewed December 10, 2026; historical recovery, not a newly filed correction or issuance. Parent 2778bdb6bef22472e0f96d7bf880a483e4e6eba8. Extends [NAVEL 2025-A repurchase bridge](2026-12-08-navel-repurchase-reporting-bridge.md), [NAVSL capitalization](2026-12-07-navsl-capitalized-interest-bridge.md) and [NAVRL procedures](2026-12-09-navrl-status-principal-procedure-bridge.md); distinct in-school private-loan pool, not federal loans or refinance collateral.

## Dated source records

- [ABS-15G Item 2.01](https://www.sec.gov/Archives/edgar/data/2071239/000092963826001479/navel2026a_abs15g.htm), accession 0000929638-26-001479, signed April 13, 2026; [KPMG Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/2071239/000092963826001479/exhibit99-1.htm), pp.1–6, Exhibit B pp.B-3–4. Both signed April 13. SEC index and header inaccessible; exact filing, first public availability and source-byte fingerprints unrecovered. Do not equate signature and filing.
- Navient Education Loan Funding, LLC named responsible party; Earnest supplies ID mapping as servicer on its behalf. Same named workbook delivered March 18 and April 12, both with March 2 cutoff and 25,149 intended loans. KPMG Procedure C reports unchanged population membership and sample membership, not unchanged values, following a revision to the remaining amortizing term calculation. Sample 360, reused, not 720 independent draws. Both Procedure B and reperformed B report zero exceptions within defined comparison rules. Report disclaims independent verification of input validity, legal compliance and loan existence.

| Event | Date | Days after cutoff (derived) |
| --- | --- | ---: |
| Measurement cutoff | 2026-03-02 | 0 |
| Initial tape | 2026-03-18 | 16 |
| Updated ID mapping | 2026-03-26 | 24 |
| Capitalized-interest and remaining-amortizing-term supplemental files | 2026-04-08 | 37 |
| Revised tape | 2026-04-12 | 41 |
| Signed report | 2026-04-13 | 42 |

Two tape deliveries 25 days apart. The later file arrives one day before signature. These are delivery intervals, not performance or first knowledge dates.

## Procedure-dependent agreement

[2025-A KPMG report](https://www.sec.gov/Archives/edgar/data/2071239/000092963825002193/exhibit99-1.htm), accession 0000929638-25-002193, p.1: general dollar threshold $1; first payment date two days; remaining term one month. 2026-A p.2 explicitly expands the current-principal-balance threshold to $2 while retaining the other thresholds. Synthetic absolute difference $1.50 passes the latter principal rule but not the former general dollar rule. No actual difference in this interval recovered. Do not apply the $2 to all attributes or interpret it as permission to change any balance.

2026-A Exhibit B B-3–4: remaining amortizing term is distinct from remaining term. For full principal-and-interest repayment or repayment status under the alternative path, use maturity minus cutoff, divide by 30.4375 and round upward. School/grace path uses the maturity and repayment-start dates; deferment/forbearance uses the next cycle after maturity and repayment-start dates. Preserve the stated date endpoints and verify ordering against actual records; fallback compares the supplemental EDW field. One specifically designated sampled record had an initial comparison authorized under steps a/b/c, versus a/c in the final comparison. No sample identifier transcribed; actual term, direction, magnitude, branch used and reason for record-specific instruction remain null. A change in the permitted path can alter measured agreement without changing membership. Neither report asserts a new contractual maturity or actual account change. No assumption that recalculation caused a discrepancy or resolved a prior exception.

GH83/Î_N: p.5 compares the capitalized-interest balance to the separate EDW field, not independently to executed terms or payment events. Retain lawful capitalization, actual balance, disclosure and collected amount separately. Never add capitalized interest twice.

## Downstream market claim

[Morningstar DBRS final ratings, May 4](https://dbrs.morningstar.com/research/480259/morningstar-dbrs-finalizes-provisional-credit-ratings-on-navient-education-loan-trust-2026-a), rating list and rationale: four fixed-rate note classes $428.3m, $62.8m, $20.6m and $38.0m, total $549.7m. [Issuer May 5 closing announcement](https://navientnews.gcs-web.com/news-releases/news-release-details/navient-completes-550-million-securitization-backed-earnest) reports $550m; rounded headline reconciles, not discrepancy. Rating describes a separate capitalized-interest account among credit enhancement mechanisms and excludes interest on unpaid noteholder interest and redemption option exercise price from rated financial obligations. Not equivalent to borrower-level capitalization or actual cash. No independently verified first irrevocable sale, settlement, CUSIPs, current executed waterfall, revised tape delivery to investors or rating-model crosswalk; no Rule 15Ga-2 timing conclusion from signature or closing.

## Reproduction

Ten deterministic checks passed in JS (synthetic comparator, not actual loan data):
```js
const d=(a,b)=>(Date.parse(b)-Date.parse(a))/86400000;
const checks=[d("2026-03-02","2026-03-18")===16,
d("2026-03-02","2026-03-26")===24,d("2026-03-02","2026-04-08")===37,
d("2026-03-18","2026-04-12")===25,d("2026-04-12","2026-04-13")===1,
428300000+62800000+20600000+38000000===549700000,
Math.round(549.7)===550,150>100&&150<=200,
Math.round(360/25149*10000)===143,Math.ceil(365.25/30.4375)===12];
if(!checks.every(Boolean))throw Error("fixture");
```

Sample fraction 1.43% descriptive only. Zero reported exceptions not zero underlying error or loss. HPK–GER / HM87 / JM76: track input version, method and authorized party separately from account transition and actual delivery. Rights-first Delta Bingo and Round 7: preserve notice, agreement, owner/servicer/recourse, security representation, beneficiary, correction and actual performance; no backdated authorization. No finding of fraud, scienter, legal injury, purchase/sale, reliance or loss causation; legitimate methodology improvements and routine tolerances are plausible explanations. SEC structured-finance review and state contract/consumer remedies separate. Next gate: both original tape versions and change log, affected-row and branch counts, EDW query versions, contractual amortization and capitalization authority, executed sale/servicing/repurchase terms, final disclosure and investor delivery, actual account and trustee payments. No private data or external action.

## Coverage

Inspected main, README, protocol and correction ledger, both spot files, ten recent commits and targeted evidence. Directory listing failed; search and targeted reads succeeded. Targeted judicial, DOJ, FSA, oversight, issuer, advocacy and six-state searches did not establish a newly urgent disposition; comprehensive dockets and oversight not recovered. PPSL still lists Dec 10 Sweet hearing; result unknown. SLM 2006-7 Dec 9 auction outcome unrecovered. [FRED](https://fred.stlouisfed.org/series/DGS10) and [H.15](https://www.federalreserve.gov/releases/h15/) confirm Dec 8 observation 5.01%, Dec 9 release, FRED update 15:16 CST. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) checked separately; numerical vintage not recovered. No spot revision or other task changes.
