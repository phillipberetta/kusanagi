# FAFSA — rollover edit target and documentation-vintage control

Reviewed 2026-12-11. The December 11 guide revision is a newly posted documentation event; the rollover inconsistency is a historical textual discovery, not a newly demonstrated processing failure. Parent 51289b7f1dde0aeb5b95a9ff53906e597656d210. Extends the [COD nullability record](2026-12-11-cod-xsd-nullability-and-cohort-provenance.md). No previous records overwritten.

## Dated source records

- [FSA guide index](https://fsapartners.ed.gov/knowledge-center/library/guides-worksheets/2026-05-05/2027-28-fafsa-specifications-guide-december-2026-update), posted May 5, 2026; explicitly updated December 11, following November 5 and September 17 revisions. [Volume 5 PDF](https://fsapartners.ed.gov/sites/default/files/2026-06/2728FSGVol5EditsandRejects.pdf), retrieved December-version parsed text, printed pp. v–vi, 1–5: change table describes clarification and regrouping of edits without changing processing order or the parameter edits themselves. Processing edits must use manually reported fields, including blanks, rather than directly substitute federal tax information (FTI); certain parameter edits may use FTI and pass derived results to processing edits. Page 3 also says ED will not certify partner systems in this cycle. Publication of a specification is not deployment or validation of a particular system.
- Volume 5, December parsed p.5, Table 5-3: the pension rollover indicator's positive branch sets the pension indicator true, whereas its negative branch names the **IRA** indicator as the false target. The IRA indicator has its own separate positive/negative assignment. The same wording appears in the November 2027–28 indexed [p.5](https://fsapartners.ed.gov/sites/default/files/2026-06/2728FSGVol5EditsandRejects.pdf#page=11), the November 2026 [2026–27 guide p.4](https://fsapartners.ed.gov/sites/default/files/2025-05/202627FAFSASpecificationsGuideVolume5EditsandRejects.pdf#page=11), and June 2026 [2025–26 guide p.4](https://fsapartners.ed.gov/sites/default/files/2024-08/202526FSGVol5EditsandRejects.pdf#page=10). The image service returned June 2026 2027–28 p.4 with the same false-target wording and a November change-table image, despite the current PDF text identifying December. Thus visual evidence corroborates older wording, not the December image vintage; exact byte hashes and deployment versions remain unrecovered. The December text also has a 2027–27 typo in preliminary page footers; cover identifies 2027–28. Do not identify a version solely by URL or index date.
- December Volume 5 parsed p.30, edits 1149–1151; p.87 cross-reference: 1149 uses the two separate derived indicators with missing corresponding rollover fields, subject to additional tax-filer/consent/match conditions; sets reject 9/comment 041. Edits 1150 and 1151 separately check manually reported distribution amounts and missing rollover fields (comments 042 and 043). November indexed [edit 1149 p.28](https://fsapartners.ed.gov/sites/default/files/2026-06/2728FSGVol5EditsandRejects.pdf#page=34) corroborates the same two-indicator predicate.
- [FSA Volume 7, September 2026](https://fsapartners.ed.gov/sites/default/files/2026-07/2728FSGVol7CommentCodes.pdf), parsed p.17, comments 041–043: applicant receives a generic missing-tax-information correction instruction. [2027–28 FSA Handbook, AVG ch.2](https://fsapartners.ed.gov/knowledge-center/fsa-handbook/2027-2028/application-and-verification-guide/ch2-filling-out-fafsa-form) and [ch.3](https://fsapartners.ed.gov/knowledge-center/fsa-handbook/2027-2028/application-and-verification-guide/ch3-student-aid-index-sai-and-pell-grant-eligibility) independently establish the distinction between untaxed IRA/pension distributions and manually reported rollovers excluded from the SAI calculation. [Arizona State University institutional FAQ](https://asu.my.salesforce-sites.com/kb/articles/FAQ/How-can-I-have-an-IRA-Distribution-Rollover-or-Pension-Rollover-excluded-from-Untaxed-Income-on-my-FAFSA), retrieved December 11, corroborates separate rollover questions and correction practice, but uses legacy EFC/DRT terminology alongside 2026–27 instructions; not evidence of FPS implementation. Publication/revision timestamp unknown for FAQ.

## Synthetic reproduction — no actual borrower data

Preserve the literal printed false target, and separately test the inferred symmetric correction (pension false rather than IRA false). Model unset indicators as null. Hold all other conditions of edit 1149 true and both manual distribution amounts blank (so do not infer triggering of 1150/1151 from FTI). Assume synthetic FTI IRA untaxed distribution 1000, pension distribution 0, both manual rollover amounts blank. The two displayed execution orders are illustrative, not asserted FPS order: the guide says general parameters do not have a specified calculation order within their table. A production implementation could already use the intended target, initialize flags differently or have other validation.

```js
const lit=(i,p,order)=>{
  const s={ira:null,pension:null};
  for(const key of order){
    if(key==="ira")s.ira=i>0;
    else if(p>0)s.pension=true;
    else s.ira=false;
  }
  return s;
};
const intended=(i,p)=>({ira:i>0,pension:p>0});
const reject=(s,iraValue,pensionValue)=>
 (iraValue===null&&s.ira===true)||(pensionValue===null&&s.pension===true);
const a=lit(1000,0,["ira","pension"]),
      b=lit(1000,0,["pension","ira"]),
      c=intended(1000,0);
const checks=[a.ira===false,a.pension===null,b.ira===true,b.pension===null,
 c.ira===true,c.pension===false,!reject(a,null,null),reject(b,null,null),
 reject(c,null,null),!reject(c,0,null),1000-1000===0];
if(!checks.every(Boolean))throw Error("failed");
```

Eleven deterministic assertions passed. The literal order-dependent result can suppress the isolated 1149 predicate; symmetric interpretation yields IRA true/pension false independently. A reported qualifying full rollover of 1000 would contribute zero of that distribution to the income component, not necessarily zero SAI; unreported amount remains unknown, not zero. No actual missing question, erroneous reject, incorrect SAI, aid denial, disbursement, private credit demand or loss established. No assertion of defect in deployed software or intentional conduct.

## Accountability boundary

Rights-first Delta Bingo: dated FAFSA input/consent → FTI vs self-report provenance → FPS parameter and edit version → ISIR/comment → applicant or authorized school correction → recalculation → award/actual COD payment → downstream asset and holder only if evidenced. HM87/JM76: distinguish control signal from actual transition; GH83/Î_N not implicated by the isolated edit. Round 7: never backdate the inferred fix. FSA application processing and OIG oversight competence: seek the versioned parameter specification, runtime/build acceptance tests using synthetic IRA-positive/pension-zero input, correction processing and aggregate reject/correction outcomes; no personal records needed. No CUSIP or loss estimate without actual downstream linkage. No external action.

Coverage: README, review/correction ledger, spot files, evidence inventory, recent main commits inspected. Targeted judicial, DOJ/SG, FSA, SEC/issuer, OIG/GAO, borrower organizations and six-state institutional queries did not establish another urgent event; not complete docket or registry coverage. SLM 2006-7 actual Dec 11 auction outcome not recovered. [FRED](https://fred.stlouisfed.org/series/DGS10) Dec 10 4.93%, displayed Dec 11 15:16 CST update, next Dec 14; [H.15](https://www.federalreserve.gov/releases/h15/) Dec 11 release checked. [Treasury December table](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?page=22&type=daily_treasury_yield_curve) indexed Dec 11 4.88% independently of FRED vintage. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) checked separately; numerical observation/release still unknown. No new spot values or silent forward fill. No independent task changes.
