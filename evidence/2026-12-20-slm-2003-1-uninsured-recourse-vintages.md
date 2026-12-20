# SLM 2003-1 — uninsured classification, recourse and 2015 disclosure controls

Review: 2026-12-20; historical recovery, not a new event. Parent 3057caa4885fd93611ff850640be914785b5f62c. Supplements the [cure-clock record](2026-12-13-slm-2003-1-cure-clock-recourse.md) and [historical remarketing record](2026-12-13-slm-2003-1-historical-remarketing-performance.md). Class A-5C CUSIP 78442GFM3 identifies the remarketing disclosure context, not a claim that the class bears the entire pool balance.

## Source vintages

SEC CIK 1321778, original Exhibit 99.1 annexes, composition and guaranty agency distributions (A-1, A-2 and guaranty table), independently cross-checked across distinct quarterly exhibits and the original executed servicing agreement and issuer-hosted amendment. Exact EDGAR acceptance timestamps, first availability, recipient delivery and account performance dates are unrecovered. Cover dates/stated furnishing are not tape dates.

| Statistical date | Cover/stated furnishing | Accession | Pool USD | Reported segments | Uninsured segments | Uninsured USD | Printed share |
|---|---|---|---:|---:|---:|---:|---|
| 2013-01-31 | 2013-03-05 | 0000914121-13-000174 | 885751443 | 44089 | 2 | 20655 | * |
| 2015-01-31 | 2015-03-04 | 0000914121-15-000140 | 754278982 | 36358 | 1 | 15117 | * |
| 2015-04-30 | 2015-06-03 | 0000914121-15-000278 | null | null | null | null | null |
| 2015-07-31 | 2015-09-02 | 0000914121-15-000445 | 720465138 | 34280 | 1 | 17068 | * |
| 2015-10-31 | 2015-12-03 | 0000914121-15-000651 | 703234795 | 33297 | null | null | null |

