# Chamberlain — UEH inspection tolerance and disbursement

Reviewed 2026-12-18. Historical positive-control recovery with an explicit exception; not a new event. Base 894e42d42ccd70c6fde12d839448119954e07b06. Extends [Covista institutional credit](2026-12-17-covista-institutional-credit-and-title-iv-support.md), [certification controls](2026-12-17-covista-ppa-renewal-and-trigger-routing.md) and [Rasmussen comparator](2026-12-17-rasmussen-ueh-sampling-and-remedy-bridge.md). No earlier value overwritten.

## Dated sources and original values

[ED-OIG I25NY0280 final inspection](https://www.oversight.gov/sites/default/files/documents/reports/2026-09/FY%2026%20I25NY0280%20(9.15.26)v100_508_SECURED.pdf), issued Sept. 15, 2026, printed pp.1, 4–6, especially p.4 nn.2–3 and Appendix A. Award year 2024–25; fieldwork Jan–June 2026, exit June 9, draft July 20. Images of pp.4–5 verified; pp.1,6 image retrieval failed, parsed text recovered. Exact public first availability and original byte fingerprint unknown. [OIG catalog](https://oig.ed.gov/reports/inspection-evaluation/chamberlain-universitys-resolution-unusual-enrollment-history-flags) and [CIGIE mirror](https://www.oversight.gov/reports/chamberlain-universitys-resolution-unusual-enrollment-history-flags) agree on scope, date and favorable finding. [SAR 93](https://www.oversight.gov/sites/default/files/documents/reports/2026-12/FY27%20SAR%2093%20(12.10.26)v100_508_SECURED.pdf) (issued Dec.10, cutoff Sept.30), p.13 summary and p.41 Table 3 (image checked), records closure, zero recommendations, $0 questioned/unsupported costs and better use of funds for this inspection. Same underlying OIG inspection, not independent resampling.

| UEH flag | Population | Sample | Maximum errors (reported) | Compliance target (reported) | Derived sample fraction |
|---|---:|---:|---:|---:|---:|
| 2 | 3,439 | 20 | 3 | 95% | 0.582% |
| 3 | 584 | 30 | 2 | 99% | 5.14% |

OIG describes nonstatistical random selection. The p.4 opening description of two samples of 50 is reconciled to 50 combined using the 20+30 methodology and explicit outcome denominator; not an official erratum. One flag-3 exception involved aid paid despite no credit earned at a prior institution (p.4 n.2); OIG explicitly accepts up to two errors and reaches a favorable overall conclusion. One of 30 = 3.33% observed exception share, not a population error estimate or rejection of OIG's conclusion. A target and acceptance rule are different objects; the confidence, power and underlying design calculation are unrecovered. No statistical extrapolation or inference of invalid aid amount.

| Combined sample outcome | Count | Derived share | Disbursement |
|---|---:|---:|---:|
| Received aid | 35 | 70% | approx. $600,000 |
| No documentation response | 8 | 16% | $0 in observed outcome |
| Other nonreceipt, including nonattendance | 7 | 14% | $0 in observed outcome |

Institution-wide award-year amounts about $90m Pell + $481m Direct Loans = $571m (rounded); SAR p.13 corroborates. Recipient counts by aid type may overlap. No sample aid-type split or exception-specific dollar amount. Compared with Rasmussen's 30/50 recipients, difference five recipients in these samples only; differing populations and sampling fractions preclude inference of comparative error or access rates. No causal link to July 2026 borrowing-limit changes or Covista consolidated credit allowance.

## Independent rule and information boundary

[FSA 2024–25 Handbook vol.1 ch.3](https://fsapartners.ed.gov/knowledge-center/fsa-handbook/2024-2025/vol1/ch3-nslds-financial-aid-history), UEH section, independently confirms that the flags require review rather than establish misconduct. Academic-credit review, documentation, institution-level appeal and eligibility restoration are separate gates. No response is not adjudicated fraud, proof of notice delivery, or permanent forfeiture. OIG describes an automated aid hold until institutional resolution; the footnoted exception shows why release of a hold, correct substantive determination and actual payment must be separate. Report closure is not proof of every account's resolution. No inference of present wrongdoing or complete compliance.

## Reproduction

```js
const checks=[20+30===50,35+8+7===50,50-35===15,35*100/50===70,8*100/50===16,7*100/50===14,Math.round(10000*20/3439)/100===0.58,Math.round(10000*30/584)/100===5.14,1<=2,1*100>30,90+481===571,35-30===5];
if(!checks.every(Boolean))throw Error("fixture failed");
```

Twelve deterministic assertions executed and passed. The tenth compares the observed exception fraction with one percent arithmetically, not a test of population compliance. No application code changed.

HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4: entitlement -> dated ISIR and NSLDS input -> automated hold -> authorized institutional review -> appeal/restoration -> award and COD acceptance -> actual disbursement -> correction. Preserve evidence of notice, delivery, decision and payment, and unknown branches. GH83/Î_N: no inferred capitalization; lawful contingent claim, market claim and operational payment distinct; theta uncertainty, gamma steering and operative legal constraints separate. Rights-first Delta Bingo / Round 7: no backdating or inference of consent from silence. Next gate: deidentified aggregate hold durations, documentation receipt, appeal/restoration outcomes, COD grant/loan split, exception disposition and actual adjustment, and post-July professional-program allocation. ED/FSA and OIG operational competence first; no asset owner, servicer, recourse, CUSIP, security exposure, loss, scienter or other liability inferred. No contact or filing.

## Coverage

README, major-answers correction ledger, evidence tree, recent main commits, related records and both spot files inspected. Targeted searches of Supreme Court orders (Dec.16 latest in retrieved index), Havens (Nov.18 last retrieved order), Missouri, courts, DOJ/SG, ED/FSA (Dec.16 latest retrieved announcements), OIG/GAO, SEC/issuer, advocacy and KS/MO/NE/AR/IA/SC institutional queries yielded no further verified urgent operative change. No full live docket or issuer/state coverage. Maryland professional-degree hearing Dec.18 remains listed by [Oregon DOJ](https://www.doj.state.or.us/oregon-department-of-justice/federal-oversight/federal-litigation-tracker/professional-degree-student-loan-access-maryland-v-u-s-dept-of-education-d-md/); D.D.C. reply date remains prior calendar gate, not disposition. SLM 2003-1 final December remarketing result and original pre-exit SoFi comprehensive license schedule remain unrecovered; search results reproduced previously recorded material. OIG Dec.15 FY2026 report body inaccessible. [FRED](https://fred.stlouisfed.org/series/DGS10/115/Max) Dec.16 DGS10 4.90%, displayed update Dec.17 15:16 CST, next listed release Dec.18. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) and [daily workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) separately attempted; primary workbook inaccessible. Secondary Dec.15 0.54% lead from Macronomy is not accepted primary input; value and release remain null. No market rollover or spot changes. Independent task settings unchanged.
