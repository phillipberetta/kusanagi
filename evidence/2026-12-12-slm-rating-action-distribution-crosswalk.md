# SLM 2012-1, 2012-2 and 2014-1 — distribution crosswalk following rating action

Review 2026-12-12. Extends [prior rating-action/consent record](2026-12-12-slm-maturity-consent-and-rating-action.md); no new rating event. Historical recovery of October 1–31 collection-period and November 25, 2026 distribution records. Exact EDGAR acceptance and first availability not recovered. The 2012-1 and 2012-2 10-D signatures are December 8; 2014-1 cover form unavailable. Do not use measurement date as publication date.

## Sources and reconciliation

* [SLM 2012-1 accession 0001140361-26-047354 Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1536720/000114036126047354/ef20086404_ex99-1.htm), pp. 2, 7–9, sections I.B, VI–VIII; [10-D](https://www.sec.gov/Archives/edgar/data/1536720/000114036126047354/ef20086404_10d.htm), Items 1, 4, signature.
* [SLM 2012-2 accession 0001140361-26-047355 Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1540960/000114036126047355/ef20086405_ex99-1.htm), same sections; [10-D](https://www.sec.gov/Archives/edgar/data/1540960/000114036126047355/ef20086405_10d.htm).
* [SLM 2014-1 accession 0001140361-26-047366 Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1594688/000114036126047366/ef20086422_ex99-1.htm), same sections. Not the separate NAVSL 2014-1 trust.
* [Fitch, December 11, 17:22 ET](https://www.fitchratings.com/research/structured-finance/fitch-takes-various-rating-actions-on-36-slm-ffelp-slabs-11-12-2026), Transaction Summary. Independent rating report's three rounded senior balances each reconcile to issuer distribution data. Not independent verification of cash movement.

| Trust | Senior CUSIP | Senior ending USD | B CUSIP | B ending USD | Principal target USD | Paid USD | Target less paid (derived) USD |
|---|---|---:|---|---:|---:|---:|---:|
| 2012-1 | 78446WAC1 | 87620687.31 | 78446WAD9 | 23140000.00 | 368594.93 | 281459.51 | 87135.42 |
| 2012-2 | 78446YAA1 | 107164707.24 | 78446YAB9 | 25000000.00 | 463535.53 | 346140.85 | 117394.68 |
| 2014-1 | 78448EAC9 | 139934694.44 | 78448EAD7 | 27300000.00 | 641291.68 | 641291.68 | 0.00 |

Senior total 334720088.99 USD, 0.99 above sum of Fitch whole-dollar figures. B total 75440000.00; total six note balances 410160088.99 (not additive to the underlying loans, not fair value/loss). Prior record's independently unreconciled senior balances now reconcile at the November 25 vintage; Fitch's exact underlying data acquisition date remains unknown. Other three downgraded securities outside this calculation.

Principal targets reconstructed from pre-distribution note balance minus adjusted pool plus specified overcollateralization: 2012-1 111042146.82 - 112673551.89 + 2000000.00; 2012-2 132510848.09 - 134047312.56 + 2000000.00; 2014-1 167875986.12 - 168923933.78 + 1689239.34. Target gap 204530.10 combined across two distinct trusts; not overdue legal principal, payment default, loss, or estimate of maturity shortfall. B interest was paid in full per each VII; each VI reports no insolvency/default and no senior-only priority activation. 2014-1 reports residual-certificate payment 234303.44 after full principal target; cannot transfer this across trusts or infer improper diversion solely from later downgrade. All three reserves at reported required balances, not generally available to accelerate principal. Raw dash placeholders for some cash lines preserved as dashes, not imputed measurements. Derived zero target gap is not a missing value.

2012-2 [prior distribution October 26, accession 0001140361-26-042337 Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1540960/000114036126042337/ef20084293_ex99-1.htm), VIII.A, shows target 1271618.04 and paid 1260927.65, gap 10690.39. Different distribution period; do not add successive target gaps as cumulative unpaid contractual liabilities.

## Performance/rights boundary

Issuer reports Navient Funding depositor and residual certificateholder, Navient Solutions master servicer/administrator, Deutsche Bank National Trust Company indenture trustee and Deutsche Bank Trust Company Americas eligible lender trustee. Fitch notes MOHELA servicing transition; executed transfer/servicing agreement, specific guarantor claims and bank settlement records not recovered. Separate GH83/Î_N accrued interest to be capitalized (2012-1 1810073.68; 2012-2 2032685.39; 2014-1 2431732.07 at October 31) from actual capitalization, cash receipts and note payments. No inference of lawful borrower-level capitalization or individual obligation from pool amount. HPK–GER/HM87/JM76: distinguish actual reported allocation, modeled stress, beneficiary and authorization; Round 7 no backdating, do not substitute current denominator for 2016 consent denominator. Delta Bingo preserves borrower rights independent of note maturity and ratings. Next gate: executed indenture lineage, actual trustee settlement, noteholder consent register, monthly forecast assumptions, and loan-specific guarantee claims/recourse. SEC disclosure review and Delaware indenture enforcement distinct. No finding of fraud, material misstatement, default or investor loss.

## Reproduction (integer cents, JS)

```js
const a=(x)=>{if(!x)throw Error("assertion");};
const rows=[
[8762068731,2314000000,8790214682,11104214682,11267355189,200000000,36859493,28145951,0,87620687],
[10716470724,2500000000,10751084809,13251084809,13404731256,200000000,46353553,34614085,0,107164707],
[13993469444,2730000000,14057598612,16787598612,16892393378,168923934,64129168,64129168,23430344,139934694]
];
// residual=derived available balance after target, not a raw transcription of dashes.
for(const [end,b,start,notes,pool,oc,target,paid,residual,fitch] of rows){
 a(start+b===notes); a(notes-pool+oc===target);
 a(start-paid===end); a(Math.round(end/100)===fitch);
}
const sum=j=>rows.reduce((s,r)=>s+r[j],0);
a(sum(0)===33472008899); a(sum(1)===7544000000);
a(sum(0)+sum(1)===41016008899); a(sum(6)-sum(7)===20453010);
a(127161804-126092765===1069039);
a(158061383-3402334-666700-53914991-12517846-64129168===23430344);
```

18 assertions executed successfully on transcribed data. Original source bytes and independent actual settlement not verified. No changes to spot or existing records.
