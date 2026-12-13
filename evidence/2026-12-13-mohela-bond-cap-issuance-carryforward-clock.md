# Missouri bond-cap allocation — issuance and carryforward clocks

Reviewed 2026-12-13. Historical legal/record recovery, not a new issuance, adjudication or disclosure correction. Extends [conditional agreement/cap vintages](2026-12-13-mohela-lcdi-conditional-agreement-cap-vintages.md) at 49939f2a953fa0e3d898bb33d20e2146b057420e. No private data.

## Operative record gates

The general Missouri process is distinct from the special 2014–2021 reduction under [§173.385(4)](https://revisor.mo.gov/main/OneSection.aspx?section=173.385) (effective 2007-08-28). Revisor effective dates below; first online availability unknown.

| Gate | Rule and record to recover |
|---|---|
| Application | [§108.510(1)](https://revisor.mo.gov/main/OneSection.aspx?section=108.510), effective 1995-08-28: signed project application before issuance. |
| Approval | [§108.512(1)–(2)](https://revisor.mo.gov/main/OneSection.aspx?section=108.512), effective 1988-01-01: notice within ten business days; ordinary expiry at earliest of prescribed period (normally 60 days), surrender, or December 18 11:59 PM CST, subject to authorized exceptions. |
| Extension | [§108.518](https://revisor.mo.gov/main/OneSection.aspx?section=108.518), effective 1988-01-01: ordinary request received at least five days before initial expiry; discretionary extension ordinarily up to 30 days, subject to December 18 and surrender; subsection 2 separately permits extension through December 31 for December 18 expiration. |
| Certification | [§108.520](https://revisor.mo.gov/main/OneSection.aspx?section=108.520), effective 1988-01-01: director provides §146 certification on or before issuance for unexpired allocation. |
| Carryforward | [§108.522](https://revisor.mo.gov/main/OneSection.aspx?section=108.522), effective 1991-08-28: from December 15 discretionary approval of written request for unused approved allocation/extension; authorized signed election filed with director and IRS before calendar year end under Missouri text. Qualified student loan bonds expressly eligible. |
| Actual issue | [§108.526](https://revisor.mo.gov/main/OneSection.aspx?section=108.526), effective 1988-01-01: issuer reports amount by next business day, confirms in writing postmarked within five calendar days. |
| Enforcement | [§108.528](https://revisor.mo.gov/main/OneSection.aspx?section=108.528), effective 1988-01-01: forfeiture of future allocations is discretionary, not automatic. |

[Missouri DED current program](https://ded.mo.gov/programs/business/private-activity-bond-allocation-program), process steps 1–8, independently corroborates separation of authorization, closing and reporting; current application platform introduced January 1, 2024, not historical workflow evidence. Current statewide 2026 ceiling shown as $846,523,035; MOHELA-specific 2026 allocation unknown. The December 15, 18 and 31, 2026 statutory dates are general issuer process dates, not borrower deadlines or verified pending MOHELA transactions.

## Federal vintage cross-check

[IRS Form 8328 rev September 2011](https://www.irs.gov/pub/irs-prior/f8328--2011.pdf), pp.1–2, Part II lines 1–7/11, Purpose and When To File, and [rev August 2022](https://www.irs.gov/pub/irs-pdf/f8328.pdf), same locators (all four page images inspected), distinguish unused volume cap, election for student loan bonds, and issuance in the subsequent three calendar years. Both identify the general federal filing deadline as the earlier of February 15 following the excess-cap year or actual issue date using the carryforward; Missouri's earlier year-end statutory text is a separate gate. Do not resolve their interaction for a particular filing without dated election and applicable law. Form 8328 instructions distinguish irrevocable elections and VCAP correction from an amended filing. No completed return recovered. [IRS Form 8038 instructions rev September 2025](https://www.irs.gov/instructions/i8038), Part VIII lines 47–48, distinguish issuer allocation and issue amount subject to cap; state certification attached as applicable. Use historical form revisions for historical issues. Original 2007 Form 8328 revision and completed returns unrecovered.

## Application to historical record

Prior evidence transcribes [FY2007 continuing disclosure p.13](https://www.mohela.com/dl/common/publicInfo/investorInformation.aspx?idx=8#page=13): $150m allocated, $75m used August 22, $75m carryforward December 17, 2007. These issuer representations are not independently verified cash or filings. Arithmetic residual $75m, consistent with reported carryforward; not additive to the allocation. A valid 2007 election would ordinarily have covered 2008–2010, not 2014; a valid 2021 election could ordinarily cover 2022–2024. The latter illustrates why termination of the special reduction window does not necessarily terminate all subsequent usage effects. No actual 2021 election inferred. No current facility spread, interest savings, borrower burden, or loss measured.

Reproduce (USD integer, calendar year):
```js
const checks=[150000000-75000000===75000000,2007+3===2010,2021+3===2024,2026+3===2029];
if(!checks.every(Boolean))throw Error("check failed");
```
Four checks passed (arithmetic only). To establish benefit and incidence, obtain DED 2005–06 numerator/denominator records, 2013–21 reduction workpapers and allocation/extension notices, signed carryforward elections with delivery/approval dates, dated certifications, actual issuance reports and corresponding official statements, closing and trustee records through relevant carryforward windows. Exact CUSIPs, actual usage, lawful access to completed tax records and borrower-level causal incidence remain unknown. DED records and publicly available municipal disclosures are the inspection lane; no presumption that IRS filings are public. No external request submitted.

HPK–GER/HM87/JM76: authorization, election, dated performance and correction remain separate. GH83/Î_N not estimated; rights-first Delta Bingo and Round 7 no backdating. No allegation of reporting violation, improper allocation, scienter or fraud. No quantified subsidy or risk weight.

Coverage: targeted recent indexed court, ED, state, SEC and advocacy searches (not full docket or state-by-state retrieval); no new urgent disposition verified. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) still 4.93% observation Dec 10, displayed update Dec 11 15:16 CST, next release Dec 14; [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately inspected, current numerical observation/release unrecovered. Spot unchanged, no monitoring settings changed. No source-byte fingerprints.
