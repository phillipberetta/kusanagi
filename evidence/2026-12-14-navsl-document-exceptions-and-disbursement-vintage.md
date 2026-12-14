# NAVSL 2026-A — document exceptions, insurance bridge and disbursement-year provenance

Reviewed December 14, 2026. Historical recovery, not a new borrower error or issuance. Parent ec31422020e34e775416673e83cf9b1acce7c54b. Supplements [status/schedule vintages](2026-12-13-navsl-status-schedule-term-vintages.md), [capitalized interest](2026-12-07-navsl-capitalized-interest-bridge.md) and [security crosswalk](2026-12-12-navsl-2026a-security-identifier-crosswalk.md).

## Original records

- [2026-A SEC Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1179550/000092963826003414/exhibit99-1.htm), accession 0000929638-26-003414, pp.1–5, B-1 and C-1: July 15 cutoff, August 5 supplemental capitalized-interest delivery, August 12 main tape delivery, August 31 report; 86,236 intended loans, 361 selected. Exact acceptance time, first availability, actual supplied bytes and workpapers not recovered.
- [2023-B SEC Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1179550/000092963823002684/navsl2023b_exhibit99-1.htm), accession 0000929638-23-002684, pp.2–5 and B-1: August 10 cutoff, August 18 tape delivery, September 26 report; 76,341 intended loans, 361 selected. Separate transaction and vintage, not a paired loan sample.
- [Issuer closing announcement](https://news.navient.com/news-releases/news-release-details/navient-completes-6125-million-securitization-backed-private), September 18, 2026, pricing table: reports completed $612.5m NAVSL 2026-A note issuance and agreed retention designed for EU/UK regimes; expressly disclaims suitability for any investor's regulatory obligations. Not a final collateral crosswalk, actual retention inventory or evidence of individual loan enforceability.

## Two attributes, one sampled loan

Exhibit C-1 lists two exceptions for the same anonymized selected loan: borrower identifier and signature observation; tape entries are printed as N/A, loan-file entries as Not Present. No actual identifier, signature, borrower record or sample key reproduced here. Both reports' B-1 document procedures state availability of at least one of the note/application/credit agreement for each selected loan. Availability is compatible with absent fields. Neither report tested required signatories or signature authenticity (attribute table), nor supplied an enforceability opinion (scope disclaimer). Do not convert N/A or Not Present to zero, infer missing entire documents, classify the exception as a forged signature or infer that the loan was sold into the final collateral. Two exception rows correspond to one distinct sampled loan; 1/361 = 0.277%, not 2/361 or a portfolio-wide loss rate. Each of those two attributes separately has one observed exception. No imputed dollars. The 2023-B report has no separate exception exhibit in the recovered text; not proof of absence of any actual source defect. Both reports state the same $1, two-day first-payment-date and one-month remaining-term reporting thresholds, which do not authorize a loan charge.

## Insurance and origination-vintage observability

Both B-1 instructions permit the difference between stated requested loan amount and original principal to be classified as a nonexception when attributable to the insurance-premium field, distinct from the comparison of requested amount plus origination fee, or alternative total loan/refinance disclosures. The original principal attribute separately uses the total disbursements/disbursed principal fields. A numerical tie cannot establish policy type, affirmative election, lawful finance-charge treatment, premium remittance or any refund. [CFPB Regulation Z §1026.4(d) and official commentary](https://www.consumerfinance.gov/rules-policy/regulations/1026/4/) and [§1026.18(b)–(c) commentary](https://www.consumerfinance.gov/rules-policy/regulations/1026/interp-18/) independently distinguish conditions on insurance finance-charge exclusion and financed amounts. Apply the rule vintage and coverage at actual origination; no assumption that all these legacy loans involve the same insurance product or current regulatory text.

2023-B p.3 uses first-active date and first-disbursement date fields for disbursement year; 2026-A p.3 additionally lists repayment-begin date first. These dates can belong to different calendar years. This is a printed source-priority difference, not proof the 2026 tape uses the wrong year or that the first listed field always controls. A synthetic first disbursement in 2025 and first repayment in 2026 gives candidate years 2025 and 2026; actual route, field invariants, downstream vintage representation and affected balances remain unknown.

## Reproduction and accountability

```js
const rows=[{loan:"synthetic-same-key",attribute:"identifier"},{loan:"synthetic-same-key",attribute:"signature"}];
const checks=[rows.length===2,new Set(rows.map(r=>r.loan)).size===1,
 Math.round(100000/361)===277,Math.round(200000/361)===554,
 Math.round(100000*361/86236)===419,
 4480+828+434+100+283===6125,
 1000000+50000===1050000,1050000-1000000===50000];
if(!checks.every(Boolean))throw Error("fixture");
```

Eight deterministic checks passed. The last two check a purely hypothetical $10,000 requested balance plus $500 premium in cents, not an observed loan or lawful charge. The note sizes are in tenths of millions; sample fraction is 0.419% and not the exception fraction. No extrapolation from the overlapping exception categories, no addition to the note balance.

HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4: contract and dated insurance election → actual origination and authorized disbursement → premium recipient/finance-charge treatment → source selection and exception classification → final asset owner, servicer and recourse → security and representation → actual payment, refund/correction and beneficiary/liability bearer. GH83/Î_N capitalized interest separate from financed original premiums. Preserve uncertainty, operative rights, Round 7 contemporaneous authorization and Delta Bingo rights-first. Most important next gate: privacy-screened aggregate exception cure/eligibility disposition, original policy and remittance reconciliation, dated origination field dictionary and final collateral inclusion/representation. SEC ABS disclosure, applicable state contract/insurance authority and CFPB consumer-credit supervision are distinct. No conclusion on scienter, reliance, loss, standing, legal validity or current misconduct.

## Coverage

README, major-answers correction ledger, spot files, evidence directory listing, ten recent commits and targeted evidence inspected. Targeted Supreme Court order index, Havens/Missouri/professional-degree, ED/FSA, DOJ, SEC, GAO/OIG, borrower-organization and six state AG-domain searches yielded no additional verified urgent change. Full live circuit/district dockets, all state and issuer filings, and complete program coverage not established. [FRED](https://fred.stlouisfed.org/series/DGS10) and [H.15](https://www.federalreserve.gov/releases/h15/) reconfirm December 10 observation 4.93%, December 11 release (FRED 15:16 CST); H.15 next scheduled daily publication later December 14. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) checked separately; numeric current release not recovered. No spot changes, no forward fill, no external action or task changes.
