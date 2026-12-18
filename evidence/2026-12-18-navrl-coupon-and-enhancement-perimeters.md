# NAVRL 2026-A/B/C — coupon and enhancement perimeters

Reviewed 2026-12-18; base 899afd36d951a54c2fff2b168d9f641a2a0d26b1. Historical comparison, not a new closing, amended filing or current quote. Extends [first-sale disclosure clock](2026-12-14-navrl-first-sale-disclosure-clock.md), [B holder identifier](2026-12-14-navrl-2026b-holder-identifier-conflict.md) and [credit-score provenance](2026-12-16-navrl-credit-score-provenance.md). No earlier record revised.

## Source observations

Issuer closing announcements, pricing table: [A, February 27](https://news.navient.com/news-releases/news-release-details/navient-completes-683-million-securitization-backed-refinance), [B, June 25](https://navientnews.gcs-web.com/news-releases/news-release-details/navient-completes-706-million-securitization-backed-refinance), [C, December 1, 09:00 ET as displayed](https://www.globenewswire.com/news-release/2026/12/01/3412961/30821/en/navient-completes-912-million-securitization-backed-by-refinance-student-loans.html). All dates 2026. Published dates and reported closing dates, not demonstrated pricing/first sale, actual receipt of proceeds or first availability. A/B class sizes below retain issuer rounding ($m); C uses exact class face amounts independently published by [Morningstar DBRS, November 25, credit rating rationale](https://dbrs.morningstar.com/research/494487/morningstar-dbrs-finalizes-provisional-credit-ratings-on-navient-refinance-loan-trust-2026-c). Issuer C rounded amounts 841.9/31.9/38.3m; headline 912m; no correction inferred.

| Series | Class sizes A/B/C ($m) | Coupons A/B/C (%) | WAL A/B/C (years, issuer display) | Inferred face-weighted coupon (bp) |
|---|---|---|---|---:|
| A | 642.2/11.6/29.3 | 4.50/5.18/5.57 | 3.35/9.14/9.14 | 455.744254 |
| B | 662.7/5.8/37.3 | 5.07/5.64/6.03 | 3.66/9.89/9.89 | 512.541797 |
| C | 841.85/31.85/38.28 | 5.93/6.42/7.09 | 4.17/11.39/11.39 | 599.580331 |

A/B Class A coupon independently corroborated by the investor filings cited in the B holder-identifier record (A indexed excerpt only; B full investor filing). B Class A provisional identifier 63943PAA0, A Class A 63943HAA8 indexed only. C CUSIPs, original offering terms and actual sale prices unknown; C coupons from issuer, not independently verified from executed notes. A/B exact class faces not recovered in this pass. C's face-weighted coupon is about 144 bp above A's rounded-face estimate, not a benchmark spread or causal increase in borrower burden. WAL is also different; no constant-risk or constant-duration comparison.

C face times stated coupon, annualized static-face illustration: A $49,921,705; B $2,044,770; C $2,714,052; total $54,680,527. This is a rate-times-balance calculation, not interest actually paid, a forecast with amortization, net issuer funding cost, an executable yield, or a borrower cash flow. Retained notes/certificates, issue price, fees, hedge terms, payment schedule and actual allocations are unknown. No DGS10 subtraction without contemporaneous pricing, correct benchmark and contract terms.

## Credit-enhancement denominator check

[KBRA preliminary November 12](https://www.kbra.com/publications/jDdqyJTp/kbra-assigns-preliminary-ratings-to-navient-refinance-loan-trust-2026-c) and [final November 25](https://www.kbra.com/publications/HNrmSXPn/kbra-assigns-ratings-to-navient-refinance-loan-trust-2026-c?format=web): same October 5 statistical cutoff, approximate pool $742.0m then $991.07m, notes $682.80m then $911.98m. Both publish initial enhancement endpoints A 15.27%, C 8.00%. DBRS final independently corroborates note face and identifies multiple support mechanisms. On the final published statistical base only, pool minus total note face = approximately $79.09m (7.980263755% of pool); pool minus senior note face = approximately $149.22m (15.056454135%). Neither arithmetic difference is the contractual reserve or guaranteed recovery. Statistical versus closing balances, denominator conventions, reserve accounts, subordination and rounding can explain differences with the published endpoints. Do not solve for reserve balances as residuals without the final definitions and closing ledger. [KBRA full new-issue report](https://www.kbra.com/publications/SLgQgNyK/navient-refinance-loan-trust-2026-c-new-issue-report?format=web) requires premium access; [transaction ratings detail](https://www.kbra.com/transaction/70609/ratings) login-gated. No subscription or account change.

[Original SEC C AUP, accession 0000929638-26-004239, Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/2057701/000092963826004239/exhibit99-1.htm), pp. 1, 3–5 and Exhibit A: cutoff Oct 5, tape Oct 16, report Nov 6; 11,357 intended loans, 359 sampled, zero final exceptions under defined procedures. AUP tests loan-level tape attributes; expressly does not validate collateral value or payment sufficiency. No inference of final note support from that report; actual tape-to-closing population linkage unresolved. Prior frequency non-exceptions remain documented. Exact SEC acceptance time and raw source hashes unrecovered.

## Deterministic reproduction (10 assertions passed)

```js
const p=[841850000,31850000,38280000],r=[593,642,709];
const sum=a=>a.reduce((x,y)=>x+y,0);
const pay=p.map((x,i)=>x*r[i]/10000),n=sum(p),s=sum(pay),c=991070000;
const w=(x,y)=>sum(x.map((v,i)=>v*y[i]))/sum(x);
const checks=[n===911980000,pay[0]===49921705,pay[1]===2044770,
pay[2]===2714052,s===54680527,c-n===79090000,c-p[0]===149220000,
Math.abs(w([6422,116,293],[450,518,557])-455.74425413555844)<1e-9,
Math.abs(w([6627,58,373],[507,564,603])-512.5417965429301)<1e-9,
Math.abs(s/n*10000-599.5803307090067)<1e-9];
if(!checks.every(Boolean))throw Error("fixture");
```

HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4: separate legal entitlement, dated source input, authorized payment and allocation, note claim and recourse. GH83/Î_N: lawful capitalized interest separate from security cash flow. Rights-first Delta Bingo and Round 7 ATM/no backdating; unknown pricing and legal branches retained. Next gate: executed indenture and offering memorandum, pricing timestamp and benchmark, class CUSIPs, initial and subsequent trustee reports, cash reserves, ownership/retention and actual note disbursements. SEC ABS disclosure and state contract/consumer oversight distinct. No borrower injury, reserve deficiency, fraud, standing, scienter, purchase/sale, reliance or loss causation established; no external action.

Coverage: README, major-answers and corrections, evidence directory, spot files, recent commits and relevant prior evidence reviewed. Fresh targeted searches across court indexes, agency and issuer sources, OIG/GAO, advocacy organizations and six state AG domains did not verify an additional urgent disposition; not full direct docket or state coverage. AANP Dec 18 reply deadline and Maryland hearing remain scheduled as previously recorded. Missouri Dec 16 docket text not recovered. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10/115/Max) and [H.15](https://www.federalreserve.gov/releases/h15/) confirm Dec 16 4.90%, Dec 17 release, FRED 15:16 CST display; next release Dec 18, exact first availability unknown. [NY Fed ACM landing](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) and [workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) separately attempted; primary workbook unavailable. Secondary Dec 16 displays conflict (0.61% at MacroMicro and Flash Finance versus 247 bp at yieldcurve.pro); no validated primary value/release or resolution of definitions. No spot or independent task changes.
