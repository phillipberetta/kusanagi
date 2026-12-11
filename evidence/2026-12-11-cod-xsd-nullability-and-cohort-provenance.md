# COD 5.0e — schema-level nullability and cohort provenance

Reviewed 2026-12-11. Historical recovery of the actual public XSD attachments; not a newly effective rule or a production deployment. Parent 8b71d32a29d6a8a3ba1bd50256ad48c53c834b14. Extends [December 8 EDExpress/interface record](2026-12-08-edexpress-exception-interface-vintages.md), whose schema attachments had not been inspected, and [December 10 handbook limits](2026-12-10-fsa-handbook-loan-limit-text-reconciliation.md). No prior observations replaced.

## Source chain and exact inspection

- [COD-26-07](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-12-02/cod-common-record-xml-schema-version-50e-now-available) and [5.0e specification](https://fsapartners.ed.gov/knowledge-center/library/technical-specifications-schemas/2026-12-02/cod-common-record-xml-schema-version-50e), posted December 2, 2026. Spring 2027 planned implementation; actual effective deployment, first availability and production business rules not verified. The announcement and specification are same-agency corroboration, not independent observations of implementation.
- Actual [5.0e XSD](https://fsapartners.ed.gov/sites/default/files/attachments/2026-12/CommonRecord5.0e.xsd), inspected December 11, targetNamespace http://www.ed.gov/FSA/COD/2026/v5.0e. The earlier [5.0d XSD](https://fsapartners.ed.gov/sites/default/files/attachments/2025-11/CommonRecord5.0d.xsd), linked from [November 25, 2025 specification](https://fsapartners.ed.gov/knowledge-center/library/technical-specifications-schemas/2025-11-25/cod-common-record-xml-schema-version-50d), uses namespace http://www.ed.gov/FSA/COD/2025/v5.0d. Selected named declarations compared directly. These are original public source text renderings, not a complete machine diff; source-byte hashes not acquired. The [change-log spreadsheet](https://fsapartners.ed.gov/sites/default/files/2026-11/SchemaChangeLog50e.xlsx) could not be opened with available web retrieval.
- Legal comparator: [RISE final rule, FR Doc 2026-08556](https://www.govinfo.gov/content/pkg/FR-2026-05-01/html/2026-08556.htm), published May 1, 2026; 34 CFR 685.203, including institutional caps (m)(2); [GENERAL-26-42](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-06-29/update-list-professional-degree-programs-due-court-order-updated-oct-30-2026), June 29 updated October 30, court-dependent professional designations and reporting. Prior evidence records preserve operative-law and legacy exception boundaries. No legal rule inferred from the field names.

## Selected declarations, transcribed facets (not business rules)

All eight announced additions have minOccurs=0. Five permit explicit XML nil; the three boolean fields listed below do not declare nillable=true. Type names are stable locators within 5.0e; line numbers are zero-based web extraction locators, not original printed line numbers.

| Type / field | Declared value space or facet | Explicit nil permitted | Locator |
|---|---|---|---|
| LoanAwardType / ReducedAnnualLimit | integer 0..999 | yes | 374–445 |
| CIPType / PreviouslyClassifiedCIP | string, max length 20 | yes | 783–864 |
| DLDisbursementType / CreditHours | decimal 0..99.99, totalDigits 4, fractionDigits 2 | yes | 865–884 |
| DLDisbursementType / FullTimeCreditHours | same facets | yes | 885–894 |
| DLDisbursementType / ArticulationAgreement | boolean | no | 895 |
| DLDisbursementType / TimeToCredentialMet | boolean | no | 896 |
| DLDisbursementType / DualDegreeProgram | boolean | no | 897 |
| DLDisbursementType / DualEnrollmentCIP | string, max length 20 | yes | 898–904 |

Important: ReducedAnnualLimit is an integer field bounded by 999, not a declared currency type. No conversion to dollars or percentage is established by this XSD. Likewise, string length alone is not a valid CIP-code lookup, and numeric facets do not establish a lawful proration or award. The base DisbursementType contains a CIP collection of up to three entries; CIPType requires its Number attribute (1..3); no inference that each is a distinct payable entitlement.

Prior-vintage comparison: 5.0d DLDisbursementType already contains optional nillable InstitutionalLimitApplied boolean (lines 850–864), retained in 5.0e at 874. 5.0d StudentResponseType already contains optional non-nillable LoanLimitException boolean (lines 891–901), retained in 5.0e at 943. The student-response indicator is not the award-level ReducedAnnualLimit or disbursement-level InstitutionalLimitApplied. Preserve separately: amount/cap semantics unknown until business rules and observed records are recovered.

## Reproducible narrow fixture

Ten deterministic assertions executed successfully in JavaScript. This tests an ingestion design and the numeric value facet, not XSD lexical conformance or actual COD validation. No private payloads.
```js
const state=(o,k)=>!Object.hasOwn(o,k)?"absent":o[k]===null?"nil":"value";
const fixtures=[[{},"absent"],[{cap:null},"nil"],[{cap:0},"value"],[{cap:false},"value"]];
const checks=fixtures.map(([o,s])=>state(o,"cap")===s);
const reduced=n=>Number.isInteger(n)&&n>=0&&n<=999;
checks.push(reduced(0),reduced(999),!reduced(1000),!reduced(-1),!reduced(1.5),!reduced(null));
if(!checks.every(Boolean))throw Error("fixture failure");
```
A missing field, explicit nil, observed zero and observed false must not collapse in a normalized ledger. Here null represents explicit nil only when the parser preserves presence and the schema permits it; unrecovered record is a separate outer evidence state. Do not treat false as a valid ReducedAnnualLimit value.

## Accountability and next gate

After the planned deployment, 2027–28 school inputs must use 5.0e; earlier-year inputs may use older schemas and receive matched-version replies, while unsolicited and web-activity replies use 5.0e across years. The specification offers batch submission or disabling web-activity responses as options for schools unable to import them. The latter is not evidence of an absence of account changes. Edit 210 prevents processing of malformed batches; separate schema validity, business-rule acceptance, actual payment and reconciliation. Both 5.0d and 5.0e specifications describe this reject behavior. Need exact 2027–28 Technical Reference/business-rule values, deployment version, aggregate reject and replay counts, program-specific cap and exception, dated notices, recipient delivery and NSLDS/COD reconciliation.

HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4 / rights-first Delta Bingo / Round 7: authoritative cohort and entitlement -> contemporaneous input, source actor and version -> separate award, CIP and disbursement fields -> acceptance/rejection -> actual disbursement and account correction. No backdating from later namespace or response. No account data, inferred losses, affected counts, private credit exposure, GH83/Î_N capitalization or securities mapping recovered. No misconduct finding. ED/FSA systems and institutional Title IV oversight, with OIG review of controls where warranted; no external action.

## Checkpoint coverage

Main README, major-answers correction ledger, evidence listing, selected prior records, spot files and recent commits reviewed. Targeted judicial, ED/FSA, SEC, oversight, borrower-organization and six-state searches did not establish a new urgent development; not full docket, state enforcement or issuer coverage. Havens November 18 ECF 36 remains the latest directly recovered opinion; no new disposition verified. D.D.C. 26-1780 derivative docket metadata suggests December 3–4 filings but original documents and current full docket unrecovered; no new merits conclusion. December 11 SLM 2006-7 A-6C intended auction orders remain distinct from actual result; no result verified. FRED DGS10 Dec 9 4.92%, Dec 10 15:16 CST release, corroborated by H.15 Dec 10; next scheduled release Dec 11, no newer value recovered. Treasury Dec 10 previously recorded 4.93% retained; no new Dec 11 row verified. NY Fed ACM landing page separately checked, current numeric observation not recovered. No forward fill, no spot revision, no independent task changes.
