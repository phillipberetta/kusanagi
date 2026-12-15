# NAVRL 2025-B / 2025-C: tax-directory identifier collision

Recovered 2026-12-15; historical source reconciliation, not a new issuance or correction. Base 04bd62fce4de4d6edd091582ba53359288d76c84. Distinct from the [2026-B holder-name conflict](https://github.com/phillipberetta/kusanagi/commit/d7a567796ba7d49e0e1c1a0b1609b414e4a88188). No prior values replaced.

## Original vs independently corroborated

[IRS Publication 938, March 2026 revision](https://www.irs.gov/pub/irs-prior/p938--2026.pdf#page=125), cover dated July 31, 2026; printed p.125, adjacent NAVIENT REFINANCE LOAN TRUST 2025-B and 2025-C entries (page image checked). Exact first availability and original file hash unknown.

| Field | 2025-B | 2025-C |
|---|---|---|
| Printed startup/issue date | 2025-09-16 | 2025-10-17 |
| Printed identifiers (literal, all class NA) | 63943N*AA5; 63943N*AB3; 63943N*AC1 | 63943N*AA5; 63943N*AB3; 63943N*AC1 |
| Independently reported Class A CUSIP | 63943NAA5 | 638973AA5 |
| Reported Class A fixed coupon | 4.72% | 4.80% |
| Reported Class A principal at issuance | $507m | $507.6m |

Issuer closing announcements: [2025-B, September 18, 2025](https://news.navient.com/news-releases/news-release-details/navient-completes-543-million-securitization-backed-refinance) (closing September 16); [2025-C, October 17, 2025](https://news.navient.com/news-releases/news-release-details/navient-completes-542-million-securitization-backed-refinance) (closing October 17); pricing table, Class A. Issuer announcements corroborate different transaction dates and coupons, not CUSIPs.

Independent holder N-PORT records, indexed SEC XML fields for security title, CUSIP and fixed rate: [2025-B accession 0000940400-26-035019](https://www.sec.gov/Archives/edgar/data/1221845/000094040026035019/primary_doc.xml), NAVRL 2025-B A, 63943NAA5, 4.72%, ISIN US63943NAA54; [2025-C accession 0001003715-26-003991](https://www.sec.gov/Archives/edgar/data/875186/000100371526003991/primary_doc.xml), NAVRL 2025-C A 144A, 638973AA5, 4.80%, ISIN US638973AA57; [additional 2025-C holder accession 0001410368-26-053591](https://www.sec.gov/Archives/edgar/data/1317146/000141036826053591/primary_doc.xml). Direct SEC XML retrieval failed; indexed original filing extracts used. Filing acceptance, first availability and measurement timestamps not recovered. No holdings aggregated or amounts inferred. Issuer schedules not recovered.

Three identical printed identifiers across two separately dated trusts are observed. The alternative 2025-C Class A crosswalk is strongly supported, provisional, not an official correction. Preserve the literal asterisks and NA class labels. Removing one asterisk is an explicit analytical normalization; checksum validity is syntactic only. Class B/C crosswalks, original submissions, correction/void status, effective date and actual tax-reporting outcomes remain null. Search of a later directory vintage did not recover matching entries; omission alone does not establish correction.

## Accountability and rights gates

[Form 8811 (Aug 2013)](https://www.irs.gov/pub/irs-pdf/f8811.pdf), pp.1–2 (images checked), lines 7–8 and When To File, identifies the information return and the 30-day issue/startup and change-based filing instructions. [26 CFR 1.6049-7](https://www.govinfo.gov/content/pkg/CFR-2025-title26-vol15/xhtml/CFR-2025-title26-vol15-sec1-6049-7.html), (b)(1)(ii)(D), (b)(1)(iii), (e)(2)–(5), distinguishes reporting identity, eligible requesters, class/quarter information and response timing. The latter generally runs to the later of 30 days after quarter end or 14 days after receipt for the specified request; no particular request, change or deadline inferred. IRS directory p.2 corroborates class/quarter request routing. Obtain publicly available original/amended Form 8811 information, authorized note schedules, correction lineage, trustee class-specific payment/OID statements and actual downstream use before attributing error. Issuer submission, IRS transcription/processing, later changes and holder reporting are distinct possible explanations/actors.

HM87/JM76 / HPK–GER: separate entitlement, authorized dated submission, publication, identity, actual holder payment/tax reporting, correction and remedy. No inference of borrower incidence, GH83/Î_N capitalization, loss, scienter, purchase/sale, reliance or other elements; no duplicate facility exposure. Round 7 no backdating; rights-first, unknown branches retained. IRS information reporting and SEC holder disclosure are distinct competence lanes. No outreach.

## Reproduction (eight assertions)

```js
const b=["63943N*AA5","63943N*AB3","63943N*AC1"],c=[...b]; // transcribed identical rows
const normalize=s=>s.replace("*","");
const valid=s=>/^[0-9A-Z]{8}[0-9]$/.test(s)&&[...s].reduce((a,x,i)=>{
  let n=parseInt(x,36)*(i%2?2:1);return a+Math.floor(n/10)+n%10
},0)%10===0;
const checks=[b.length===3,new Set(b).size===3,b.every((x,i)=>x===c[i]),
  b.every(x=>valid(normalize(x))),valid("638973AA5"),
  !b.map(normalize).includes("638973AA5"),
  (Date.parse("2025-10-17")-Date.parse("2025-09-16"))/86400000===31,480-472===8];
if(!checks.every(Boolean))throw Error("assertions failed");
```

31 days and 8 bp distinguish issue dates and announced coupons; neither measures loss or borrower burden.

Coverage: targeted fresh public searches of court, FSA, issuer, oversight, advocacy and six-state lanes did not verify an additional urgent event; direct appellate, SG and state coverage incomplete. No completed Dec 15 SLM remarketing verified. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) and [H.15](https://www.federalreserve.gov/releases/h15/) reconfirm Dec 11 observation 4.88%, Dec 14 release; [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately checked, numerical workbook vintage remains unrecovered. Existing spot files unchanged. README, major-answers correction ledger, recent commits, spot files and related evidence patches inspected; evidence directory listing failed. No independent monitoring task changes.
