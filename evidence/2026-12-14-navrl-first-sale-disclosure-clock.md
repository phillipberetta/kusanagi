# NAVRL 2026-B/C — first-sale disclosure clock, not closing clock

Reviewed December 14, 2026. Historical procedural extension, not a new issuance, correction or allegation. Base 301aae99269bb23d7abdefc8bf30e1e7e0f57fcc. Supplements [frequency and issuance bridge](2026-12-07-navrl-frequency-bridge.md), [sampling sensitivity](2026-12-10-navrl-sampling-classification-sensitivity.md) and [EU/UK diligence](2026-12-08-navrl-eu-uk-diligence-transition.md). No prior exception counts or figures revised.

## Sources and dates (2026)

| Event | B | C |
|---|---|---|
| Statistical cutoff | May 11 | October 5 |
| Main tape delivery | May 14 | October 16 |
| Accountant report date | June 4 | November 6 |
| ABS-15G signature date | June 8 | November 6 |
| Filing date confirmed by index | June 8 | Unrecovered |
| Acceptance time as displayed | June 8 11:03:40 | Unrecovered |
| Exact first public availability | Unrecovered | Unrecovered |
| First irrevocable investor commitment | Unrecovered | Unrecovered |
| Closing announced | June 25 | December 1 |
| Actual settlement date independently verified | Unrecovered | Unrecovered |

