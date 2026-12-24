# SLM 2003-1 — 2013 guarantor-label versus affiliation concentration

Reviewed 2026-12-24; historical recovery, not new merger, issuer correction or new rating. Parent 32cd7fa9a28b29d533b2b1c48406954910b1ee6e. Extends [2019 guarantor vintage reconciliation](2026-12-19-slm-2003-1-2019-guarantor-vintage-reconciliation.md) and [reserve-ratio provenance](2026-12-16-slm-ascendium-reserve-ratio-provenance.md). No earlier claim overwritten.

## Sources and dates
- [March 5, 2013 8-K](https://www.sec.gov/Archives/edgar/data/1321778/000091412113000174/sl20130305-8k20031.htm), accession 0000914121-13-000174, Item 8.01, administrator Sallie Mae, Inc. furnished preliminary memorandum to agents for QIB distribution, Class A-5C. [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000091412113000174/sl20130305-ex99_20031.htm), Annex A-1/2, A-12/13: measurement January 31, 2013; report and furnishing March 5. Exact filing acceptance, first public availability, investor receipt and final transaction performance unknown. Guarantor narrative states USAF became sole member of NELA on December 13, 2004, and contracts with Sallie Mae and Student Assistance Corporation.
- [Access Group Series 2005-2 offering memorandum](https://www.accessgroupinvestors.org/sites/default/files/2018-02/Prospectus_37.pdf#page=54), dated October 20, 2005, printed p.52 (page image inspected): distinct issuer independently corroborates the December 13, 2004 membership date and USAF outsourcing descriptions, not an independent audit of the SLM pool.
- [SLM FY2004 10-K](https://www.sec.gov/Archives/edgar/data/1032033/000095013305001066/w05293e10vk.htm), accession 0000950133-05-001066, pp.12, 15 and acquisitions note: NELA affiliation and separate comprehensive guarantor-services contract with Sallie Mae. Reporting period December 31, 2004; precise acceptance/availability unrecovered.
- [Fitch instrument page](https://www.fitchratings.com/entity/slm-student-loan-trust-2003-1-80430409), A-5C, CUSIP 78442GFM3 (144A); rating action October 21, 2026 (later vintage, not a 2013 rating or new action).
- [Later SLM 2003-1 2019 evidence](2026-12-19-slm-2003-1-2019-guarantor-vintage-reconciliation.md) records reported December 31, 2018 NELA dissolution and USAF merger into Ascendium. Membership in 2004 and legal succession in 2018 are different events.

## Reconciliation

January 2013 pool USD 885,751,443, 44,089 reported loan segments, includes 3,857,502 accrued interest described as to be capitalized; simple subtraction 881,893,941 is an inferred balance excluding that component, not proof of lawful capitalizations or actual cash. Guarantor table reconciles exactly on both balance and segment count (negative control for subsequent disclosure discrepancies). USAF printed 47.2%, USD 417,644,474; NELA printed 3.4%, USD 29,837,050. Affiliation scenario sum USD 447,481,524, 20,743 segments, 50.519988% of the pool (50.5% at one decimal, not 50.6% from summing rounded source shares). USAF alone is below 50%; affiliation scenario above. Retain separate legal guarantee labels and uninsured row (USD 20,655, not zero). No legal 50% trigger asserted.

On an explicitly illustrative row-label concentration index (sum squared balance shares times 10,000, treating uninsured as its own reporting bucket), 2,517.309; grouping only USAF/NELA yields 2,834.973, delta 317.665. This is a collateral reporting sensitivity, not an antitrust market HHI, default probability, Basel weight, borrower burden or security loss. No conclusion that sole membership creates cross-guarantee, reserve sharing, joint liability or fully correlated defaults. Common operational outsourcing is a distinct graph edge, not a claim that SLM owns either guarantor. Kansas is a designated USAF territory per the Annex narrative; no state liability or borrower location inferred.

## Deterministic reproduction

Rows in source order: name abbreviated, segment count, printed USD, printed percentage or literal asterisk. No inferred replacements.
```js
const rows=[["ASA",2770,39904374,4.5],["College Assist",153,2882453,0.3],["ECMC",1413,32443225,3.7],["Great Lakes Higher Education Corporation",1311,29496986,3.3],["ISAC",2060,35037991,4],["KHEAA",217,4026792,0.5],["Louisiana",641,10315358,1.2],["Michigan",1005,18487239,2.1],["Montana",11,129679,"*"],["New Jersey",450,8777293,1],["New York",2346,48842433,5.5],["NELA",1755,29837050,3.4],["Oklahoma",1339,22875870,2.6],["PHEAA",4409,87139364,9.8],["Arkansas",334,5492619,0.6],["Tennessee",805,13901020,1.6],["Texas",4080,78496568,8.9],["Uninsured",2,20655,"*"],["USAF",18988,417644474,47.2]];
const p=885751443, n=44089, cap=3857502;
const sum=a=>a.reduce((s,v)=>s+v,0);
const group=rows[11][2]+rows[18][2];
const sq=x=>(x/p)**2*10000;
const labelHHI=sum(rows.map(r=>sq(r[2])));
const groupHHI=labelHHI-sq(rows[11][2])-sq(rows[18][2])+sq(group);
const checks=[sum(rows.map(r=>r[2]))===p,sum(rows.map(r=>r[1]))===n,group===447481524,rows[11][1]+rows[18][1]===20743,Math.round(group/p*1000)===505,group>p/2,rows[18][2]<p/2,Math.round(labelHHI)===2517,Math.round(groupHHI)===2835,Math.round(groupHHI-labelHHI)===318,p-cap===881893941];
if(!checks.every(Boolean))throw Error("concentration fixture");
console.log(checks.length);
```
11 assertions executed and passed. No application changes or full-suite/CI checks. No source-byte hashes recovered.

HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4: model organizational control, contractual servicing and legal guarantee separately; the affiliation was disclosed, so a label-only reading is an analytical omission, not by itself an issuer half-truth. GH83 / Î_N: preserve accrued interest, authorization and actual cash separately. Round 7: do not backdate investor access, strike authorization or later merger; rights-first Delta Bingo preserves remedies regardless of remarketing completion. No actual loss, misconduct, purchase/sale, scienter, reliance or loss causation inferred. Next gate: conformed contemporaneous USAF/NELA governance and servicing agreements, ED guarantee and reserve records, loan-level assignment, exact memorandum dissemination, authorized payment and remedy records; Delaware trust accounting, SEC disclosure and ED/FSA guarantor oversight are distinct competencies. No external action.

## Coverage

Current main head, README, major-answers protocol/corrections, evidence inventory, recent commits, spot JSON and HTML inspected. Targeted current court/ED/DOJ/SEC/oversight/advocacy and six-state searches did not establish additional urgent operative change; comprehensive docket/filing/state coverage incomplete. FSA holiday closures and December 31 auto-pay deadline previously recorded; no new deadline inferred. FRED DGS10 still December 22 observation 5.02%, updated December 23 15:16 CST, next listed December 28; no new observation. NY Fed term-premia page checked separately, ACMTermPremium.xls inaccessible, ACM10 remains null. Treasury par curve checked separately; no additional dated row verified. No spot changes; independent tasks untouched.