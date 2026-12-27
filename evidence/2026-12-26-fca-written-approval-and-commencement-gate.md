# FCA written approval — distinct commencement gate

Review 2026-12-26 US Central. Parent 90ea356e9ae16cc85a58a5732d879c945cd7be8e. Supplemental historical document recovery, not a new rulemaking event. Read with [SI 1372 commencement](2026-12-26-uk-securitisation-made-instrument-and-commencement.md) and [SI 480 perimeter](2026-12-26-uk-specialised-lending-grandfathering-gate.md); the existing FCA final-instrument gap is narrowed, not closed.

## Primary record and dating

- [FCA Board minutes](https://www.fca.org.uk/publication/minutes/fca-board-minutes-19-november-2026.pdf), meeting November 19, 2026, printed pp.4–5, item 4.2 (visually checked): the Board authorized publication of near-final rules on November 25, but specified a subsequent written-procedure Board approval of final rules conditional on the Treasury instrument being made. The January 1 and May 25 commencement dates were expressly contingent on that approval. Item 4.3 separately records seven instruments actually resolved to be made at that meeting, none the securitisation instrument. This is a historical negative control, not evidence of non-approval at any later date.
- [CMS dated report](https://cms.law/en/gbr/regulatory-news/fca-board-minutes135), December 23, corroborates public availability of the November minutes by that date. Exact primary publication timestamp, first availability and original file hash unrecovered. Meeting and disclosure dates are distinct.
- [FCA PS26/25](https://www.fca.org.uk/publications/policy-statements/ps26-25-rules-reforming-uk-securitisation-framework), November 25, still describes rules as near-final. [December 22 Mayer Brown review](https://www.mayerbrown.com/en/insights/publications/2026/12/uk-securitisation-reforms-the-final-countdown) independently distinguishes final PRA policy from near-final FCA rules. The [FCA instrument index](https://handbook.fca.org.uk/instruments) rendered a JavaScript-only shell; targeted index searches did not recover the final FCA instrument or written approval. The [official SI 1372 made-text page](https://www.legislation.gov.uk/uksi/2026/1372/contents/made) remained inaccessible; its December 14 making is carried from the independently corroborated prior record, not a newly recovered original.

## Accountability and transaction consequences

Keep separate: statutory instrument made (supported by prior record), written FCA Board approval (unknown), final numbered instrument and its operative clauses (unknown), investor-specific applicability, and actual performance. January 1 is the stated conditional FCA due-diligence commencement, not an independently verified unconditional FCA rule change. The separate PRA and Treasury instrument gates retain their own posture. Do not infer approval is absent merely because the index was inaccessible.

For NAVSL 2026-A and NAVRL 2026-C, recover the written approval or dated final instrument, identify applicable regulator and investor mandate, and compare executed retention/information covenants and actual delivery at the relevant vintage. No automatic contract release, current exposure, capital relief, loan-level rate change, actual payment or loss. HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4: delegated discretion and operative authorization are distinct from monitoring and actual performance. GH83/Î_N, rights-first Delta Bingo and Round 7 ATM/no backdating preserved. UK FCA/PRA competence is actor-specific; US borrower and SEC responsibilities remain separate.

## Reproduction

Eight deterministic assertions executed on date-only UTC differences and a synthetic evidentiary conjunction; not a legal test for validity or proof of a deadline extension.

```js
const dates=[["2026-11-19","2026-12-23",34],["2026-12-14","2026-12-23",9],["2026-12-23","2027-01-01",9],["2027-01-01","2027-05-25",144]];
const tri=(...v)=>v.includes(false)?false:v.every(x=>x===true)?true:null;
const cases=[[[true,null,null],null],[[true,true,null],null],[[true,true,true],true],[[true,false,null],false]];
if(!dates.every(([a,b,n])=>(Date.parse(b)-Date.parse(a))/86400000===n)||!cases.every(([a,b])=>tri(...a)===b))throw Error("fixture");
```

## Standing checks

Production [Aidvantage repayment center](https://aidvantage.studentaid.gov/federal-loan-repayment-center) indexed text recovered the processed-plan prerequisite and typical 15-business-day processing again; no direct browser-expanded capture or revision date. [ED](https://www.ed.gov/about/news/press-release/us-department-of-education-extends-enrollment-period-student-loan-interest-rate-reduction), [FSA](https://studentaid.gov/articles/faqs-idr-plan/), and [CRI](https://cri.studentaid.gov/content/autodebit) retain Dec 31, 23:59 ET enrollment cutoff and June 30 2028 benefit end; no new extension or delay cure verified. [FRED](https://fred.stlouisfed.org/series/DGS10) Dec 22 5.02%, updated Dec 23 15:16 CST, next release Dec 28; unchanged. [NY Fed ACM page](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) and [workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) separately retried, no primary observation recovered. Treasury direct page rendered; no verified new observation. [SCOTUS 26A734](https://www.supremecourt.gov/search.aspx?filename=/docket/docketfiles/html/public/26A734.html) Jan 6 granted deadline remains, further request not shown granted. [Havens](https://www.govinfo.gov/app/details/USCOURTS-dcd-1_26-cv-00816/context) Nov 18 order and [Missouri docket reproduction](https://clearinghouse.net/case/45716/) Nov 16 vintage not new dispositions. Targeted circuit, DOJ, ED/FSA, SEC/issuer, OIG/GAO, Protect Borrowers/PPSL/NCLC/Debt Collective and six-state public-record searches did not establish another urgent operative event; current full docket, regulator registers and agency coverage incomplete. No spot or application change, no full regression run, no external action or independent monitoring changes.
