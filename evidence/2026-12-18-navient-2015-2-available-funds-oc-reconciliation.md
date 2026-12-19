# Navient 2015-2 — available-funds constraint and overcollateralization reconciliation

Reviewed December 18, 2026. Historical source recovery prompted by today's Fitch commentary; not a new payment or rating correction. Parent 9b5ba89fa8e14d12f8c77c5230c53625adcd8e5b; extends [prior rating-identity record](2026-12-18-navient-repurchase-and-rating-identity.md). The $88,794.25 previously unresolved difference is now reproduced as an available-funds-limited distribution and a shortfall from the specified OC target, under original terms. Current conformed instruments and actual settlement are still missing.

## Sources and legal perimeter

- [2015 closing 8-K, accession 0000929638-15-000462](https://www.sec.gov/Archives/edgar/data/949114/000092963815000462/a68686_form8k.htm), Item 1.01 and exhibit list, confirms execution and delivery on April 23, 2015.
- [Executed indenture, Ex.4.6](https://www.sec.gov/Archives/edgar/data/949114/000092963815000462/ex4-6.htm), Appendix A definitions of Principal Distribution Amount and Specified Overcollateralization Amount, §§2.7, 3.1, 5.1(ii)–(iii), 11.16. Formula: max(0, pre-distribution notes minus adjusted pool plus specified OC), subject to maturity and outstanding balance constraints. OC target is greater of 1% of adjusted pool and $1.5m. Principal-payment event of default under §5.1(ii) concerns final maturity; covenant/default branch §5.1(iii) has separate material adverse effect, notice and cure predicates.
- [Executed administration agreement, Ex.99.6](https://www.sec.gov/Archives/edgar/data/949114/000092963815000462/ex99-6.htm), §§2.7(d), 2.8(a)–(f), (x), (z), 2.9(a)–(i), 2.11. Distribution is constrained by available collection-account funds; fees and A/B interest precede ordinary A principal; reserve replenishment precedes principal. Ordinary pre-maturity principal shortage alone does not trigger the §2.9(c) reserve draw; other reserve triggers remain separate. Dated written instructions and distribution statements are required; actual delivery not verified.
- [April 14, 2015 prospectus supplement, accession 0000929638-15-000452](https://www.sec.gov/Archives/edgar/data/949114/000092963815000452/a68613_424b5.htm), S-46–47 distribution priority and S-72–73 definitions independently cross-check the contractual formula and reserve floor. A3 original maturity Nov 26, 2040; B Aug 25, 2050. Issuer disclosure and executed agreements are distinct documents, not independent evidence of cash settlement.
- [September collection exhibit, accession 0001140361-26-042329](https://www.sec.gov/Archives/edgar/data/1636459/000114036126042329/ef20084285_ex99-1.htm), Oct 26 distribution, I and VIII. [October collection exhibit, accession 0001140361-26-047347](https://www.sec.gov/Archives/edgar/data/1636459/000114036126047347/ef20086395_ex99-1.htm), Nov 25 distribution, I, II, VI–VIII. [Related 10-D](https://www.sec.gov/Archives/edgar/data/1636459/000114036126047347/ef20086395_10d.htm), Item 4 reports no senior default. Exact EDGAR acceptance times, original bytes and first availability unrecovered. Two monthly disclosures cross-check the closing/opening balance; no independent bank confirmation.

## Reported amounts and inferred bridge (USD)

| Item | Oct 26 distribution | Nov 25 distribution |
|---|---:|---:|
| Notes before distribution | 219,414,879.30 | 217,437,982.75 |
| Adjusted pool | 219,634,326.01 | 219,162,124.61 |
| Specified OC (VIII.A) | 2,196,343.26 | 2,191,621.25 |
| Formula principal amount | 1,976,896.55 | 467,479.39 |
| Principal paid (reported) | 1,976,896.55 | 378,685.14 |
| Inferred gap from target | 0.00 | 88,794.25 |
| Notes after distribution | 217,437,982.75 | 217,059,297.61 |
| Inferred actual OC from pool minus notes | 2,196,343.26 | 2,102,827.00 |

October collections: reported principal 1,087,329.69 (borrower 392,597.26; guarantor 584,551.06; consolidation 110,181.37; four other principal rows printed dash); reported interest 299,331.12 (borrower 244,049.11; guarantor 38,827.02; consolidation 3,394.37; servicer reimbursement 1,256.67; other 11,803.95; SAP/subsidy/seller/rejected claim each numeric 0.00). Investment income 12,367.86 minus floor-income allocation 105,308.67 yields total available funds 1,293,720.00. No federal netting/remittance proven by the allocation; the floor account rises from 258,024.16 to 363,332.83.

After reported primary servicing 58,553.23, administration 6,667.00, A3 interest 723,719.11, B interest 126,095.52, remaining cash equals exactly 378,685.14, all reported paid to A3. Trustee fees, reserve reinstatement, B principal and residual distribution printed dash, not imputed numeric zero. Both interest-due amounts equal reported payments. Reserve utilization and reinstatement are explicitly numeric zero; reserve balance 1,000,039.00 equals contractual floor. No spare available cash evidenced. Section VI reports priority trigger N and default N. Arithmetic is consistent with ordinary contractual constraint rather than an unexplained cash diversion. The $88,794.25 is one OC-target gap, not an additional loss on top of the lower principal payment. No conclusion that every obligation was performed.

GH83/Î_N sensitivity: October principal 216,168,278.00 plus designated future capitalization 2,993,846.61 equals reported pool 219,162,124.61. Removing that stock hypothetically produces principal-minus-notes negative 891,019.61, not an actual writeoff or contractual redefinition; principal still exceeds class A notes. Reserve separately reported, not added again. Borrower capitalization authority/posting, guarantor claim authorization and exact remittance remain unknown.

A3 CUSIP 63939GAC2; B 63939GAD0. Reported remaining face 189,559,297.61 and 27,500,000.00 respectively; no actual market loss or exposure inferred. Navient Funding depositor/residual holder per current report, Navient Solutions master servicer/administrator, trust issuer and separate trustee capacities. Original agreements identify seller and legal title chain; current servicing delegation, recourse amendments and revolving support draws not verified. No automatic general corporate liability or borrower burden. Fitch's separate identity discrepancy persists: [commentary](https://www.fitchratings.com/research/structured-finance/fitch-takes-various-rating-actions-on-29-navient-ffelp-slabs-18-12-2026) retains conflicting labels; companion report download failed. Secondary reproduction agrees there is a conflict, not a definitive rating table.

## Reproduction

19 assertions executed in integer cents; numeric gaps derived, printed dashes retained as such.

```js
const sep={notes0:21941487930,pool:21963432601,oc:219634326,due:197689655,paid:197689655};
const oct={notes0:21743798275,pool:21916212461,oc:219162125,due:46747939,paid:37868514};
const eq=(a,b)=>{if(a!==b)throw Error(a+" != "+b)};
for(const x of [sep,oct]){
 eq(Math.max(Math.round(x.pool/100),150000000),x.oc);
 eq(Math.max(0,x.notes0-x.pool+x.oc),x.due);
 eq(x.pool-(x.notes0-x.paid),x.oc-(x.due-x.paid));
}
eq(sep.notes0-sep.paid,oct.notes0);
eq(39259726+58455106+11018137,108732969);
eq(24404911+3882702+339437+125667+1180395,29933112);
eq(108732969+29933112+1236786-10530867,129372000);
eq(129372000-5855323-666700-72371911-12609552,oct.paid);
eq(oct.due-oct.paid,8879425);
eq(18993798275-oct.paid,18955929761);
eq(18955929761+2750000000,21705929761);
eq(21616827800+299384661,oct.pool);
eq(oct.pool-21705929761,210282700);
eq(21616827800-21705929761,-89101961);
eq(Math.max(Math.round(oct.pool/400),100003900),100003900);
eq(25802416+10530867,36333283);
```

HPK–GER/HM87 pp.312–313/JM76 Figs.2/4, rights-first Delta Bingo and Round 7 ATM/no-backdating: preserve legal authorization, dated input, account transition, actual payer, asset title, servicer, guarantor, support, instrument, beneficiary/liability bearer, correction and remedy separately. Next gate: conformed amendments, December distribution, dated trustee instructions and receipt/settlement records, guarantee and loan-level aggregate reconciliation, any support draw and definitive rating action. SEC disclosure/NRSRO oversight distinct from trust contract performance and ED/FSA guarantee oversight. No finding of scienter, reliance, loss causation, default, fraud or borrower injury. No third-party action.

Coverage: checked main README, protocol/corrections, evidence index, recent commits, spot JSON/HTML and previous two relevant records. Fresh indexed court/agency, advocacy, issuer/SEC and six-state searches did not establish another urgent operative change; direct dockets, Maryland hearing result, Missouri §1082 order and comprehensive six-state records remain incomplete. [FRED](https://fred.stlouisfed.org/series/DGS10) displays Dec 17 4.99%, updated Dec 18 at 15:16 CST, next release Dec 21. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) checked separately; [workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) inaccessible, observation/release null; no new value or proxy. No change to spot or other tasks.