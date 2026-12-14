# Navient Student Loan Trust 2015-1: capitalization, index basis and cash waterfall

Reviewed 2026-12-14. Historical recovery of already published reports, not a new distribution today. Scope: this commercial FFEL trust, not NAVRL/NAVSL private loans or the federal Direct Loan portfolio.

## Sources and dates

- S1: [Form 10-D, accession 0001140361-26-047346](https://www.sec.gov/Archives/edgar/data/1633023/000114036126047346/ef20086394_10d.htm), signed December 8, 2026, Item 1 reports November 25 distribution for October 1–31 collections; Item 2 identifies contingent litigation risk to repurchase capacity, unquantified; Item 4 reports no senior default. [Secondary reproduction](https://www.streetinsider.com/SEC%2BFilings/Form%2B10-D%2BNavient%2BStudent%2BLoan%2BFor%3A%2BOct%2B31/27450019.html?classic=1) corroborates the form text, not independent payment verification. EDGAR acceptance timestamp and first availability not recovered.
- S2: [S1 Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1633023/000114036126047346/ef20086394_ex99-1.htm), pp. 2–3, 5, 7–9, collection cutoff October 31 and distribution November 25.
- S3: [Preceding Exhibit 99.1, accession 0001140361-26-042328](https://www.sec.gov/Archives/edgar/data/1633023/000114036126042328/ef20084284_ex99-1.htm), same sections, collection cutoff September 30 and distribution October 26. Independent cross-document check: September closing principal, future-capitalization balance and total pool in S3 equal S2 opening values. Exact filing/first availability and original-byte fingerprints not recovered. Both exhibits are issuer representations, not independent audit evidence.

## Stock, flow and label reconciliation (USD, as printed)

| Item | September / October 26 distribution | October / November 25 distribution |
|---|---:|---:|
| Beginning principal | 246,988,370.12 | 244,248,811.88 |
| Ending principal | 244,248,811.88 | 243,429,115.59 |
| Interest to be capitalized (stock) | 2,852,305.47 | 2,979,170.92 |
| Pool | 247,101,117.35 | 246,408,286.51 |
| Tbill-indexed aggregate outstanding principal (printed label) | 34,193,322.66 | 34,292,434.25 |
| SOFR-indexed aggregate outstanding principal (printed label) | 212,907,794.69 | 212,115,852.26 |
| Notes outstanding after distribution | 243,394,600.59 | 242,712,162.21 |
| Principal receipts | 3,593,473.99 | 1,554,533.49 |
| Noncash principal activity, signed | -853,915.75 | -734,837.20 |
| Capitalized interest (flow) | 901,319.65 | 748,570.09 |
| Non-reimbursable losses | 46,330.93 | 13,723.39 |

Derived: the two index buckets sum to the pool, not the separately labeled principal, in both months. The difference is exactly the future-capitalization stock, suggesting a pool-balance reporting convention rather than necessarily incorrect allocation. Request field definitions; do not relabel the source silently or double count the interest stock. The principal roll-forward closes exactly using signed net noncash activity. The narrower bridge (capitalization minus non-reimbursable losses plus signed noncash activity) leaves $1,072.97 in September and $9.50 in October. These are unidentified components in an inferred bridge, not proved errors or additional losses.

Reported pool less notes: $3,706,516.76 and $3,696,124.30. Hypothetical principal-only difference: $854,211.29 and $716,953.38. Interest-to-be-capitalized stock is 77.0% and 80.6% of the reported pool-minus-notes difference. This is a sensitivity to the accounting definition, not a valuation, writeoff, regulatory capital requirement, or proposed change to the contract. Reserve account $992,722 is separate: S2 I.A footnote excludes specified reserve from adjusted pool after the 40% condition, and VI trigger rows D/E offset it. Do not count it twice. Even principal alone exceeds Class A outstanding $216,012,162.21; S2 VI shows no priority-switch trigger or indenture default. This is contrary evidence against a claim that removing the stock necessarily triggers Class A priority.

## October payment attribution and actual reported waterfall

S2 II: borrower principal 444,682.36; guarantor principal 830,703.45; consolidation principal 279,184.40; signed servicer principal reimbursement -36.72; seller, rejected claim and other principal entries are printed dashes (not measured numeric zero). Interest receipts: borrower 281,654.71; guarantor 53,791.82; consolidation 11,895.06; servicer reimbursement 2,317.19; other 12,634.84; SAP, subsidy, seller and rejected-claim interest each explicitly 0.00. S2 IV separately reports subsidy accrual 47,225.26 and SAP accrual 126,144.30, not receipts. Investment income 15,027.92, ED consolidation rebate remittance 90,113.78 and allocation to floor-income rebate account 103,117.19 reconcile to available funds 1,738,624.06. The floor-income balance rises from 250,425.72 to 353,542.91; allocation is not demonstrated remittance to ED.

S2 VI–VIII reports servicing fee 51,152.33, administration fee 6,667.00, A2 interest 831,087.00, B interest 122,427.29, A2 principal 682,438.38 and residual certificate distribution 44,852.06; remaining funds shown as dash, not literal zero. A2 CUSIP 63939FAB6, B 63939FAC4; SOFR spreads 60 and 150 bp respectively; November distribution rates 4.60235% and 5.50235%. Not DGS10, borrower burden or live quotes. A2 ending principal 216,012,162.21, B 26,700,000.00. S2 cover identifies Navient Funding as depositor and residual certificateholder; Navient Solutions as master servicer/administrator; Wells Fargo trustee roles as printed, S1 separately describes Computershare agency. No private party records. These are reported distributions, not independent bank settlement verification.

## Reproduction

Integer cents, source values above, dash excluded from sums without converting source cells to zero. Fifteen assertions executed and passed on review date:
```js
const rows=[
 {p0:24698837012,p1:24424881188,i:285230547,pool:24710111735,t:3419332266,s:21290779469,notes:24339460059,receipts:359347399,noncash:-85391575,cap:90131965,loss:4633093},
 {p0:24424881188,p1:24342911559,i:297917092,pool:24640828651,t:3429243425,s:21211585226,notes:24271216221,receipts:155453349,noncash:-73483720,cap:74857009,loss:1372339}
];
const eq=(a,b)=>{if(a!==b)throw Error(a+" != "+b)};
for(const r of rows){
 eq(r.p1+r.i,r.pool);eq(r.t+r.s,r.pool);
 eq(r.p0-r.receipts-r.noncash,r.p1);
 console.log(r.pool-r.notes,r.p1-r.notes,r.i/(r.pool-r.notes),r.cap-r.loss+r.noncash);
}
eq(44468236+83070345+27918440-3672,155453349);
eq(28165471+5379182+1189506+231719+1263484,36229362);
eq(155453349+36229362+1502792-9011378-10311719,173862406);
eq(173862406-5115233-666700-83108700-12242729-68243838-4485206,0);
eq(25042572+10311719,35354291);
eq(21669460059-68243838,21601216221);
eq(623073605-621701266,1372339);
eq(rows[0].cap-rows[0].loss+rows[0].noncash,107297);
eq(rows[1].cap-rows[1].loss+rows[1].noncash,950);
```

## Accountability gates

GH83 / Î_N: distinguish future capitalization stock, actual capitalized flow, accrued interest, signed adjustments and payer-specific collections. HPK–GER and HM87/JM76: allocation and observable reporting do not establish authority for an account transition. Round 7: preserve cutoff, distribution, report date and actual delivery; no backdating. Rights-first Delta Bingo: recover applicable borrower entitlement and dated capitalization notices, guarantor claim approvals and payment records, sale/servicing/indenture terms and recourse, adjustment codes, actual account posting and refund/remedy, before linking any borrower loss to these securities. No security purchase/sale, reliance, scienter, loss causation or breach established. A narrow numerical residual is not a fraud finding. SEC disclosure oversight and ED/FSA FFEL/guarantor oversight are distinct. Missing: conformed agreements, index bucket field definitions, noncash adjustment bridge, payment settlement and actual borrower capitalization authorization, guarantor identity and individual claim reconciliation (aggregate/public only), correction lineage if any. Do not treat absent inputs as zero.

Coverage: FRED and Board H.15 still show December 10 4.93%, released December 11; next release December 14 not recovered. NY Fed ACM source checked independently, number unrecovered; secondary estimate not substituted. Spot unchanged. No new urgent disposition established in limited searches; incomplete judicial/state/issuer coverage. No external action or task changes.
