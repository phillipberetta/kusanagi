# Treasury general lockbox: financial-agent compensation and transition gate

Recovered 2026-12-29 from public records. Base d1c9ea8315d4cb6364c919c773093882dc1de02b. FY 2026 historical measurement (October 1, 2025–September 30, 2026), not a December payment event. Supplements [servicer notice and routing](2026-12-07-servicer-notice-payment-routing.md), [mail forwarding](2026-12-22-cri-mohela-mailed-payment-forwarding-perimeters.md) and [Iowa lockbox perimeter](2026-12-27-iowa-navient-payment-history-and-lockbox-perimeters.md). Government-wide GLN compensation is not a student-loan pool.

## Recovered records

- [BFS Financial Agent and Depositary Services Compensation FY 2026](https://fiscal.treasury.gov/system/files/2446/2026-12/financial-agent-report-2026.pdf), p.1, General Lockbox Network row, visually checked against direct PDF extraction; p.2 footnote describes the shared appropriation. [BFS reports index](https://fiscal.treasury.gov/resources/reports-statements) lists the report and shows December 22, 2026 as the index's update date. URL indicates December 2026; exact report publication day, first availability, accounting recognition and individual disbursement dates are unrecovered.
- [BFS GLN production page](https://fiscal.treasury.gov/payments-to-government/general-lockbox-network-gln), updated May 20, 2026, selection section: JPMorgan Chase Bank, N.A. selected as the sole GLN financial agent going forward; transition of approved cashflows from U.S. Bank targeted by April 2, 2027, conditional on continued lockbox approval. [Treasury implementation guidance](https://tfx.treasury.gov/eo-resources), agency notice on lockbox elimination, corroborates phased continuity and exception process. Exact selection and agreement execution dates and agency-specific approvals are unrecovered. This is a historical recovery of a prospective operational target, not a new extension or binding borrower deadline.
- [Treasury ECP description](https://fiscal.treasury.gov/payments-to-government/electronic-check-processing-ecp), updated June 16, 2026, steps 1–6, distinguishes financial-agent capture, ECP transmission, bank settlement or return and CIR reporting. [TFX chapter 4600](https://tfx.treasury.gov/tfm/volume1/part5/chapter-4600-treasury-lockbox-network/), §4625.30, corroborates the processing distinction. [GAO-17-176](https://www.gao.gov/products/gao-17-176) independently documents the historical transparency gap concerning financial-agent compensation and agreements, not FY 2026 amounts.
- [ED DMCS PIA](https://www.ed.gov/media/document/fsa-pia-debt-management-collection-system-dcms-august-2026-114357.pdf#page=3), dated August 3, 2026 according to indexed cover, §§1.1–1.2 indexed pages 2–3, identifies U.S. Bank paper-payment processing and Pay.gov electronic records supplied to DMCS. Indexed text only; full PDF retrieval failed. This is a lead for the defaulted-loan population, not proof its lockbox is in the GLN transition, that a specific remittance settled, or that the nondefaulted servicer routing change is attributable to GLN.

## Published amounts, whole USD, FY 2026

| GLN compensation | Original |
|---|---:|
| JP Morgan Chase (source label) | 4,000,000 |
| US Bank (source label) | 21,531,975 |
| Published total | 25,531,975 |

Computed sum 25,531,975; residual zero. Shares of this published compensation total are 15.7% and 84.3%, respectively (3 significant figures). Not shares of transaction volume, borrower payments, revenue, receivables, fees charged to borrowers, ownership, or migration completion. Exact amounts independently transcribed from visible page and text; no independent bank settlement source. ECP compensation (Citibank, 20,163,205, same page) is a separate program; do not add to GLN as a student-loan cost.

```js
const j=4000000,u=21531975,total=25531975;
const checks=[j+u===total,j+u-total===0,
 (100*j/total).toPrecision(3)==="15.7",
 (100*u/total).toPrecision(3)==="84.3"];
if(!checks.every(Boolean))throw Error("compensation reconciliation");
```

## Traceability and competence

Separate designation and written agreement, agency exception/approval and scope, actual routing/notice, lockbox receipt, remittance capture, settlement/return, data transmission to ED, allocation and loan-level effective posting, adverse-interest or reporting correction and beneficiary delivery. The report records compensation, not individual expense approval, bank receipt, loan acquisition, guarantee, recourse, CUSIP, facility spread or loss. No inferred link between a payment processor and creditor ownership. HPK–GER / HM87 / JM76 / GH83 Î_N / rights-first Delta Bingo / Round 7 contemporaneous constraints preserved.

Next record: ED-specific statement of required services, approved cashflow list and dated cutover/exception plan; paired settlement and DMCS posting reconciliations with forward/return handling. BFS financial-agent oversight and ED/FSA contracting/servicing oversight are distinct; Treasury and ED OIG/GAO audit competence. No institutional contact or account access.

No existing annex step closed: OFFSET requires actual debt referral, offset, remittance, creditor receipt and posting rather than general voluntary paper-payment processing; CONTRACT requires actual applicable written changes and training records. New evidence concerns a distinct arrangement. No spot changes, legal outcome or borrower-level performance inferred. Source bytes not retained.
