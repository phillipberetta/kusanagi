# SLM 2013-1 — sponsor facility versus servicing-report observability

Historical recovery reviewed 2026-12-13; parent 2677f61ab3eba699b0f2bbe1144e63495f7de5b1. Extends [slow-payment revolver](2026-12-13-slm-2003-1-slow-payment-revolver.md) and [support overlap](2026-12-13-slm-optional-purchase-support-overlap.md). No prior value overwritten; no new draw or payment event.

## Sources and dated scope

- [November 6, 2015 omnibus amendment](https://www.sec.gov/Archives/edgar/data/949114/000092963815000845/a697422010-1_ex991.htm), accession 0000929638-15-000845, exhibit 99.1 §§3(c)–(d), 4(c)–(h), schedules I–III item 48. SLM 2013-1 included; facility receipts deposited in collection account enter available funds, repayment inserted before residual certificateholder distribution. Effective-date conditions and later conformed terms unrecovered. [Issuer amendment index](https://www.navient.com/investors/fixed-income-information/asset-backed-securities/executed-amendments/) independently lists the trust in November 6 RCA group, not the optional-purchase group. Same underlying contractual authority, not proof of draw.
- [March 25, 2016 distribution report](https://www.sec.gov/Archives/edgar/data/1565531/000119312516533320/d135558dex991.htm), accession 0001193125-16-533320, exhibit 99.1 pp. 1–3, 7: February 1–29 collection period.
- [September 26, 2016 distribution report](https://www.sec.gov/Archives/edgar/data/1565531/000119312516734914/d269024dex991.htm), accession 0001193125-16-734914, exhibit 99.1 pp. 1–3, 7–8: August 1–31 collection period. Separate vintage, same trust. Exact filing/acceptance and first availability dates and source bytes unrecovered. Figures below are issuer-reported receipts and allocations, not independently verified bank transfers.

## Reported amounts (USD)

| Item / locator | March 25 | September 26 |
|---|---:|---:|
| II.A borrower principal | 6,296,555.39 | 5,925,428.06 |
| II.B borrower interest | 1,780,784.76 | 1,550,901.83 |
| II.A total principal receipts | 12,892,733.63 | 13,916,352.39 |
| II.B total interest receipts | 3,223,427.67 | 2,911,166.35 |
| II.I other-account transfers | 8,966,268.81 | 8,010,223.11 |
| II.L floor-income rebate remitted | (9,225,701.54) | (8,108,574.92) |
| II.L floor-income rebate account allocation | (2,716,023.81) | (2,561,020.46) |
| II.M available funds | 13,174,331.64 | 14,205,223.22 |
| VI.K residual certificate distribution | 1,453,340.45 | 916,540.23 |
| VI trigger A loan principal | 787,136,097.18 | 719,029,900.08 |
| VI trigger B interest to be capitalized | 9,333,979.60 | 8,121,129.95 |
| VI trigger F total | 796,470,076.78 | 727,151,030.03 |
| VI trigger G Class A outstanding | 755,476,639.45 | 686,679,218.53 |

In both reports II.E/F (next/prior collection-period borrowing), II.J (other deposits), II.K (capitalized-interest-account release) and VI trigger C (capitalized-interest-account balance) display dashes, not literal numeric zeros. The reported specified reserve and actual reserve offset exactly in both trigger calculations. The arithmetic of the displayed populated terms reconciles without assigning numerical values to dashes; it does not establish what any unreported facility entry would be. II.A/B borrower-labeled principal and interest sum to $8,077,340.15 (50.1% of gross reported principal and interest receipts) and $7,476,329.89 (44.4%), respectively. Other receipts include guarantor and consolidation receipts, subsidy, special allowance and reimbursement; no borrower-level attribution or causal comparison.

The two post-amendment reports retain legacy-style lines for interperiod funds and residual distributions, without a separately labeled RCA receipt, balance or repayment line in the inspected sections. Section VI.J concerns post-auction noteholder amounts, not necessarily the sponsor facility. No conclusion that the facility was undrawn, repaid, concealed, or even used during these periods. No presumption that a separate line was required; no-draw and aggregation/report-template branches remain plausible. A fully reconciled available-funds total does not resolve provenance of all classified receipts. Residual distribution alone cannot establish repayment of a sponsor advance. Exact draw/repayment/balance, authorized recoverability decision and actual remittance remain null.

Trigger headroom (F minus G) is $40,993,437.33 and $40,471,811.50, respectively. Both reports mark no indenture default and no Class A override under their specified trigger. This is a historical trigger comparison, not a calculation of current excess collateral or borrower principal, and excludes any inference of valid capitalization of the interest-to-be-capitalized stock. The September report sections I.B/VII identify A2 78447MAB4, A3 78447MAC2 and B 78447MAD0; A2 $148,679,218.53 plus A3 $538,000,000 equals G. Class B $35m not included in G. No CUSIP-level facility exposure inferred.

## Reproduction (integer cents)

Arrays p and i follow the populated II.A/B rows in source order; literal 0.00 interest rows retained; dashes omitted from arithmetic only, not recoded as zero. Other array: II.C/D/I and two negative II.L rows. Reserve offsets cancel in F; C is a dash. Exact amounts as transcribed above or in original exhibits.

```js
const rows=[{p:[629655539,261731718,397485903,400203],pt:1289273363,i:[178078476,7941011,6812746,3801580,119039682,0,274793,0,6394479],it:322342767,other:[2724687,638001,896626881,-922570154,-271602381],af:1317433164,pool:78713609718,icap:933397960,f:79647007678,a:75547663945,residual:145334045},{p:[592542806,255924025,543160608,7800],pt:1391635239,i:[155090183,8705006,10392427,5444307,106000567,0,348806,0,5135339],it:291116635,other:[3097634,610041,801022311,-810857492,-256102046],af:1420522322,pool:71902990008,icap:812112995,f:72715103003,a:68667921853,residual:91654023}];
const sum=a=>a.reduce((s,n)=>s+n,0);
const checks=rows.flatMap((r,i)=>[sum(r.p)===r.pt,sum(r.i)===r.it,r.pt+r.it+sum(r.other)===r.af,r.pool+r.icap===r.f,r.f-r.a===[4099343733,4047181150][i],r.p[0]+r.i[0]===[807734015,747632989][i]]);
checks.push(14867921853+53800000000===rows[1].a);
if(!checks.every(Boolean))throw Error("fixture");
```

13 assertions executed and passed. No application code changed.

HM87 pp.312–313/JM76 Figs.2/4, HPK–GER and GH83/Î_N: distinguish loan-account capitalization, trust trigger adjustment, reported cash, discretionary funding and actual waterfall performance. Rights-first Delta Bingo and Round 7 no-backdating. Borrower entitlement and dated notices not recoverable from aggregates; trust-specific lender, servicer, trustees and residual certificateholder are identified, but individual claim, guarantee, actual recipient, liability and remedy remain unassigned. SEC disclosure review and relevant trust-contract review should obtain the actual advance register, classified collection-account ledger, waterfall instructions, rate certificates, amended reporting templates and dated corrections. No inference of misconduct, scienter, standing, reliance, loss causation or good faith.

Coverage: README, major-answers corrections, evidence tree, spot JSON/HTML, recent main commits and related evidence inspected. Targeted federal judicial, FSA, oversight, DOJ, issuer, advocacy and six-state institutional searches did not verify a new urgent event; direct docket and enforcement coverage incomplete. Havens reproduced docket still November 18. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) Dec 10 observation 4.93%, Dec 11 15:16 CST update, Dec 14 next release; [Board H.15](https://www.federalreserve.gov/releases/h15/) Dec 11 confirms. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately checked, workbook inaccessible; primary observation and release null. No spot revision or independent-task changes. No external enforcement action.
