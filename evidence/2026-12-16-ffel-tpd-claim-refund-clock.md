# FFEL TPD: historical burden bridge and claim/refund routing

Reviewed 2026-12-16; historical recovery, not a new discharge, claim, correction or payment. Extends [TPD PRA renewal](2026-12-16-tpd-pra-renewal-representation-clock.md) and [SSA notice correction](2026-12-14-ssa-tpd-matching-correction-and-refund-clock.md). Parent 4281e2ab9eb8179fac1a7d0a929275f664d60ccf. No private records.

## Original sources and dates
- [2019 interim final rule](https://www.govinfo.gov/content/pkg/FR-2019-11-26/html/2019-25813.htm), 84 FR 65000, published November 26, 2019, PRA section: estimated 10,000 VA applications and 5,000 hours removed through application-free processing.
- [2021 final rule](https://www.govinfo.gov/content/pkg/FR-2021-08-23/pdf/2021-18081.pdf), FR Doc 2021-18081, docket ED-2019-FSA-0115, filed August 20, 2021 08:45 as printed, published August 23; effective July 1, 2022, early implementation designated September 30, 2021 (p.46973). Page 46980 and 46982 images inspected. Original first availability and byte hash unknown. Page 46980 reports 23,171 SSA-based applications received in 2020, distinct from an estimated future reduction.
- [OIRA 202108-1845-005](https://www.reginfo.gov/public/do/PRAViewICR?ref_nbr=202108-1845-005), September 9, 2021 conclusion; [202306-1845-007](https://www.reginfo.gov/public/do/PRAViewICR?ref_nbr=202306-1845-007), June 28, 2023 conclusion. Inventory and burden summary. [2026 renewal public-inspection PDF](https://public-inspection.federalregister.gov/2026-25595.pdf), docket ED-2026-SCC-3565, pp.1–4 images inspected, filed December 15, published December 16; [published text reproduction](https://regulations.justia.com/regulations/fedreg/2026/12/16/2026-25595.html) specifies February 16, 2027 comment close. Prior renewal record already covers this notice; not a newly identified deadline.
- [34 CFR 682.402](https://www.law.cornell.edu/cfr/text/34/682.402), retrieved December 16, 2026, (a)(4)–(5), (c)(3), (c)(7)–(10), (h)(1). Current displayed text, not a dated execution record.

## Denominator and rounding
OIRA September 2021 inventory decreases from 244,800 responses / 122,400 hours to 221,629 / 110,814. This reconciles to the SSA reduction of 23,171 responses / 11,586 rounded hours, not an additional subtraction of the VA estimate already discussed in the 2019 rule. The 2023 clearance then removes 160,000 responses and 80,000 hours for post-discharge monitoring; 61,629 / 30,814 remain. The 2026 proposal retains the response count and prints 30,815 hours. These are form-burden objects, not the count of unique eligible borrowers or performed discharges.

2021 p.46980 VA table prints hourly cost heading $28.18, 5,000 hours and $140,000 cost reduction. Multiplication at the printed rate yields $140,900, a $900 difference. The SSA table's 11,586 hours at that rate rounds to the printed $326,493. Preserve printed values; $140,900 is a conditional recalculation, not an agency correction or loss. Different wage basis or carryover of prior estimates may explain the difference; workpaper unavailable.

## FFEL authority and performance
Under the current displayed section 682.402(c)(9)–(10), qualifying VA/SSA data triggers an ED eligibility notice and an opt-out branch. If not declined, ED approval notice directs the holder to file a disability claim; payment depends on applicable claim conditions including 682.406. The guarantor pays the holder and discharges the VA-based loan or assigns the SSA-based loan to ED for discharge. Federal reimbursement follows guarantor payment. The holder's refund duty upon claim receipt uses the VA determination effective date or ED receipt of qualifying SSA data, respectively, including payments on the cutoff day. In contrast, (c)(7)(i)(C) for an approved application uses payments after the specified certification/SSA receipt date plus post-claim payments. Preserve the boundary and cohort; (c)(8) also displays legacy language, so verify applicable vintage rather than merging provisions. The 2021 rule's p.46982 already separates the two automatic branches and their payment recipients. Its summary p.46973 refers broadly to VA/SSA determination dates; operative FFEL text instead keys SSA to ED receipt. Do not substitute summary language for text.

Section 682.402(a)(4)–(5) separately conditions claims on enforceability and requires return to ED of claims paid on obligations subsequently determined unenforceable. This is not the same transfer as a holder-to-payer refund. Under (c)(7)(ii), on denial ordinary lender capitalization is subject to 682.202(b); a guaranty agency acting as lender cannot capitalize the accrued interest during that suspension. No actual capitalization or guarantee claim established. No blanket inference for all FFEL facilities.

HM87/JM76 / HPK–GER: notice, election, approval, claim eligibility, claim payment, reimbursement, assignment, discharge and refund performance remain separate. GH83/Î_N: preserve actual accrued and capitalized balances separately. Rights-first Delta Bingo and Round 7: no retroactive event dating, no presumed strike, no treatment of entitlement as a paid claim. No specific security or actual guarantee agreement mapped. No inference of fraud, loss or actual remedy failure.

## Reproduction
```js
const checks=[244800-23171===221629,122400-11586===110814,
221629-160000===61629,110814-80000===30814,10000*30===300000,
5000*2818-140000*100===90000,Math.round(11586*2818/100)===326493,
23171*30===695130];
if(!checks.every(Boolean))throw Error("reconciliation");
```
Eight assertions passed. Monetary integer units cents. Missing: actual claim submission and acceptance timestamps, guarantor payment, ED reimbursement, assignment, holder refund and recipient ledger, applicable guarantee contract, security mapping, actual capitalization, workpapers supporting burden costs. All unknown rather than zero. ED/FSA financial-partner oversight and guarantor claim review are distinct from OIRA burden review. No external action.

Coverage: README, major-answers corrections, both spot files, recent commits and targeted evidence searches checked. FRED December 15 DGS10 4.84%, displayed December 16 15:16 CST, unchanged; NY Fed ACM landing and workbook separately attempted, numerical file unrecovered. No spot update. Targeted judicial, DOJ, ED/FSA, OIG/GAO, issuer/SEC, advocacy and six-state searches yielded no additional verified urgent operative event. Live docket, state and issuer coverage incomplete; OIG December 15 report body remains inaccessible. Other monitoring tasks unchanged.
