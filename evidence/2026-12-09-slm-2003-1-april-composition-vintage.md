# SLM 2003-1 — April 2026 composition discrepancy predates guarantor migration

Reviewed 2026-12-09. Historical disclosure recovery, not a newly filed correction or finding of misconduct. Parent 39b630f54e35d7ccfbf676af51aab70b38f13802. Extends [July/October discrepancy record](2026-12-07-slm-2003-1-july-october.md) and [reset/auction bridge](2026-12-07-slm-2003-1-reset-auction-bridge.md). No previous values overwritten.

## Source chronology and original values

SLM Student Loan Trust 2003-1, CIK 1321778, Class A-5C Reset Rate Notes, CUSIP 78442GFM3 (identification cross-reference in reset/auction bridge). Navient Solutions LLC as administrator furnished preliminary memoranda for remarketing. This does not prove final delivery, purchase/sale or settlement.

| Statistical cutoff | Report/furnishing date | Composition headline (USD) | T-bill balance | 30-day Average SOFR balance | Borrowers | Average per borrower (printed USD) |
|---|---|---:|---:|---:|---:|---:|
| 2026-01-31 | 2026-03-04 | 168984007 | 24683581 | 144300426 | 2981 | 56687 |
| 2026-04-30 | 2026-06-03 | 168937875 | 23956135 | 139981739 | 2840 | 57725 |
| 2026-07-31 | 2026-09-02 | 159869941 | 23208063 | 136661878 | 2713 | 58927 |
| 2026-10-31 | 2026-12-03 | 155923370 | 22827105 | 133096265 | 2610 | 59741 |

