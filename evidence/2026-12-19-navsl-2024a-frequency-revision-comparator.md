# NAVSL 2024-A — explicit revised-tape and retest comparator

Historical recovery, reviewed 2026-12-19; parent 32bc56078b92ccad737b04be93a1ebf3697c8d13. Supplements [2026 frequency comparison](2026-12-07-navrl-frequency-bridge.md) and [instruction vintages](2026-12-08-navrl-instruction-vintages.md). No earlier record revised. No individual records or sample keys reproduced.

## Source and observed chronology

[Original KPMG Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1179550/000092963824001708/exhibit99-1.htm), accession 0000929638-24-001708, pp.1–6, Exhibit B pp.B-1–B-4, Exhibit C and procedures A–C. [ABS-15G cover](https://www.sec.gov/Archives/edgar/data/1179550/000092963824001708/navsl2024a_abs15g.htm), Item 2.01, signed May 6, identifies issuer CIK 2021877, depositor CIK 1179550 and securitizer Navient Credit Funding, LLC (also responsible party in AUP). EDGAR index not accessible; signature date not treated as verified filing/acceptance or first availability.

| Event | Date (2024) | Observed |
|---|---|---|
| Statistical cutoff | March 31 | 13,549 intended loans |
| Initial tape delivered | April 3 | 13,549; filename 2024-A Formatted_700M.xlsx |
| Revised tape delivered | April 19 | Same name and stated population |
| AUP signed | May 1 | 359 selected from initial tape |
| ABS-15G signed | May 6 | Report attached |
| Pricing / settlement per later issuer presentation | May 14 / May 22 | $728.3m notes |

Procedure B and Exhibit C report five initial monthly-versus-biweekly frequency exceptions, all in the same direction; procedure C explicitly reports revision by the responsible party and agreement on reperformance for the selected loans. Initial sample fraction 5/359 = 1.39%; final reported differences zero for that retest, not an independent sample. Sampling coverage 359/13549 = 2.65%; initial and final stated population counts equal, membership identity unverified. The two deliveries were 16 calendar days apart. Both use identical filename; without versioned bytes and a diff, scope of changes cannot be recovered. No inference that underlying account terms, payments or borrower notices changed. Neither the filename nor tape population gives final collateral balance. Report states $1, two days and one month tolerances respectively for dollar values, first payment date and remaining term; 95% confidence, 3% expected error, 5% per-attribute maximum design; no sampling-based opinion or independent source validation.

Exhibit B B-1: let b denote known 45th character of MISC 13 being B and f denote prior autopay flag. Biweekly predicate b OR f=0; monthly predicate NOT b OR f in {A,J}. Two of six constructed known input categories overlap (b true with A/J, b false with 0). Same literal ambiguity as 2026 instructions; unknown fields are not false. Actual domains, precedence and whether any exception arose from this overlap remain unknown. B-1/B-2 describes principal reconstruction using prioritized account sources and applicable capitalized interest, repayment fees and adjustments. This is comparison logic, not authorization to capitalize or charge. B-3/B-4 alternate school-name, code, accreditation and internal verification paths and degree normalization do not establish federal credential eligibility, actual disbursement or later refinancing caused by federal caps.

## Independent downstream identity and performance boundaries

[Morningstar DBRS Form ABS Due Diligence-15E landing page](https://dbrs.morningstar.com/research/432433/navient-private-education-refi-loan-trust-2024-a-form-abs-due-diligence-15e), May 8, 2024 independently identifies the transaction and due-diligence record; underlying form not recovered. [Issuer ABS Vegas presentation February 2025](https://images.navient.com/Investors/shareholder/2025-ABS-Vegas-Presentation.pdf), slide 6 visually checked: Class A $648.8m, B $79.5m; pricing May 14 and settlement May 22, 2024, horizontal retention and expected-call pricing benchmarks +115/+165 bp respectively (historical instrument pricing, not current spreads or borrower rates). [Issuer quarterly SEC exhibit](https://www.sec.gov/Archives/edgar/data/1593538/000119312524183075/d867272dex992.htm), capital and funding, reports $728m issuance rounded for Q2 2024. [Independent fund NPORT-P](https://www.sec.gov/Archives/edgar/data/898745/000089874526000701/primary_doc.xml), accession 0000898745-26-000701, security block 63943CAA9, and [second fund filing](https://www.sec.gov/Archives/edgar/data/736913/000141036826015818/primary_doc.xml), accession 0001410368-26-015818, independently identify trust and CUSIP, fixed 5.66% coupon and 2072-10-15 maturity. Exact fund measurement/filing dates and class-to-CUSIP mapping not recovered; no position totals aggregated. Actual final tape, transfer, retained-interest fair value and settlement ledger not inspected. These separate records corroborate transaction identity and existence of downstream representations, not the five AUP findings independently.

[May 7 master terms agreement](https://www.sec.gov/Archives/edgar/data/1593538/000165495424006077/navi_ex101.htm), recitals/§1.1, and [May 13 issuer announcement](https://news.navient.com/news-releases/news-release-details/navient-finalizes-student-loan-servicing-agreement) establish contractual outsourcing and prospective transfer to MOHELA, not transfer of the sampled loans on the report date. Keep Navient Credit Funding, LLC, Navient Solutions, LLC, Earnest and MOHELA roles distinct. Actual account-level handoff and recourse not recovered.

## Deterministic reproduction

```js
const d=s=>Date.parse(s+"T00:00:00Z")/86400000;
const checks=[d("2024-04-03")-d("2024-03-31")===3,
d("2024-04-19")-d("2024-04-03")===16,
d("2024-05-01")-d("2024-04-19")===12,
d("2024-05-06")-d("2024-05-01")===5,
d("2024-05-22")-d("2024-05-14")===8,
Math.round(100000*5/359)===1393,
Math.round(100000*359/13549)===2650,
648800000+79500000===728300000,
Math.round(728300000/1e6)===728,
[true,false].flatMap(b=>["0","A/J","other"].map(f=>(b||f==="0")&&(!b||f==="A/J"))).filter(Boolean).length===2];
if(!checks.every(Boolean))throw Error("fixture");
```

Ten assertions passed. Historical sample fraction is not estimated loss or population error; no pooling with 2026 cohorts.

HPK–GER/HM87 pp.312–313/JM76 Figs.2/4: dated authorized contract and cadence → input vintage → selection and comparison → revision and retest → final asset/servicing/recourse crosswalk → security representation → actual payment and correction. Preserve GH83/Î_N, rights-first Delta Bingo and Round 7 no-backdating; lawful rights, market claims and operational allocation separate. Materiality depends on final delivered representations and contemporaneous evidence; initial exceptions plus disclosed retest are neither proof of fraud nor proof of borrower remedy. No standing, scienter, purchase/sale, reliance, causation, exposure or liability inferred. SEC structured-finance oversight versus applicable state consumer-credit and contractual recourse. Missing record: initial/revised tapes with delivery and instruction versions, aggregate privacy-screened diff, workpaper retest routes, executed transfer agreements, final tape and investor delivery, actual account cadence and correction performance. No external action.

Coverage this run: README, major-answers including deduplication correction, spot files, evidence tree, 12 recent commits and related frequency/procedure records inspected. Fresh targeted public searches for court/DOJ, ED/FSA, OIG/GAO, SEC, advocacy and grouped KS/MO/NE/AR/IA/SC domains did not recover a new verified urgent disposition; direct appellate and six-state coverage incomplete. Maryland Dec 18 hearing outcome and DC replies not recovered (Maryland clearinghouse docket updated Dec 13; Oregon AG tracker confirms scheduled hearing only). FRED DGS10 Dec 17 4.99%, Dec 18 update 3:16 PM CST, next release Dec 21; Treasury Dec 18 4.98%, published Dec 18 20:50 UTC, separate release. NY Fed term-premia page reached; workbook inaccessible, ACM10 remains null. No new spot value or backdated input. No full application test or original source-byte hashes. Independent monitoring settings untouched.
