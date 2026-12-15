# NAVRL 2026-A/B/C — school-code vintage and attribute scope

Reviewed 2026-12-15. Historical evidence extension, not a new issuer event. Base e132d6b728a5498551947f6352e1ad43d33ed3e0. Extends [NAVRL frequency bridge](2026-12-07-navrl-frequency-bridge.md) and distinguishes the previously recorded [NAVSL school-code check](https://github.com/phillipberetta/kusanagi/commit/85938db089253f1b0ff867b72e789f4107727eb8). No old record or reported exception count replaced.

## Original report references versus independently dated FSA releases

| NAVRL | Cutoff | List expressly referenced in AUP | FSA posted date | Posted minus cutoff (days) | Other FSA edition posted before cutoff (date; age days) |
|---|---|---|---|---:|---|
| A | 2025-12-30 | 2024–25 November 2023 | 2023-10-20 | -802 | 2026–27 November 2025 (2025-11-12; 48) |
| B | 2026-05-11 | 2026–27 February 2026 | 2026-02-04 | -96 | 2026–27 May 2026 (2026-04-29; 12) |
| C | 2026-10-05 | 2027–28 November 2026 | 2026-10-30 | +25 | 2026–27 August 2026 (2026-07-29; 68) |

Primary SEC exhibits: [A, accession 0000929638-26-000538](https://www.sec.gov/Archives/edgar/data/2057701/000092963826000538/exhibit99-1.htm), p.2 definition of Title IV Federal School Code List, Exhibit B pp. B-2–B-3 (report dated Feb 2); [B, accession 0000929638-26-002175](https://www.sec.gov/Archives/edgar/data/2057701/000092963826002175/exhibit99-1.htm), p.2 and Exhibit B pp. B-2–B-3 (report June 4); [C, accession 0000929638-26-004239](https://www.sec.gov/Archives/edgar/data/2057701/000092963826004239/exhibit99-1.htm), p.2 and Exhibit A p. A-3 (report Nov 6).

Independent FSA posting locators (page headers): [APP-23-18](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2023-10-20/2024-25-federal-school-code-list-participating-schools-november-2023), [APP-25-26](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2025-11-12/2026-27-federal-school-code-list-participating-schools-november-2025), [February 2026 list](https://fsapartners.ed.gov/knowledge-center/library/application-processing-information/2026-02-04/2026-27-federal-school-code-list-participating-schools-february-2026), [APP-26-04](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-04-29/2026-27-federal-school-code-list-participating-schools-may-2026), [APP-26-10](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-07-29/2026-27-federal-school-code-list-participating-schools-august-2026), [November 2026 list](https://fsapartners.ed.gov/knowledge-center/library/application-processing-information/2026-10-30/2027-28-federal-school-code-list-participating-schools-november-2026). FSA describes quarterly updates, including changes to school/location identifiers and names/addresses. Dates are displayed posting dates, not verified first availability, workbook download, or effective date of each school status. Original workbook bytes and actual comparison files not recovered. A/C and NAVSL filing indexes remained inaccessible; no acceptance time inferred.

## Procedure and scope

The A/B instructions in Exhibit B and C in Exhibit A provide sequential alternatives for the school-name/Title IV comparison: match name to the federal list, match OPE identifier to its SchoolCode, use the accredited-programs list, or find the name in the internal application-verification records (A/B also allow underwriting snapshot). Parent-PLUS/high-school or null-name and satellite-campus exceptions to direct lookup are explicitly addressed. None of these establishes an independently verified Title IV status at origination for every selected loan. An older directory might reflect historical origination information, and a later one might correctly corroborate earlier status. The cited edition does not independently establish which bytes were used. No branch usage count, actual school-code conflict, eligibility failure, or downstream misrepresentation recovered. The distinct NAVSL 2026-A procedure is not pooled with NAVRL.

HM87/JM76 / HPK–GER: date-stamped directory and application input → authorized actor and actual historical school/program/credential status → loan origination and payment history → intended versus final collateral and ownership/servicing agreements → exact security and investor representation → remedy. Federal school code, CIP, professional-degree classification, loan limit and actual disbursement are separate. Parent PLUS lineage is not proof of continuing federal rights on a refinance loan. Preserve lawful claims, market claims, operational payments and GH83/Î_N separately; no backdating, no inference of loss or scienter. SEC diligence/disclosure competence is separate from ED/FSA Title IV determinations and state contract remedies. No external action.

## Reproduction

```js
const day=(a,b)=>(Date.parse(b)-Date.parse(a))/86400000;
const rows=[["2025-12-30","2023-10-20","2025-11-12",-802,48],["2026-05-11","2026-02-04","2026-04-29",-96,12],["2026-10-05","2026-10-30","2026-07-29",25,68]];
if(!rows.flatMap(([cut,used,prior,delta,age])=>[day(cut,used)===delta,day(prior,cut)===age]).every(Boolean))throw Error("date checks failed");
```

Six assertions passed. Needed: immutable directory vintages, actual source download/version and per-loan branch counts, effective status/credential at origination, final pool/security crosswalk, investor-facing disclosure and actual corrective performance. Cited vintage gaps are evidence-quality differences, not estimated affected balances.

Coverage: fresh public searches across court, FSA, SEC/issuer, GAO/OIG, advocacy and six-state lanes did not verify a new urgent disposition or completed Dec 15 SLM remarketing. Direct appellate/SG and institutional coverage incomplete. FRED DGS10 and H.15 confirm 4.88% Dec 11 observation, Dec 14 release; Dec 15 release not yet observed. NY Fed ACM separately checked; numerical vintage unavailable. Spot unchanged. README, major-answers corrections, spot files, recent commit and prior related patches inspected; evidence directory unavailable. No monitoring task changes.
