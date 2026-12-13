# LCDI — FY2007 sale proceeds, collateral release, and separate litigation

Reviewed 2026-12-13. Historical recovery, not a new capital event. Parent 46d7b6cd0ce84f3439560a788b13f3031942c97c. Extends [audited receipt and access bridge](2026-12-13-mohela-lcdi-audited-receipt-and-access-bridge.md). No private records.

## Original sources and accounting

[A: FY2007 financial statements](https://www.mohela.com/dl/common/publicinfo/financialStatements.aspx?idx=2007#page=34), year ended June 30, 2007, Deloitte report September 28, 2007, Note 15 and Note 16, printed pp.32–33 (images inspected), statements pp.13–14. [B: FY2007 continuing disclosure](https://www.mohela.com/dl/common/publicInfo/investorInformation.aspx?idx=8#page=13), printed pp.12–14 (13–14 images inspected), identified by [issuer index](https://www.mohela.com/DL/common/publicInfo/investorInformation.aspx); document includes December 17, 2007 event, precise publication and first availability unknown. [C: Missouri State Auditor report 2007-75](https://auditor.mo.gov/press/2007-75.pdf#page=45), December 2007, printed pp.42–43 images inspected. [D: FY2008 financial statements](https://www.mohela.com/DL/common/publicInfo/financialStatements.aspx?idx=2008#page=15), printed revenue/expense statement p.13 (text cross-check). Source hashes not recovered.

Original A amounts in USD thousands, as of fiscal year end:

| Item | Amount | Status |
|---|---:|---|
| Loan and interest sale proceeds | 1553565 | reported |
| Carrying principal and accrued interest | 1449346 | reported |
| Proceeds minus that carrying amount | 104219 | inferred, reconciles B's approximate $104m premiums |
| Unamortized premiums on sold loans | 12863 | reported |
| Net gain | 91356 | reported |
| Taxable auction-rate bond redemption | over 806050 | reported lower bound |
| Early debt extinguishment loss | 3991 | reported |
| Net special items | 87365 | inferred gain less loss |

B says loan sales occurred December 2006–March 2007, approximately $1.43bn principal, consolidation loans believed to be of non-Missouri residents. All redeemed taxable bonds were under the 11th General Resolution. A separately corroborates sale, gain and redemption, not individual borrower residence. Gross sale proceeds, premium, gain, principal redemption and state cash receipt are not additive losses or independent funding amounts. The inferred $104.219m premium is not the later $105.1m unfunded representation.

B p.13 reports a majority of senior bondowners consented to amending the 11th Resolution excess-coverage definition, subject to rating confirmation; following both, approximately $75m collateral was released into the Authority Account. Issuer describes sale premiums, excess collateral releases and other available funds as enabling the $230m initial payment. The exact collateral release allocation, overlap with sales, consent date, rating letter and trustee cash records remain unrecovered; do not infer a $51m residual funding source or claim every release financed the state transfer. A Note 16 specifies September 14, 2007 board-authorized wire to State Treasurer; C confirms transfer date and amount. [2010 state audit](https://auditor.mo.gov/press/2010-87.pdf#page=10) separately records actual cash including subsequent installments; see parent evidence.

A Note 16 records August 22, 2007 issuance of $245.775m tax-exempt auction-rate bonds under 23rd Supplement to 11th General Resolution: $215.775m senior series 2007G/H/I/J and $30m subordinate 2007K. B separately describes $75m of $150m calendar-2007 bond cap used in that transaction and December 17 carryforward of remaining $75m. Allocation, bond issuance, collateral release and expenditure differ; the two $75m amounts (cap utilization and collateral release) are not interchangeable. CUSIPs and exact allocation-to-proceeds match unrecovered. A separately identifies July 26, 2007 ABCP facility amendment from $500m to $250m and no borrowing as of September 28, not evidence of zero historical usage.

FY2007 change in net assets: 18,746 operating income + 87,365 special items = 106,111; opening 233,912 to closing 340,023. FY2008 D: 5,915 operating income - 233,826 LCDI distribution - 44 extinguishment loss = -227,955; closing 112,068. FY2008 distribution agrees with state auditor cash $233,825,960 rounded to thousands (not interest credits). The FY2007 gain and FY2008 distribution occur in different fiscal years. B anticipated reduction in capital cushion but did not anticipate transfers alone would prevent ongoing operations; this is a dated expectation, not a guarantee or current financial conclusion.

## Litigation negative control

C pp.42–43 independently confirms the August 9, 2007 borrower asset-diversion action was dismissed at plaintiffs' request in late November. B pp.13–14 provides September 5 preliminary injunction motion, September 11 denial, October 22 dismissal motion by Authority, November 15 plaintiffs' motion for dismissal without prejudice. Issuer disputed allegations and expected no material adverse bond-security impact from potential refiling while acknowledging uncertainty. No merits disposition established. Docket number, actual dismissal order, refiling and subsequent adjudication unknown.

This is NOT the April 12, 2007 state auditor closed-minutes subpoena action. C separately repeats the statutory meeting-access recommendation, and reports the Authority's contrary compliance position. [Section 173.365](https://revisor.mo.gov/main/OneSection.aspx?section=173.365) currently displays effective August 28, 1994; [2009 codification](https://law.justia.com/codes/missouri/2009/t11/c173/173_365.html) corroborates text. The later December 2007 summary supplies no disposition of the subpoena litigation. Do not treat the November dismissal as production of records or resolution of inspection rights.

## Reproduction and boundaries

```js
const checks=[1553565-1449346===104219,104219-12863===91356,91356-3991===87365,18746+87365===106111,233912+106111===340023,5915-233826-44===-227955,340023-227955===112068,215775+30000===245775,75000+75000===150000,Math.round(3825960/1000)+230000===233826];
if(!checks.every(Boolean))throw Error("arithmetic failed");
```

Ten deterministic assertions executed and passed. HPK–GER, HM87/JM76: observed payment and authority/consent records distinct. GH83/Î_N: loan sale carrying accrued interest is not a measured borrower capitalized-interest amount. Rights-first Delta Bingo, Round 7 at-the-money and no backdating: contemporaneous authorization precedes later valuation and disclosure. No borrower harm, security loss, scienter, standing or operative securities claim established. 105.1 remains qualitative materiality signal. Next records: executed 11th Resolution amendment, senior consent and rating confirmation, trustee release and transfer ledgers, loan-sale agreement and bond redemption schedules, separate Cole County docket dispositions. Missouri State Auditor/Office of Administration and municipal disclosure/trustee records are distinct sources; no external demand made.

Coverage this run: Supreme Court orders index, FSA announcements index, reproduced Havens and nursing docket, targeted recent court/issuer/state/advocacy search. No verified new urgent event; not exhaustive. FRED DGS10 unchanged (4.93%, Dec 10 observation, Dec 11 release, next Dec 14); NY Fed ACM page separately checked, no current numerical input recovered. Spot unchanged. No independent task changes.
