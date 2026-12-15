# OSFA / ECMC — claim routing versus guarantee and file conversion

Reviewed 2026-12-15. Historical source recovery, not a new transfer or payment event. Base 4e16803a45de7313fbd9e5dbcf9b4dd1481e7a16. Extends [Ascendium and Missouri conversion](2026-12-08-ecmc-conversion-receipt-reconciliation.md) and [Florida trigger-rate reconciliation](2026-12-13-ffel-trigger-rate-vintage-reconciliation.md); no earlier figures overwritten.

## Original records and cross-check

- [ECMC OSFA lender letter, February 23, 2026](https://www.ecmc.org/media/a3ma2agk/osfa-lender-servicer-letter.pdf), pp.1–2, transition table; [same-date FAQ](https://www.ecmc.org/media/3gogn0kp/osfa-lender-servicer-faq.pdf), pp.1–2, Guarantor Code Change, Claims, Electronic File Transmissions (all four page images checked); pp.3–4, default-aversion receipt controls (parsed). [Lender index](https://www.ecmc.org/lenders/updates-to-services-and-processes) states February 23 distribution. First public availability and source byte hashes unknown.
- [ECMC April 6 announcement](https://www.ecmc.org/who-we-are/news/2026/ecmc-assumes-responsibility-for-loans-guaranteed-by-the-office-of-student-financial-assistance-osfa/) confirms April 1 designation, not account-level completion. [Ascendium history](https://www.ascendiumeducation.org/who-we-are/our-history) independently confirms Florida selected it as guarantor service provider in 2019 and its own exit in 2026. [FSA VFA registry](https://fsapartners.ed.gov/knowledge-center/topics/financial-partners/voluntary-flexible-agreements) separately lists OSFA and Ascendium in the 2024 cohort and neither in the August 2026 cohort. The registry is not a claim-transfer ledger. [Florida education site](https://www.fldoe.org/schools/higher-ed/) still describes OSFA as a guarantor, with no recovered page date; possible legacy description, not evidence reversing the transfer. [Florida Statutes 2026 §1009.86, .91, .92](https://www.flsenate.gov/Laws/Statutes/2026/Chapter1009/All) distinguish operating and reserve funds and state administration duties; no proof of actual fund balance, liability or remittance.
- Ascendium comparison: [May 12 letter](https://www.ecmc.org/media/lkrbuz5l/ascendium-lender-servicer-letter.pdf) pp.1–2 and [FAQ](https://www.ecmc.org/media/eaflilsw/ascendium-lender-servicer-faq.pdf) p.2 images checked; existing December 8 evidence supplies other locators. [Joint industry announcement](https://www.ecmc.org/media/m3cjalfk/ascendium-ecmc-portfolio-transition-joint-industry-announcement.pdf), p.1 image checked, bears April 1 date but describes August 1 assignment in past tense; retain both, not proof of assignment or public notice in April. No original ED approval or actual transfer schedules recovered.

## Dated operational instructions (not observed performance)

| Event | Florida OSFA (712) | Ascendium (755) |
|---|---|---|
| Claims directed to ECMC / held for processing | March 8, 2026 (includes default, specialty, partial discharge, supplemental and teacher forgiveness requests) | July 31 hold begins; continue sending to ECMC |
| Previous guarantor payment cutoff | March 26; includes claims originally scheduled April 2 | July 30 |
| Guarantor designation effective | April 1 | August 1 |
| CAM / manifest file hold | March 31–April 5, retain 712 | July 31–August 9, retain 755 |
| Planned resumption and code change permissible | April 6 | August 10 |
| Post-cutover legacy input / processing / response | 712 / 951 / 927 | 755 / 951 / 927 |

OSFA FAQ assigns recall routing by submission before versus on/after March 8; receipt acknowledged by returned transmittal. Manual updates to ECMC from March 31 4 pm ET, scheduled processing April 6. FAQ states no OSFA claim payments April 1–6, while processing starts at completion April 6; exact intraday payment restart unknown. The earliest specified March 8 routing date precedes April 1 by 24 elapsed days and planned April 6 completion by 29 days. Not a measured 29-day borrower delay, deadline extension, or violation. The scheduled April 2 OSFA payments were to be moved at least seven days earlier; actual cash date unknown. Do not conflate claim payment to lender with borrower payment/refund. Ascendium's 2026 instructions preserve incoming legacy code until reconciliation; 927 response is a distinct role, not an inferred typo. Do not backdate the guarantor code or fabricate receipt; separate received, acknowledged, loaded, accepted, rejected, replayed, paid and corrected timestamps. The planned file hold is not necessarily a collection hold or a waiver of borrower rights.

The earlier trigger-rate record identifies Kansas, Iowa and Arkansas under historical 755; South Carolina under 951; Missouri 729 and Nebraska 731 separately. This comparator does not allocate current balance or liability by state, or relabel historical 712/755 rows as 951. OSFA's historical 2019 and 2020 comparator residuals remain unreconciled, not aggregated losses. Guarantee transfer is not sale of loan ownership. Federal Fund, operating compensation and prior versus successor claims remain separate. [34 CFR 682.401(b)(9)](https://www.govinfo.gov/content/pkg/CFR-2025-title34-vol4/xhtml/CFR-2025-title34-vol4-part682.html) provides the general guarantee-transfer approval gate subject to its exception; actual applicable approvals and waivers must be recovered.

## Reproduction (elapsed calendar days, not inclusive payment holds)

```js
const d=(a,b)=>(Date.parse(b)-Date.parse(a))/864e5;
const checks=[d("2026-03-08","2026-04-01")===24,
d("2026-03-08","2026-04-06")===29,d("2026-04-01","2026-04-06")===5,
d("2026-03-31","2026-04-06")===6,d("2026-03-26","2026-04-02")===7,
d("2026-07-31","2026-08-10")===10,d("2026-08-01","2026-08-10")===9];
if(!checks.every(Boolean))throw Error("date fixture");
```

Seven assertions executed and passed. HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4 / Round 7: dated authorization, receipt, classification and actual settlement are separate. Rights-first Delta Bingo preserves cancellation, recall and correction branches. GH83/Î_N no imputed capitalization. No borrower burden, CUSIP, facility spread, actual loss, scienter or other securities predicates established. Next evidence: original ED and holder approval, pre/post-cutover control totals, OSFA March 26 payment ledger, ECMC receipt and recall transmittals, held claim/manifest queues and acceptance/replay logs, actual payments, refunds and fund reconciliation; quantify only after owner/servicer/guarantor/recourse mapping. Florida education fiscal oversight and ED/FSA/OIG operational competence are distinct. No private records or external action.

Coverage: README, major-answers correction ledger, evidence inventory, related evidence, spot files and ten recent commit summaries inspected. Targeted Supreme Court, Havens, Missouri §1082, FSA, SEC, OIG/GAO, advocacy and grouped plus individual six-state AG searches found no independently verified additional urgent event. Full judicial, issuer, DOJ and state coverage incomplete. [FRED](https://fred.stlouisfed.org/series/DGS10) and [H.15](https://www.federalreserve.gov/releases/h15/) still show 4.88%, Dec 11 observation and Dec 14 release (FRED 15:16 CST); Dec 15 release not yet recovered. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately checked, workbook inaccessible; [secondary lead](https://flashfinanceusa.com/data/treasury/treasury-term-premium/) shows 0.56% for Dec 11, page last check Dec 15 07:56 ET, not verified primary vintage or publication. No spot change or independent monitoring task change.
