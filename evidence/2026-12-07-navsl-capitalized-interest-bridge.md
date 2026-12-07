# NAVSL 2026-A — capitalized-interest provenance and document exceptions

Reviewed 2026-12-07. Historical recovery, not a new issuer event. Extends F-002 and the [NAVRL comparison](2026-12-07-navrl-frequency-bridge.md) without changing those records. NAVSL, NAVRL and NAVEL are distinct securities and asset populations.

## Source and timeline

- [SEC Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1179550/000092963826003414/exhibit99-1.htm), accession 0000929638-26-003414, KPMG NAVSL report pp. 1–5, B-1–B-5, C-1. Cutoff 2026-07-15; capitalized-interest EDW supplemental file delivered 2026-08-05; main tape delivered 2026-08-12; signed report 2026-08-31. EDGAR acceptance date and first public availability not recovered (index request unsuccessful); report date is not filing date.
- [DBRS provisional rating announcement reproduced by MarketScreener](https://ae.marketscreener.com/news/morningstar-dbrs-assigns-provisional-credit-ratings-to-navient-private-education-loan-trust-2026-a-ce785bdbdf8ef022), displayed publication 2026-09-07, class principal list. Independent rating-source corroboration of sizes, not a validation of the AUP inputs; original rating release not recovered.
- [Navient closing announcement](https://news.navient.com/news-releases/news-release-details/navient-completes-6125-million-securitization-backed-private), 2026-09-18, pricing table and retention paragraphs. Issuer reports completion, actual settlement date and final collateral mapping not independently established. Source byte fingerprints unrecovered throughout.

## GH83 / Î_N: source agreement versus lawful balance

Navient Credit Funding, LLC is named responsible party; Navient Corporation, Navient Solutions, LLC and J.P. Morgan Securities LLC are also specified parties. The AUP covers 361 sampled loans from an intended-collateral tape of 86,236. Dollar tolerance $1, first payment date two days, remaining term one month (pp. 1–2).

The standalone capitalized-interest attribute was compared to the EDW supplemental field `loan_cptz_int_amt` (p. 4). That input arrived seven days before the main tape, and 21 days after cutoff. The report does not say it independently reconciled the underlying capitalization events to the promissory terms, notices, interest accrual or actual payments. No dollar total for capitalized interest or affected balance is recovered here.

Exhibit B pp. B-1–B-2 provides prioritized principal comparisons: servicing account balance/change record, current balance, original financial institution field, declining principal balance from amortized payment history, then recomputation using fees or capitalized interest, disbursements, adjustments, returns, retro-processing and principal-payment timing. In contrast, NAVRL 2026-C Exhibit A pp. A-1–A-2 does not list the amortized-history declining principal balance as a separate comparison step before recomputation; it does use payment history within recomputation. Neither procedure is an independent legal-entitlement test. Branch usage counts and underlying records are unrecovered; no assumption that every loan was recomputed. Avoid adding a capitalized-interest balance to principal if already included.

Exhibit B p. B-1 compares specified origination records and observes signatures; a documented insurance premium can explain a difference between note amount and original principal without counting it as an exception. Exhibit C p. C-1 records two attribute exceptions on the same sampled loan: identifier and signature absent from the comparison files; the tape entries were N/A. B-1 separately states that a note, application or credit agreement was available for all selected loans. Both statements can coexist: document availability is not signature presence. This does not prove no legally operative agreement exists; alternate signed records, applicable law and final pool inclusion are unknown. One of 361 sampled loans (0.277%) had these two reported attribute exceptions; neither a two-loan count nor a population defect or loss estimate. No borrower identifying data transcribed.

## Transaction economics (issuer pricing, not current quotes)

| Class | Principal USD millions | SOFR30A margin bp |
|---|---:|---:|
| A | 448.0 | 105 |
| B | 82.8 | 145 |
| C | 43.4 | 180 |
| D | 10.0 | 235 |
| E | 28.3 | 450 |

Class principals independently match the reproduced provisional rating list. Deterministic check using integer tenths of USD millions: 4480+828+434+100+283=6125; weighted margin numerator 819430 divided by 6125 = 133.78448979591838 bp (134 bp to three significant figures). Initial principal-weighted contractual margin, not effective cost, execution yield, borrower rate, Treasury spread or portfolio-wide exposure. No spot substitution. The issuer reports EU/UK-oriented risk retention and disclaims suitability for any investor's obligations. Exact retained interests, CUSIPs, executed recourse and final offering representations remain unrecovered.

## Accountability and materiality

Trace authorized capitalization and original agreement → dated ledger and EDW inputs → cutoff reconstruction → final pool and asset ownership → executed sale/servicing/retention/repurchase terms → exact investor representations and delivery → actual collection or remedy. Missing evidence is not zero. The two document exceptions and separate EDW comparison are useful diligence targets, not findings of unenforceability, scienter, loss or misconduct. An independently recovered signed agreement or demonstrated cutoff reconciliation may resolve the concern. SEC transaction-disclosure and due-diligence scope are distinct from applicable state contract and consumer remedies. No external action taken.

Private follow-up gate: recover original rating action, SEC filing acceptance and final offering documents, final pool linkage, capitalization event records with authority and timing, correction delivery and actual account/asset performance. No source-data or spot changes warranted by this historical record.
