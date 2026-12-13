# Iowa health-professional incentive — priority, hours and award-payment gates

Reviewed December 12, 2026; parent observed cb68c7b37e473fe3ae3972f195e5a6a7fc45d601. Historical recovery of a November 25 proposed rule with a live comment window, not a new enactment. Separate state program; extends [Iowa attorney repayment rule](2026-12-08-iowa-attorney-repayment-rule-cap.md) and [nursing relief performance](2026-12-07-nursing-relief-performance-bridge.md). No prior values overwritten.

## Operative vintages and a bounded textual issue

- [2026 Iowa Code 256.222](https://www.legis.iowa.gov/docs/code/256.222.pdf), pp.1–2 (both images inspected), subsection 1(g): full-time requires at least 2,080 calendar-year hours including paid leave, for five consecutive years; part-time at least 1,560 such hours for seven years. Subsections 2, 5(b)–(c), 6(a)–(c), 7 separately establish occupation-specific award determination, full-time priority, bilateral agreements, annual verification/payment, part-time proration, continued eligibility after profession-list exclusion, and a nonreverting fund. [HTML chapter](https://www.legis.iowa.gov/docs/code/2026/256.html) corroborates this code edition; no later statutory amendment identified in targeted searches, but no comprehensive session-law audit.
- [IAC 283-17.1](https://www.legis.iowa.gov/docs/iac/rule/02-04-2026.283.17.1.pdf), [17.2](https://www.legis.iowa.gov/docs/iac/rule/02-04-2026.283.17.2.pdf), ARC 0049D, published Feb 4, effective March 11, 2026. Existing 17.1 treats average 30 to under 40 hours weekly as part-time; 17.2(3) ranks within each of four priority groups by application date if funding is insufficient. Subrule 17.2(4)(c)–(d) requires tracking and employer verification before payment. [December 9 rule index](https://www.legis.iowa.gov/law/administrativeRules/rules?agency=283&chapter=17&pubDate=12-09-2026) retains these rule locators.
- [ARC 0762D](https://rules.iowa.gov/Notice/Details/0762D), [official PDF](https://www.legis.iowa.gov/docs/aco/arc/0762D.pdf), items 1 and 2, published Nov 25, following RA 26-308 Sept 30 and Oct 20 hearing. Proposed definition adds an employer's standard discipline-specific full-time schedule as an alternative to average 40 hours weekly. New awards within each of the four existing priority groups would be ordered by geographic need for provider type rather than application date. The proposal is not an adopted or effective rule. PDF parsed text checked against agency HTML; notice/rule image retrieval failed. No conclusion that the alternative necessarily overrides the statute: employer schedule may be an administrative proxy with the statutory hours test retained. If it is used instead of that test, the two standards can diverge.
- **Comment clock:** notice and agency comment interface specify Dec 22, 2026, 4:30 PM Iowa local time; hearings Dec 16 and 22 at 3:30 PM, Grimes State Office Building Room B50. [Legislative tracker RA 26-308](https://www.legis.iowa.gov/law/administrativeRules/tracker?action=refresh&layout=false&ran=26-308) separately labels Dec 15 as comment deadline and has no adopted rule/effective date in the recovered row. As with ARC 0764D, retain both dates rather than treat one as a verified extension; Dec 15 is the conservative planning bound. No submission or contact.

## Conditional allocation arithmetic (not observed awards)

[Iowa ED program page](https://educate.iowa.gov/higher-ed/financial-aid/loan-repayment/health-care-professional-incentive-program), retrieved Dec 12, displays February 1–March 31, 2027 application window and July 2027 selection notification, but still displays a September 2025–August 2026 final-year training definition, application-date priority, and a placeholder for eligible practice areas. These are observed text vintages, not verified new eligibility criteria. The page's nine target counts and listed award amounts are:

| Occupation | Target | Listed amount USD |
|---|---:|---:|
| Advanced registered nurse practitioner | 16 | 105000 |
| Licensed professional counselor | 8 | 50000 |
| Nurse educator | 5 | 50000 |
| Occupational therapist | 5 | 70000 |
| Physical therapist | 13 | 70000 |
| Physician associate | 8 | 100000 |
| Physician | 11 | 200000 |
| Registered nurse | 24 | 60000 |
| Mental-health counseling social worker | 8 | 50000 |

Total 98 targeted awards; if all targets are filled at listed amounts with full-time schedules, aggregate face amount is $8,430,000, first completed-year amount $1,686,000, years 2–4 each $1,264,500, fifth $2,950,500. These are conditional arithmetic, not appropriations, awards, actual cash or borrower exposure. The [February 13 launch announcement](https://educate.iowa.gov/headline-story/2026-02-13/gov-reynolds-iowa-departments-education-health-and-human-services-launch-application-new-health-care) described nearly $8 million available for the first award year and named 36 counties; not the same verified vintage as the currently displayed table. Do not subtract the two as a funding deficit. The announcement independently confirms the full-time payout profile and prorated seven-year alternative. The current page gives the latter installment percentages 15,12,12,12,12,12,25; these sum to 100%, but actual proration base is not established. Speech-language pathology is not separately listed on this page; no federal CIP determination follows.

Synthetic 36-hour employer-standard week for 52 weeks, all hours qualifying including paid leave: 1,872 hours, 208 below the statutory full-time minimum and within the existing weekly part-time band. Under the proposed employer schedule alternative alone, this could be labeled full-time. Whether the statutory threshold continues to be enforced, and how overlapping part-time definitions are reconciled, are unresolved; no actual employee classification or payment error shown.

Nine deterministic assertions passed:
```js
const rows=[[16,105000],[8,50000],[5,50000],[5,70000],[13,70000],[8,100000],[11,200000],[24,60000],[8,50000]];
const n=rows.reduce((s,[n])=>s+n,0),v=rows.reduce((s,[n,x])=>s+n*x,0);
if(![n===98,v===8430000,36*52===1872,2080-1872===208,
20+15*3+35===100,15+12*5+25===100,v*20/100===1686000,
v*15/100===1264500,v*35/100===2950500].every(Boolean))throw Error("fixture");
```

## Accountability gate

HCI: geographic need may be a more relevant allocation variable than application timing, but a targeted award or verified work hour is not itself a measure of incremental care access or causal human-capital growth. HM87/JM76: distinguish service, employer certification, compensation profile and monitoring from actual retention and patient access. Athey–Dynarski comparison: need-score vintage, selection thresholds, baseline geographic/occupation differences and observed subsequent outcomes are necessary before causal attribution. HPK–GER, GH83/Î_N, Delta Bingo and Round 7: separate dated entitlement, eligibility, selection, executed agreement, verified annual service, income bonus or actual eligible federal loan payment and account application; no retroactive authorization, capitalized-interest inference or imputed private refinancing. $200,000 Iowa award maximum is not the federal professional Direct Unsubsidized borrowing ceiling; loan eligibility is not a CUSIP or proof of any market exposure. No inference of misconduct or loss.

Missing: later statutory amendments if any, final rule and authoritative dates, employer schedule/hours reconciliation, geographic score and tie-break vintage, current occupation and county lists, part-time proration, cohort-level fund balances/obligations and actual award delivery/loan postings. Iowa College Student Aid Commission and Administrative Rules Review Committee are the appropriate state rulemaking review channels; no referral made.

## Coverage

README, major-answers/corrections, evidence inventory, recent commits and both spot files inspected. Targeted searches for Supreme Court/circuits, Havens, Missouri §1082, DOJ/SG, ED/FSA, SEC/issuer, OIG/GAO, borrower organizations and six-state public records; incomplete direct docket/registry coverage. Dec 11 SCOTUS orders inspected, private-nondelegation grant already recorded; Havens reproduction remains November 18 vintage; professional-degree docket reproduction remains November 12, Dec 18 reply per Nov 4 schedule not independently updated. No fresh urgent student-loan order or A-6C actual award/settlement verified. FRED DGS10 Dec 10 4.93%, displayed update Dec 11 15:16 CST, next release Dec 14 (https://fred.stlouisfed.org/series/DGS10); NY Fed ACM page opened separately (https://www.newyorkfed.org/research/data_indicators/term-premia-tabs), no numerical vintage recovered, null retained. No spot change, original source hashes or precise first-availability timestamps recovered. Independent tasks unchanged. No external action.
