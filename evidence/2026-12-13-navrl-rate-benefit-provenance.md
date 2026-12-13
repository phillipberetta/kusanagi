# NAVRL 2026-A/B/C — fixed/variable classification and conditional rate benefits

Reviewed 2026-12-13. Historical procedural extension, not new issuer news. Base c34616e0e09b7dd79d617d4e5adc2e40df61cb64. Supplements [instruction vintages](2026-12-08-navrl-instruction-vintages.md), [status/principal bridge](2026-12-09-navrl-status-principal-procedure-bridge.md) and [frequency bridge](2026-12-07-navrl-frequency-bridge.md). No reported exception count or previous observation changed.

## Source perimeter

| Series | Collateral cutoff | Tape delivery | Report date | Intended loans / selected |
|---|---|---|---|---|
| A | 2025-12-30 | 2026-01-03 | 2026-02-02 | 7,502 / 332 |
| B | 2026-05-11 | 2026-05-14 | 2026-06-04 | 7,157 / 333 |
| C | 2026-10-05 | 2026-10-16 | 2026-11-06 | 11,357 / 359 |

Sources: SEC [A, 0000929638-26-000538, Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/2057701/000092963826000538/exhibit99-1.htm), pp.3–4 and Exhibit B p.B-1; [B, 0000929638-26-002175, Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/2057701/000092963826002175/exhibit99-1.htm), pp.3–4 and Exhibit B p.B-1; [C, 0000929638-26-004239, Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/2057701/000092963826004239/exhibit99-1.htm), pp.3–4 and Exhibit A p.A-1. B acceptance June 8 11:03:40 as displayed in [index](https://www.sec.gov/Archives/edgar/data/2057701/000092963826002175/0000929638-26-002175-index.htm) per previous record; C index again inaccessible. First availability, actual supplied bytes and individual source timestamps remain unknown. C's October 27 mapping and November 5 frequency support are separate deliveries. A's one frequency exception and C's three initial frequency nonagreements classified as nonexceptions are unchanged.

All three instruction exhibits map the initial strategy-code character to fixed (E/D) or variable (V/R). A/B's attribute tables list the agreement and mapping for loan type, while C also explicitly references the instructions. The instructions already existed in A/B: this is a table-reference difference, not evidence of a new economic classification or an omitted test. Other prefixes and missing fields are not classified by the printed rule. The common rate comparison lists servicing history, original statement rates, automatic-payment status, borrower benefits and calculated annual cash rate. The stated reporting tolerances are one dollar, two days for first payment date, and one month for remaining term; no separate numeric interest-rate tolerance is specified in the definition. Do not apply the dollar tolerance to a rate. The common original-balance fallback when FDR information is absent includes mapping-file financed amount, deposits and returned proceeds; its printed field list is not proof of remitted cash, transaction sign convention or a particular arithmetic route.

## Independent cross-check and analytical fixture

[Earnest help, rate difference](https://help.earnest.com/hc/en-us/articles/17479512655895-Why-is-my-Interest-Rate-Different-on-the-Loan-Agreement-General-Questions) differentiates the application display including a 25 bp conditional automatic-payment reduction from the undiscounted agreement/final disclosure. [Earnest enrollment help](https://help.earnest.com/hc/en-us/articles/360056933654-How-Do-I-Enroll-in-Auto-Pay-for-the-Discounted-Rate-Repaying-Your-Loans) describes maintenance of enrollment and warns that display can lag up to five calendar days. [MOHELA private-loan servicing](https://servicing.mohela.com/Content/pages/LoanServicing/PrivateStudentLoans.aspx), Forbearance and Deferment sections, separately describes conditional benefit suspension and program-dependent terms. These public pages are undated as retrieved Dec 13; they corroborate the distinction, not the historical terms of any sampled loan. [CFPB Regulation Z §1026.47](https://www.consumerfinance.gov/rules-policy/regulations/1026/47/) separates applicable offered rates and fixed/variable type; the [withdrawn guidance register](https://www.consumerfinance.gov/compliance/guidance/withdrawn-guidance/) records withdrawal of the 2020 private-education refinance advisory opinion on May 12, 2025. Apply actual statutory/regulatory coverage and current operative law separately, not the withdrawn opinion as current binding authority.

A fixed-base loan can have a conditional effective rate without being an indexed variable-rate loan. Illustrative base 600 bp with known active discount yields 575 bp, inactive 600 bp; unknown activation stays null. With static synthetic $100,000 principal, 30 days, simple actual/365 assumed solely for this fixture, difference is $20.55 rounded cents (annualized $250 at constant principal). Not an amortization calculation, assessed interest, actual payment, capitalized interest, legal injury, portfolio exposure or a market gamma calculation. No actual day count, discount effective dates or balances recovered. Do not use this assumed denominator to supply the missing unit normalization in the AUP principal reconstruction.

Reproduction (12 checks passed):
```js
function classify(s) {
  if(typeof s!=="string"||!s.length)return null;
  return "ED".includes(s[0])?"fixed":"VR".includes(s[0])?"variable":null;
}
function rate(base,active) {
  return active===null?null:base-(active?25:0);
}
const checks=[classify("E")==="fixed",classify("D")==="fixed",
classify("V")==="variable",classify("R")==="variable",
classify("X")===null,classify("")===null,classify(null)===null,
rate(600,true)===575,rate(600,false)===600,rate(600,null)===null,
100000*25*30===75000000,
Math.round(100000*25*30/365/10000*100)===2055];
if(!checks.every(Boolean))throw Error("fixture");
```

## Downstream and rights-first boundary

[DBRS Nov 25 final ratings](https://dbrs.morningstar.com/research/494487/morningstar-dbrs-finalizes-provisional-credit-ratings-on-navient-refinance-loan-trust-2026-c) identify all three note classes as fixed rate, not the underlying loan mix. [KBRA Nov 25 final](https://www.kbra.com/publications/HNrmSXPn/kbra-assigns-ratings-to-navient-refinance-loan-trust-2026-c?format=web) describes approximately $991.07m of refinance collateral as of Oct 5 and the review of operative agreements; the public announcement is not the full agreements, loan-level rate mix, hedge schedule, waterfall or CUSIP allocation. No verified contradiction or quantified loss.

HPK–GER / HM87 / JM76 / GH83: distinguish contracted base rate and index rule → dated eligibility and election → authorized servicer activation/termination → effective accrual and cash application → any authorized capitalization → owner/recourse and trust asset → exact note representation → payment and remedy. A benefit-state transition is not an exogenous market move. No retrospective strike authorization. The most important missing link is the contemporaneous agreement/disclosure and dated benefit-state history reconciled to actual accrual, payment and final collateral; match route, balances, security-specific spread, beneficiary and liability bearer remain unknown. No inference of fraud, scienter, reliance, loss causation or federal portfolio exposure. No private data or outreach.

