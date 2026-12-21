# Sallie Mae Bank / Navient servicing: survival, deconversion and indemnity scope

Historical source recovery and qualification, reviewed December 20, 2026. Parent 5743c6026041bf6bc0a229ec60a0ca9844c3a45c. This follows [the separation-agreement record](2026-12-20-slm-navient-separation-deficient-loan-recourse.md) and does not replace it. No private records, no finding of breach.

## Sources and dates

- [Executed amended and restated Loan Servicing and Administration Agreement, SLM Exhibit 10.4](https://www.sec.gov/Archives/edgar/data/1032033/000119312514180442/d719399dex104.htm), accession 0001193125-14-180442, effective April 30, 2014; incorporated from the May 2, 2014 8-K. First agreement (Bank, not the separate Holder text appended to the exhibit), §§1.1(c), 6.1–6.2, 7.1–7.6 (printed pp.20–22), 8.2, 9.1 (p.23), 10.1–10.2 (pp.24–25). [Justia reproduction](https://contracts.justia.com/companies/slm-corp-1199/contract/392575/) independently corroborates clause text, not actual performance.
- [2023 10-K related-party note, R27](https://www.sec.gov/Archives/edgar/data/1032033/000162828024006382/R27.htm), accession 0001628280-24-006382, measurement December 31, 2023: reported servicing term extended to December 31, 2026 and summarized exclusion of subsequent legal reinterpretations.
- [2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1032033/000103203326000011/slm-20251231.htm), accession 0001032033-26-000011, measurement December 31, 2025, Item 1A and exhibit index 10.12: retains spin-off risk and incorporates the April 2014 servicing agreement by reference. Incorporation does not prove that every original provision remains unamended. Exact acceptance times, first availability, conformed agreement, and original bytes not recovered.

## Remedy branches

§7.1 provides successive annual renewals absent notice at least 90 days before expiration, after the initial four-year term. §7.3 requires an orderly deconversion schedule within 30 days of proper notice. §7.4 extends coverage for unremoved loans until removal if reasonable efforts have not completed transfer by termination. A 10% increase in then-effective fees after four months requires good-faith conduct and absence of servicer fault/negligence. §7.6 preserves pretermination liabilities and remittance duties and allows an additional 90 days after termination for guarantor reinstatement before purchase under §9 if unsuccessful. Neither the historical December 31 term nor its expiration is evidence of current termination, automatic fee accrual, or extinguishment of a borrower's rights.

§9.1(a) requires purchase of affected loans for an incurable material guarantee breach within 90 days of the earlier of discovery or guarantor rejection transmittal receipt. Continuing Servicer Default has a separate 30-day written-demand clock. Price includes unpaid principal, interest calculated using the guarantor-payment counterfactual, unpaid subsidy and special allowance, and amounts payable to the Secretary. The §9.1(b) partial-interest/subsidy-loss route is reimbursement rather than purchase, with 60-day or conditional 360-day clocks. Preserve the subcontractor inability-to-cure limb of §9.1(a) and the full-loss limitation on ordinary servicing breaches; do not assign a branch from an uninsured balance alone. §10.1(b)/§10.2 prevent duplicative bank recovery for the same §9.1 losses, with third-party claims excepted. §8.2 bank invoice setoff and §7.5 authorized account adjustments are distinct from borrower default and debt monetization.

## Correction / scope qualification

The prior record noted the 2023 annual report's broader legal-interpretation exclusion versus the 2014 Separation and Distribution Agreement §2.3(a)(ii)(A). The newly recovered servicing contract §10.1(b), however, excludes certain losses arising from changed governmental interpretations after its effective date, subject to prompt prospective correction. §§10.1(a) and (b) expressly preserve the indemnities under the separation and transition agreements. This is a documented alternative explanation for the annual report's summary, not a complete reconciliation: whether the description accurately conveys the distinct pre-separation restitution branch still depends on the particular liability, governing agreement and any amendments. Do not report an unqualified contradiction or an adjudicated misstatement. A prospective corrective duty is not proof of actual correction. The servicing contract's ordinary interparty liability cap is min(max(compensation previously paid, $2.5m), $10m), except willful misfeasance/bad faith; the contractual performance-measure materiality threshold (> $10,000 sole-proximate loss or persistent pattern) is not the SEC reasonable-investor test or a borrower-remedy threshold.

## Deterministic arithmetic (8 checks passed)

Conditional calendar illustrations if December 31, 2026 were the operative termination date and unamended original clauses applied; not verified deadlines:
```js
const days=(a,b)=>(Date.parse(b)-Date.parse(a))/86400000;
const cap=c=>Math.min(Math.max(c,2500000),10000000);
const checks=[days("2026-10-02","2026-12-31")===90,
days("2026-12-31","2027-03-31")===90,
days("2026-12-31","2027-04-30")===120,
cap(1000000)===2500000,cap(6000000)===6000000,cap(15000000)===10000000,
10000+300+40+60===10400,1000*110/100===1100];
if(!checks.every(Boolean))throw Error("fixture failure");
```
The four-month example uses calendar month-end convention; actual legal dates depend on operative instrument. Purchase fixture assumes principal 10,000, guarantor-basis interest 300, foregone subsidy/allowance 40 and separate Secretary repayment 60, no overlap. Fee fixture is a hypothetical then-effective fee of 1,000. None are actual amounts.

## Next evidence gate

Obtain current renewal/nonrenewal notice and receipt date, loan-level servicing schedule, actual removal and posting files, guarantor rejection/reinstatement records, correction action plan, Bank invoice and reimbursement/purchase settlement, current governing agreements and downstream representations. Current contractual term, affected loan count, current fees, actual purchase, actual borrower correction and any related security/CUSIP or exposure unknown; not zero. Distinguish Bank-held loans from legacy trust pools; no SLM 2003-1 linkage without actual asset schedule. ED/FSA FFEL oversight, bank supervisory authority and SEC issuer disclosure review are distinct. No external action.

HPK–GER nonmonetization, HM87 pp.312–313/JM76 Figs.2/4, GH83 capitalized-interest accounting without new Î_N interpretation, rights-first Delta Bingo and Round 7 ATM/no-backdating remain. No market input changed, no application code changed or full suite run.
