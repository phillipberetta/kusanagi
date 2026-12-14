# SLM 2003-1 — attestation perimeter and original date correction

Reviewed 2026-12-14. Historical recovery, not a new filing or finding of nonperformance. Parent 70f4a98e279b4fb6778994cd316cd2acab7f78ff. Extends [cure-clock recourse](2026-12-13-slm-2003-1-cure-clock-recourse.md). No earlier record overwritten.

## Correction lineage

[SLM Funding FY2003 Form 10-K](https://www.sec.gov/Archives/edgar/data/949114/000104746904009978/a2130721z10-k.htm), accession 0001047469-04-009978, pp.11–13, dates signature and certifications March 30, 2003. [Form 10-K/A](https://www.sec.gov/Archives/edgar/data/949114/000104746904018806/a2135030z10-ka.htm), accession 0001047469-04-018806, pp.2–6, explicitly identifies original filing March 30, 2004, corrects signature/certification dates to March 30, 2004, and limits the stated amendment to those dates. Amendment signed May 27, 2004. Thus issuer-confirmed date correction, not inferred backdating; original erroneous date remains in original accession. This is not an amendment to the 2003-1 prospectus cure clock or pool data. Exact amendment acceptance and first availability unrecovered.

## Trust-specific FY2004 reports

[Form 10-K](https://www.sec.gov/Archives/edgar/data/1321778/000110465905014238/a05-5516_110k.htm), accession 0001104659-05-014238, Items 2 and 15, signed March 30, 2005, names the January 31, 2003 servicing agreement and administration supplement, and separately lists four quarterly distribution reports. [Exhibit 19.1](https://www.sec.gov/Archives/edgar/data/1321778/000110465905014238/a05-5516_1ex19d1.htm) gives servicer and administrator supervised review for Jan 1–Dec 31, 2004, knowledge-qualified material compliance statements. The administrator addressee schedule prints 20 trust entries, 17 distinct: 2004-1, -2, -3 each recur. 2003-1 occurs once. No inferred omitted trust or correction. Counts are labels, not asset counts.

[Exhibit 19.2](https://www.sec.gov/Archives/edgar/data/1321778/000110465905014238/a05-5516_1ex19d2.htm), two PwC reports dated March 25, 2005, contains separate administration and servicing examinations for Jan 1–Dec 31, 2004. Both opinions favor material compliance for the enumerated requirements on a test basis. Intended recipients are management, board, eligible lender trustee and indenture trustee; servicing report explicitly disclaims legal determination. Administration list contains 17 enumerated labels; servicing list contains 10. Management's servicing assertion and accountants' servicing report have differing printed subsection labels (normalize only punctuation for comparison):

| Record | Original relevant section labels |
|---|---|
| Management servicing assertion | 3.1, 3.2A |
| Accountant servicing opinion | 3.1A, 3.2 |

Both also list 3.2B, 3.2C, 3.5A, 2.2, 2.3, 3.6, 3.10, 3.15. Do not silently treat parent sections and subsections as identical. Possible clerical shorthand: original [executed servicing agreement, Exhibit 99.4](https://www.sec.gov/Archives/edgar/data/949114/000104746903004229/a2102386zex-99_4.txt), accession 0001047469-03-004229, pp.3–8, defines the relevant collection and guarantee branches. Actual engagement criteria, amendments and workpapers needed to resolve scope. No inference that a procedure was omitted or performed solely from a label.

Both expressly enumerate 3.5A (material adverse breach notice and repurchase); neither expressly enumerates 3.5B (reimbursement), 3.5C (aggregate rejected/unfileable claim threshold), or 3.5D (substitution). This is a limit of the enumerated servicing opinion, not proof that those provisions were excluded from all testing: the separately stated 3.15 incorporates administration duties and the administration examination has its own criteria. The favorable opinion is contrary evidence to any unqualified claim of failure in the specified period. It neither settles the 2003 prospectus-versus-contract 210/120-day discrepancy nor confirms actual cure/reimbursement amounts, loan-file completeness, downstream investor delivery or borrower relief. Period begins after original transaction closing. Not an AUP or a security-level loss assessment.

## Reproduction

```js
const a=["2.2","2.3","3.1A","3.2","3.2B","3.2C","3.5A","3.6","3.10","3.15"],b=["2.2","2.3","3.1","3.2A","3.2B","3.2C","3.5A","3.6","3.10","3.15"];
const rows=["2002-5","2002-6","2002-7","2002-8","2003-1","2003-2","2003-3","2003-4","2003-5","2003-6","2003-7","2003-8","2003-9","2004-1","2004-2","2004-3","2003-14","2004-1","2004-2","2004-3"];
const checks=[a.length===10,b.length===10,a.filter(x=>!b.includes(x)).join(",")==="3.1A,3.2",b.filter(x=>!a.includes(x)).join(",")==="3.1,3.2A",a.includes("3.5A")&&b.includes("3.5A"),!a.includes("3.5B")&&!a.includes("3.5C"),rows.length===20,new Set(rows).size===17,rows.filter(x=>x==="2003-1").length===1,(Date.parse("2004-03-30")-Date.parse("2003-03-30"))/86400000===366];
if(!checks.every(Boolean))throw Error("fixture");
```

Ten checks passed on literal-label transcription and dates. No dollar amounts inferred.

## Accountability

HM87 pp.312–313/JM76 Figs.2/4, HPK–GER: dated management assertion, examination perimeter, authorized notice/repurchase/reimbursement and actual delivery are distinct. Historical A-5C CUSIP 78442GFM3 per prior cure-clock record; no allocation of a loss to that class. GH83/Î_N capitalized interest, borrower liability, guarantee payment, trust cash, fee offsets and noteholder claims remain distinct. Rights-first Delta Bingo and Round 7: retain original and corrected dates and actual knowledge timing. No inference of fraud, scienter, standing, reliance, purchase/sale, damages or good faith from these records. Next missing records: original engagement instructions and sampling/workpapers, applicable conformed contract and amendment dates, dated claims and trustee notices, actual repurchases and fee offsets, evidence of investor correction distribution. SEC disclosure and relevant trust contract review, ED/FSA guaranty oversight have distinct competence. No external action.

Coverage: README, protocol/corrections, both spot files, recent commits, relevant prior evidence files checked; directory listing failed. Targeted public searches for court, ED, SEC, advocacy and grouped six-state institutional records did not recover a fresh urgent event; direct complete dockets and state/issuer coverage incomplete. Previously recorded Dec 18 professional-degree hearing remains listed by Oregon DOJ. FRED DGS10 last observed Dec 10 4.93%, displayed update Dec 11 15:16 CST, scheduled next release Dec 14 not yet recovered. NY Fed ACM separately checked; numeric observation/release unrecovered. Spot and independent tasks unchanged. Original bytes and exact EDGAR acceptance times unrecovered.
