# MOHELA Series 2021-2: LCDI disclosure versus audited receipt vintages

Reviewed 2026-12-31. Historical source recovery, not a new transfer, securities sale, or finding of misconduct. Parent 5eaa3f308a83a7ef2dd0edc39d06cea4d77f9cc3. Extends [audited receipts](2026-12-13-mohela-lcdi-audited-receipt-and-access-bridge.md) and [appropriation/disbursement reconciliation](2026-12-29-mohela-lcdi-appropriation-disbursement-reconciliation.md). FUND bank and project-delivery checks remain open for the December 2007 installment.

## Source-to-representation chain

1. [MOHELA Series 2021-2 offering memorandum](https://laurelroad.mohela.com/DL/common/publicInfo/investorInformation.aspx?idx=2299#page=57), cover dated April 13, 2021; printed p.51 (PDF p.57), inspected visually. The issuer describes distributing $245 million into the Lewis and Clark Discovery Fund "by early 2008" and delaying further distributions. Cover: $523.9m limited-obligation notes, discrete FFELP trust collateral, funds, excess spread, overcollateralization and subordination, not debt of Missouri. A-1A $125m, A-1B $387m, B $11.9m. Expected delivery April 22, 2021 is not itself settlement evidence.
2. [Issuer annual filing dated December 22, 2025](https://www.mohela.com/DL/common/publicInfo/investorInformation.aspx?idx=3020#page=5), p.5, visually inspected: repeats the $245m / early 2008 representation. Same issuer and underlying historical claim; do not count as two independent measurements. Pages 6 and 10 report September 30, 2025 Series 2021-2 outstanding balances A-1A $48,291,502, A-1B $149,510,491 and B $11,900,000, sum $209,701,993. Pool principal $206,915,777; adjusted pool $218,121,483; accrued interest to be capitalized upon commencement $3,835,821; accrued interest for loans in IBR $11,974,882; other accrued interest $5,677,320; Capitalized Interest Fund $6m. These are separately reported pool/fund quantities, not LCDI transfers or proof of authority for a borrower capitalization. Do not sum them into exposure. Filing p.1 refers to April 22, 2021 offering-document date; retain separately from April 13 cover and April 22 note issuance date. Current 2026 balances not recovered.
3. [Indenture dated April 1, 2021](https://www.mohela.com/DL/common/publicInfo/investorInformation.aspx?idx=2298), note forms printed A-1-2, A-2-2 and B-2 (visually inspected), U.S. Bank National Association trustee; CUSIPs A-1A 606072LF1, A-1B 606072LG9, B 606072LH7. Note forms dated April 22, 2021. [Issuer notice April 1, 2025](https://www.mohela.com/DL/common/publicInfo/investorInformation.aspx?idx=2889), consent results: February 21 solicitation expired March 31 at 3pm ET without required majority; supplemental indenture not executed and proposed optional redemption did not proceed. Not a universal prohibition on later redemption or current balance certification.
4. [Missouri State Auditor report 2010-87](https://auditor.mo.gov/press/2010-87.pdf#page=10), July 2010, printed pp.5–6, p.6 table visually checked. Independent historical public audit of cash transfers and statutory interest credits. [Mo. Rev. Stat. §173.385](https://revisor.mo.gov/main/OneSection.aspx?section=173.385) and §173.392 distinguish scheduled distributions, authorized deferral and interest-credit mechanism. No later executed extension or independent bank reconciliation recovered in this checkpoint.

## Comparable amounts

Cumulative actual cash transfers and credited amounts in audit table (whole USD; calculated from original rows, not newly recovered cash):

| Through | Cash | Fund interest credited | Total credited |
|---|---:|---:|---:|
| Dec 2007 | 232898622 | 2101378 | 235000000 |
| Mar 2008 | 232898622 | 4633471 | 237532093 |
| Jun 2008 | 233825960 | 6174040 | 240000000 |
| Jun 2009 | 233925960 | 9917888 | 243843848 |

The issuer's $245m exceeds even the June 2009 audited cash aggregate by $11,074,040 and the credited aggregate by $1,156,152. Against June 2008, differences are $11,174,040 cash and $5m credited. “Early 2008” is imprecise; do not impose a specific measurement day. The later credited total could round to $245m at $5m granularity; different definitions, rounded summary, intervening corrections or other records remain possible. None supplies a verified reconciliation of the issuer's timing and characterization. The audit is not a current liability statement. Earlier receipt and appropriation findings are preserved, not overwritten.

Deterministic arithmetic (integer dollars):

```js
const cash=233925960,credit=9917888,reported=245000000;
const checks=[cash+credit===243843848,reported-cash===11074040,
reported-cash-credit===1156152,233825960+6174040===240000000,
reported-240000000===5000000,reported-233825960===11174040,
232898622+2101378===235000000,232898622+4633471===237532093,
125000000+387000000+11900000===523900000,
48291502+149510491+11900000===209701993];
if(!checks.every(Boolean))throw Error("reconciliation");
```

Ten arithmetic assertions passed. Publication/filing first availability, original source hashes, investor purchase/sale, disclosure delivery, actual bank settlement, current balances, explanations/corrections and downstream effects not established. No quantified loss or fraud finding; no inference of scienter, reliance, legal entitlement or loss causation. Qualitative total-mix inquiry is security- and date-specific: test the role of issuer financial condition and contingent state distributions against limited-obligation language and pledged trust assets, not a blanket claim against the federal portfolio. Distinguish lawful contingent obligations, market claims and operational payments; no backdating. Missouri State Auditor and Office of Administration have distinct fund/receipt competence; municipal disclosure comparison is a separate securities oversight question. No external action.

Coverage: pinned README, protocols, correction ledger, recent commits and evidence inventory inspected. Targeted fresh judicial, ED/FSA, OIG/GAO, SEC, state and advocacy searches found no verified superseding operative development; coverage partial. No newly verified DGS10 or Treasury observation; ACM primary workbook inaccessible. AutoPay extension or delayed-processing remedy not verified. Annex checker and Markdown/spot JSON parity reproduced with JS compatibility shims (9 active traces, 53 open checks, 4 calculations); native Node checkout blocked by DNS. No annex or spot changes, no changes to independent watches.
