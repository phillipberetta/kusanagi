# NAVRL 2026-A/B/C — degree normalization is not a credential/CIP crosswalk

Reviewed December 16, 2026 (US Central date). Historical source reconciliation, not a new issuance or corrective disclosure. Base 56d09d6ebbf313c4515eafd88c70ffbb42dd7a55. Extends [school-code vintage](2026-12-15-navrl-school-code-vintage-crosswalk.md), [instruction vintages](2026-12-08-navrl-instruction-vintages.md), and [credit-score provenance](2026-12-16-navrl-credit-score-provenance.md); no prior values changed.

## Primary evidence

| Series | Cutoff | Tape delivery | Signed report | Instructions | Degree input |
|---|---|---|---|---|---|
| A | 2025-12-30 | 2026-01-03 | 2026-02-02 | B-3 | Verify Report or underwriting snapshot for special mappings |
| B | 2026-05-11 | 2026-05-14 | 2026-06-04 | B-3 | Same |
| C | 2026-10-05 | 2026-10-16 | 2026-11-06 | A-3 | Application Verify Report; underwriting snapshot no longer named for special mappings |

SEC original reports: [A accession 0000929638-26-000538](https://www.sec.gov/Archives/edgar/data/2057701/000092963826000538/exhibit99-1.htm), [B accession 0000929638-26-002175](https://www.sec.gov/Archives/edgar/data/2057701/000092963826002175/exhibit99-1.htm), [C accession 0000929638-26-004239](https://www.sec.gov/Archives/edgar/data/2057701/000092963826004239/exhibit99-1.htm). School Degree instructions in the cited exhibit pages specify highest completed degree with explicit normalization of source codes: DO to MD, medical_other to Masters, incomplete_grads to NonGrad; a high-school designation is also specified for the relevant Parent PLUS branch. These are procedure labels, not findings that any particular input occurred. A/B/C report 332/333/359 selected from 7502/7157/11357 intended loans respectively. A reports one frequency exception, B/C no final exceptions; no new degree exception inferred. Exact actual match paths, source version, timestamp, source bytes, final asset membership and filing first availability not recovered.

Independent education classification: [NCES CIP 2020 51.1201](https://nces.ed.gov/IPEDS/cipcode/cipdetail.aspx?cipid=91089&y=56) identifies allopathic medicine/MD; [51.1202](https://nces.ed.gov/IPEDS/cipcode/cipdetail.aspx?cipid=91120&y=56) identifies osteopathic medicine/DO and its move from 2010 CIP 51.1901. [FSA GENERAL-26-42, June 29, updated October 30](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-06-29/update-list-professional-degree-programs-due-court-order-updated-oct-30-2026) separately lists the corresponding six-digit CIP/credential combinations in its interim professional-degree table. Both are included, so this specific collapse does not by itself imply different applicable federal ceilings. A/B cutoff precedes July 1, C cutoff follows; do not project the October guidance into historic origination decisions. CIP field, completed credential, current enrollment, borrower versus student identity, statutory exception, institutional cap and actual disbursement are distinct. In particular the parent educational attainment rule does not identify the dependent student's program.

## Conditional identifiability check

A literal DO-to-MD normalization collapses distinct source information if the unmodified MD label also occurs. No evidence of actual branch counts or mislabeling in an offering memorandum. Medical_other is not an independently established CIP or legal eligibility classification. The following synthetic fixture shows non-invertibility under the explicitly assumed identity mapping for otherwise known labels; not a reconstruction of production code or null handling.

```js
const norm=x=>x===null?null:({DO:"MD",medical_other:"Masters",incomplete_grads:"NonGrad"})[x]??x;
const cip={DO:"51.1202",MD:"51.1201"};
const checks=[norm("DO")==="MD",norm("MD")==="MD",cip.DO!==cip.MD,norm("medical_other")==="Masters",norm("incomplete_grads")==="NonGrad",norm(null)===null];
if(!checks.every(Boolean))throw Error("fixture");
```

Six assertions passed. No sample record or identifier reproduced. Null remains null in this analytic fixture, not a claim about the source system.

[KBRA November 25 final rating](https://www.kbra.com/publications/HNrmSXPn/kbra-assigns-ratings-to-navient-refinance-loan-trust-2026-c?format=web) reports roughly $991.07m collateral at October 5, but the public summary does not supply CIP/credential counts. The full final pool, original degree field, normalization frequencies, investor disclosure dictionary and cohort transitions are unrecovered; no allocation of that balance to degree, federal cap, lender exposure or induced refinancing. AUP agreement is not independent validation of underwriting, legal compliance or actual payments. There is a legitimate alternative explanation of intended aggregation for risk segmentation; the source does not establish that the category purports to be an exact credential.

## Rights-first gate

HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4: original dated education record and borrower/student roles → applicable entitlement and dated notices → actual federal disbursement and private credit agreement → origination/servicing records → normalized tape field and AUP comparison → actual final ownership, recourse and CUSIP → exact investor-facing representation → correction and beneficiary payment. Preserve GH83/Î_N, theta uncertainty, gamma allocation, lawful contingent claims, market claims and operational cash separately. Round 7 no backdating. Do not infer a misrepresentation, scienter, standing, purchase/sale, loss causation, damages or borrower burden. ED/FSA credential and program oversight distinct from SEC disclosure and state consumer-credit/contract competence. Next gate: privacy-screened source-category counts and mapping dictionary, final pool representation and actual credential/CIP and disbursement crosswalk, not private account collection. No external action.

Coverage: inspected main head, README, protocol and correction ledger, both spot files, evidence directory, six recent commits and related evidence. Fresh targeted searches across Supreme Court/circuit/Havens/Missouri, DOJ, FSA, OIG/GAO, SEC, advocacy and six state AG domains established no additional urgent operative development; Kansas/Nebraska and live docket searches inconclusive. Maryland calendar direct retrieval failed; NASFAA still describes December 18 DC briefing close; no new order verified. [OIG December 15 report](https://oig.ed.gov/reports/other/fy2026-performance-results-report) and [Oversight.gov counterpart](https://www.oversight.gov/reports/other/fy2026-performance-results-report) indexed, body still unavailable. [DGS10](https://fred.stlouisfed.org/series/DGS10) unchanged at 4.84% Dec 15 observation, Dec 16 15:16 CST displayed update; next release Dec 17. [ACM landing page](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) and [daily workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) separately checked, numerical primary workbook still inaccessible. No spot or independent monitoring task changes. Coverage not exhaustive.
