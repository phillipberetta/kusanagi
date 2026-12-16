# SLM 2012-2 — guarantor receipts, restricted rebates and capitalization bridge

Reviewed 2026-12-16. Historical reconciliation, not a new rating action or default. Extends [distribution crosswalk](2026-12-12-slm-rating-action-distribution-crosswalk.md) and [maturity/consent record](2026-12-12-slm-maturity-consent-and-rating-action.md); no prior values replaced.

## Sources and dates

- [October 26 distribution, Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1540960/000114036126042337/ef20084293_ex99-1.htm), accession 0001140361-26-042337, collection period September 1–30, 2026, pp. 3–8.
- [November 25 distribution, Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1540960/000114036126047355/ef20086405_ex99-1.htm), accession 0001140361-26-047355, collection period October 1–31, 2026, pp. 3–8. [10-D](https://www.sec.gov/Archives/edgar/data/1540960/000114036126047355/ef20086405_10d.htm), signed December 8, Item 1 and Item 4 (None). Exact filing acceptance and first public availability not recovered. Distribution, collection, signature and retrieval dates are distinct.
- [Original prospectus supplement](https://www.sec.gov/Archives/edgar/data/949114/000092963812000193/slm2012-2_424b5.htm), accession 0000929638-12-000193, glossary S-68, S-72–73, available funds, reserve and principal distribution provisions. Contractual comparator, not a substitute for all subsequent amendments. Reserve greater of 0.25% of pool or $821,986, with limitations on use; principal target uses adjusted pool and specified overcollateralization. A monthly target gap does not by itself establish payment default. Prior Fitch crosswalk independently corroborates security identities and December 11 rating action, not cash settlement.

## Reported cash and stock amounts (USD)

| Field | September collection | October collection |
|---|---:|---:|
| Beginning loan principal | 133722360.12 | 132475146.92 |
| Borrower principal receipts | 215521.48 | 221524.06 |
| Guarantor principal receipts | 945029.59 | 379686.86 |
| Consolidation principal receipts | 546071.03 | 227691.27 |
| Total principal receipts | 1706622.10 | 828902.19 |
| Interest receipts | 227216.44 | 172611.67 |
| Investment income | 8529.23 | 8639.24 |
| Rebate account allocation (deduction) | 103747.15 | 86715.10 |
| Available funds | 1838620.62 | 923438.00 |
| Servicing fee | 46728.93 | 46161.49 |
| Administration fee | 6667.00 | 6667.00 |
| Class A interest paid | 421937.41 | 421294.70 |
| Class B interest paid | 102359.63 | 103173.96 |
| Class A principal paid | 1260927.65 | 346140.85 |
| Signed net noncash principal activity | -459408.90 | -368382.44 |
| Ending loan principal | 132475146.92 | 132014627.17 |
| Gross capitalized interest | 483191.60 | 376434.46 |
| Nonreimbursable losses | 23878.28 | 7947.66 |
| Interest awaiting capitalization | 2025010.78 | 2032685.39 |
| Beginning rebate account | 109936.52 | 213683.67 |
| Ending rebate account | 213683.67 | 300398.77 |
| Reserve (ending) | 821986.00 | 821986.00 |
| Actual floor income rebate remittance display | blank | dash |

Locators: exhibit p.3 receipts, stock and rebate allocation; p.5 noncash and accrued interest; pp.7–8 distribution and account balances. Preserve source signs and missing displays. Both periods show 0.00 cash SAP and interest subsidy, distinct from accrued SAP (22813.01 / 25837.25) and accrued interest subsidy (28470.98 / 29148.60); accrual is not established unpaid enforceable receivable. Actual rebate remittance timing unknown.

## Inferences and limits

Principal receipts fell $877,719.91 despite borrower principal receipts increasing $6,002.58. Guarantor receipts fell $565,342.73 and consolidation receipts fell $318,379.76. Available funds fell $915,182.62 after interest, investment income and rebate allocation. These are observed report-to-report differences, not necessarily persistent trends, guarantee failures or effects of an IDR transition. Principal target gaps were already recorded; do not sum those gaps across periods or add them to receipt changes as loss.

Restricted rebate account increased by exactly the reported allocation in each period. This is not verified onward remittance to ED, and restricted money is not freely available to accelerate note payments. The prospectus excludes applicable rebate amounts from available funds; reserve uses and future rebate obligations must be tested separately. Interest awaiting capitalization is a stock, not a receipt. Gross capitalization less magnitude of net noncash activity is $23,782.70 and $8,052.02. Subtracting reported nonreimbursable losses leaves diagnostic residuals -$95.58 and +$104.36; do not assume losses are included in net noncash principal without a component journal. October cumulative nonreimbursable losses rose from $5,052,621.56 to $5,060,569.22, consistent with the reported monthly loss. No inferred correction to the exhibits.

Securities: A 78446YAA1, B 78446YAB9; issuer SLM Student Loan Trust 2012-2. Reported roles: Navient Funding depositor and residual holder, Navient Solutions master servicer/administrator, Deutsche Bank National Trust Company indenture trustee, Deutsche Bank Trust Company Americas eligible lender trustee. Specific operational servicer, guarantor authorization, claim-level remittances, eligible loan owner, collection timing, actual settlement and ultimate incidence remain unverified. Contractual waterfall corroborates allocation structure, not actual payment. Obtain guarantor claim/approval/settlement rollforward, consolidation payoff records, capitalization authorization and component journal, rebate remittance ledger, trustee cash statements and executed amendment chain before further inference.

HPK–GER, HM87 pp.312–313/JM76 Figs.2/4: distinguish incentive and cash incidence from legally operative entitlement; GH83/Î_N: do not treat capitalization or pending interest as cash. Rights-first Delta Bingo and Round 7: no backdating, no borrower-rights impairment inferred from rating or monthly principal target. Separate θ uncertainty, γ allocation and legal authorization; no finding of fraud, default, unlawful capitalization, borrower injury or loss causation. No aggregate federal portfolio or blanket capital-weight inference.

## Reproduction (integer cents, JavaScript)

```js
const rows=[
[13372236012,13247514692,21552148,94502959,54607103,170662210,22721644,852923,10374715,183862062,-45940890,48319160,2387828,10993652,21368367,4672893,666700,42193741,10235963,126092765],
[13247514692,13201462717,22152406,37968686,22769127,82890219,17261167,863924,8671510,92343800,-36838244,37643446,794766,21368367,30039877,4616149,666700,42129470,10317396,34614085]];
const checks=[];
for(const [start,end,b,g,c,p,i,inv,reb,avail,noncash,cap,loss,rb0,rb1,fee,admin,ai,bi,paid] of rows){
  checks.push(b+g+c===p,start-p-noncash===end,p+i+inv-reb===avail,rb0+reb===rb1,avail-fee-admin-ai-bi===paid);
}
const [s,o]=rows;
checks.push(o[2]-s[2]===600258,o[3]-s[3]===-56534273,o[4]-s[4]===-31837976,o[5]-s[5]===-87771991,o[9]-s[9]===-91518262,s[11]+s[10]-s[12]===-9558,o[11]+o[10]-o[12]===10436,506056922-505262156===794766);
if(!checks.every(Boolean))throw Error("reconciliation failed");
console.log(checks.length+" checks passed");
```

18/18 assertions passed on source-transcribed values. Independent underlying cash audit not available. Historical evidence only; no spot change.
