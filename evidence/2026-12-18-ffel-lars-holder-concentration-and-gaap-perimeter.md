# FFEL — LaRS holder concentration and issuer accounting perimeter

Reviewed 2026-12-18; historical recovery, not a new sale, balance observation or collection event. Base c4c0bf1e9e407920c9839c086398de60a56a970f. Extends [GAFR reconciliation](2026-12-07-ecmc-gafr-compensation-reconciliation.md) and [state-guarantor trigger reconciliation](2026-12-13-ffel-trigger-rate-vintage-reconciliation.md). No prior claim overwritten.

## Sources and dates

- [FSA 2024 Top 50 holder report](https://fsapartners.ed.gov/sites/default/files/2025-08/2024Top50CurrentHoldersofFFELP.pdf), pp.1–2, ED Form 799/LaRS as of 2024-09-30; [FSA publications index](https://fsapartners.ed.gov/knowledge-center/topics/financial-partners/publications) dates release heading 2025-08-05. Text recovered; both page-image requests failed.
- [FSA 2025 Top 50 holder report](https://fsapartners.ed.gov/sites/default/files/2026-08/2025Top50CurrentHoldersofFFELP.pdf), pp.1–2, ED Form 799/LaRS as of 2025-09-30, index heading 2026-08-05. Both page images checked against transcribed values. Both reports exclude nondefaulted FFEL loans held by ED. The report total is explicitly labeled Total FFELP Portfolio but bounded by the footnote; it is not the entire federal portfolio. Exact first availability and source-byte fingerprints unknown.
- [Navient 2025 Q3 10-Q](https://www.sec.gov/Archives/edgar/data/1593538/000119312525256361/navi-20250930.htm), accession 0001193125-25-256361, filed 2025-10-29 (issuer filing header corroborates), MD&A FFELP Loan Portfolio Performance and loan-type table: gross 2024-09-30 $31,702m, 2025-09-30 $29,138m; net 2025-09-30 $28,952m. [Navient Holdings 2026 Q3 10-Q](https://www.sec.gov/Archives/edgar/data/2152623/000119312526447663/navi-20260930.htm), accession 0001193125-26-447663, filed 2026-11-04, MD&A Summary of Our Education Loan Portfolio corroborates 2025 gross/net and $186m allowance. Later report is retrospective, not contemporaneous public knowledge.
- [SLM 2024 10-K](https://www.sec.gov/Archives/edgar/data/1032033/000162828025006776/slm-20241231.htm), accession 0001628280-25-006776, filed 2025-02-20, Item 7 and Note 5: remaining FFELP portfolio transferred to held-for-sale in Q3 2024, sold to unrelated third party in Q4, with $8m fair-value write-down; sale accounting on settlement. [SLM 2025 10-K](https://www.sec.gov/Archives/edgar/data/1032033/000103203326000011/slm-20251231.htm), accession 0001032033-26-000011, Item 7/Note 5 corroborates exit. This is a supported ownership-change explanation for absence from later top 50, not a recovered buyer or evidence of borrower repayment.
- [ED-2022-SCC-0121-0003 attachment 1](https://downloads.regulations.gov/ED-2022-SCC-0121-0003/attachment_1.pdf#page=16), LaRS 799 Part IV p.16, lines 1–9, indexed text only (direct PDF and image inaccessible): guaranteed principal includes capitalized interest and distinct increases, purchases, cures, sales, claim payments, loss of guarantee and borrower principal reductions. New disbursement field must be blank. This historical instruction does not prove the exact aggregation procedure or version used for the two reports. Exact operative reporting schema and submitted/corrected LID schedules remain unrecovered.

## Original report values and inferred reconciliation (USD)

| Metric | 2024-09-30 | 2025-09-30 |
|---|---:|---:|
| Published bounded portfolio total | 62,445,855,143 | 56,352,460,535 |
| Sum of 50 displayed ranks (computed) | 62,331,020,879 | 56,289,371,921 |
| Difference (outside displayed 50 if denominator comparable) | 114,834,264 | 63,088,614 |
| Published top 10 share | 89.33% | 90.85% |
| Published top 25 share | 97.79% | 98.11% |
| Published top 50 share | 99.82% | 99.89% |
| Navient Credit Finance Corp [10] | 34,459,312,920 | 31,616,106,934 |
| Nelnet [12] / [11] | 9,390,737,072 | 8,316,128,179 |
| ECMC Group | 4,929,989,311 | 4,633,906,467 |
| Iowa Student Loan Liquity Corp/ISLLC (as printed) | 584,263,453 | 523,594,928 |
| Missouri Higher Education Loan Authority [2] | 523,039,913 | 386,227,888 |
| South Carolina Student Loan Corporation [9] | 353,855,693 | 318,074,035 |
| Sallie Mae Bank | 472,784,307 | null (not displayed) |

All six published shares reproduce to two decimal places. Bounded total decreased $6,093,394,608 (about 9.76%); top-10 share rose 152 bp. Not a $6.09bn cancellation, collection, loss, or capital flow. The two positive residuals are consistent with the published top-50 coverage, not unexplained missing money. Do not infer Kansas, Nebraska or Arkansas balances from absence of a named top-50 row. Iowa/Missouri/South Carolina labels are lender groups, not state resident cohorts, guarantor reserves, statutory standing or borrower rights.

Navient's LaRS-reported amount exceeds consolidated gross FFELP loans by approximately $2.757bn (2024) and $2.478bn (2025), and exceeds 2025 net loans by about $2.664bn. The gross-to-net allowance does not bridge the reporting perimeters. SEC values displayed in millions; differences use nominal unit conversions, not dollar-precise accounting findings. Possible LID grouping, trustee/ownership perimeter, GAAP carrying-value adjustments, timing of submissions and corrections, and other classification differences require actual schedules. This is an unbridged comparison, not an assertion that either report is incorrect or that anyone misrepresented a security. Reported bracket counts are retained as printed; no definition independently established here. No double-counting across source measures. Sallie Mae absence is null in the ranking; SEC independently reports exit, not zero outstanding borrower debt.

## Reproduction

```js
const a=[34459312920,9390737072,4929989311,1361563260,1322367513,1282371357,889369173,739067145,719255046,689079397,652386394,584263453,525410157,523039913,472784307,442629742,365599610,353855693,291753407,254780329,205088210,179213173,166395736,142980764,125361933,113051924,112509966,108638549,105904969,93799161,91489152,77761655,76972386,57976082,50091890,49626406,49078857,35075573,32914050,30460311,27168602,25351513,22506987,19857401,17626145,14070858,13593339,12684395,12401055,11754638];
const b=[31616106934,8316128179,4633906467,1554840594,1229136123,952431830,909728778,766711469,641261502,573807995,523594928,438921883,407135320,386227888,379502981,334927122,318074035,264667722,223279758,173490025,158670248,143602770,130605386,111904130,99557640,97631290,91945812,89714227,85621848,80223904,69813256,68492018,48805893,44192736,43638125,43044965,34304594,30648804,28978960,24655979,19780292,17121759,15202920,12501836,11214564,10616178,10587604,8263605,7645799,6503246];
const sum=(x,n)=>x.slice(0,n).reduce((s,v)=>s+v,0);
const pct=(x,n,t)=>(100*sum(x,n)/t).toFixed(2);
const t24=62445855143,t25=56352460535;
const checks=[a.length===50,b.length===50,t24-sum(a,50)===114834264,t25-sum(b,50)===63088614,...[10,25,50].map((n,i)=>pct(a,n,t24)===["89.33","97.79","99.82"][i]),...[10,25,50].map((n,i)=>pct(b,n,t25)===["90.85","98.11","99.89"][i]),t25-t24===-6093394608,b[0]-29138000000===2478106934,a[0]-31702000000===2757312920,b[0]-28952000000===2664106934,b[13]-a[13]===-136812025,b[10]-a[11]===-60668525,b[16]-a[17]===-35781658];
if(!checks.every(Boolean))throw Error("reconciliation");
```

17 assertions executed and passed. Arrays are rank-order USD transcriptions (2024 PDF extracted text only; 2025 images checked). No imputed missing rank, no code changes.

HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4 / GH83 Î_N / rights-first Delta Bingo / Round 7: keep borrower lawful principal, capitalized interest authority, uncapitalized interest, accounting value, guaranty/reinsurance, beneficial ownership, market and actual cash distinct. No backdating or inferred entitlement extinguishment. FSA's LaRS collection report and SEC consolidated disclosure are different reporting systems. Next gate: exact LID aggregation and certification, signed Form 799 original and amendments, ownership/assignment and servicing agreements, lawful capitalization/claim and actual payment ledgers, security/CUSIP mapping and contemporaneous representations. FSA/FMS and OIG have reporting oversight competence; SEC review concerns the separate issuer disclosure perimeter. No loss, reliance, scienter, fraud, actionable discrepancy, or legal standing conclusion. No external action.

Coverage: README, major-answers including correction ledger, both spot files, evidence directory and relevant prior records, recent commits inspected. Fresh targeted searches for Supreme Court, Havens, Missouri §1082, professional-degree cases, DOJ, FSA, SEC, GAO/OIG, borrower organizations and individual six-state public sources produced no additional verified urgent disposition; direct docket and state coverage incomplete. [NASFAA litigation](https://www.nasfaa.org/litigation) and [Oregon DOJ calendar](https://www.doj.state.or.us/oregon-department-of-justice/federal-oversight/federal-litigation-tracker/professional-degree-student-loan-access-maryland-v-u-s-dept-of-education-d-md/) reconfirm Dec 18 briefing/hearing, no new order recovered. [FRED](https://fred.stlouisfed.org/series/DGS10/115/Max) and [Board H.15](https://www.federalreserve.gov/releases/h15/) confirm Dec 16 4.90%, Dec 17 release at FRED 15:16 CST, next release Dec 18; unchanged, not intraday. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) checked separately; [daily workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) inaccessible; primary value/date null, no secondary substitution. No spot changes or independent-task changes.