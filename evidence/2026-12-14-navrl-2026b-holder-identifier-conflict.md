# NAVRL 2026-B — holder reporting, issuer-name conflict and identifier crosswalk

Reviewed December 14, 2026; base 0ecb4f79b06c716de9ab320bf25be305e98eeb1e. Historical recovery, not a new trade, amended filing or finding of misconduct. Extends [first-sale disclosure clock](2026-12-14-navrl-first-sale-disclosure-clock.md) and prior NAVRL diligence evidence. No previous source values revised.

## Primary observations (USD)

- [Voya Separate Portfolios Trust, Voya VACS Series SC Fund, Form N-PORT](https://www.sec.gov/Archives/edgar/data/1392116/000094040026049463/xslFormNPORT-P_X01/primary_doc.xml), accession 0000940400-26-049463, series S000079626. Part A.2–3, B.1, C.1–2, C.6, C.8–9 (retrieved lines 21506–21566), signatures. Measurement September 30, 2026; signed November 30; filing/acceptance and first public availability not independently recovered from index. Item C.1(a) names NAVIENT REFINANCE LOAN TRUST 2026-A; C.1(c) gives NAVRL 2026-B A; CUSIP 63943PAA0, ISIN US63943PAA03. Preserve both original strings. Reported principal $621,107.86; fair value $607,620.94; 0.368273884799% of fund net assets $164,991,590.52. Fixed annual rate 5.07%, maturity 2056-06-15, level 2, restricted security No.
- [NYLIM VP Balanced Portfolio Form N-PORT](https://www.sec.gov/Archives/edgar/data/887340/000207169126019486/xslFormNPORT-P_X01/primary_doc.xml), accession 0002071691-26-019486, series S000009437; Part A.2–3, B.1, C.1–2, C.6, C.8–9 (lines 16021–16080), signatures. [EDGAR index](https://www.sec.gov/Archives/edgar/data/887340/000207169126019486/0002071691-26-019486-index.htm): measurement June 30, signed July 30, filed August 24, accepted 14:40:16 as displayed; first availability unknown. Issuer name Navient Refinance Loan Trust; title explicitly Series 2026-B, Class A. Same CUSIP, ISIN, fixed 5.07%, maturity and level 2. Restricted security Yes. Principal $290,000.00; fair value $289,928.28; 0.083295090615% of net assets $348,073,671.40.
- Negative control: [separate Form N-PORT](https://www.sec.gov/Archives/edgar/data/315554/000119312526438032/primary_doc.xml), accession 0001193125-26-438032, indexed CUSIP 63943HAA8, ISIN US63943HAA86, title NAVRL 2026 A A 144A, fixed 4.50%, maturity 2056-01-18. Indexed excerpt only; measurement date and filing index not recovered, so no amount or holding attribution used. Distinct from B. [B issuer ABS-15G](https://www.sec.gov/Archives/edgar/data/2057701/000092963826002175/navrl2026b_abs15g.htm) identifies the 2026-B trust but does not establish these holder records or all note identifiers.

## Inference, boundaries and reproducibility

Independent fund filings support a provisional B Class A mapping despite the Voya issuer-name field pointing to A. The likely metadata mismatch is not an issuer-confirmed correction; retain the original field, inferred normalized identity and unknown correction status separately. Restricted-security classifications also differ, but different funds and dates may involve different acquisition and resale circumstances; no legal finding. No aggregation across different measurement dates; no evidence of a transfer between these funds. Voya fair value is $13,486.92 below its reported principal, NYLIM $71.72 below its reported principal; these are accounting comparisons, not realized losses, borrower damages, collateral shortfalls or measured spreads. No actual investor purchase/sale date, payment, price or recourse derived. An additional indexed N-PORT excerpt accession 0000940400-26-049466 repeats the conflicting issuer name and title, but direct formatted/XML access failed; excluded from quantitative record pending primary recovery. No proof of independent data vendors or systemic prevalence.

Reproduction in integer cents and displayed percentage tolerances (six assertions passed):
```js
const p=62110786n,v=60762094n,nav=16499159052n;
const checks=[p-v===1348692n,29000000n-28992828n===7172n,
Math.abs(Number(v)*100/Number(nav)-0.368273884799)<1e-10,
Math.abs(28992828*100/34807367140-0.083295090615)<1e-10,
"US63943PAA03".slice(2,11)==="63943PAA0",
"63943HAA8"!=="63943PAA0"];
if(!checks.every(Boolean))throw Error("fixture");
```

HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4: security identity is an independent control before assigning beneficiary, recourse or valuation exposure. A metadata label must not reroute actual rights or operational payments. GH83/Î_N remains separate; rights-first Delta Bingo and Round 7 no-backdating; preserve theta uncertainty and gamma allocation. Next gate: issuer final offering/indenture and CUSIP schedule, custodian records and security master mappings, purchase/settlement dates, amendments and correction dissemination. SEC investment-company reporting competence distinct from ABS issuer disclosure and borrower contract remedies. Assess total mix, downstream use, contrary naming conventions and correction lineage; no inference of material misstatement, scienter, reliance, purchase/sale or loss causation. No external action.

## Coverage
README, review/corrections, evidence directory, recent main commits and both spot files inspected. Current targeted court/Supreme Court index, ED/FSA, DOJ, SEC, OIG/GAO, advocacy and six-state AG search screening did not establish an additional urgent disposition. Not full docket or institutional coverage. C ABS-15G index and complete submission inaccessible again. [FRED](https://fred.stlouisfed.org/series/DGS10) and [H.15](https://www.federalreserve.gov/releases/h15/) confirm December 11 4.88%, released December 14, FRED updated 15:16 CST; [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) checked separately, primary numerical observation and release vintage unrecovered. No spot or other task changes. Original source-byte hashes unavailable.
