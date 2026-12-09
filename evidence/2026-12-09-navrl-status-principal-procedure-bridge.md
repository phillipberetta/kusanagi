# NAVRL 2026-A/B/C — active status, term and principal reconstruction

Reviewed 2026-12-09. Historical procedural comparison, not a new issuer event. Extends [instruction vintages](2026-12-08-navrl-instruction-vintages.md), [frequency bridge](2026-12-07-navrl-frequency-bridge.md) and [NAVSL capitalized-interest bridge](2026-12-07-navsl-capitalized-interest-bridge.md). Parent de918ace2581ea1df352e8591398903edabeb548. No earlier record revised.

## Exact procedure vintages and boundaries

- [A: SEC accession 0000929638-26-000538, Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/2057701/000092963826000538/exhibit99-1.htm), Exhibit B pp. B-1–B-2; cutoff 2025-12-30, tape Jan 3, report Feb 2, 2026; 7,502 intended loans, 332 sampled.
- [B: SEC accession 0000929638-26-002175, Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/2057701/000092963826002175/exhibit99-1.htm), Exhibit B pp. B-1–B-2; cutoff May 11, tape May 14, report June 4; 7,157 intended loans, 333 sampled.
- [C: SEC accession 0000929638-26-004239, Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/2057701/000092963826004239/exhibit99-1.htm), Exhibit A pp. A-1–A-2 and report pp. 1–5; cutoff Oct 5, tape Oct 16, report Nov 6; 11,357 intended loans, 359 sampled. All dates 2026 unless stated. Exact filing acceptance, first availability and source-byte hashes not recovered. Do not treat report date as filing date.

All three define active status using disjunctive alternatives: current status RPMT with D0000; FORB/FORD/SSFP with P0000; STAT not starting with P; or first active date strictly before cutoff. The last alternative can hold even where current payment status differs. The code labels are preserved; no unsupported field-domain dictionary. Active is not equivalent to repayment, receipt of money, absence of deferment or enforceability. For known fields only, the synthetic examples below illustrate literal alternatives; missing fields remain unknown, not false. Need source timestamps, field invariants and actual route frequencies.

The remaining-term computation divides elapsed days from cutoff to the prescribed endpoint (one month beyond maturity or indicated status-change date) by 30.4375; subtracts one if cutoff strictly exceeds the due date. Each report permits one month of difference for this attribute. The due-date adjustment itself is one month, so that threshold can absorb the entire difference from omitting that branch in an otherwise identical synthetic calculation. This is a sensitivity test, not proof of omitted adjustment, and rounding conventions and actual match routes remain unrecovered. Dollar and first-payment date tolerances are $1 and two days respectively; not authority to modify contract terms.

Principal fallback comparison: after the first three balance comparisons, A Exhibit B p. B-2 step d(ii) offers an alternative direct principal field from CARES in addition to reconstruction using the first payment net of calculated interest. B and C's corresponding steps give only the interest-based reconstruction; no CARES occurrence found in their extracted exhibits. This describes printed instructions, not proof a system was discontinued. The printed interest formula does not state its rate-unit/day-count normalization there. Do not supply a denominator or assume payment timing from the field label. All three also refer to fees/capitalized interest, disbursements and adjustments, retro-processing and principal paid from payment history. The text's adjustment signs require actual transaction semantics; do not treat a return or negative adjustment as necessarily a second subtraction. No per-loan ledger, legal authority, or branch-specific dollar totals recovered.

## Independent downstream representations

[KBRA November 12 preliminary](https://www.kbra.com/publications/jDdqyJTp/kbra-assigns-preliminary-ratings-to-navient-refinance-loan-trust-2026-c) and [November 25 final](https://www.kbra.com/publications/HNrmSXPn/kbra-assigns-ratings-to-navient-refinance-loan-trust-2026-c?format=web), collateral paragraphs, both use Oct 5 statistical cutoff. Approximate pool increases from $742m to $991.07m as documented previously; weighted-average original/remaining terms change 163/160 to 162/159 months; reported WA borrower income $202,938 to $202,569; repayment share displayed as 96.7% in both. No inference that preliminary assets are a strict subset, that the displayed share is exact, or that the change is a time-series payment outcome. Income is not one of C's listed tested attributes (pp.3–4); no conclusion on income verification by other parties. Loan Status AUP agreement alone does not validate KBRA repayment classification or actual cash. C reports no exceptions under its defined procedures; the earlier three frequency mismatches treated as nonexceptions remain separately documented.

[Morningstar DBRS November 25](https://dbrs.morningstar.com/research/494487/morningstar-dbrs-finalizes-provisional-credit-ratings-on-navient-refinance-loan-trust-2026-c), rating rationale and solicitation paragraphs, independently identifies three fixed-rate classes totaling $911.98m and distinguishes covered note interest/principal from interest on unpaid prior-distribution interest, outside that rating scope. It describes expected legal opinions on sale and security interest; it does not supply executed documents, and states it lacked access to internal accounts, management and other relevant internal documents. This corroborates issuance size and a distinct market-claim perimeter, not the KBRA collateral metrics or the AUP's source validity. CUSIPs, executed recourse, actual close and final population linkage unknown.

## Reproduction

Nine checks passed using the following synthetic predicates and published integer values (not actual accounts):
```js
const active=(s,m,p,a)=>(s==="RPMT"&&m==="D0000")||
 (["FORB","FORD","SSFP"].includes(s)&&m==="P0000")||!p||a;
// p: known STAT starts P; a: known first active strictly before cutoff
const checks=[active("FORB","P0000",true,false),
 active("OTHER","OTHER",true,true),!active("OTHER","OTHER",true,false),
 365.25/12===30.4375,
 Math.abs((365.25/30.4375-1)-365.25/30.4375)===1,
 841850000+31850000+38280000===911980000,
 202938-202569===369,163-162===1,160-159===1];
if(!checks.every(Boolean)) throw Error("reconciliation");
```

HPK–GER / HM87–JM76: distinguish authorized loan terms, dated servicing input, reconstructed status and balance, final collateral, exact note representation, owner/servicer/recourse and actual performance. GH83/Î_N: no duplicate addition of capitalized interest; unknown lawful amount and timing. Rights-first Delta Bingo preserves correction and dispute rights; Round 7 no backdated facts or implied trade. No borrower harm, scienter, loss causation or disclosure violation established; benign procedure changes and different statistical definitions remain plausible. Next gate: final tape crosswalk, full rating report definitions, effective-date and payment event history, actual match path and original contract, CUSIP and waterfall, correction dissemination. SEC ABS disclosure oversight distinct from state consumer/contract remedies. No external action or personal data.

Coverage: inspected README, major answers, spot, evidence listing and recent main commits. Targeted Havens/Missouri, Supreme Court/DOJ, FSA, issuer, advocacy and six-state searches yielded no newly verified urgent event; OIG/GAO and comprehensive dockets not independently refreshed this pass. Dec 9 SLM 2006-7 auction result still unrecovered. FRED DGS10 Dec 7 5.01%, release Dec 8 15:16 CST, confirmed H.15 Dec 8 release; no later release recovered. NY Fed ACM landing page separately checked, no numeric observation or release recovered. No spot change or other task changes.
