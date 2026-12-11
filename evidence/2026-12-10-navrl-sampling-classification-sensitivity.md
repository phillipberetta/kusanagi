# NAVRL 2026-A/B/C — sampling perimeter and classification sensitivity

Reviewed December 10, 2026. Historical analytic extension, not an issuer event or revised accountant conclusion. Parent a6196101437de4f8ca199a2d0c234212a6bd11e4. Supplements [frequency bridge](2026-12-07-navrl-frequency-bridge.md), [instruction vintages](2026-12-08-navrl-instruction-vintages.md), and [status/principal bridge](2026-12-09-navrl-status-principal-procedure-bridge.md). No previous reported exception count changed.

## Original sources and observed values

- [A Exhibit 99.1, accession 0000929638-26-000538](https://www.sec.gov/Archives/edgar/data/2057701/000092963826000538/exhibit99-1.htm), report procedure A/B, pp. 3–5, Exhibit C p. C-1: 7,502 intended loans, 332 sampled, one listed payment-frequency exception (tape monthly versus source biweekly). Cutoff 2025-12-30, tape 2026-01-03, report 2026-02-02.
- [B Exhibit 99.1, accession 0000929638-26-002175](https://www.sec.gov/Archives/edgar/data/2057701/000092963826002175/exhibit99-1.htm), procedures A/B, pp. 3–5: 7,157 intended loans, 333 sampled, no reported exceptions. Cutoff 2026-05-11, tape May 14, report June 4.
- [C Exhibit 99.1, accession 0000929638-26-004239](https://www.sec.gov/Archives/edgar/data/2057701/000092963826004239/exhibit99-1.htm), pp. 2–5, Exhibit A p. A-1: 11,357 intended loans, 359 sampled, no reported exceptions. Three payment-frequency comparisons initially did not match the specified criteria; the Responsible Party instructed use of support delivered by MOHELA on Nov 5 for post-cutoff frequency changes; classified as nonexceptions. Cutoff Oct 5, tape Oct 16, Earnest mapping Oct 27, report Nov 6, all 2026. No individual records or identifiers reproduced.

All three reports describe a random selection tool, 95% confidence, 3% expected error and 5% upper error-limit design for each tested attribute; all report the per-attribute limit not exceeding 5%. The 3% is a design assumption, not observed performance. They expressly decline a sampling-based conclusion and disclaim independent verification of supplied information. Exact filing acceptance, first availability, sample-selection algorithm/seed, inclusion probabilities, source-byte fingerprints, final pool membership and actual payments unrecovered. C index retrieval failed. C uses Exhibit A for instructions, A/B use Exhibit B.

## Independent conditional calculation

Use [NIST/SEMATECH Handbook 6.2.1.1](https://www.itl.nist.gov/div898/handbook/pmc/section2/pmc211.htm) for the finite-population sampling-without-replacement distribution. Assume a simple random sample without replacement, fixed classification for the whole stated tape and no sample replacement; these are analytical assumptions, not recovered KPMG methodology. Invert the lower hypergeometric tail: largest integer M for which Pr(X <= k | N,M,n) >= 0.05, where M is the number of loans satisfying the chosen exception predicate. This is a conditional one-sided 95% upper confidence bound for one attribute, not a simultaneous confidence statement for all attributes, dollar exposure, legal invalidity or a new accountant finding.

| Tape | N | n | Payment frequency k | Sample fraction k/n | Conditional upper M | M/N |
|---|---:|---:|---:|---:|---:|---:|
| A reported | 7502 | 332 | 1 | 0.301% | 104 | 1.39% |
| B reported | 7157 | 333 | 0 | 0% | 62 | 0.866% |
| C reported | 11357 | 359 | 0 | 0% | 92 | 0.810% |
| C alternate classification sensitivity | 11357 | 359 | 3 | 0.836% | 241 | 2.12% |

Last row deliberately changes the predicate to the three identified initial criterion mismatches instead of the report's final exception classification; not a correction or an estimate of actual servicing errors. No evidence that these three should have been classified as exceptions. Initial criteria may be ambiguous and later records may legitimately reconstruct the historical state. Even under this alternate sensitivity the conditional upper bound is below 5%. Do not count 92 or 241 as known erroneous loans or add them. No pooling across tapes, no extrapolation to final collateral, no conversion to dollars. Actual historical frequency, validity, timing and payments remain unknown.

Reproduction (eight boundary checks passed in JS, independently cross-checked using scipy.stats.hypergeom.cdf):
```js
function cdf(N,M,n,k) {
  let p=1;
  for(let j=0;j<n;j++) p*=Math.max(0,N-M-j)/(N-j);
  let s=p;
  for(let i=0;i<k;i++){
    p*=((M-i)*(n-i))/((i+1)*(N-M-n+i+1));
    s+=p;
  }
  return s;
}
// valid for these specific fixtures (support includes zero).
const f=[[7502,332,1,104],[7157,333,0,62],
 [11357,359,0,92],[11357,359,3,241]];
if(!f.every(([N,n,k,m])=>cdf(N,m,n,k)>=.05 &&
 cdf(N,m+1,n,k)<.05)) throw Error("boundary");
```

## Rights-first and market perimeter

HPK–GER / HM87 / JM76: trace original authorized cadence and dated notices → serviced event and source snapshot → cutoff reconstruction and instruction selection → sampled comparison → final collateral and owner/servicer/recourse → exact investor representation and dated delivery → actual payment and correction. [Rule 15Ga-2](https://www.govinfo.gov/content/pkg/CFR-2025-title17-vol4/xhtml/CFR-2025-title17-vol4-sec240-15Ga-2.html) is a disclosure gate, not assurance of underlying data. [SEC C&DI 213.05–06](https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations-cfis/asset-backed-securities) March 23, 2026 preserves initial waiting period separately from later pool-change amendments; prior [repurchase reporting bridge](2026-12-08-navel-repurchase-reporting-bridge.md) already records this. No first-sale or amendment timing finding. [KBRA Nov 25 final ratings](https://www.kbra.com/publications/HNrmSXPn/kbra-assigns-ratings-to-navient-refinance-loan-trust-2026-c?format=web) is a distinct downstream representation, not independent validation of the AUP frequency predicate or source reliability.

GH83/Î_N remains unquantified here. Preserve θ uncertainty, γ operational allocation, legal rights and Round 7 no-backdating. Statistical agreement is not valid loan authorization, enforceability, collections, refund delivery, dollar risk, materiality or absence/presence of misconduct. Next gate: dated contract, actual frequency change effective dates, EDW extracts and cutoff reconstruction, sampling design and match paths, final collateral crosswalk, executed agreements, CUSIPs and delivered disclosures; separate SEC transaction oversight from state contract/consumer remedies. No external action.

## Coverage

Inspected README, protocol/corrections, both spot files, evidence directory listing, ten recent commits and targeted evidence. Targeted Havens/Missouri, Supreme Court, agency/oversight, SEC/issuer and borrower-organization searches and separate six-state AG-domain searches did not establish an additional urgent disposition. Sweet primary post-hearing record and SLM 2006-7 auction results still unrecovered; judicial and state coverage not exhaustive. South Carolina AG auto-pay alert date November 30 independently displayed; December 31 enrollment cutoff already in [Kansas basis-point memo](2026-12-08-kansas-good-basis-point-accountability.md), not new. [FRED](https://fred.stlouisfed.org/series/DGS10) and [H.15](https://www.federalreserve.gov/releases/h15/) confirm December 9 observation 4.92%, released December 10, FRED 15:16 CST; [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) reached separately, numerical observation/release unrecovered. No spot revision or other task changes.
