# SLM — complete nine-security downgrade principal crosswalk

Reviewed December 12, 2026. Follow-up to [rating action](2026-12-12-slm-maturity-consent-and-rating-action.md), [six-security distribution crosswalk](2026-12-12-slm-rating-action-distribution-crosswalk.md) and [SEC correction lineage](2026-12-12-slm-sec-review-incorporation-correction-lineage.md). Parent a231b42b530d7aad896a8176ea596fe01d709d03. No new downgrade asserted. Collection period October 1–31; distribution November 25, 2026. Cover forms for 2012-5 and 2013-2 signed December 8; exact acceptance/first availability and 2013-4 cover date unrecovered. No prior record replaced.

## Public sources

- [Fitch rating action, December 11, 2026, 17:22 ET](https://www.fitchratings.com/research/structured-finance/fitch-takes-various-rating-actions-on-36-slm-ffelp-slabs-11-12-2026), Transaction Summary: identifies additional downgraded Class B notes of 2012-5, 2013-2 and 2013-4; model stresses indicate maturity risk, not actual default. This is independent corroboration of affected trust/classes, not of exact B balances or settlement.
- [2012-5 Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1551271/000114036126047357/ef20086407_ex99-1.htm), accession 0001140361-26-047357, [10-D](https://www.sec.gov/Archives/edgar/data/1551271/000114036126047357/ef20086407_10d.htm), Items 1,4, signature.
- [2013-2 Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1572987/000114036126047361/ef20086414_ex99-1.htm), accession 0001140361-26-047361, [10-D](https://www.sec.gov/Archives/edgar/data/1572987/000114036126047361/ef20086414_10d.htm), same locators.
- [2013-4 Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1582081/000114036126047363/ef20086419_ex99-1.htm), accession 0001140361-26-047363.
- All three exhibits: I.B–D p.2, VI p.7, VII p.8, VIII.A–B p.9. Two separate sections (I.B and VII) agree on B identifiers and balances; VI/VII/VIII agree on principal payment. Raw source-byte hashes not recovered.

## Affected securities and reported distribution

| Trust | Downgraded B CUSIP | B ending principal USD | Rating old → new | B interest paid USD | Trust principal target USD | Trust principal paid USD | Derived target gap USD |
|---|---|---:|---|---:|---:|---:|---:|
| 2012-5 | 78447EAD8 | 36800000.00 | A(sf) → BBB(sf) | 153405.40 | 555011.52 | 375507.49 | 179504.03 |
| 2013-2 | 78446CAB7 | 35000000.00 | B(sf) → CCC(sf) | 160485.21 | 793420.29 | 782945.83 | 10474.46 |
| 2013-4 | 78448AAD5 | 20600000.00 | AA(sf) → A(sf) | 94457.01 | 569210.41 | 569210.41 | 0.00 |

Additional downgraded balances 92400000.00; prior six downgraded notes 410160088.99; nine-note sum 502560088.99. Excludes undowngraded senior classes of these three trusts; not loss, market value, additive loan exposure or estimated federal liability. All three B balances unchanged since October 26 and interest paid equals due; source principal-paid and interest-shortfall cells show dashes, not newly measured zero. VI trigger H and I each N; reserves at required levels. Trust-level target differences 189978.49 additional, 394508.59 including prior three trust differences on same distribution date. Differences are not amounts owed to B noteholders or a legal default determination. 2013-4 residual certificate payment 71049.85 after target met, distinct from 2014-1 prior residual 234303.44. No cross-trust pooling of cash.

## Reproduction (integer cents)

```js
const rows=[
[3680000000,18041002786,18003452037,21721002786,21884345085,218843451,55501152,37550749,0,15340540],
[3500000000,18650414373,18572119790,22150414373,22294012469,222940125,79342029,78294583,0,16048521],
[2060000000,9581153099,9524232058,11641153099,11701244503,117012445,56921041,56921041,7104985,9445701]];
// B balance, A start/end, total notes before, adjusted pool, OC, target, paid,
// derived residual (0 where source shows dash), B interest paid.
const sum=j=>rows.reduce((s,r)=>s+r[j],0); const a=x=>{if(!x)throw Error("assertion");};
for(const [b,start,end,notes,pool,oc,target,paid] of rows){
 a(start+b===notes);a(notes-pool+oc===target);a(start-paid===end);
}
a(sum(0)===9240000000);a(sum(6)-sum(7)===18997849);
a(41016008899+sum(0)===50256008899);
a(20453010+sum(6)-sum(7)===39450859);
a(113237092-2751363-666700-36347302-9445701-56921041===7104985);
a(sum(9)===40834762);
```

15 assertions executed on transcribed values. Independent actual bank settlement and B noteholder holdings not verified.

## Rights and recourse

Navient Funding depositor/residual holder; Navient Solutions master servicer/administrator; Deutsche Bank National Trust Company indenture trustee; Deutsche Bank Trust Company Americas eligible lender trustee as described in exhibits. Fitch separately describes MOHELA servicing transition. Executed agreements, borrower-level authorized transitions, guarantor claim/remittance, actual payments to beneficiaries and precise current note maturity/amendment lineage remain gates. GH83/Î_N: accrued interest to be capitalized (2012-5 3043707.51, 2013-2 3300735.48, 2013-4 1585463.28 as of Oct 31) is not cash or proof of authorized capitalization. HM87/JM76/HPK–GER, rights-first Delta Bingo, Round 7 no-backdating: security exposure, lawful borrower rights and operational allocations are distinct. No conclusion about scienter, reliance, loss causation, misconduct or default. SEC disclosure competence distinct from Delaware indenture enforcement; no external action.

Coverage: README, protocol and correction ledger, spot JSON/HTML, evidence inventory and recent commits reviewed. Targeted public court, FSA, OIG/GAO, SEC, advocacy and six-state institutional searches did not verify an additional urgent disposition; not exhaustive. A-6C auction outcome still unrecovered. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) Dec 10 observation 4.93%, Dec 11 update 15:16 CST and [H.15 release](https://www.federalreserve.gov/releases/H15/) confirm; next release Dec 14. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately checked; numerical observation and release unrecovered. Spot unchanged. Existing independent tasks untouched.
