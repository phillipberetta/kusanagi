# SLM 2005-5 — shared lender identification number, offset and contractual recourse

Reviewed 2026-12-18; historical source recovery, not a new offset or default. Parent 77640597831af8b6f58068ed7270af4c224602d2. Extends [LaRS holder/GAAP perimeter](2026-12-18-ffel-lars-holder-concentration-and-gaap-perimeter.md) and [2006-5 guarantor comparison](2026-12-18-slm-2006-5-guarantor-concentration-and-narrative-vintages.md). No correction to prior numeric records; no prior claims overwritten.

## Documentary bridge

- [Executed servicing agreement](https://www.sec.gov/Archives/edgar/data/1330979/000119312505137746/dex995.htm), accession 0001193125-05-137746, exhibit 99.5, dated June 29, 2005, §3.16 pp.11–12: the eligible lender trustee may permit other depositor-established trusts to share the issuer's ED lender ID if their servicing agreements contain substantially similar provisions. The servicer may claim subsidy and special allowance payments together. If ED offsets a different trust's receipts for this issuer's liability, the administrator or servicer deducts the amount from collections otherwise payable to this issuer and pays it to the other trust. Reciprocal treatment applies when the other trust's liability reduces this issuer's receipts. §6.1 permits specified amendments; a full subsequent amendment history is not recovered. Original trustee and servicer names are historical.
- [Original trust agreement](https://www.sec.gov/Archives/edgar/data/1330979/000119312505137746/dex41.htm), same accession, exhibit 4.1, dated June 29, 2005, §§7.3(d), 10.1, 10.3: eligible lender status, valid LID, guarantee agreements, successor acceptance and permissible LID assignment are separate requirements. [Original 424B5](https://www.sec.gov/Archives/edgar/data/1330979/000119312505134330/d424b5.htm), accession 0001193125-05-134330, pp.S-54–55, separately describes consolidated billing, potential offsets and indemnification.
- [2026 October 14 Form 8-K](https://www.sec.gov/Archives/edgar/data/1330979/000114036126039577/ef20083682_8k.htm), accession 0001140361-26-039577, Item 8.01, reports delivery of the preliminary remarketing memorandum to the remarketing agent(s) on October 14. [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1330979/000114036126039577/ef20083682_ex99-1.htm), pp.68–69, describes loan-level allocation of consolidated subsidy/SAP and potentially guarantor claims, and cross-trust indemnification for offsets or shortfalls. The cover/identification numbers p.20 identify Class A-5 CUSIP 78442GPR1, ISIN US78442GPR10; principal offices identify Deutsche Bank Trust Company Americas as eligible lender trustee, Deutsche Bank National Trust Company as indenture trustee/paying agent, Navient Funding as depositor and Navient Solutions as sponsor/servicer/administrator. This is corroboration of disclosed structure, not evidence that the shared-ID permission was exercised. Current successor acceptance and actual agreements with other trusts unrecovered. Exact filing acceptance timestamp, first investor availability and source hashes unknown.
- Independent regulatory corroboration: [34 CFR 682.305(a)(3)](https://www.law.cornell.edu/cfr/text/34/682.305) expressly provides for offsets of origination/lender fees against subsidy and SAP, including subsequent quarters if necessary. [34 CFR 682.304(a)](https://www.law.cornell.edu/cfr/text/34/682.304) provides quarterly payments on eligible loans. These rules do not by themselves establish the actual offset or authorize a borrower charge. Current operative law and each offset basis must be checked at its date.

## Actual reported security figures and dates

| Document date | Reported class A-5 principal | Reset result |
|---|---:|---|
| 2026-07-15 | $217,416,311.80 | July 22 failed; July 27 reset |
| 2026-10-14 | $211,500,769.95 | October 21 failed; October 26 reset |

[July 15 Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1330979/000114036126028537/ef20078003_ex99-1.htm), accession 0001140361-26-028537, remarketing terms summary; [July 22 8-K](https://www.sec.gov/Archives/edgar/data/1330979/000114036126029258/ef20078427_8k.htm), accession 0001140361-26-029258; October exhibit above; [October 21 8-K](https://www.sec.gov/Archives/edgar/data/1330979/000114036126040385/ef20084137_8k.htm), accession 0001140361-26-040385, Item 8.01. Both failures require existing holders to retain notes with contractual failed-remarketing rate SOFR Rate + 75 bp. Next reset January 25, 2027. Balance difference $5,915,541.85 is a difference between reported stocks, not a verified remittance, loss or offset. October prospectus describes all resets since January 25, 2010 as failed through that document vintage. October distribution report could not be recovered; payment/retention at the holder level and actual new trades remain unknown. These are not current quotes or new financing.

## Conditional falsifier: identical combined receipt, different trust incidence

Synthetic dollars only. A is liable for $30; B is not. Before offset A and B are owed $100 and $80 respectively. Assume ED offsets B's receipts by $30, common LID authorized, sufficient collections, and §3.16 operative without modification.

| Stage | A | B | Combined |
|---|---:|---:|---:|
| Gross federal entitlement | 100 | 80 | 180 |
| Federal cash attribution before recourse | 100 | 50 | 150 |
| Contractual corrective transfer | -30 | +30 | 0 |
| Cash after full transfer | 70 | 80 | 150 |

The combined amount cannot identify the responsible trust or performance of the corrective transfer. If transfer is not made or delayed, B retains a shortfall on these assumptions; this is not necessarily an ultimate loss, nor does a contract establish actual performance. Do not count the same $30 as a federal offset and a second aggregate loss. Actual shared LID membership, offset amount, timing, available collections, payment, security effect and beneficiary remain null. Distinguish the express ED-payment clause from prospectus descriptions of guarantor claim allocation and indemnity; actual guarantor-side contracts and claims remain unknown. No inference that this mechanism explains the LaRS/GAAP discrepancy.

Reproduction (integer dollars for fixture, integer cents for stock difference):
```js
const a=[100,80],offset=30;
// Synthetic dollars. A owes the offset, but B's federal receipt is reduced.
const receipt=[a[0],a[1]-offset],transfer=[-offset,offset];
const corrected=receipt.map((v,i)=>v+transfer[i]);
const sum=x=>x.reduce((s,v)=>s+v,0);
const checks=[sum(receipt)===150,sum(transfer)===0,sum(corrected)===150,corrected[0]===70,corrected[1]===80,receipt[1]===50,corrected[1]-receipt[1]===30,21741631180-21150076995===591554185];
if(!checks.every(Boolean))throw Error("reconciliation");
```
Eight assertions executed and passed. No application code changes.

## Review and next gate

HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4 / GH83 Î_N / Delta Bingo / Round 7: distinguish borrower entitlement and actual authorized capitalized interest from subsidy, loan ownership, security claim and operational receipt. No backdated authority. Preserve theta uncertainty, gamma allocation and operative legal constraints; actual LID mapping, signed original/corrected Form 799, ED statements/offset notices, trustee succession and other-trust servicing agreements, loan-level allocation entries, dated intertrust transfers and distributions required. FSA/FMS and OIG for federal billing; SEC/issuer and trustee for security-specific disclosure and remittance; New York note/indenture law and Delaware trust law per October p.155. Total mix includes express historical risk disclosure, which is contrary evidence against any inference that the mechanism itself was concealed. Separate materiality, attribution, scienter, purchase/sale, reliance, loss causation and actual injury; no finding of misconduct, fraud or default. No personal records or external action.

Coverage: README, major-answers correction ledger, both spot files, evidence directory, relevant prior records and twelve recent commits inspected. Targeted court, agency, issuer, advocacy and six-state searches did not establish a further urgent development; incomplete direct docket, DOJ/SG, OIG/GAO, SEC filing and six-state coverage. December 18 professional-degree calendar previously recorded, no disposition verified. [FRED](https://fred.stlouisfed.org/series/DGS10) and [Board H.15](https://www.federalreserve.gov/releases/h15/) agree on Dec 16 observation 4.90%, released Dec 17, FRED displayed update 15:16 CST; Dec 18 release not yet recovered. [NY Fed ACM landing](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) accessed separately; [primary daily workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) inaccessible. [MacroMicro](https://en.macromicro.me/series/20480/us-10-treasury-term-premium) and [Flash Finance](https://flashfinanceusa.com/data/treasury/treasury-term-premium/) both report Dec 16 0.61%; latter displays check Dec 18 7:48 ET, not primary release date. [yieldcurve.pro](https://www.yieldcurve.pro/premia/10-year) reports 247 bp as of Dec 16, unresolved methodology/vintage conflict. These are acquisition leads, not accepted primary observations; no forward fill. Spot and independent tasks unchanged.
