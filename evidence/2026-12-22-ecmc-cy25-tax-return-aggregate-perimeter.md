# ECMC CY2025 return — aggregate reporting perimeter

Reviewed December 22, 2026; historical source recovery, not a new funding event. Base 6fc27b36a4d4a8319581441737b165cf71f34385. Supplements [GAFR compensation](2026-12-07-ecmc-gafr-compensation-reconciliation.md), [lost-revenue receivable](2026-12-15-ecmc-lost-revenue-receivable-vintages.md) and [federal fund roll-forward](2026-12-21-ecmc-fy21-25-federal-fund-rollforward.md). Entity: Educational Credit Management Corporation, EIN 41-1778617, not ECMC Group or its Foundation.

## Independently retrieved reproductions of reported aggregate data

[2025 Form 990 transcription](https://nonprofiteer.us/filings/7a45cc74-4612-47b2-8f01-674b57674bf4), Totals, Parts VIII and X and Provenance, identifies tax year ending December 31, 2025, filed November 16, 2026, source object 202633209349334358, IRS schema 2025v4.2. [Separate nonprofit directory](https://bizcheckusa.com/nonprofits/minnesota/minneapolis/) reproduces the exact revenue and asset totals for the same EIN. This is independent retrieval of a second distributor, not independent financial measurement or audit. The [original XML locator](https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202633209349334358_public.xml) was inaccessible; first availability, raw bytes and hash unknown. [ProPublica](https://projects.propublica.org/nonprofits/organizations/411778617), FY2025 entry, still lacks extracted 2025 return data and links to an audit whose body was inaccessible (FAC 2025-12-GSAFAC-0000409061). This is a source coverage difference, not evidence of a missing filing.

2024 figures: [ProPublica](https://projects.propublica.org/nonprofits/organizations/411778617), FY2024 extracted revenue and assets/debt; filing November 15, 2025; [2024 return transcription](https://nonprofiteer.us/filings/c9ff3c3d-8474-4380-9ed3-2b544c5efd58) and [Cause IQ](https://www.causeiq.com/organizations/educational-credit-management-corporation%2C411778617/) agree on totals. Original first availability unknown.

| Aggregate (USD) | CY2024 | CY2025 | Change, derived |
|---|---:|---:|---:|
| Gross book assets at December 31 | 209123067 | 107503179 | -101619888 |
| Total revenue for calendar year | 264998856 | 156883407 | -108115449 |

```js
const a=[209123067,107503179],r=[264998856,156883407];
const checks=[a[1]-a[0]===-101619888,r[1]-r[0]===-108115449,
Math.round(1000*(a[0]-a[1])/a[0])===486,
Math.round(1000*(r[0]-r[1])/r[0])===408];
if(!checks.every(Boolean))throw Error("reconciliation");
```

Four assertions passed. Declines 48.6% and 40.8%, respectively. These are organization-level book and income measures, not a measure of the guarantee fund, security collateral, borrower balances, cash disbursements or loss. Prior audited 2023 balance sheet included equal custodial assets and matching obligations; recovery of the 2025 audit and Part X line-item reconciliation is necessary before attributing the gross asset change. Do not combine this calendar-year movement with the fiscal-year Form 2000 reserve movement (different dates and perimeters). No numerical allocation of the difference to a particular account.

## Compensation and authority gate

[FSA's VFA index](https://fsapartners.ed.gov/knowledge-center/topics/financial-partners/voluntary-flexible-agreements) separately identifies the October 1, 2024 regime and amended agreements effective August 1, 2026. The latter does not retrospectively establish CY2025 performance. [20 USC 1078-1(a)(1)](https://uscode.house.gov/us/usc/119-120/t20/s1078-1/) retains non-waivable statutory conditions. The CY2024 return narrative (Part III line 4a) describes transitional fee revenue separately from special account maintenance fee; Cause IQ reproduces these descriptions. Do not infer CY2025 fee authorization, bank receipts or actual borrower resolution counts from aggregate tax return totals. CY2025 detailed classification and reconciliation remain unverified pending original XML and independent audit. No new collection authority established.

ED/FSA financial-partner oversight and OIG: reconcile exact CY2025 fee account definitions, dated agreement/authorization, source cohort, FSA acceptance, accruals, cash and any corrections, reverse assignments or refunds. Securities disclosure review requires mapping to actual guarantor, security and representation; no CUSIP-specific amount inferred. No finding of fraud, borrower injury, standing, purchase/sale, scienter, reliance or causation. HPK–GER, HM87/JM76, GH83/Î_N, Delta Bingo and Round 7 ATM/no-backdating remain intact.

Coverage: README, major-answers protocol/corrections, 350 evidence-directory entries, recent main commits and both spot files inspected. Current targeted searches for federal courts, DOJ, ED/FSA, OIG/GAO, SEC, advocacy and six states did not establish additional urgent developments; not exhaustive docket or issuer coverage. FRED DGS10 December 18 observation 4.98%, displayed December 21 release 15:17 CST, [H.15](https://www.federalreserve.gov/releases/h15/) agrees. NY Fed ACM landing and workbook attempted separately; primary numerical vintage unrecovered. No spot changes, application code or other task changes. December 15 OIG performance report body remains inaccessible. No external action.
