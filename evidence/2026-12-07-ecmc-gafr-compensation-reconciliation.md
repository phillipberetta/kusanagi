# ECMC — GAFR compensation and fund reconciliation

Historical source recovery 2026-12-07; supplements [VFA authority bridge](2026-12-07-ecmc-vfa-authority-bridge.md). No new collection restart or payment established.

## Reporting instructions and temporal boundary

[FSA GAFR instruction guide](https://fsapartners.ed.gov/sites/default/files/2024-12/GAFRGuide.pdf), cover revised November 2026, printed pp.45–49, 70, 79, 81; pp.70, 79, 81 visually checked. The URL directory and older indexed November 2024 text are not reliable version identifiers; exact release/first availability and byte hashes unrecovered. November 2026 p.81 permits SAMF recognition in AR-32 (with ordinary AMF) or AR-36 (other revenue), subject to consistent treatment and reconciliation. AR-34 is prepopulated from MR-10-A, MR-12-B and MR-13-B; adjustments go to AR-36 or AR-39. Thus neither AR-32 nor AR-34 independently identifies all SAMF or gross borrower-originated payments. Accrual recognition is not cash settlement. Pp.45–49 state AWG initiation depends on Secretary direction under VFA §4(e); historical adjustments to pre-Oct 1, 2024 receipts remain reportable. No dated restart authorization recovered. MR-12/A/B distinguish ED share, total receipts and GA retention; the principal category can include purchased interest. Keep actual capitalization authority, gross collection, allocation, retention and reversal separate.

[FSA publications index](https://fsapartners.ed.gov/knowledge-center/topics/financial-partners/publications), heading ED Forms 2000 (2026-08-05), links FY2024 and FY2025 to the same [FY24-named URL](https://fsapartners.ed.gov/sites/default/files/2025-08/EDForms2000DataFY24AnnualReport.pdf). Page images 13–14 explicitly show FY25 and source date 2025-09-30. Older indexed FY24 data also appears under this URL. Treat these as separate versions, not a single continuous series; release heading August 5, 2026, exact first availability unknown. FSA also states it will not publish FY21–25 reserve-ratio and trigger reports due to waivers. The 2025 data precedes the Aug 2026 VFA; do not apply later classification instructions retroactively as proof of the FY25 accounting treatment.

## FY25 Form 2000 exact USD, PDF pp.13–14

| Field | ECMC I | ECMC II |
|---|---:|---:|
| AR-15 beginning federal fund | 58897591 | 45647046 |
| AR-16 investment income | 2234420 | 2280424 |
| AR-17 ED reinsurance | -98584 | 634853811 |
| AR-18 collection complement | 0 | 59365 |
| AR-19 insurance premiums | 0 | 0 |
| AR-20 other revenue | 125761215 | 25806590 |
| AR-21 lender claims expense | -98584 | 633948091 |
| AR-22/23/24 (each) | 0 | 0 |
| AR-25 other expenses | 186893226 | 29281015 |
| AR-26 ending balance | 0 | 45418129 |
| AR-57 balance sheet federal fund | 1 | 45418129 |
| AR-29 opening operating fund | 0 | 52260505 |
| AR-32 AMF revenue | 0 | 6457989 |
| AR-34 collection retention | 0 | 18215 |
| AR-35 investment income | 0 | 1270822 |
| AR-36 other revenues | 0 | 152657207 |
| AR-38 operating expenses | 0 | 186800110 |
| AR-39 other expenditures | 0 | 93174 |
| AR-40 closing operating fund | 0 | 25771454 |

AR-24 for ECMC I is printed as a second AR-15; label and sequence support inferred AR-24, value unchanged (0). Preserve negative entries and reported zeros. AR-30/31/33/37 are zero in both rows.

Deterministic checks (integer USD; formula in guide p.79, also stated in older Nov 2024 indexed p.81):
- ECMC I federal fund: 58897591+2234420-98584+125761215-(-98584)-186893226 = 0; AR-57 = 1, a $1 difference.
- ECMC II federal fund: 45647046+2280424+634853811+59365+25806590-633948091-29281015 = 45418130; published AR-26 and AR-57 = 45418129, $1 difference.
- ECMC II operating fund: 52260505+6457989+18215+1270822+152657207-186800110-93174 = 25771454, exact.
- Balance-sheet identities: ECMC I 12376815+2117+11-4228613-8150329=1; ECMC II 58616964-10411673+298845-1334390-1751617=45418129. Other balance-sheet inputs are printed zero. $1 differences are within whole-dollar reporting tolerance; no loss inference or invented correction.
- ECMC II LIR formula (guide p.70): 97226605622-12822785595+28966368634-124350712-84044261+6616833991-23779671852-16501152643-205442085-2446030693-434688078-66018112868-3634980-0 = 10389894480. AR-1–12 are cumulative, AR-13/14 point-in-time. This is the formula-derived FY25 LIR measure, NOT the VFA certified SAMF base, actual cash, total outstanding principal plus interest or a new transfer.

## Security-specific corroboration and limits

[North Texas Higher Education Authority Series 2025-2 offering memorandum](https://www.nthea.com/investors/2025-2/2025-2%20Offering%20Memorandum.pdf), dated 2025-09-23, cover and printed p.75 (image checked): $256350000 original offering, CUSIP 662826FT8, described BofA direct-pay LOC expiring 2029-09-24 unless changed. ECMC-supplied data report 2024-09-30 reserve/operating assets approximately $45.6m/$52.3m, numerically consistent with ECMC II FY25 opening balances at the disclosed rounding precision, and explicitly distinguish separate Federal Services Bureau assets as unavailable for ECMC guaranteed-loan claims. This is corroboration of the opening-balance scale, not independent audit of source data or proof of ECMC I/II legal identity. The memorandum identifies South Carolina designation Dec 2016 and Missouri Oct 2022; [ECMC April 6 2026 release](https://www.ecmcgroup.org/news/2026/ecmc-assumes-responsibility-for-loans-guaranteed-by-the-office-of-student-financial-assistance-osfa/) identifies Florida portfolio designation April 1. [ECMC service page](https://www.ecmc.org/who-we-are/our-services) includes Arkansas and Iowa; date of first availability unknown. No state-specific actual loan transfer or recourse inferred from designation alone. LOC is separate from FFEL guarantor support; current executed amendments, loan-level linkage and actual settlement remain unknown.

## Next gate

Recover signed FY25/FY26 Form 2000, monthly MR and AR-36/39 itemizations, audited statements and actual remittances, agency code mapping, dated AWG authorization, actual reversals/refunds, certified SAMF base and proration. ED/FSA FMS and OIG have distinct federal oversight roles; Texas issuer disclosure review concerns the security-specific total mix. No assumption of unlawful collection, misrepresentation, scienter, breach or blanket Basel weight. Unknown actual SAMF, gross payments, corrections and facility pricing remain null. No aggregate loss, no backdating, no individual account evidence.

Coverage: targeted public search of Havens/GovInfo, Supreme Court, ED/FSA, SEC and six-state terms did not recover a new urgent event; not exhaustive. FRED and H.15 Dec 7 confirm DGS10 5.01%, observation Dec 4, FRED release Dec 7 15:16 CST; NY Fed ACM page recovered but no numeric observation. No spot change. Source-version ambiguity remains; no source-byte fingerprints.
