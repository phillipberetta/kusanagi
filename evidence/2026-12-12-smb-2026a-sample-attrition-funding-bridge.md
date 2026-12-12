# SMB 2026-A — same-cutoff sample attrition, identifier provenance and funding bridge

Reviewed 2026-12-12. Historical recovery, not a new issuance or correction. Parent 20d813313be8780c421735588923aa67b5cef6b3. Separate private-education-loan comparator to [NAVEL same-cutoff revision](2026-12-10-navel-2026a-amortizing-term-vintages.md), [NAVRL sampling](2026-12-10-navrl-sampling-classification-sensitivity.md) and [NAVSL security crosswalk](2026-12-12-navsl-2026a-security-identifier-crosswalk.md). No earlier findings revised.

## Population, sample and source vintages

[SEC KPMG Exhibit 99.1, accession 0000929638-26-000711](https://www.sec.gov/Archives/edgar/data/1647595/000092963826000711/smb2026-a_exhibit99-1.htm), pp. 1–2, 5–6, Exhibits A/B: cutoff Jan 28, 2026; initial tape delivered Feb 4; reduced tape delivered Feb 18; report signed Feb 20. Exact acceptance, first availability and source bytes unrecovered (SEC index inaccessible). Bank supplies servicing records and instructions; no opinion on their accuracy or enforceability. General thresholds $1 and 0.1%. Procedures A/B/C report zero exceptions on both tested perimeters, with design expected error 3.00% initially and 2.85% on retained sample; not actual error rates.

| | Initial | Reduced | Removed (derived) |
|---|---:|---:|---:|
| Intended loans | 41288 | 35858 | 5430 |
| Selected loans | 360 | 321 | 39 |
| Fraction removed | | | 13.15% population; 10.83% sample |

Unlike NAVEL 2026-A, population and sample membership changed. Reperformance of 321 retained observations is not 321 additional independent draws. Under a conditional simple-random-sample-without-replacement model with fixed reduced-pool membership independent of sample selection, expected removals are 47.3455; Pr(X <= 39) = 0.107496. [NIST sampling reference](https://www.itl.nist.gov/div898/handbook/pmc/section2/pmc211.htm). This is a descriptive one-sided conditional calculation, not evidence of independence, selection bias, representative final collateral or misconduct. Actual selection rules and both tapes remain unknown.

Exhibit A continuation, displayed sample ordinal 279, repeats the synthetic reference 2026A278 also shown at ordinal 278. Ordinal 279 would conventionally map to 2026A279; that is an inferred label candidate, not a correction or verified actual loan ID. Exhibit A explicitly identifies these as artificial, not actual account numbers. No assertion that the same actual loan was tested twice; a transcription or rendering error is plausible. Independent original-byte verification and complete row-level mapping are outstanding. Counts above are the accountant's reported aggregate, not a reconstructed unique-ID census.

Exhibit B Current Principal Balance paths (a)–(g): conditional payment and reversal calculations, additional disbursements, forbearance payments, capitalization, capitalization reversal, alternate ending balances and payment allocation. In path (d), the capitalization flag C and date equal to latest cycle date gate adding the separate capitalized-interest field to the account balance. Path (e) uses a reversal flag R and a four-month cutoff window. These alternative comparisons are not proof of contractual authorization, actual payment or distinct loan-level capitalized amounts. Preserve GH83/Î_N separately; do not aggregate alternative paths or add the same interest twice. Actual path usage and amounts unknown.

## Closing and funded perimeter

[Issuer transaction page](https://www.salliemae.com/investors/asset-backed-securities/smb/2026-a/), Issuance Details: March 11, 2026 issue; Sallie Mae Bank servicer/administrator, UMB Bank indenture trustee. [SLM first-quarter debt note, accession 0001032033-26-000025](https://www.sec.gov/Archives/edgar/data/1032033/000103203326000025/R16.htm), secured borrowings table and footnotes, and [June quarter Form 10-Q, accession 0001032033-26-000042](https://www.sec.gov/Archives/edgar/data/1032033/000103203326000042/slm-20260630.htm) corroborate closing amounts. [September quarter debt note, accession 0001032033-26-000052](https://www.sec.gov/Archives/edgar/data/1032033/000103203326000052/R16.htm) repeats them. Quarter-end dates are measurement dates, exact filing acceptance and first availability not established. The June filing reports 100% residual certificate retention and secured-borrowing rather than sale accounting. Accounting consolidation is not a determination of legal title or borrower-level recourse.

| Class | 144A CUSIP | Reg S CUSIP | Original note principal | Coupon |
|---|---|---|---:|---|
| A-1A | 78451MAA9 | U8308WAA6 | 500000000 | 4.68% fixed |
| A-1B | 78451MAB7 | U8308WAB4 | 65000000 | 30-day average SOFR +110 bp |
| B | 78451MAC5 | U8308WAC2 | 53000000 | 5.48% fixed |

Reported loans transferred $649.813m (principal AND capitalized interest), notes $618m, gross proceeds $617.781m. Derived collateral-minus-notes $31.813m, or 4.8957% of reported transferred balance; notes-minus-gross-proceeds $219k. Neither difference is independently a funded reserve, loss or borrower refund. The filename's 650mm is not itself an executed transfer amount. Reported SOFR-equivalent funding cost +115 bp excludes issuance costs and is distinct from class floating margin, fixed coupons and borrower APR. Encumbered loans at Mar 31 / Jun 30 / Sep 30: $644.577m / $632.214m / $617.085m. Differences are net stock changes, not collections absent cash waterfall and adjustments.

[Independent institutional N-PORT, CIK 889284 accession 0000910472-26-014147](https://www.sec.gov/Archives/edgar/data/889284/000091047226014147/xslFormNPORT-P_X01/primary_doc.xml), Part A.3 and Part C.1/C.2, June 30 measurement: CUSIP 78451MAA9, ISIN US78451MAA99, principal balance $6,983,111.15 and reported USD value $6,840,885.43. Not an execution, a current balance, or independent verification of any AUP finding. Original note forms and final pool membership not recovered.

## Deterministic checks

Eight checks passed in JS. All monetary inputs below in thousands of USD.
```js
const N=41288,M=5430,n=360,k=39;
let p=1;for(let j=0;j<n;j++)p*=(N-M-j)/(N-j);
let s=p;for(let i=0;i<k;i++){
 p*=((M-i)*(n-i))/((i+1)*(N-M-n+i+1));s+=p;
}
if(![N-M===35858,n-k===321,500000+65000+53000===618000,
 649813-618000===31813,618000-617781===219,
 Math.round(10000*M/N)===1315,Math.round(10000*k/n)===1083,
 Math.abs(s-0.1074956639584312)<1e-12].every(Boolean))throw Error("fixture");
```

HPK–GER / HM87 / JM76: population selection, instruction selection, dated authorization, final ownership, funding and operational performance remain distinct. Preserve lawful entitlement, θ uncertainty, γ allocation, Round 7 at-the-money/no-backdating and Delta Bingo rights-first controls. No inference of legal violation, materiality, scienter, purchaser reliance, loss or capital risk weight. Next gate: original exhibit bytes, corrected synthetic index if any, both loan tapes and selection provenance, executed transfer/servicing/repurchase/indenture agreements, authority for actual capitalization, final collateral mapping, trustee cash waterfall and any delivered corrections. SEC ABS disclosure and bank/consumer contract accountability remain separate. No external action.

## Coverage

Read README, major-answers/corrections, checkpoint protocol, both spot files, evidence inventory, 12 recent commits and targeted AUP records. Targeted Havens/Missouri, Supreme Court, DOJ, FSA, SEC, OIG/GAO, advocacy and six-state institutional searches did not establish additional urgent student-loan developments; comprehensive dockets and institutional registries not recovered. Dec 11 Supreme Court orders visually checked: 26A841 TPS stay and previously recorded private-nondelegation cert grant (26-199/201), plus separate 26-304/348 grants; no newly verified student-loan disposition. PPSL page still references Dec 10 Sweet hearing; no new primary performance record. Dec 7 SLM 2006-7 notice still reports intent, not Dec 11 A-6C outcome. [DGS10](https://fred.stlouisfed.org/series/DGS10) direct Dec 10 4.93%, displayed Dec 11 15:16 CST, next release Dec 14; [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately reached, numeric vintage/release unrecovered. No new spot input; other independent tasks unchanged.
