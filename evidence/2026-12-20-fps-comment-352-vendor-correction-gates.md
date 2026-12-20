# FPS comment 352 — correction, local configuration and disbursement gates

Reviewed December 20, 2026. Historical recovery, not a new December policy change. Base a3fc293bb44cf12f7c3fb58a57b7a7d9e9f86390. Extends [COD transition](2026-12-07-fsa-oversight-cod-transition.md), [EDExpress interface vintages](2026-12-08-edexpress-exception-interface-vintages.md), [FPS test traceability](2026-12-10-fps-test-traceability-contract-bridge.md), and [COD nullability](2026-12-11-cod-xsd-nullability-and-cohort-provenance.md). Evidence tree and targeted code search checked for APP-26-07 and comment 352; no directly matching earlier record identified; indexing not exhaustive.

## Original source and independent operational context

[FSA APP-26-07](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-06-09/update-isir-reprocessing-related-comment-code-352-and-fps-c-flags), posted and modified June 9, 2026, paragraphs beginning May 25, This reprocessing effort, and Effectively immediately: ED reports May 25 generation of 2026–27 ISIRs with initial exception flag field 585 based on 2025–26 disbursement activity. Its stated initial rule used existing Direct Subsidized, Unsubsidized and PLUS awards ending on or after April 1, 2026. COD → NSLDS → FPS post-screening reason 34 (field 546) → comment 352 plus FPS C Flag. The agency acknowledged the flag caused confusion; immediate June 9 instruction permits disregarding the associated C Flag, not postponing aid solely because of that flag. June 11 was the announced start of reprocessing, not proof of completion. Comment 352 remains informational; verify applicable limits with NSLDS. Exact first availability and original source bytes unrecovered.

[NASFAA June 9](https://www.nasfaa.org/news-item/39118/ED_Confirms_No_Resolution_Required_for_Comment_Code_352) reports its own prior member feedback about substantial numbers of ISIR transactions and requests for resolution guidance; no exact population or actual delayed awards supplied. [Mapping Your Future June 11](https://mappingyourfuture.org/schools-directed-to-ignore-flag-associated-with-loan-limits-on-student-fafsa-records/) separately corroborates instructions, not execution.

[Oracle Student Financial Aid 26D release documentation](https://docs.oracle.com/en/cloud/saas/readiness/higher-education/26d/sfp26d/26D-student-fin-wn-f51698.htm), headings Support of ED June ISIR Code Updates, Steps to enable and configure, and Tips and considerations: lists 352 among comments no longer treated as FPS C Flag comments in the described release. It describes opting in and updating five named configuration workbook categories (ISIR_C_CODES, ISIR_C_CODES_TO_FIELDS, ISIR_REJECT_CODES, ISIR_REJECT_TO_C_CODES, ISIR_REJECT_CODES_TO_FIELDS). New 361–364 comment / 77–80 reject combinations remain resolution-required. Do not conflate those with 352. The exact publication date, release rollout, institutional configuration, opt-in and successful import dates are unrecovered. This vendor-specific control is not evidence all schools used Oracle or delayed awards.

## Date and state reconciliation

| Event | Date | Evidence status |
|---|---|---|
| Initial generation | 2026-05-25 | Retrospective agency statement |
| Instruction not to hold solely for 352 C Flag | 2026-06-09 | Published immediate instruction |
| Reprocessing start | 2026-06-11 | Announced, actual start/completion unknown |
| Local software/configuration uptake | null | No institution-level evidence |
| Actual aid correction/disbursement | null | No payment evidence |

15 calendar days from generation to instruction; two days instruction to planned reprocessing; 17 days generation to planned start. Not individual delay or harm. A correction to flag semantics neither resolves other holds nor proves exception eligibility. A later field value cannot establish an earlier authorized disbursement. Narrow fixture models only whether 352 alone is a sufficient hold predicate after June 9; null means unknown/outside fixture. False is not affirmative authorization or proof of cash.

```js
const days=(a,b)=>(Date.parse(b)-Date.parse(a))/86400000;
const hold=(c,other)=>other===true?true:other==null?null:c===352?false:null;
const checks=[days("2026-05-25","2026-06-09")===15,days("2026-06-09","2026-06-11")===2,days("2026-05-25","2026-06-11")===17,hold(352,false)===false,hold(352,true)===true,hold(352,null)===null,hold(343,false)===null];
if(!checks.every(Boolean))throw Error("fixture failure");
```

Seven assertions passed in JavaScript. No production system tests performed. Original counts of affected ISIRs, held awards, corrected records and amounts remain null.

## Accountability and next gate

HPK–GER, HM87 pp.312–313/JM76 Figs.2/4, rights-first Delta Bingo and Round 7: statutory exception/operative order and school/program/CIP → actual award and enrollment inputs → versioned COD/NSLDS/FPS state and dated institutional receipt → authorized packaging and resolution of independent holds → COD acceptance → actual disbursement and reconciliation → beneficiary, responsible actor and remedy. Seek reprocessing job counts and completion/exception logs, versioned ISIRs and delivery acknowledgments, institutional vendor configuration and override audit trails, actual delayed/released disbursements and corrections. Legal eligibility, operational queues and market claims remain separate; no GH83/Î_N posting, refinancing, asset owner, CUSIP, facility spread, loss, scienter or liability assigned. ED/FSA institutional Title IV and systems oversight, OIG and congressional GAO oversight are distinct. No external action.

## Coverage

README, review protocol/corrections, full returned Git tree, recent commits, spot files and related evidence inspected. Targeted Supreme Court, Havens, professional-degree, Missouri §1082, DOJ, ED/FSA, OIG/GAO, SEC, advocacy and six-state AG searches found no additional urgent operative development verified. Direct full appellate and Missouri dockets, professional-degree reply bodies, comprehensive state registers and issuer coverage remain incomplete. OIG December 15 report metadata located at https://www.oversight.gov/reports/other/fy2026-performance-results-report but body not recovered. FRED https://fred.stlouisfed.org/series/DGS10 shows December 17 4.99%, updated December 18 15:16 CST, next release December 21; no new observation. NY Fed https://www.newyorkfed.org/research/data_indicators/term-premia-tabs checked separately, daily workbook unavailable, primary ACM10 remains null. No spot change, no independent task changes.
