# NAVSL 2021-C — AUP population, depositor and pool-factor denominator perimeters

Historical recovery 2026-12-19, not a new event. Parent 4c14f1504186bfd7e73330da93cb3ba5673853cb. Complements [NAVSL 2026-A capitalized interest](2026-12-07-navsl-capitalized-interest-bridge.md); different trust, different vintages, not paired loan-level observations. No private records or sample keys reproduced.

## Source chronology and roles

- [ABS-15G index](https://www.sec.gov/Archives/edgar/data/1179550/000092963821000675/0000929638-21-000675-index.htm), accession 0000929638-21-000675: filed 2021-05-10, accepted 15:51:26 as displayed (timezone not shown), exact first public availability unknown. [Item 2.01](https://www.sec.gov/Archives/edgar/data/1179550/000092963821000675/abs15g.htm) identifies issuing entity CIK 1858868, depositor CIK 1179550, report dated May 7. Index labels Navient Credit Funding, LLC depositor and filer.
- [KPMG Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1179550/000092963821000675/exhibit99-1.htm), pp.1–5, A-1–A-2, B-1–B-3: 2021-04-11 cutoff, April 15 tape delivery, May 7 report. 15,582 intended loans, 359 selected (2.30% of population); 95% confidence and 3% expected error, 5% attribute upper limit. Sample list spans 190+169 entries. Report states no conclusions from procedures; it disclaims examination/review and legal or underwriting assurance. No separately enumerated exceptions or tolerance schedule in recovered exhibit; do not infer zero actual defects or import later-vintage tolerances.
- [June 2022 servicing report](https://images.navient.com/Investors/debtasset/Navient-Loan-Trusts/21-25/2021-C/21CQT0622.pdf), pp.1–3,5, distribution 2022-07-15; [May 2023 report](https://images.navient.com/Investors/debtasset/Navient-Loan-Trusts/21-25/2021-C/21CQT0523.pdf), same pages, distribution 2023-06-15. Both visually checked. Both name Navient Funding, LLC as depositor, Navient Solutions as servicer/administrator, Bank of New York as indenture trustee, BNY Mellon Trust Company NA as trustee, Navient Credit Funding as excess distribution certificateholder. Role-label difference from SEC index is not resolved by assuming either controls; actual agreements and any intermediate trust/transfer required. Both report 15,510 loans, 15,474 borrowers and $1,093,773,574.43 pool balance as of 2021-05-27, versus 15,582 intended loans at earlier cutoff: net 72 fewer (0.462% relative to earlier count). Not an identified exclusion set, failed loan count or evidence that sample loans were removed. Initial WAC printed 0.00%; actual initial WAC unknown, not inferred from later values. Initial pool factor blank.
- Class A 63942JAA5 and B 63942JAB3 on both reports p.2. [Independent fund N-PORT](https://www.sec.gov/Archives/edgar/data/12601/000175272425034863/primary_doc.xml), accession 0001752724-25-034863, indexed position matches trust name and A CUSIP, ISIN US63942JAA51, 1.06% fixed and maturity 2069-10-15; direct XML retrieval unsuccessful, do not infer actual ownership now or current price. [Independent fund N-CSRS](https://www.sec.gov/Archives/edgar/data/723620/000089843223000424/ncsrs-nbif.htm), accession 0000898432-23-000424, portfolio schedule, class A 1.06%, 2069-10-15 corroborates class terms. Exact settlement, publication dates for servicing reports and source-byte hashes unrecovered.

## Pool-factor inverse check (USD, original displayed amounts)

| Measurement | Principal | Factor |
|---|---:|---:|
| 2022-05-31 | 827460939.60 | .742102021 |
| 2022-06-30 | 814832578.39 | .730776371 |
| 2023-04-30 | 715551385.55 | .641736792 |
| 2023-05-31 | 706225238.55 | .633372708 |

Assuming a fixed principal denominator and nearest rounding to nine decimals, the four intervals intersect at approximately $1,115,023,159.46–$1,115,023,159.54 (inferred; cents not verified). This is about $21.25m above the printed May 27, 2021 principal. If the latter were the denominator, June 2022 factor would be 0.744973729, not 0.730776371. A common alternative denominator is mathematically consistent across two reporting vintages; not a correction to principal, proof of misstatement, loss, additional exposure or a claim about contractual definition. Possible earlier cutoff, prefunding or different denominator conventions require executed documents. Original factor retained. No retroactive reconstruction of strike or spot.

## Performance controls (reported, not proof of settlement)

June 2022: $827,460,939.60 less $12,449,588.53 principal receipts and $178,772.68 net noncash decrease equals $814,832,578.39. Available funds $15,075,809.51 reconcile separately from cash principal, $2,583,654.70 interest, $30,500 recoveries and $12,066.28 investment income. May 2023: $715,551,385.55 less $9,294,611.82 principal receipts and $31,535.18 net noncash decrease equals $706,225,238.55; available funds $11,606,744.92 includes $2,246,333.86 interest, $8,353.47 recoveries, $57,445.77 investment income. Other deposits printed dash, retained as such; no imputation. Both actual OC amounts reconcile exactly to principal less A/B notes and rounded 4% of pool (June 2022 $32,593,303.14; May 2023 $28,249,009.54); reserves separate. June 2022 gross losses $179,548.57 exceed net noncash decrease by $775.89; net losses $149,048.57 after recoveries. Page 5 reports zero period capitalized interest for both months, not a lifetime assertion or explanation of the residual. No inference of unauthorized capitalization.

Exhibit B B-1–B-2 prioritizes CSS/CIS, BS, NM CC and recomputation including fees, capitalized interest, disbursements, adjustments/returns, retro-processing, post-cutoff principal and amortized history; source order is not an entitlement test. B-1 payment-frequency OR predicates may overlap for discordant flags; do not choose precedence without instructions. B-2–B-3 school matching includes Parent PLUS/null handling and alternative accreditation/internal records; no proof of Title IV participation or current professional classification. Actual branch usage and delivered underlying records unknown.

## Deterministic reproduction

Amounts in integer cents; factors in billionths. Floating interval is conditional, not exact recovered contractual denominator. Run in JS function body:

```js
const r=[[82746093960,742102021],[81483257839,730776371],[71555138555,641736792],[70622523855,633372708]];
const low=Math.max(...r.map(([p,f])=>p/100/( (f+0.5)/1e9 )));
const high=Math.min(...r.map(([p,f])=>p/100/( (f-0.5)/1e9 )));
const checks=[15582-15510===72,190+169===359,
82746093960-1244958853-17877268===81483257839,
1244958853+258365470+3050000+1206628===1507580951,
81483257839-70583927525-7640000000===3259330314,
Math.round(81483257839*.04)===3259330314,
17954857-17877268===77589,17954857-3050000===14904857,
71555138555-929461182-3153518===70622523855,
929461182+224633386+835347+5744577===1160674492,
70622523855-60157622901-7640000000===2824900954,
Math.round(70622523855*.04)===2824900954,
low<=high && low>1093773574.43,
Math.round((low-1093773574.43)/1000)===21250];
if(!checks.every(Boolean))throw Error("fixture");
return {checks:checks.length,low,high};
```

14 assertions passed on recovery. No application code or spot changes. HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4: retain lawful obligations, market claims and operational receipts separately. GH83/Î_N: zero reported period capitalization does not establish legal entitlement or lifetime zero. Rights-first Delta Bingo and Round 7 no-backdating. Next evidence: original cutoff-to-closing reconciliation, exact factor definition and denominator vintage, final collateral eligibility, executed sale/servicing/recourse agreements, correction dissemination, trustee settlement. SEC structured-finance disclosure oversight distinct from state contract/consumer authority. No standing, scienter, reliance, loss causation or liability finding. No external action.

Coverage: README, major-answers and correction ledger, spot files, evidence directory and recent commits inspected. Targeted public searches for courts, ED/FSA, DOJ, OIG/GAO, SEC, borrower organizations and six states did not establish an additional urgent change; direct full dockets, professional-degree replies and state coverage remain incomplete. FRED Dec 17 4.99%, Dec 18 release, Board H.15 agrees; no newer observation recovered. NY Fed ACM landing page inspected separately; daily workbook inaccessible, numerical input and vintage unknown. No spot update or changes to independent tasks.