Source locators:
- [2013 cover](https://www.sec.gov/Archives/edgar/data/1321778/000091412113000174/sl20130305-8k20031.htm); [exhibit](https://www.sec.gov/Archives/edgar/data/1321778/000091412113000174/sl20130305-ex99_20031.htm).
- [January 2015 cover](https://www.sec.gov/Archives/edgar/data/1321778/000091412115000140/sl32269359-8k_20031.htm); [exhibit](https://www.sec.gov/Archives/edgar/data/1321778/000091412115000140/sl32269359-ex99_1.htm).
- [April 2015 cover](https://www.sec.gov/Archives/edgar/data/1321778/000091412115000278/sl332762501-8k_20031.htm); exhibit and numerical values not recovered.
- [July 2015 cover](https://www.sec.gov/Archives/edgar/data/1321778/000091412115000445/sl20150902-8k_20031.htm); [exhibit](https://www.sec.gov/Archives/edgar/data/1321778/000091412115000445/sl20150902-ex99_1.htm), guarantor table and payment status table/prose.
- [October 2015 cover](https://www.sec.gov/Archives/edgar/data/1321778/000091412115000651/sl20151201-8k_20031.htm); [exhibit](https://www.sec.gov/Archives/edgar/data/1321778/000091412115000651/sl20151201-ex99_1.htm), A-6/7 and A-12.

The original-cutoff guarantee criterion and the later uninsured classification are different dates, not necessarily contradictory. The asterisk means positive but under 0.05%. Derived pool shares are 0.233, 0.200 and 0.237 basis points respectively for the three reported amounts. January and July 2015 each report one segment but balances differ by $1,951; same-segment continuity is not established. October omits the uninsured category; reported named guarantor balances and counts independently exhaust printed totals, so the arithmetic residual is zero, but the source uninsured amount and count are absent (null), not a verified zero or evidence of cure. Reinstatement, substitution, repayment, purchase, reclassification, or reporting variation remain open. No inferred individual identity. The gap from 2013 to 2015 and missing April prohibit a continuous trajectory.

## Recourse and actor gates

[Executed January 31, 2003 servicing agreement, accession 0001047469-03-004229, Ex. 99.4](https://www.sec.gov/Archives/edgar/data/949114/000104746903004229/a2102386zex-99_4.txt), §§3.5(A)-(C), 6.5, 6.10: material breach/discovery or guarantor reject receipt, cure and purchase clocks are distinct from a later uninsured table row. The executed non-reinstatable branch uses 120 days, reinstatable branch 360 plus 60 days; prior prospectus discrepancy already recorded. Separate aggregate rejected/unfileable claim threshold and reimbursement paths cannot be evaluated from this uninsured category. Section 6.5 specifically selects New York law subject to HEA, not a blanket Delaware contractual governing-law assumption. Section 6.10 separates trustee capacity and issuer assets.

[September 15, 2015 omnibus amendment](https://images.navient.com/investors/debtasset/Navient_Omnibus_Amendment_091515_RCA.pdf), §2(a), printed p.2, PDF page 3 and Sub-Schedule II.A item 1, PDF page 17 (images checked), adds §3.5(H) conditional optional purchase authority and identifies Navient Solutions as servicer/administrator, Deutsche Bank Trust Company Americas as successor eligible lender trustee and Deutsche Bank National Trust Company as successor indenture trustee. Distinguish contract date, effective-date conditions, advance written notice, purchase amount deposit and actual asset transfer. It falls between July and October statistical dates; temporal ordering is not evidence of exercise, cure or causation. Neither purchase nor guarantee reinstatement records recovered. No correction/dissemination of the uninsured classification established.

## Separate contemporaneous payment-status control

July 2015 deferment table $51,429,965; narrative $51,429,695. Both original values preserved. Table components sum exactly to $720,465,138; substituting prose creates a $270 shortfall. Table-supported inference favors $51,429,965, not an authenticated collateral-tape correction. The not-graduated balance $24,860,433 rounds to 48.3% under either denominator; that percentage does not resolve the conflict. October deferment table and narrative agree at $47,206,711 and full status table differs from headline by $1, ordinary displayed-dollar rounding. The $270 discrepancy is not a loss or additional uninsured exposure.

## Reproduction

Run the following standalone JS; 15 assertions passed on review. Arrays contain integer dollars and printed segment counts, in order ASA, College Assist, ECMC, Great Lakes, ISAC, KHEAA, LOSFA, Michigan, Montana, New Jersey, New York, NELA, Oklahoma, PHEAA, Tennessee, Texas, uninsured (if present), USAF. Status rows preserve printed order. No code or app changes.

```js
const j=[32672950,2307582,27303726,28482562,29266664,3158564,9039710,16086489,112337,7108428,39241146,24741157,19665790,74246539,11730711,64538186,15117,364561324], y=[31210096,2012891,26136654,26585622,27750374,3024268,8794490,15306480,101029,6967374,37710315,23552986,18507394,70428728,10726775,61710146,17068,349922448], o=[30209480,1986858,25820979,26134800,26712554,2978706,8584314,15032370,80400,6870158,37186241,23013117,17985104,68707921,10477487,60232840,341221466];
const cj=[2388,119,1133,1281,1682,172,536,806,9,365,1952,1414,1095,3627,654,3258,1,15866], cy=[2269,105,1038,1183,1563,164,516,751,8,349,1846,1327,1023,3411,596,3077,1,15053], co=[2199,104,1010,1143,1510,158,498,724,8,337,1800,1282,988,3314,577,2987,14658];
const sy=[51429965,87825512,26117419,25793918,28556364,500741960], so=[47206711,72189258,28791154,27839945,27554255,499653471];
const sum=a=>a.reduce((s,x)=>s+x,0),obs=[[885751443,20655],[754278982,15117],[720465138,17068]],oct=null;
const checks=[sum(j)===754278982,sum(y)===720465138,sum(o)===703234795,sum(cj)===36358,sum(cy)===34280,sum(co)===33297,17068-15117===1951,obs.every(([p,u])=>u>0&&u*2000<p),oct===null,sum(sy)===720465138,51429965-51429695===270,sum(sy)-270===720464868,sum(so)===703234794,Math.round(24860433/51429965*1000)===483,Math.round(24860433/51429695*1000)===483];
if(!checks.every(Boolean))throw Error("reconciliation failure");
```

## Accountability boundary

HPK–GER, HM87 pp.312–313/JM76 Figs.2/4, GH83/Î_N, rights-first Delta Bingo and Round 7 ATM/no backdating unchanged. Separate lawful borrower entitlement, market claim and operational receipts; θ uncertainty and γ allocation are not authority. Pool principal representations include accrued interest designated for capitalization; no actual capitalization inferred. Require contemporaneous guarantor status, eligible lender agreement, rejection or reinstatement dates, authorized notices, trustee requests, purchase/assignment and deposit ledger, beneficiary and correction trail before allocating liability. Trustee asset ownership/capacity, guarantor, ED reinsurance and servicer recourse separate. Qualitative relevance is guarantee coverage and control design; tiny reported pool share and disclosed classification are contrary evidence to an inference of concealment. No material misstatement, scienter, standing, reliance, purchase/sale, loss causation, unauthorized collection, actual loss or current exposure established. No double counting, no Basel assumption. SEC disclosure competence separate from ED/FSA FFEL oversight and New York-law servicing recourse, Delaware trust issues separately as applicable.

Fresh federal judicial, agency, issuer, advocacy and six-state public searches did not establish an additional urgent operative change; live appellate, Missouri December 16 order, December 18 professional-degree replies/hearing outcomes and comprehensive state coverage remain incomplete. DGS10 4.99% observed December 17, released December 18, FRED and H.15; next FRED release December 21. NY Fed ACM landing separately checked, daily workbook inaccessible, value and date null. Spot unchanged; independent monitoring tasks unchanged. No full app suite or source-byte hash recovered. No private account or individual identifying data used.
