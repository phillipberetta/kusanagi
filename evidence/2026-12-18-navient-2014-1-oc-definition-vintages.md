# NAVSL 2014-1 — overcollateralization definition vintages

Reviewed 2026-12-18; historical source recovery, not a new payment, rating or amendment. Parent cf4119102c6d6627add541a477e10e7eecc49bb5. Extends [rating identity](2026-12-18-navient-repurchase-and-rating-identity.md) and [2015-2 waterfall](2026-12-18-navient-2015-2-available-funds-oc-reconciliation.md). NAVIENT Student Loan Trust 2014-1 CIK 1607401, distinct from [SLM 2014-1 CIK 1594688](https://www.sec.gov/Archives/edgar/data/1594688/000114036126042347/ef20084308_ex99-1.htm).

## Source conflict

- [Final supplement dated May 20, 2014, accession 0000929638-14-000488](https://www.sec.gov/Archives/edgar/data/1607401/000092963814000488/a60675_424b5.htm), cover, glossary S-69: specified OC greater of 1.25% of adjusted pool or $2.5m. [Preliminary prospectus 0000929638-14-000470](https://www.sec.gov/Archives/edgar/data/1607401/000092963814000470/a60426_424b2.htm) glossary agrees. May 14 is base prospectus date.
- [Closing 8-K 0000929638-14-000507](https://www.sec.gov/Archives/edgar/data/1607401/000092963814000507/a60850_form8k.htm), Item 1.01, [May 29 executed indenture Ex4.6](https://www.sec.gov/Archives/edgar/data/1607401/000092963814000507/a60850_exhibit4-6.htm), Appendix A-23, A-27: principal formula max(0, opening notes minus adjusted pool plus specified OC), subject to maturity and note-balance limits. Filed indenture specifies greater of 1.00% or $1.25m. [Administration Ex99.6](https://www.sec.gov/Archives/edgar/data/1607401/000092963814000507/a60850_exhibit99-6.htm), §§2.7–2.9, available funds and priorities. Later conformed definition, approvals, corrections, source bytes and exact first availability unresolved. Amendment, filing error or template discrepancy possible; do not determine currently operative terms.

[Sep25 distribution Ex99.1 accession 0001140361-26-039059](https://www.sec.gov/Archives/edgar/data/1607401/000114036126039059/ef20082726_ex99-1.htm), I, VI–VIII, Aug31 measurement, [EDGAR index](https://www.sec.gov/Archives/edgar/data/1607401/000114036126039059/0001140361-26-039059-index.htm) filed Oct8 09:57:59 as displayed. [Oct26 distribution Ex99.1 accession 0001140361-26-042319](https://www.sec.gov/Archives/edgar/data/1607401/000114036126042319/ef20084276_ex99-1.htm), same sections, Sep30 measurement; [independent distributor](https://www.publicnow.com/view/69C8D06EAE9C15C69719AA95ADA4B1737B0B4C65) Nov6 10:05 as displayed, timezone unverified, matches report; no independent payment confirmation. October EDGAR index failed; acceptance and first availability unknown.

| USD | Sep25 | Oct26 |
|---|---:|---:|
| Opening notes | 149,472,277.37 | 147,953,455.68 |
| Loan principal | 148,714,086.94 | 147,541,448.06 |
| Interest designated for capitalization | 1,739,368.74 | 1,687,133.76 |
| Adjusted pool | 150,453,455.68 | 149,228,581.82 |
| Reported OC target | 2,500,000.00 | 2,500,000.00 |
| Reported principal formula | 1,518,821.69 | 1,224,873.86 |
| Reported paid | 1,518,821.69 | 1,169,767.33 |
| Ending notes | 147,953,455.68 | 146,783,688.35 |
| Inferred alternative OC target (original indenture) | 1,504,534.56 | 1,492,285.82 |
| Inferred alternative principal formula | 523,356.25 | 217,159.68 |
| Conditional formula difference | 995,465.44 | 1,007,714.18 |

October available funds after senior servicing/admin and A/B interest exactly reproduce paid amount. Trustee fees, reserve reinstatement and residual display dash, not numeric zero. Reported-target gap $55,106.53 distinct from conditional paid-minus-alternative formula $952,607.65. Sensitivities hold actual opening balances fixed; not additive across periods or actual losses. Actual inferred October OC $2,444,893.47; GH83/Î_N principal-only hypothetical $757,759.71; no capitalization authorization established. Reserve $748,891 separately reported, no double counting; October VI.H/I no default or override flagged. A3 63938EAC8 $66,783,688.35 ending face; A4 63938EAD6 $60m; B 63938EAE4 $20m. Principal reported paid to A3. Navient Funding depositor/residual holder, Navient Solutions master servicer/administrator, Deutsche Bank National Trust Company indenture trustee, Deutsche Bank Trust Company Americas eligible lender trustee. Actual receipts, current subservicing and guarantor claims, borrower entitlement and remedy unresolved. Higher target may change senior principal timing, junior and residual incidence, not established borrower burden, loss or misconduct.

Original indenture §4.4, Appendix A definitions of initial pool, adjusted pool, supplemental purchase deposit; administration §6.1(a). Closing estimate $729,047,211 + supplemental deposit $19,844,287 = $748,891,498, distinct from March31 statistical cutoff. Sep30 factor .199265958 reproduces denominator. Original 10% call/auction gate $74,889,149.80, reported pool $74,339,432.02 above; 12% notice gate $89,866,979.76, $59,361,602.06 above. Further notice, pricing, bids, timing required. Reserve excluded at <=40%. [Nov6 2015 RCA and amendments, 0000929638-15-000845 Ex99.1](https://www.sec.gov/Archives/edgar/data/949114/000092963815000845/a697422010-1_ex991.htm) and [Ex99.2](https://www.sec.gov/Archives/edgar/data/949114/000092963815000845/a697422010-1_ex992.htm), §§2.01–2.02, 5.03; [trust-specific Nov13 8-K](https://www.sec.gov/Archives/edgar/data/1607401/000092963815000882/a697312014-1_8k.htm), Item1.01: discretionary recoverable slow-payment advances, several obligations and subordinated repayment. Actual draws/repayments/headroom null. [Fitch Dec18](https://www.fitchratings.com/research/structured-finance/fitch-takes-various-rating-actions-on-29-navient-ffelp-slabs-18-12-2026) references support mechanisms; no assurance of exercise or performance, no causal link to equity repurchase.

## Reproduction (integer cents)

```js
const rows=[
{notes:14947227737,pool:15045345568,principal:14871408694,icap:173936874,reportedTarget:250000000,reportedDue:151882169,paid:151882169,end:14795345568,altTarget:150453456,altDue:52335625,gap:99546544},
{notes:14795345568,pool:14922858182,principal:14754144806,icap:168713376,reportedTarget:250000000,reportedDue:122487386,paid:116976733,end:14678368835,altTarget:149228582,altDue:21715968,gap:100771418}];
const checks=rows.flatMap(x=>[
x.principal+x.icap===x.pool,
Math.max(Math.round(x.pool*125/10000),250000000)===x.reportedTarget,
Math.max(Math.round(x.pool/100),125000000)===x.altTarget,
Math.max(0,x.notes-x.pool+x.reportedTarget)===x.reportedDue,
Math.max(0,x.notes-x.pool+x.altTarget)===x.altDue,
x.reportedDue-x.altDue===x.gap,x.notes-x.paid===x.end]);
const [s,o]=rows,initial=72904721100+1984428700;
checks.push(s.end===o.notes,o.reportedDue-o.paid===5510653,
178158884-2598398-666700-48781060-9135993===o.paid,
o.paid-o.altDue===95260765,o.pool-o.end===244489347,
o.principal-o.end===75775971,6678368835+6000000000+2000000000===o.end,
initial===74889149800,initial/10===7488914980,
initial*12/100===8986697976,o.pool-initial/10===7433943202,
o.pool-initial*12/100===5936160206,
Math.round(o.pool/initial*1e9)===199265958);
if(!checks.every(Boolean))throw Error("fixture");
```
27 assertions passed; full app suite not run.

HPK–GER/HM87 pp.312–313/JM76 Figs.2/4; GH83/Î_N; rights-first Delta Bingo; Round 7 ATM/no-backdating. θ uncertainty, γ allocation, operative legal constraints distinct. Next gate conformed indenture, parameter approval/effective dates, dated instructions, trustee settlement/corrections. SEC disclosure, New York indenture/Delaware trust and ED guarantee oversight distinct. No fraud, scienter, reliance, standing, loss causation or injury finding.

Coverage: main README, review protocol/corrections, spot files, recent commits, evidence inventory and related records inspected. Fresh targeted court, agency, advocacy, issuer and six-state searches did not establish another urgent operative change. Maryland Dec18 hearing result, professional-degree replies, Missouri order and comprehensive direct docket/state coverage incomplete. [DGS10](https://fred.stlouisfed.org/series/DGS10) Dec17 4.99%, Dec18 15:16 CST release update corroborated by [H.15](https://www.federalreserve.gov/releases/h15/). [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately checked, [workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) inaccessible; value and release null, no proxy. Spot and independent tasks unchanged. No external actions.