B: [SEC ABS-15G accession 0000929638-26-002175](https://www.sec.gov/Archives/edgar/data/2057701/000092963826002175/navrl2026b_abs15g.htm), Item 2.01 and signatures; [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/2057701/000092963826002175/exhibit99-1.htm), opening paragraphs; [EDGAR index](https://www.sec.gov/Archives/edgar/data/2057701/000092963826002175/0000929638-26-002175-index.htm); [issuer June 25 announcement](https://navientnews.gcs-web.com/news-releases/news-release-details/navient-completes-706-million-securitization-backed-refinance). C: [SEC ABS-15G accession 0000929638-26-004239](https://www.sec.gov/Archives/edgar/data/2057701/000092963826004239/navrl2026c_abs15g.htm), Item 2.01 and signatures; [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/2057701/000092963826004239/exhibit99-1.htm), opening paragraphs and pp.2–5; [issuer December 1 09:00 ET announcement](https://www.globenewswire.com/news-release/2026/12/01/3412961/30821/en/navient-completes-912-million-securitization-backed-by-refinance-student-loans.html). C index and SEC submissions JSON could not be retrieved. A index also inaccessible; do not infer its filing date. No original-byte hashes.

B announced approximately $706m; C announced approximately $912m. Independent [KBRA November 12 preliminary](https://privatecredit.kbra.com/publications/jDdqyJTp/kbra-assigns-preliminary-ratings-to-navient-refinance-loan-trust-2026-c) and [November 25 final](https://www.kbra.com/publications/HNrmSXPn/kbra-assigns-ratings-to-navient-refinance-loan-trust-2026-c?format=web) place C rating actions on distinct dates; final $911.98m corroborated by [DBRS November 25](https://dbrs.morningstar.com/research/494487/morningstar-dbrs-finalizes-provisional-credit-ratings-on-navient-refinance-loan-trust-2026-c). Neither rating action establishes an investor's binding commitment. C's intended tape already had 11,357 loans at the Oct 5 cutoff; the later upsizing in rating disclosures is not proof of which loans were finally sold. No CUSIPs or subscription agreements recovered.

## Operative constraint and reproducible calendar

[17 CFR 240.15Ga-2(a), instruction, (b)–(h)](https://www.law.cornell.edu/cfr/text/17/240.15Ga-2), corroborated by [2025 CFR official edition](https://www.govinfo.gov/content/pkg/CFR-2025-title17-vol4/xhtml/CFR-2025-title17-vol4-sec240-15Ga-2.html), requires covered offerings to furnish third-party diligence findings at least five business days before first sale. The triggering event is the first binding, irrevocable investor investment commitment, not an indicative bid, accountant report, rating action or closing announcement. Same-report furnishing by another obligated party, prospectus cross-reference and specified exemptions require distinct analysis; both B and C checked Rule 15Ga-2 and furnished Item 2.01 reports. Do not conflate with Rule 15Ga-1 demands. The [SEC filing-date guidance, June 4, 2024](https://www.sec.gov/submit-filings/filer-support-resources/how-do-i-guides/determine-status-my-filing), explains that ordinary accepted submissions started after 5:30 p.m. ET generally receive next-business-day filing and dissemination; ABS-15G is not in the displayed same-day exception list. [SEC 2026 EDGAR calendar](https://www.sec.gov/submit-filings/filer-support-resources/edgar-calendar) lists June 19, November 11 and November 26 as closures, corroborated by [OPM 2026 federal holidays](https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/).

Using a date-only weekday/closure calendar and five business days after furnishing (exclusive of furnishing day, inclusive of resulting date), B's confirmed June 8 filing corresponds to June 15 as a conditional earliest first-sale date. C's November 6 signature alone supplies no furnishing date: if furnished November 6 the analogous date is November 16; if instead furnished November 9, November 17. These are explicitly conditional illustrations, not recovered sale dates, legal adjudications or a finding of timely/late disclosure. The six calendar days from C signature to preliminary ratings do not establish a sale. If first sale hypothetically occurred on the closing-announcement dates, five business days backward gives June 17 for B and November 23 for C; the actual dates remain null. No assumption that an investor had access merely because the report was signed.

Reproduction (nine assertions passed; limited holiday set covers these fixtures only):
```js
function shift(s,n){if(s===null)return null;const d=new Date(s+"T00:00:00Z"),step=Math.sign(n);for(let i=0;i<Math.abs(n);){d.setUTCDate(d.getUTCDate()+step);if(d.getUTCDay()!==0&&d.getUTCDay()!==6&&!holidays.has(d.toISOString().slice(0,10)))i++;}return d.toISOString().slice(0,10)}
const holidays=new Set(["2026-06-19","2026-11-11","2026-11-26"]);
const elapsed=(a,b)=>(Date.parse(b)-Date.parse(a))/86400000;
const checks=[shift("2026-06-08",5)==="2026-06-15",
shift("2026-11-06",5)==="2026-11-16",
shift("2026-11-09",5)==="2026-11-17",
shift("2026-06-25",-5)==="2026-06-17",
shift("2026-12-01",-5)==="2026-11-23",
shift(null,5)===null,
elapsed("2026-06-08","2026-06-25")===17,
elapsed("2026-11-06","2026-12-01")===25,
elapsed("2026-11-06","2026-11-12")===6];
if(!checks.every(Boolean))throw Error("fixture");
```

HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4: disclosure availability prior to commitment is its own information gate. Distinguish source delivery, tested attribute, exception disposition, authorized publication, binding purchase commitment, settlement and actual borrower performance. Round 7 no backdated knowledge; rights-first Delta Bingo; GH83/Î_N unchanged, no imputed capitalization or facility spread. Require exact EDGAR acceptance/dissemination or alternative authorized furnishing, offering versions and first binding order/confirmation, final asset owner and note/CUSIP, exact representation and correction delivery. No finding of late filing, material omission, scienter, purchase/sale by any claimant, reliance, loss causation or borrower injury. SEC ABS disclosure competence separate from borrower contract and servicing remedies.

Coverage: README, major answers and correction ledger, checkpoint protocol, both spot files, evidence directory (188 entries), recent commits and targeted earlier evidence inspected. Targeted current court, ED/FSA, DOJ, OIG/GAO, SEC, advocacy and six state AG-domain searches were attempted; no additional urgent disposition verified. Full live dockets, all state and issuer records and actual remedy performance not recovered. FRED [DGS10](https://fred.stlouisfed.org/graph/?graph_id=529433) confirms Dec 11 4.88%, Dec 14 update 15:16 CST; [NY Fed ACM](https://www.newyorkfed.org/research/data-indicators/term-premia-tabs) separately checked, numeric release not recovered. No spot change, no external action or other task changes.
