# Nelnet successor-order option and COD funding vintages

Reviewed January 1, 2027 Central; base deebad3bc568586c761600a1292fabf278ac1018. Historical December action metadata recovered now, not January 1 execution. Supplements [December 31 predecessor-order record](2026-12-31-nelnet-year-end-change-request-and-award-vintages.md). Scope: Nelnet Servicing LLC, FSA acquisitions, Nebraska, USDS IDIQ 91003123D0005, O&M order 91003126F0022. Do not aggregate predecessor and successor as if distinct borrower exposures.

## Independently retrieved reproductions of federal award metadata

- [SpendQuery, data as of December 27](https://spendquery.com/award?id=CONT_AWD_91003126F0022_9100_91003123D0005_9100), Every action, P00023 dated December 22: replacement and reported exercise of option-period-1 CLINs, +$66.51m (rounded). [INSIDER, older rendered vintage](https://www.theinsiderterminal.com/terminal/government/award/CONT_AWD_91003126F0022_9100_91003123D0005_9100), timeline P00023, last modified December 23, verified December 28, corroborates date, description and rounded amount. [December 29 transaction-data reproduction](https://wheredoourtaxesgo.com/recipients/nelnet-servicing-llc), itemized award, same action and description, displays $66,507,233 (whole-dollar precision). This is a reported incremental obligation, not a cash outlay or verified option instrument. All distributors cite the same federal upstream.
- [HigherGov, status and obligations](https://www.highergov.com/contract/91003123D0005-91003126F0022/) last modified December 28: $281.2m obligated, $477.7m potential, $196.5m unfunded difference; current end December 31, 2026 and potential end December 31, 2027. Its exact potential value and backlog are $477,671,987 and $196,521,034. [GovChime, award facts](https://www.govchime.com/market-intelligence/awards/CONT_AWD_91003126F0022_9100_91003123D0005_9100) reports latest action December 28 and exact displayed obligations $281,150,953, potential $477,671,987. [Three Rivers, data and page refresh December 30](https://www.threeriverssolutionsllc.com/agencies/department-of-education), recompete watch row, independently reproduces $281,150,953 and current end date. No original P00025 or later executed amendment recovered; no inference of termination, renewed performance or procurement lapse from end-date metadata.
- Earlier vintages: SpendQuery December 27 displays $279.06m transaction-derived obligations, $279.14m exercised/current value, $475.66m potential; [NicheDB raw award reproduction](https://nichedb.dev/i/75505529) displays award amount $279,137,237.40, internal award ID 125657684, undated ingestion. Earlier FedSift/LeadPulse display $210.7m rounded. The earlier figures are retained separately; publication/first availability and exact field measurement dates unknown. Do not identify a diagnostic cross-vintage difference with a single modification.
- [Official USAspending award](https://www.usaspending.gov/award/CONT_AWD_91003126F0022_9100_91003123D0005_9100/) rendered navigation only; both award API by generated ID and by numeric ID failed. Source bytes, original transaction cents and signed modifications not acquired.

## Related implementation lead

SpendQuery P00024 (December 23) alone displays $1.89m rounded for CR 11142, COD loan-limit logic and CLIN 3AA funding. Amount and Nelnet-specific modification text lack independent transaction corroboration. Separately, [HigherGov Accenture 91003125C0013](https://www.highergov.com/contract/91003125C0013/), P00033 December 11, reports an undefinitized CR 11142 action for COD, NSLDS and customer service with zero incremental obligation on that action. [Govly award reproduction](https://app.govly.com/public/awards/CONT_AWD_91003125C0013_9100_-NONE-_-NONE-) corroborates the CR identifier and system scope but not the date or amount. Treat the two awards as separate instruments; common CR number suggests a cross-system dependency, not identical work, authority or double payment. Exact CIP/credential logic, effective ruleset, test cases, acceptance and actual origination/disbursement remain unknown. P00024 remains a lead, not an independently validated transaction amount.

## Reproduction

Displayed dollar arithmetic only:
```js
const checks=[477671987-281150953===196521034,
 Math.round(281150953/477671987*100)===59,
 Math.round(66507233/10000)/100===66.51,
 Math.round(281150953/100000)/10===281.2,
 Math.round(477671987/100000)/10===477.7,
 28115095300-27913723740===201371560];
if(!checks.every(Boolean))throw Error("reconciliation");
```
Six assertions executed. Last difference ($2,013,715.60) compares displayed newer obligation with older award amount only; not a reconciled transaction, overpayment or loss. No amount assigned to unrecovered inputs.

## Trace and competence

HPK–GER/HM87 pp.312–313/JM76 Figs.2/4: recover executed option modification and CR scope, contemporaneous CO authority, delivery and acceptance, tested loan-limit logic, actual cohort-specific COD/NSLDS posting, disbursement and correction. GH83/Î_N and Round 7: no inferred capitalization, backdating, payment, exposure or entitlement change. FSA acquisition and COD oversight are distinct from borrower-level relief. No CUSIP or private data implicated. No change to CONTRACT annex (different 2024 master modification) or spot. No independent monitoring changes.
