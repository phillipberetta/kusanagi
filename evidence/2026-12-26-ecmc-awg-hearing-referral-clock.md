# ECMC third-party AWG hearing services — referral clock and independence

Reviewed December 26, 2026 (Central). Historical source recovery, not a new collection authorization, hearing or observed failure. Base 39518ccf8728212b400bab416f8126a414003551. Supplements [VFA authority bridge](2026-12-07-ecmc-vfa-authority-bridge.md) and [collection-cost notice clock](2026-12-10-ecmc-collection-cost-notice-clock.md); the latter's fee-notice clock is a separate object.

## Public representations and controlling clocks

- [ECMC AWG Hearing Services](https://www.ecmc.org/guarantors/administrative-wage-garnishment-awg-hearing-services/), heading What to expect, bullets 1–2: advertises final hearing decisions within 50 days of ECMC receipt, and monthly reports of files received, hearings completed and outcomes. Publisher's page is undated; retrieved via rendered older crawl on December 26, exact publication, service vintage and original bytes unknown. Not evidence of a contract or completed hearing.
- [20 USC 1095a(a)(2),(5), (b)](https://www.law.cornell.edu/uscode/text/20/1095a), cross-checked with [House codification](https://uscode.house.gov/view.xhtml?req=granuleid:USC-prelim-title20-section1095a): prior hearing for petition filed by day 15 after mailing; final decision due within 60 days after filing. Preserve filing, mailing and receipt as separate events.
- [34 CFR 682.410(b)(9)(i)(G)–(J)](https://www.law.cornell.edu/cfr/text/34/682.410), current text retrieved December 26: guaranty agency may not issue withholding order until hearing and decision for written request received by day 30 after notice date. For later requests, hearing still required; exceptions to proceeding with order apply, and absent decision within 60 days from receipt the agency must suspend the order from day 61 until hearing and decision. Final decision deadline measured from guaranty agency receipt; (J)(1)–(2) specify extension mechanisms. (I) separately bars supervision/control of hearing official by guarantor head or its third-party servicer/collection contractor; payment for hearing services alone does not establish prohibited control. Preserve communication and summary-record requirements. The 15-day statutory and 30-day regulatory prior-hearing predicates are not identical; no conclusion about any individual filing.
- [ECMC 2026 VFA](https://fsapartners.ed.gov/sites/default/files/2026-10/EducationalCreditManagementCorporation%28ECMC%29Redacted2026.pdf), printed p.1 §§3, 4(e), pp.1–2 §5(a), pp.3–5 §§7–12,15: image checked; effective August 1, 2026; prior written fee authorization and Secretary-directed involuntary collection distinct. [ED VFA registry](https://fsapartners.ed.gov/knowledge-center/topics/financial-partners/voluntary-flexible-agreements) independently corroborates effective date. [ED January 16 release](https://www.ed.gov/about/news/press-release/us-department-of-education-delays-involuntary-collections-amid-ongoing-student-loan-repayment-improvements) announces collection delay. Actual later written direction, applicable cohort and executed hearing-services agreement not recovered.

## Synthetic referral-lag fixture

Assume filing and origin guarantor receipt both day 0, no extension, and provider uses its full advertised 50-day interval. Let d be days until ECMC receipt. Decision day d+50; nominal remaining days 60-d-50.

| Referral lag | Decision day | Remaining days |
|---:|---:|---:|
| 0 | 50 | 10 |
| 10 | 60 | 0 |
| 11 | 61 | -1 |
| 20 | 70 | -10 |

Seven deterministic assertions passed for the table (boundary at d=10, day 61 and negative slack). This is a maximum advertised interval sensitivity, not an estimated actual delay. A faster decision could satisfy the clock even with a longer referral lag. For a late-request branch with an outstanding order and no applicable extension, day 61 is the suspension control, not a new right to collect. No inference that referral restarts a legal clock.

## Accountability / next record

Entitlement → notice and petition filing → original GA receipt → assignment/referral and ECMC receipt → qualified official and documented independence → hearing/decision and delivery → withholding issuance or suspension and employer receipt → actual withheld/remitted money → credit/refund and reconciliation. Obtain written Secretary direction, actual GA/provider agreement, appointment/reporting lines, compensation and communications, timestamps and monthly reports; distinguish closed files from executed suspension/refund. FSA/OIG oversight is the institutional lane; state consumer jurisdiction subject to federal preemption. No actual collection, violation, affected population, cash loss, borrower capitalization, asset-title or CUSIP link established. HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4 / GH83 Î_N / rights-first Delta Bingo / Round 7 ATM/no-backdating preserved.

## Checkpoint coverage

README, major-answers corrections, recent 12 commits, spot pair and targeted evidence inventory inspected. Targeted federal court/DOJ, ED/FSA, OIG/GAO, SEC/issuer, advocacy and six-state searches incomplete; no further operative development verified. AutoPay FSA/ED/CRI cutoff December 31 2026 23:59 ET, duration through June 30 2028 unchanged in retrieved text. Aidvantage expanded production FAQ unavailable (navigation shell); earlier dated capture not newly verified. No extension or processing-delay remedy recovered. FRED Dec 22 DGS10 5.02%, published Dec 23; Treasury Dec 24 CMT 5.04%, separate Dec 24 release; ACM landing lacks values and workbook inaccessible, primary inputs remain null. No spot or application changes. No private data or task-setting changes.
