# NAVEL 2025-A / 2026-A — loan status versus repayment phase

Reviewed 2026-12-27; historical source recovery, not a new issuance, correction, or account event. Parent 9357226e89f20a6f36132a9ded414ec01ff9fbdf. Supplements [NAVEL frequency overlap](2026-12-23-navel-payment-frequency-overlap.md), [same-cutoff revision](2026-12-10-navel-2026a-amortizing-term-vintages.md), and [NAVRL status bridge](2026-12-09-navrl-status-principal-procedure-bridge.md). Targeted repository search for PPIOP returned no matches; search coverage is not exhaustive.

## Source comparison
- [NAVEL 2025-A, SEC accession 0000929638-25-002193, Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/2071239/000092963825002193/exhibit99-1.htm), Exhibit B pp. B-1, B-3; report signed June 6, 2025; April 27 cutoff, May 30 tape, population 23,871 (previously recorded).
- [NAVEL 2026-A, SEC accession 0000929638-26-001479, Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/2071239/000092963826001479/exhibit99-1.htm), Exhibit B pp. B-1, B-3; report and [ABS-15G](https://www.sec.gov/Archives/edgar/data/2071239/000092963826001479/navel2026a_abs15g.htm) signed April 13, 2026; March 2 cutoff, March 18 and April 12 deliveries, unchanged 25,149 intended loans and 360 selected records, reported agreement on both tapes. Exact SEC acceptance, first availability, file hashes, and actual branch counts unrecovered. 2025 independently corroborates the printed 2026 predicates, not its actual servicing data.

Both vintages distinguish two attributes. Loan Status uses CURR LOAN STAT on #EDH and MISC FIELD 2 on #BS3. Repayment Status uses CURR LOAN PHASE on #EDH and the same repayment-type field; for a post-cutoff change in Repayment Status it uses ORIG STMT STATUS on #ED2 corresponding to the immediately preceding cycle. The first repayment branch excludes DMIP and F*** and accepts F0025, FX025, SOIOP or an original blank. Repayment Status additionally accepts PPIOP. Both attributes separately list SSFP, SS** or FORP as repayment, and SSF* as forbearance, followed by fallback to the respective status/phase field. The exhibits vary the printed STAT/STATUS label in the Loan Status row; do not assume an undocumented alias. Under ordinary single-character wildcard interpretation, SSF* overlaps SS**; actual wildcard semantics, field domain and precedence are not recovered. Unlike the immediately following First Payment Date row, neither status row explicitly specifies priority until agreement. Ordered rules or mutually constrained field values could resolve the apparent overlap.

## Synthetic predicate fixture
Assume four-character status codes and one character per asterisk, solely for testing the printed alternatives. The same illustrative code can yield different branch flags when used as phase rather than status. A blank repayment type is a specifically enumerated original input; an unrecovered input is null. Flags indicate listed branches only, not actual classification; fallback returns the source field and is not simulated. Null handling is conservative. No sample identifier, actual mismatch, prevalence or dollar loss inferred.

```js
const common = new Set(["F0025","FX025","SOIOP",""]);
function flags(code, type, phase=false) {
  if (code===null || type===null) return null;
  const a=code!=="DMIP"&&!/^F.{3}$/.test(code)&&(common.has(type)||(phase&&type==="PPIOP"));
  const b=/^SS.{2}$/.test(code)||code==="FORP";
  const c=/^SSF.$/.test(code);
  return {repayment:a||b,forbearance:c};
}
const checks=[
 flags("SCHL","PPIOP").repayment===false,
 flags("SCHL","PPIOP",true).repayment===true,
 flags("SCHL","").repayment===true,
 flags("SCHL",null)===null,
 flags("SSFA","CT010").repayment&&flags("SSFA","CT010").forbearance,
 flags("FORB","CT010").repayment===false,
 flags("FORP","CT010").repayment===true,
 flags(null,"PPIOP",true)===null
];
if(!checks.every(Boolean)) throw Error("fixture");
```
Eight assertions executed. AUP agreement does not establish the legal meaning of a status, actual receipt or capitalization. In 2026 the report p.6 expressly excludes assurance on validity of supplied information, physical existence and legal interpretation. Procedure C's repeated sample is not independent evidence.

## Downstream claim / remedy
[DBRS May 4 final ratings](https://dbrs.morningstar.com/research/480259/morningstar-dbrs-finalizes-provisional-credit-ratings-on-navient-education-loan-trust-2026-a) describes Classes A-D and credit enhancement including a capitalized-interest account. No exact downstream status representation or CUSIP-level linkage recovered here. Next gate: dated EDH STAT/PHASE histories, BS3 type and ED2 prior cycle evidence, wildcard/precedence documentation, actual payment and capitalization receipts, final offering tape and representations, owner/servicer contract, waterfall and corrected disclosures if any. The status predicate is not borrower entitlement, federal program eligibility or lawful capitalization authority. HPK–GER/HM87 pp.312–313/JM76 Figs.2/4: distinguish rights, source classification and performance. GH83/Î_N: no double count of borrower capitalized interest and trust enhancement. Rights-first Delta Bingo and Round 7: retain dated input vintages, no inferred election or backdating. No conclusion on materiality, scienter, reliance, purchase/sale, causation or violation; potential SEC disclosure review is distinct from borrower contract and state consumer-law review.

## Coverage
README, protocol correction ledger, recent main commits, evidence listing and targeted related files, and both spot files reviewed. Time-critical search passes included federal court, agency, SEC, advocacy and six state AG queries; no new material event verified from returned results, not exhaustive. [FSA](https://studentaid.gov/articles/prepare-for-payments/) and [CRI](https://cri.studentaid.gov/content/autodebit) reconfirm Dec 31 2026 enrollment cutoff (11:59 pm ET per CRI), temporary 100 bp total through June 30 2028 subject to eligibility and continuity; 75 bp incremental above 25 bp. Direct ED announcement retrieval failed although September 29 indexed wording remains; Aidvantage repayment center returned shell without FAQ text, so Dec 24 production capture not independently refreshed. No delayed-processing cure verified. FRED Dec 22 observation 5.02%, Dec 23 3:16 pm CST displayed update, Dec 28 listed next release; Treasury separate Dec 24 5.04%; NY Fed landing page accessible but workbook inaccessible, ACM10 remains null. No spot input changed. Havens November 18 primary docket opinion still distinguishes denied interim relief and pending dismissal in recovered vintage; later docket coverage unresolved. No actual new Missouri judgment verified. No personal records or external action. Independent tasks unchanged.