Sources: each SEC Exhibit 99.1 Annex A, introductory paragraph and Composition of the Trust Student Loans:
- [March 4 Item 8.01](https://www.sec.gov/Archives/edgar/data/1321778/000114036126007902/ef20067212_8k.htm), [January exhibit](https://www.sec.gov/Archives/edgar/data/1321778/000114036126007902/ef20067212_ex99-1.htm), accession 0001140361-26-007902.
- [June 3 Item 8.01](https://www.sec.gov/Archives/edgar/data/1321778/000114036126023899/ef20075517_8k.htm), [April exhibit](https://www.sec.gov/Archives/edgar/data/1321778/000114036126023899/ef20075517_ex99-1.htm), accession 0001140361-26-023899. Composition lines 49–60; interest-rate distribution lines 82–96; borrower balances 108–130; delinquency 142–151; repayment terms 338–342; loan type 358–361 (web text locators; use named tables on original). [Independent filing index](https://fyladigest.com/register/8-k/2026-06-03/) corroborates June 3 filing date/accession, not amount or delivery. Direct EDGAR index inaccessible; exact acceptance/first public availability and investor receipt unknown.
- [September 2 Item 8.01](https://www.sec.gov/Archives/edgar/data/1321778/000114036126035470/ef20081500_8k.htm), [July exhibit](https://www.sec.gov/Archives/edgar/data/1321778/000114036126035470/ef20081500_ex99-1.htm), accession 0001140361-26-035470.
- [December 3 Item 8.01](https://www.sec.gov/Archives/edgar/data/1321778/000114036126047025/ef20087109_8k.htm), [October exhibit](https://www.sec.gov/Archives/edgar/data/1321778/000114036126047025/ef20087109_ex99-1.htm), accession 0001140361-26-047025. Prior record distinguishes December 4 public filing from December 3 furnishing. No current issuer-confirmed correction recovered. Original source bytes/hashes not recovered.

## Reconciliation — April cutoff

The composition headline is $168,937,875. Every selected distribution total is $163,937,875. Difference exactly $5,000,000 (3.0499358% of the lower printed figure, 3.05% displayed). Benchmark components sum to $163,937,874, consistent with the lower total within whole-dollar rounding. Independent arithmetic across separate tables within the same exhibit (not independent underlying account records):

| April table | Sum of populated dollar rows | Difference from printed distribution total |
|---|---:|---:|
| Borrower interest rate | 163937874 | -1 |
| Delinquency | 163937874 | -1 |
| Borrower balance | 163937874 | -1 |
| Repayment terms | 163937875 | 0 |
| Loan type | 163937875 | 0 |

Reproducible integer row inputs (exclude totals; interest rate zero rows omitted because expressly zero):
- Interest rates: [550,847013,10353789,21540815,38128332,10167487,29168477,44133141,9598270].
- Delinquency: [144707243,3312867,6576837,1936579,495754,1631977,765738,4510879].
- Borrower balances: [841636,1737274,2272949,3399366,4544556,5061807,5300931,4980155,4100885,4511101,5048540,3848739,4063462,5669389,4422451,3251425,4938525,3145601,2874486,3906981,86017615].
- Repayment terms: [55250105,35181767,73506003].
- Loan type: [71443730,92494145].

Lower printed total divided by 2,840 borrowers = 57,724.603873..., which rounds to printed $57,725; headline divided by same count = 59,485.167254..., inconsistent with printed average. Component ratios against lower total round to printed 14.61% and 85.39%. Thus $163,937,875 is the strongly supported conditional composition-headline correction, not an issuer amendment or independently certified pool balance. A common upstream denominator error remains possible. No $5m cash event, missing asset, overcharge or loss inferred.

Conditional sequence using that candidate: January to April decrease $5,046,132; April to July decrease $4,067,934. July and October benchmark components each match respective headline exactly. No assumed payment or cause of changes. April inconsistency predates the August 1 Ascendium/ECMC transfer and October's three overlapping discrepancies; the chronology rules out that transfer as a necessary cause of every identified discrepancy, not as a possible contributor to the October guarantor row. Do not aggregate April discrepancy with October differences as loss or contemporaneous exposure.

## GH83 / Î_N, HPK–GER, HM87/JM76, Round 7

April introductory text includes $1,338,671 expected capitalized accrued interest. Conditional lower total minus this amount = $162,599,204 (definitional residual, not validated lawful principal or cash). Loan segments, not necessarily separate borrowers, total 4,965. Special-allowance index categories are collateral classifications, not note coupon or facility spread. Borrower weighted average interest rate 7.41% excludes special allowance; no inference of borrower-specific rates or actual capitalized interest. Preserve lawful contingent claims, market claims and operational payments separately. Dated entitlement/input → authorized servicer/guarantor → underlying loan transition → eligible lender/trust/administrator → dated remarketing disclosure, hold/tender or call → actual pricing, settlement, beneficiary and recourse. No backdating or inferred transfer from a changed balance.

Potential qualitative materiality: repeated numerical inconsistency in a QIB remarketing disclosure changes the evidence of disclosure-control reliability and could alter pool-size or exposure calculations. Contrary explanation: an isolated headline typographical error where component totals, other tables and averages agree may permit sophisticated readers to infer intended amount. No finding of material misstatement, scienter, reliance, loss causation, purchase/sale, required disclosure, or entitlement violation. Preserve original and candidate values. Next gate: original source extract, versioned validation and sign-off, final memorandum and dated correction dissemination, trustee certified balance and actual remarketing/pricing/settlement. SEC structured-finance disclosure and Delaware trust/contract review are distinct. No external action.

Thirteen deterministic assertions passed on the above transcriptions: five row sums, benchmark sum, headline difference, average rounding, two share roundings, two conditional vintage changes, and capitalized-interest residual. This is not source-byte authentication or account-level verification.

## Other checkpoint coverage

Targeted Supreme Court, Havens, Missouri SAVE/section 1082, DOJ, FSA, OIG/GAO, SEC, Protect Borrowers/PPSL/NCLC/Debt Collective and six-state AG searches. [SCOTUS slip-opinion list](https://www.supremecourt.gov/opinions/slipopinion/26) shows Dec 9 Salazar v. Paramount Global, not a student-loan judgment. [Havens docket reproduction](https://dockets.justia.com/docket/district-of-columbia/dcdce/1:2026cv00816/290158) last retrieved Nov 18, not live PACER. [PPSL Sweet case page](https://www.ppsl.org/cases/sweet-v-mcmahon) reconfirms Dec 10 hearing already recorded; official calendar text unavailable this run. South Carolina AG's Nov 30 [autopay notice](https://www.scag.gov/about-the-office/news/consumer-alert-act-now-to-lower-your-student-loan-interest-rate-deadline-is-december-31-2026/) reconfirms ED's Sept 29 extension through Dec 31, previously recorded; not new relief. No confirmed Dec 9 SLM 2006-7 A-6B auction outcome. Coverage incomplete, not proof of no filings. [FRED](https://fred.stlouisfed.org/series/DGS10) and [H.15](https://www.federalreserve.gov/releases/h15/) show Dec 7 DGS10 5.01%, released Dec 8 15:16 CST (next scheduled release Dec 9); no current intraday value. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) accessed separately; latest numeric observation and release not recovered. No spot changes. Existing monitoring settings unchanged.
