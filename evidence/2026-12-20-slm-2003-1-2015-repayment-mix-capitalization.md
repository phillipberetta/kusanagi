# SLM 2003-1 — 2015 repayment-mix and capitalization controls

Reviewed 2026-12-20; historical recovery, not a newly occurring event. Base b0ad85597cc22f9342303082f7e571c421e32d98. Supplements [April negative control](2026-12-20-slm-2003-1-april-2015-uninsured-negative-control.md), [uninsured vintages](2026-12-20-slm-2003-1-uninsured-recourse-vintages.md) and [2017 IDR disclosure vintages](2026-12-20-slm-2003-1-2017-idr-and-furnishing-vintages.md). Class A-5C CUSIP 78442GFM3, trust pool not class exposure.

## Original representations and dates

SEC CIK 1321778, Exhibit 99.1 Annex A-1/2 and A-9/10 repayment table and narrative. Statistical cutoffs below, separate cover/stated furnishing dates as recovered in linked uninsured records. Original acceptance timestamp, first public availability, individual recipient delivery and performance dates unknown. 
- [Jan 31, March 4 cover, 0000914121-15-000140](https://www.sec.gov/Archives/edgar/data/1321778/000091412115000140/sl32269359-ex99_1.htm).
- [Apr 30, June 3 cover, 0000914121-15-000278](https://www.sec.gov/Archives/edgar/data/1321778/000091412115000278/sl332762501-3x99_1.htm).
- [Jul 31, September 2 cover, 0000914121-15-000445](https://www.sec.gov/Archives/edgar/data/1321778/000091412115000445/sl20150902-ex99_1.htm).
- [Oct 31, December 3 cover, 0000914121-15-000651](https://www.sec.gov/Archives/edgar/data/1321778/000091412115000651/sl20151201-ex99_1.htm).
- [April mirror](https://getfilings.com/sec-filings/150603/SLM-Student-Loan-Trust-2003-1_8-K/sl332762501-3x99_1.htm) and [July mirror](https://getfilings.com/sec-filings/150902/SLM-Student-Loan-Trust-2003-1_8-K/sl20150902-ex99_1.htm) corroborate composition and repayment rows; January/October mirrors not recovered. Independent hosting, not independent collateral measurements. Cross-vintage comparison uses four separate issuer filings. No original-byte hashes.

| 2015 cutoff | Pool USD | Accrued interest designated for capitalization USD | Borrowers | Loan segments | Level USD | Other USD | Interest-only USD | IO segments |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Jan 31 | 754278982 | 3036791 | 21154 | 36358 | 294786919 | 459492064 | 45863285 | 1114 |
| Apr 30 | 738735467 | 3085970 | 20532 | 35304 | 288687332 | 450048135 | 43647056 | 1032 |
| Jul 31 | 720465138 | 3056770 | 19903 | 34280 | 272913646 | 447551491 | 40410258 | 948 |
| Oct 31 | 703234795 | 2714482 | 19307 | 33297 | 260550612 | 442684183 | 37439298 | 871 |

## Reconciliation

Other repayment options decline $16,807,881 in absolute balance but increase from 60.918% to 62.950% of the shrinking pool (+203 bp); IO declines $8,423,987 and from 6.080% to 5.324% of the pool. IO is reported as a component of other repayment options; never add it to that total. IO mean balance per reported segment rises from $41,170 to $42,984 despite count decline; aggregate balance per reported borrower rises from $35,657 to $36,424 while the pool contracts $51,044,187. These are changing composition stocks, not matched borrower changes or receipts. The tables lump graduated, interest-only and other repayment options; the narrative separately discusses income-sensitive repayment. No separate IBR or IDR amount is recovered (null); no assumption that all other options are IDR. The issuer describes up to 48 months for IO periods and possible extension of note weighted-average life from repayment terms offered and accepted; neither provision is a verified transition nor a quantification of actual WAL. The level/other table residuals +1, 0, -1, 0 are consistent with displayed-dollar rounding.

GH83/Î_N: capitalization-designated component is 40.3, 41.8, 42.4, 38.6 bp of the respective reported pool, not an interest rate, payment or actual capitalization. October residual pool less designated amount is $700,520,313, an arithmetic reconstruction not a separately observed principal ledger. The four snapshots must not be added as capitalized flows. Changes in component stocks may reflect posting, payment, reclassification, new accrual, or runoff; amounts and authority remain unknown. All four exhibits report weighted average borrower rate 7.32%, excluding special allowance payments, and SAP spreads 3.10% to 91-day Treasury bills and 2.64% to one-month LIBOR. These are historical collateral representations, not note coupons, current facility spreads or Treasury effects.

## Deterministic checks

```js
const data=[[754278982,3036791,21154,36358,294786919,459492064,17452,18906,45863285,1114,61,609,391,35657],[738735467,3085970,20532,35304,288687332,450048135,16913,18391,43647056,1032,59,609,391,35980],[720465138,3056770,19903,34280,272913646,447551491,16212,18068,40410258,948,56,621,379,36199],[703234795,2714482,19307,33297,260550612,442684183,15601,17696,37439298,871,53,629,371,36424]];
// columns pool, designated interest, borrowers, segments, level USD, other USD,
// level segments, other segments, IO USD, IO segments, printed IO/other/level shares in tenths percent, printed mean per borrower
const checks=data.flatMap(([p,c,b,n,l,o,ln,on,i,inn,ip,op,lp,avg],j)=>[l+o-p===[1,0,-1,0][j],ln+on===n,Math.round(i/p*1000)===ip,Math.round(o/p*1000)===op,Math.round(l/p*1000)===lp,Math.round(p/b)===avg,i<=o&&inn<=on,c<p]);
checks.push(data[3][0]-data[0][0]===-51044187,data[3][8]-data[0][8]===-8423987,data[3][5]-data[0][5]===-16807881,data[3][1]-data[0][1]===-322309,data[3][0]-data[3][1]===700520313);
if(!checks.every(Boolean))throw Error("fixture");
```

37 assertions passed in review; not a full application test.

## Accountability and coverage

HPK–GER, HM87 pp.312–313/JM76 Figs.2/4, GH83/Î_N, rights-first Delta Bingo and Round 7 ATM/no backdating retained. Lawful entitlement, market claim and operational payments remain distinct; θ uncertainty and γ allocation do not confer authority. Need dated plan eligibility and offer/acceptance, authorized actor, account status and posting history, eligible lender/servicer/guarantor agreement, trustee remittance and security-specific waterfall, correction and actual beneficiary delivery. No actual injury, loss, scienter, standing, reliance, purchase/sale, loss causation, liability or Basel weight inferred. SEC disclosure competence, ED FFEL oversight, New York-law servicing contract and Delaware trust recourse distinct.

README, major-answers corrections, recent commits, related evidence and spot pair inspected at base; targeted duplicate searches found no earlier matching repayment-mix record. Fresh targeted federal court, DOJ/SG, FSA, SEC, OIG/GAO, advocacy and six-state searches did not establish a new urgent operative change. D.D.C. 26-1780 ECF 67–68 index evidence is already in [December 18 record](2026-12-18-professional-degree-reply-index-coverage.md); no duplication or inference of briefing completion. Direct court RSS inaccessible; full replies, Missouri §1082 order, live appellate and comprehensive state/issuer coverage incomplete. [FSA index](https://fsapartners.ed.gov/knowledge-center/whats-new) indexed through Dec 16. [FRED](https://fred.stlouisfed.org/series/DGS10) Dec 17 observation 4.99%, Dec 18 displayed 15:16 CST update, next release Dec 21; [H.15](https://www.federalreserve.gov/releases/h15/) corroborates. First availability unknown. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately reached; [daily workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) inaccessible; observation and release null. No spot change, external action, personal data, application code change or independent monitoring setting change.
