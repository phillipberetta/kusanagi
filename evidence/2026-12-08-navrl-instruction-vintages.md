# NAVRL 2026-A/B/C — instruction vintages and nonexclusive payment-frequency predicates

Reviewed 2026-12-08. Historical cross-document recovery, not a new issuance, correction or adjudication. Extends [payment-frequency comparison](2026-12-07-navrl-frequency-bridge.md) and [EU/UK diligence transition](2026-12-08-navrl-eu-uk-diligence-transition.md). No revision of reported exceptions.

## Source and reference-date bridge

Original SEC AUP exhibits: [A, accession 0000929638-26-000538](https://www.sec.gov/Archives/edgar/data/2057701/000092963826000538/exhibit99-1.htm), definitions and Exhibit B pp. B-1–B-3; [B, accession 0000929638-26-002175](https://www.sec.gov/Archives/edgar/data/2057701/000092963826002175/exhibit99-1.htm), definitions and Exhibit B pp. B-1–B-3; [C, accession 0000929638-26-004239](https://www.sec.gov/Archives/edgar/data/2057701/000092963826004239/exhibit99-1.htm), pp. 1–5 and Exhibit A pp. A-1–A-3. C labels its instructions Exhibit A, not B. The referenced school-list editions are confirmed on original FSA publication pages, not inferred from the cutoff.

| Series | Collateral cutoff | Tape delivery | AUP dated | Named FSC edition | FSA posted | Cutoff minus posted (calendar days) |
|---|---|---|---|---|---|---:|
| A | 2025-12-30 | 2026-01-03 | 2026-02-02 | 2024–25 November 2023 | 2023-10-20 | 802 |
| B | 2026-05-11 | 2026-05-14 | 2026-06-04 | 2026–27 February 2026 | 2026-02-04 | 96 |
| C | 2026-10-05 | 2026-10-16 | 2026-11-06 | 2027–28 November 2026 | 2026-10-30 | -25 |

FSA sources: [A APP-23-18](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2023-10-20/2024-25-federal-school-code-list-participating-schools-november-2023), [B APP-26-01](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-02-04/2026-27-federal-school-code-list-participating-schools-february-2026), [C APP-26-15](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-10-30/2027-28-federal-school-code-list-participating-schools-november-2026). FSA publishes these lists quarterly. A later edition than A's named list was posted [2025-11-12](https://fsapartners.ed.gov/knowledge-center/library/application-processing-information/2025-11-12/2026-27-federal-school-code-list-participating-schools-november-2025); a later edition than B's named list was posted [2026-04-29](https://fsapartners.ed.gov/knowledge-center/library/application-processing-information/2026-04-29/2026-27-federal-school-code-list-participating-schools-may-2026). Different award-year coverage may explain source choices; age is not proof of unsuitability. C's named edition was published after cutoff and tape delivery, before AUP date; it may support later identity verification but does not alone prove historical eligibility at origination or cutoff. Actual downloaded bytes, dates, version hashes and match routes are unknown.

All three school-name procedures permit sequential alternatives: FSC name, code comparison, accredited-program list, and ultimately internal application evidence. Special cases include parent educational attainment, no college degree, and satellite-campus substitution. Thus successful AUP comparison is not equivalent to independent contemporaneous Title IV eligibility or verification of the underlying student's credential/CIP. A and B permit application underwriting snapshot evidence; C names the Application Verify Report. Do not use these fields to identify federal professional-degree classification, actual disbursement, or refinancing induced by July 1 loan caps. [KBRA final ratings announcement](https://indices.kbra.com/publications/HNrmSXPn/kbra-assigns-ratings-to-navient-refinance-loan-trust-2026-c?format=web), Nov 25, identifies Earnest origination, $911.98m notes and $991.07m approximate collateral at Oct 5, not a credential-level federal transition matrix.

## Payment frequency: deterministic overlap in the printed predicates

A Exhibit B p. B-1, B Exhibit B p. B-1, C Exhibit A p. A-1 use the same literal OR conditions. Define b as the known 45th character of MISC 13 being B, and f as the prior automatic-payment flag. Biweekly condition = b OR f=0; monthly condition = NOT b OR f in {A,J}. These are not mutually exclusive without a domain invariant or precedence rule.

| b | f (known category) | Biweekly predicate | Monthly predicate |
|---|---|---|---|
| true | 0 | true | false |
| true | A/J | true | true |
| true | other | true | false |
| false | 0 | true | true |
| false | A/J | false | true |
| false | other | false | true |

Reproduce in JavaScript: for each b of [true,false] and f of ['0','A/J','other'], evaluate [b || f==='0', !b || f==='A/J']. Two of six constructed categories have both predicates true, none has neither. This is a logical counterexample, not a sample rate; missing flags remain unknown rather than false. The documented priority of Loan Files could resolve conflicts, or system constraints may make the overlapping combinations impossible in practice. Actual field-domain, precedence and account histories are not recovered. C explicitly documents three frequency nonagreements treated as non-exceptions using MOHELA's Nov 5 EDW support for changes after cutoff; the record does not establish that any arose from overlapping predicates. A's single reported exception and B/C reported zero frequency exceptions are unchanged. Tolerances across the three reports: $1 dollar amounts, two days first payment date, one month remaining term; not authorization to alter payment obligations.

HM87/JM76: distinguish source agreement, cutoff-state reconstruction, investor representation and actual payment performance. GH83/Î_N: current principal procedures include capitalized interest and repayment-fee adjustments; no inference of lawful capitalization from comparison. Next gate: dated source records and actual flag combinations, ordering and null semantics, per-sample match path, historical school-code crosswalk, final collateral tape and exact offering representations, applicable contract and actual borrower payment cadence; CUSIPs and quantified effects unknown. SEC disclosure and ED/FSA eligibility competence remain separate. No finding of fraud, actual error count, injury or liability; no public allegation or external action.

Coverage: FRED and Board H.15 independently displayed Dec 4 DGS10 5.01%, released Dec 7; FRED next release Dec 8, no new observation available in this review. NY Fed ACM page reached separately, numerical primary observation and release unrecovered. No spot revision. Targeted federal docket, agency, issuer, borrower-organization and six state AG searches did not establish a new urgent development; not exhaustive. Exact SEC acceptance timestamps and first-availability timestamps not recovered for these AUP reports. No personal data.
