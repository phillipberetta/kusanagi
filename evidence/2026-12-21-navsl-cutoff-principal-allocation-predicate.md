# NAVSL — cutoff principal allocation and rollback predicate

Reviewed December 21, 2026. Historical procedure recovery, not a new issuance or borrower error. Parent e3ac53634a168414a0b62eb3e2414b5a6b7eb3ab. Supplements [2021-C denominator record](2026-12-19-navsl-2021c-pool-factor-and-tape-perimeters.md), [2026-A capitalization record](2026-12-07-navsl-capitalized-interest-bridge.md) and [payment-posting predicate](2026-12-17-navsl-payment-posting-delinquency-predicate.md). The present issue is the principal allocation and temporal reference of the fallback recomputation, not a second delinquency or capitalization finding.

## Original records and source boundaries

- [NAVSL 2021-C SEC Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1179550/000092963821000675/exhibit99-1.htm), accession 0000929638-21-000675, pp. B-1–B-2, principal step d(ii). April 11, 2021 cutoff; April 15 tape receipt; May 7 report; May 10 filing, per prior recovered index. 15,582 intended loans, 359 sampled. The retro-processing input is taken from ED2; the principal component can be derived by deducting recomputed interest from the payment, or directly from the CARES principal field.
- [NAVSL 2023-B SEC Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1179550/000092963823002684/navsl2023b_exhibit99-1.htm), accession 0000929638-23-002684, pp. B-1–B-2, current principal fallback ii. August 10 cutoff, August 18 delivery, September 26 report, 2023; 76,341 intended loans, 361 selected. 
- [NAVSL 2026-A SEC Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1179550/000092963826003414/exhibit99-1.htm), accession 0000929638-26-003414, pp. B-1–B-2, principal e(ii)–(iii). July 15 cutoff, August 5 capitalization supplement, August 12 main tape, August 31 report, 2026; 86,236 intended loans and 361 selected. Later two exhibits use CSS for retro-processing, retain the payment-minus-recomputed-interest method and do not print the CARES principal alternative in this step. Both specify $1 reporting threshold, two days for first payment date and one month for remaining term. Neither supplies workpaper execution traces; exact later filing acceptance and first availability, source bytes and hashes unknown (index retrieval failed). AUPs are separate reports from same accountant, not independent verification of source account history.

All three printed fallback instructions deduct the identified additional principal applied after cutoff. The later exhibits also list a separate declining-balance comparison ahead of fallback. In all three the additional payment-history subtraction uses principal between the last CSS transaction and cutoff. These are distinct date predicates. The printed interest computation does not expressly identify fee allocation or the rate's day-count conversion in this step. Do not insert a day basis into original text or assume an annual-rate field. No new reported exception is established.

Independent interpretive control: [CFPB payment-allocation FAQ](https://www.consumerfinance.gov/ask-cfpb/how-is-my-student-loan-payment-applied-to-my-account-en-605/), reviewed April 15, 2024, distinguishes fees, interest and principal and notes paid-ahead treatment. This is general guidance, not evidence of a particular NAVSL contract or system field. Prior 2021-C trustee-report reconciliation establishes distinct reported cash principal and noncash movements, not individual payment allocations.

## Conditional falsifiers (invented numbers, no borrower data)

Assume a $100 payment applied to $15 interest and $5 fees under an applicable agreement, with no other allocation. Actual principal is $80; a payment-minus-interest proxy yields $85. The $5 difference exceeds the later $1 comparison threshold but is not an observed exception. If fees are zero or already excluded from the payment field, that particular difference disappears. The earlier direct CARES principal alternative can in principle distinguish these histories; its actual field semantics and branch usage are unknown.

Assume independently that a $10,000 cutoff principal precedes a genuinely later $80 principal reduction, with no other events. Post-event principal is $9,920. Reconstructing cutoff from that later balance requires adding $80, whereas subtracting it would yield $9,840. If starting from the cutoff balance, subtracting the later payment instead gives the later balance. This is a conditional accounting identity, not an assertion the AUP used either starting balance. An effective-dated pre-cutoff allocation posted later, a signed reversal field, or a different CSS reference balance could reconcile the printed subtraction. Effective date, posting date and receipt date must not be substituted for one another. The correct balance for actual loans remains null.

```js
const principal=(payment,interest,fees)=>[payment,interest,fees].some(x=>x===null)?null:payment-interest-fees;
const proxy=(payment,interest)=>payment===null||interest===null?null:payment-interest;
const p=principal(10000,1500,500), q=proxy(10000,1500);
const cutoff=1000000, post=cutoff-p;
const checks=[p===8000,q===8500,q-p===500,proxy(10000,1500)===principal(10000,1500,0),
principal(10000,1500,null)===null,proxy(10000,null)===null,
post===992000,post+p===cutoff,cutoff-p!==cutoff,post-p===984000,
Math.abs(q-p)>100];
if(!checks.every(Boolean))throw Error("fixture");
return checks.length;
```

11 deterministic assertions passed, integer cents. Synthetic calculations are not a corrected source value or portfolio estimate; no scaling by number of loans, no double counting of fees, interest, cash or noncash changes.

## Security linkage and remedy gate

[Prior 2021-C security/servicer record](2026-12-19-navsl-2021c-pool-factor-and-tape-perimeters.md) establishes A/B CUSIPs 63942JAA5 and 63942JAB3; [2026-A identifier record](2026-12-12-navsl-2026a-security-identifier-crosswalk.md) establishes A/B 63943QAA8 and 63943QAB6 using downstream records. The [September 18, 2026 issuer release](https://news.navient.com/news-releases/news-release-details/navient-completes-6125-million-securitization-backed-private) reports $612.5m notes, not actual final pool correspondence or affected principal. No attribution of the conditional discrepancy to those securities, actual asset ownership, obligor or investor loss.

HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4: actual contract and authorized fee/interest/repayment terms → receipt, posting, effective dates and allocation → source balance vintage and AUP branch → final asset owner, servicing, recourse and representation → recipient, liability bearer and actual correction. GH83/Î_N capitalization authority remains separate; no new capitalization inference. Rights-first Delta Bingo, Round 7 ATM/no-backdating, θ uncertainty and γ operational allocation retained. Next gate: field dictionary for CSS payment and reference balance, ED2/CARES provenance, applicable interest day basis, signed adjustment and payment effective dates, aggregate branch counts and actual reconciliation to final pool and disclosure. SEC ABS diligence scope distinct from CFPB/state contract and consumer-credit oversight. No legal standing, scienter, purchase/sale, reliance, loss causation, violation or misconduct inferred; no external action.

Coverage: README, major-answers/corrections, evidence directory and related records, recent main commits and spot files inspected. Targeted fresh searches across federal courts (including Havens, §1082 and cert), ED/FSA, OIG/GAO, DOJ, SEC, advocacy and six state government domains did not verify an additional urgent operative change; not full live docket, issuer or state coverage. FRED DGS10 December 17 observation 4.99%, December 18 displayed update 15:16 CST, Board H.15 agrees; next release December 21, not live. NY Fed ACM landing page separately inspected; workbook inaccessible; primary numeric value, observation date and release remain null. December 15 OIG FY2026 report body still inaccessible. Professional-degree December 18 disposition not recovered. No spot or application changes; independent monitoring settings untouched.
