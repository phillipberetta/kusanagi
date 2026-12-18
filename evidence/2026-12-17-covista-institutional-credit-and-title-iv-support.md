# Covista — institutional credit, Title IV financial protection and payment gates

Reviewed December 17, 2026 (US Central). Historical recovery, not a new funding event. Base 814df4e714f5550f62bd8880aae7031fb4156ed5. Extends the professional-degree and [Rasmussen eligibility comparator](2026-12-17-rasmussen-ueh-sampling-and-remedy-bridge.md) lanes without revising any prior observation.

## Original filings and measurement

Covista Inc. (CIK 730464, NYSE CVSA), [10-Q accession 0001104659-26-120213](https://www.sec.gov/Archives/edgar/data/730464/000110465926120213/cvsa-20260930x10q.htm), Note 9 pp.10–12, Note 13 and MD&A liquidity: September 30 measurement, [filed October 29, 2026, accepted 16:20:55 as displayed](https://www.sec.gov/Archives/edgar/data/730464/000110465926120213/0001104659-26-120213-index.htm). [10-K accession 0001104659-26-092044](https://www.sec.gov/Archives/edgar/data/730464/000110465926092044/cvsa-20260630x10k.htm), Item 1 Financial Responsibility and Note 13; June 30 measurement, [filed August 6, accepted 16:21:16](https://www.sec.gov/Archives/edgar/data/730464/000110465926092044/0001104659-26-092044-index.htm). Exact first public availability and original byte hashes not recovered.

Note 9, thousands of USD; allowances shown as positive magnitudes here, printed as deductions.

| Item | June 30 | Sept 30 |
|---|---:|---:|
| Gross financing receivables | 34,046 | 33,205 |
| Allowance | 9,851 | 9,217 |
| Net financing receivables | 24,195 | 23,988 |
| Past due | 11,788 | 12,771 |
| Not past due | 22,258 | 20,434 |
| Gross >150 days past due | 8,055 | 7,648 |
| Past due / gross (derived) | 34.6% | 38.5% |

Past-due balance rises $983k while gross declines $841k; unrounded ratio rises about 384 bp. Net decreases $207k. Quarterly financing allowance reconciles 9,851 - 979 write-offs + 165 recoveries + 180 provision = 9,217. These are balances and accounting flows, not new borrowing, realized total borrower loss, or legal discharge. Ordinary student accounts receivable (terms under one year) excluded. Fiscal-year origination labels not exact calendar origination dates. Changes can reflect portfolio seasoning, repayments, write-offs, composition and new credit; no causal attribution to federal caps or specific program.

Institutional credit extensions at Chamberlain, American University of the Caribbean, Ross medical and Ross veterinary fill residual educational costs after other assistance; the latter three also cover living expenses. Reported annual interest 3–12%, accruing monthly after withdrawal/graduation, payments generally begin while enrolled, interest applied before principal, write-off generally at 181+ days past due. Individual agreements, actual accrual, capitalization, fees, repayments and authorization not recovered. No evidence these balances constitute federal-loan refinancing or that all belong to nursing students.

## Financial protection versus borrower delivery

The 10-K describes September 25, 2023 ED notification of a FY2022 composite score of 0.2 after acquisitions/other transactions, provisional certifications for five institutions, heightened cash monitoring and reporting. Management expects no material adverse effect. June and September 2026 filings both report $202.6m surety-backed letters of credit in favor of ED, expiration September 30, 2027, described as 10% of FY2025 consolidated Title IV receipts. [March 31 Note 13](https://www.sec.gov/Archives/edgar/data/730464/000110465926057163/R19.htm) shows same amount but January 31, 2027 expiry. Preserve both dated expiry representations: actual renewal/execution date and instruments missing. Implied denominator $2.026bn is arithmetic on rounded disclosures, not a recovered FSA disbursement sum. State-licensure surety bonds separately increased from $80m to $85m. No draw, claim settlement, ultimate surety recourse or institution-specific allocation established.

Independent regulatory cross-check: [FSA Handbook 2026–27 vol.2 ch.4](https://fsapartners.ed.gov/knowledge-center/fsa-handbook/2026-2027/vol2/ch4-audits-standards-limitations-cohort-default-rates), provisional certification alternative and [34 CFR 668.175(f)](https://www.law.cornell.edu/cfr/text/34/668.175) establish distinct protection and monitoring obligations; [FSA HCM Data Center](https://studentaid.gov/data-center/school/hcm) distinguishes institutional disbursement before ED funding under HCM1/HCM2. Current school-specific roster and ED notices not recovered. [ED OIG I25NY0280](https://oig.ed.gov/reports/inspection-evaluation/chamberlain-universitys-resolution-unusual-enrollment-history-flags), issued Sept 15, independently reports favorable UEH flag resolution for AY2024–25; indexed summary only, full report inaccessible. This narrower eligibility finding neither eliminates financial protection requirements nor proves actual later disbursements. No conflict inferred.

Corporate funding is another object: [Oct 29 earnings release](https://investors.covista.com/press-releases/news-details/2026/Covista-Reports-First-Quarter-Fiscal-Year-2027-Results-Raises-Fiscal-Year-2027-Revenue-and-Adjusted-EPS-Guidance/default.aspx) and [SEC Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/730464/000073046426000062/cvsa-ex99d1.htm) agree on $510m Term Loan B repricing to SOFR +200 bp, down 25 bp. Static annualized margin saving at unchanged principal = $1.275m before fees/amortization, not actual savings, Treasury effect or borrower discount. Issuer corroboration is not independent validation of balances. No security CUSIP or specific allocation to these receivables recovered.

## Reproduction

```js
const checks=[5284+27921===33205,5336+28710===34046,33205-9217===23988,34046-9851===24195,12771+20434===33205,11788+22258===34046,9851-979+165+180===9217,12771-11788===983,33205-34046===-841,85000-80000===5000,202600*10===2026000,510000*25/10000===1275,Math.round((12771/33205-11788/34046)*10000)===384];
if(!checks.every(Boolean))throw Error("reconciliation");
```

13 deterministic assertions passed. No source-private data or new code changes.

HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4 / GH83 Î_N: program and credential/CIP → applicable entitlement and exception → institution-set cap and dated notice → actual student disbursement and credit balance → HCM reimbursement and reconciliation → residual institutional credit agreement and accrual/payment → actual owner/servicer/security/guarantor/recourse → correction and beneficiary. Preserve lawful claims, operational payments, market claims, theta uncertainty, gamma allocation, rights-first Delta Bingo and Round 7 no backdating. No actual borrower harm, scienter, disclosure violation or loss causation inferred; favorable growth and normal seasoning remain contrary explanations. Next gate: ED provisional PPA/HCM tier and effective dates, original LOC and surety terms, per-program federal disbursements and institutional credit originations, actual repayment and refund performance; ED/FSA oversight distinct from Illinois/state credit oversight and SEC disclosure competence. No external action.

Coverage: inspected main, README, major-answers and corrections, evidence inventory, recent 12 commits and both spot files. Fresh targeted public judicial, agency, issuer, GAO/OIG, advocacy and six-state searches; no additional urgent operative disposition established; incomplete direct SG/circuit and state coverage. Missouri 4:24-cv-01316 docket reproduction stale Sept 28; Dec 16 order text remains unrecovered. OIG FY2026 report Dec 15 catalog found, body unavailable. FRED DGS10 Dec 16 4.90% released Dec 17 15:16 CST, H.15 agrees; Treasury direct page still loading shell; retained prior sourced Dec 17 CMT10 4.99% with original dates, not a live quote. NY Fed ACM page and workbook attempted separately; numerical release unrecovered. No spot change, no other monitoring changes.
