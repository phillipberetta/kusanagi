# Navient FFELP — security-level rating attribution resolution

Reviewed December 18, 2026. Follow-up to [repurchase and rating identity](2026-12-18-navient-repurchase-and-rating-identity.md), commit 9b5ba89fa8e14d12f8c77c5230c53625adcd8e5b. The underlying December 18 event is not a second rating action. First availability of the entity records and any formal erratum unknown.

The [December 18 16:12 ET Fitch commentary](https://www.fitchratings.com/research/structured-finance/fitch-takes-various-rating-actions-on-29-navient-ffelp-slabs-18-12-2026) still conflicts between the introductory paragraphs (2015-2) and Transaction Summary (2015-1). Newly recovered Fitch entity pages, section 04 Ratings, specify dated actions, class and CUSIP. The [2015-2 record](https://www.fitchratings.com/entity/navient-student-loan-trust-2015-2-96164717) shows A-3 Asf and B BBBsf downgrades dated Dec 18. The [2015-1 record](https://www.fitchratings.com/entity/navient-student-loan-trust-2015-1-96130490) instead shows A-2 and B affirmed at Bsf on that date. The [2014-8 record](https://www.fitchratings.com/entity/navient-student-loan-trust-2014-8-95303892) confirms B BBBsf downgrade. Security-level attribution is supported; narrative remains uncorrected as inspected. The prior provisional attribution can now be used as confirmed by the rating agency's security-level display, not an independently assigned rating.

| Trust / class | CUSIP | Dec 18 action | Nov 25 ending principal USD |
|---|---|---|---:|
| 2014-8 B | 63939DAD7 | BBBsf downgrade | 27,900,000.00 |
| 2015-2 A-3 | 63939GAC2 | Asf downgrade | 189,559,297.61 |
| 2015-2 B | 63939GAD0 | BBBsf downgrade | 27,500,000.00 |
| 2015-1 A-2 | 63939FAB6 | Bsf affirmation | 216,012,162.21 |
| 2015-1 B | 63939FAC4 | Bsf affirmation | 26,700,000.00 |

Independent identification and dated principal: SEC original [2014-8 Ex99.1 accession 0001140361-26-047345](https://www.sec.gov/Archives/edgar/data/1623518/000114036126047345/ef20086393_ex99-1.htm), [2015-2 Ex99.1 accession 0001140361-26-047347](https://www.sec.gov/Archives/edgar/data/1636459/000114036126047347/ef20086395_ex99-1.htm), [2015-1 Ex99.1 accession 0001140361-26-047346](https://www.sec.gov/Archives/edgar/data/1633023/000114036126047346/ef20086394_ex99-1.htm), each Sections I.B and VII, collection Oct 1–31, distribution Nov 25, 2026. [2015-2 signed 10-D](https://www.sec.gov/Archives/edgar/data/1636459/000114036126047347/ef20086395_10d.htm) dated Dec 8 represents distribution and report delivery; independent settlement and first availability not verified. Fitch entity Amount field for 2015-2 A-3 is $475.5m, original face, not the November outstanding balance. Do not substitute it. Entity coupon labels still refer to LIBOR; November reports identify SOFR, subject to actual benchmark terms. No inference about current December 18 face, mark, loss, default, borrower payments or capitalized interest authority.

Three downgraded securities total $244,959,297.61 in Nov 25 reported principal; 2015-2 subset $217,059,297.61. Original provisional sum unchanged; classification resolved, not a new exposure. No summation with underlying collateral, guaranty or repurchase capacity. Prior principal-gap explanation remains [separate](2026-12-18-navient-2015-2-available-funds-oc-reconciliation.md). The full companion report remains unrecovered.

## Related contract authority — NAVSL 2014-1

The [May 29 2014 indenture Ex4.6 accession 0000929638-14-000507](https://www.sec.gov/Archives/edgar/data/1607401/000092963814000507/a60850_exhibit4-6.htm), §§9.1(a)(v), (viii), 9.2(vi), 9.3–9.4, expressly allows a supplemental indenture to correct manifest error against prospectus terms, with issuer order and prior rating-agency notice. The general consent route separately protects calculation changes affecting note payments. Do not presume either route was used or that a discrepancy qualifies as manifest error. [2015 amendment 8-K, accession 0000929638-15-000882](https://www.sec.gov/Archives/edgar/data/1607401/000092963815000882/a697312014-1_8k.htm), Items 1.01 and 9.01, reports Nov 6 execution of omnibus amendment and revolving credit agreement; signed Nov 13, incorporates exhibits from 2010-1 8-K filed Nov 13. This is not evidence of an inception OC correction. Inception divergence record remains open; targeted next gate: actual supplemental indenture, issuer order, rating-agency notice, any consent and counsel opinion, execution and effective dates. No retrospective authorization.

## Reproduction
Integer cents; CUSIP check digits validate syntax, not ownership. 10 assertions passed in this run, full application suite not run.
```js
const r=[["63939DAD7",2790000000],["63939GAC2",18955929761],["63939GAD0",2750000000]];
const v=s=>{let t=0;for(let i=0;i<8;i++){let n=parseInt(s[i],36)*(i%2+1);t+=Math.floor(n/10)+n%10}return (10-t%10)%10===Number(s[8])};
const checks=[...r.map(x=>v(x[0])),v("63939FAB6"),v("63939FAC4"),new Set(r.map(x=>x[0])).size===3,r.reduce((a,x)=>a+x[1],0)===24495929761, r.slice(1).reduce((a,x)=>a+x[1],0)===21705929761,18993798275-37868514===18955929761,47550000000+2750000000===50300000000];
if(!checks.every(Boolean))throw Error("fixture");
```

HPK–GER, HM87 pp.312–313/JM76 Figs.2/4, GH83/Î_N, rights-first Delta Bingo and Round 7 ATM/no-backdating preserved. Rating is a market assessment, not a borrower entitlement, actual payment, or guarantee claim. No scienter, purchase/sale, reliance, standing, loss causation, misconduct or fraud determination. SEC NRSRO disclosure oversight and New York indenture authority separate from ED guaranty performance. No external action.

Coverage: README, major-answers correction ledger, evidence directory (276 entries), related evidence, spot JSON/HTML, recent commits and main head inspected. Targeted current judicial, DOJ, FSA, OIG/GAO, issuer, advocacy and six-state AG searches found no additional verified urgent change; Maryland hearing disposition, Dec 18 reply and Missouri order unrecovered. Direct dockets and comprehensive state coverage incomplete. FRED Dec 17 DGS10 4.99%, Dec 18 15:16 CST displayed update, Board H.15 Dec 18 release; unchanged. NY Fed ACM landing page checked separately; daily workbook inaccessible and numerical observation/release unknown. No spot change or proxy, no original source-byte hashes. No change to independent monitoring settings.
