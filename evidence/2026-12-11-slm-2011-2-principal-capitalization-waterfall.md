# SLM 2011-2 — principal target and capitalization bridge
Reviewed 2026-12-11; comparative recovery of already reported performance, not a new distribution or default. Extends [NAVSL 2014-7 comparator](2026-12-10-navsl-2014-7-principal-shortfall-bridge.md) without pooling exposures or overwriting evidence.

Sources:
- [Form 10-D](https://www.sec.gov/Archives/edgar/data/1510873/000114036126047352/ef20086401_10d.htm), accession 0001140361-26-047352, CIK 1510873, signed December 8, 2026; Items 1, 2, 4 and 10. October 1–31 collection period; November 25 distribution. EDGAR index retrieval failed; exact filing/acceptance and first availability not independently recovered.
- [November distribution Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1510873/000114036126047352/ef20086401_ex99-1.htm), pp.2–5, 7–10, §§I–IV, VI–IX.
- [September distribution Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1510873/000114036126039073/ef20082748_ex99-1.htm), accession 0001140361-26-039073, August 1–31 collection, September 25 payment, §§IV, VI, VIII.A.
- [Final prospectus supplement](https://www.sec.gov/Archives/edgar/data/949114/000092963811000403/slm20112_424b.htm), accession 0000929638-11-000403, May 19, 2011, cover, S-42, S-64–66, definitions Principal Distribution Amount, Specified Overcollateralization Amount and Pool Balance; [May 23 FWP](https://www.sec.gov/Archives/edgar/data/1510873/000092963811000398/fwp.htm), ratings paragraph explicitly distinguishes timely interest and final-maturity principal from interim principal. Original A2 maturity October 25, 2034; B October 25, 2046. Current conformed executed instruments unrecovered.

## Reported vs reproduced amounts (USD)
| Distribution | Adjusted pool | Opening notes | OC target | Target principal | Reported principal paid | Inferred gap |
|---|---:|---:|---:|---:|---:|---:|
| Sep 25 | 105313037.05 | 73986141.76 | 32000000.00 | 673104.71 | 673104.71 | 0.00 |
| Nov 25 | 103881812.14 | 72572689.86 | 32000000.00 | 690877.72 | 578730.55 | 112147.17 |

November Exhibit IV explicitly reports $112,147.17 shortfall vs $45,185.25 preceding; both are successive stock gaps, not additive losses. November increase $66,961.92 equals adjusted pool contraction $645,692.47 less principal paid $578,730.55. November closing notes $71,993,959.31; collateral cushion $31,887,852.83, below target by the same amount. The original prospectus target is max(0, opening notes minus adjusted pool plus $32m), subject to maturity and note-balance limitations. Cash priorities reconcile independently to reported November distribution: $915,910.05 less primary servicing $21,888.72, administration $6,667.00, A interest $210,576.78 and B interest $98,047.00. Trustee fee and reserve reinstatement displayed dash, not newly observed zero. Reserve utilization and reinstatement explicitly 0.00 in VIII.B. A2 CUSIP 78446JAB2 receives principal; B 78446JAC0 remains $24m. Both interest paid equal due. Exhibit VI.H reports no insolvency/default; 10-D Item 4 reports none. The gap is a contractual target/performance measure, not established default, investor loss, or borrower liability.

## GH83 / Î_N / operational payments
October principal $103,619,491.47 to $102,949,209.26. Receipts $804,304.57 = borrower $451,862.48 + guarantor $253,683.78 + consolidation $98,812.06 - servicer reimbursement $53.75; other lines dash. Noncash principal activity printed ($134,022.36); inferred roll-forward sign is positive. Gross capitalization reported $142,202.06; difference from net noncash $8,179.70, versus reported nonreimbursable losses $8,187.08. No forced allocation of the $7.38 residual or assumption all losses are included in that net line. Separate expected-capitalization stock $932,602.88 vs prior $908,013.14; closing pool equals principal plus this stock. Section IX labels its $103,881,812.14 total principal balance, but equals pool rather than principal-only total; source labels preserved, classification bridge not inferred loan-level correction. Cash SAP and subsidy lines explicitly 0.00 while accrued amounts $103,513.13 and $16,514.91; no assumed late payment. Available funds reconcile from principal receipts, interest receipts $230,465.97, investment income $7,807.51, ED consolidation rebates $94,811.07 and floor rebate allocation $31,856.93. Floor rebate account rises from $77,325.42 to $109,182.35; allocation not actual remittance to ED.

Reproduce in integer cents (14 assertions executed):
```js
const checks=[
10361949147-80430457+13402236===10294920926,
10294920926+93260288===10388181214,
45186248+25368378+9881206-5375===80430457,
80430457+23046597+780751-9481107-3185693===91591005,
91591005-2188872-666700-21057678-9804700===57873055,
7257268986-10388181214+3200000000===69087772,
69087772-57873055===11214717,
4518525+10452750461-10388181214-57873055===11214717,
4857268986-57873055===4799395931,
3200000000-(10388181214-7199395931)===11214717,
7398614176-10531303705+3200000000===67310471,
309891963-309073255===818708,
7732542+3185693===10918235,
14220206-13402236===817970
]; if(!checks.every(Boolean)) throw Error("reconciliation");
```

HPK–GER / HM87/JM76 / rights-first Delta Bingo: consolidation FFEL pool, Navient Funding depositor and residual holder, Navient Solutions master servicer/administrator, Deutsche Bank National Trust Company indenture trustee and Deutsche Bank Trust Company Americas eligible lender trustee per Exhibit cover. Borrower notice/entitlement, actual capitalization authorization, guarantor claim, ED remittance/netting, trustee payment instruction and ultimate liability separate. No Rule 15Ga-1(a) activity reported for period; not proof of no servicing failures. Original prospectus corroborates target and priority; no independent bank ledger or individual account validation. No inference of fraud, material omission, standing, scienter, reliance, loss causation, or facility-wide pricing. Round 7 no backdating. Actual later recovery, claim authorizations, settlement bank records, conformed indenture, source-byte fingerprints unrecovered. SEC structured finance and Delaware trust administration distinct from ED/FSA FFEL oversight. No external contact.

Coverage: targeted Supreme Court order index, Havens, ED/FSA, SEC, GAO/DOJ, six-state combined institutional queries and advocacy-source searches. No additional urgent disposition verified; incomplete coverage. FSA ANN-26-27 announces Volume 8 availability Dec 10, last modified Dec 11; prior handbook text reconciliation retained, exact modification not recovered. FRED DGS10 4.92% observed Dec 9, updated Dec 10 15:16 CST, next release Dec 11; NY Fed ACM separate numerical vintage unrecovered. No spot changes. No verified auction result. Existing monitoring settings unchanged.
