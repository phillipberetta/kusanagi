# Iowa — statutory bond oversight and stale reserve narrative

Reviewed 2026-12-08; historical source recovery, not a new loss or state correction. Separate Iowa institutional lane; supplements [major answers](../docs/major-answers.md). No prior values replaced.

## Dated public records

- [Iowa Code 2026 §7C.13](https://www.legis.iowa.gov/docs/code/2026/7C.13.pdf), subsections 2, 5–7: issuer annual report and state banking review due January 15; statutory review covers assets, loans, reserves, federal-aid information before application and conformity of bond issuance to governor approval. Issuer debt is expressly not backed by state credit or taxing power. The next annual reporting date under the printed statute is January 15, 2027, not a borrower deadline.
- [FY2025 superintendent annual review](https://www.legis.iowa.gov/docs/publications/DF/1595037.pdf), pp.1–4 (images checked), fiscal measurement June 30, 2025, signed January 12, 2026. [Senate Journal January 13, 2026](https://www.legis.iowa.gov/docs/publications/SJNL/20260113_SJNL.pdf#page=13), p.60 (image checked), independently records receipt January 12. Exact first online availability unknown.
- [FY2023 superintendent annual review](https://www.legis.iowa.gov/docs/publications/DF/1444328.pdf), pp.2–3 (images checked), measured June 30, 2023. This is the historical comparison, not current exposure.
- [ISL FY2025 annual report](https://www.legis.iowa.gov/docs/publications/DF/1595159.pdf), cover issued January 15, 2026; Senate journal separately records receipt of the issuer report January 13. The issuer describes itself as a private nonprofit, without state appropriations, and Aspire Resources as its wholly owned servicing subsidiary. Do not infer state ownership of specific loans or a state guarantee from statutory designation.

## Reconciliation of official review

| Field | FY2025 review p.2 | FY2025 review p.3 narrative | FY2023 review pp.2–3 |
|---|---:|---:|---:|
| Net position | $504.2m | $488.5m | $488.5m |
| Loan loss allowances | $0.768m + $10.74m | $9.1m | $0.68m + $8.4m (rounded $9.1m) |

The FY2025 adequacy narrative repeats both FY2023 values and the same adequacy assessment. Cross-vintage reproduction is direct evidence of stale textual content; an alternative accounting basis is not explained in the FY2025 review. On the face of the rounded figures, net position differs by $15.7m and reserve total by $2.408m. These are discrepancies between representations, not actual losses, additive exposure or an independent adequacy assessment. The audited financial statements themselves remain unrecovered; no regulator-confirmed correction established.

FY2025 p.1 prints "$1,247.9 billion" for net loan receivables while the subsequent paragraph gives $1.248 billion; million is the strongly supported candidate unit for 1,247.9, not a verified issuer correction. The same page prints the malformed total assets string "$1.556.8 billion"; retain original, no exact audited total inferred. FY2025 p.3 labels both comparison liabilities as FY24; $40.87m assets less $36.85m net position yields $4.02m, supporting a candidate FY25 label for the first number, subject to component-unit accounting and audit. Page 4 reports no tax-exempt bond issuance in the period; p.2 reports $93.7m in total notes/bonds issuance, not necessarily tax exempt. These are not intrinsically contradictory.

## Security and operational accounting bridge

[Issuer bondholder report index](https://www.iowastudentloan.org/for-bond-holders/) and [June 30, 2025 monthly servicing report](https://www.iowastudentloan.org/docs/for-bond-holders/series-2019-a-b-c/monthly-servicing-reports/06-2025.pdf), pp.1–3 (images checked), pool includes 2019A–C, 2022A–B, 2023A–B and 2024A–C rows despite shorter header. Issuer reports $472,783,829 financed eligible loans and $15,251,302 accrued interest; $401,610,000 bonds outstanding. Parity table p.2 reports accrued assets $508,305,993 and liabilities $403,230,206, reproducing 126.06% overall parity. Reserve account balance p.1 $8,411,794 is distinct from enterprise-wide loan loss allowances; do not net or add. P.3 noncash capitalization of $965,459 adds to principal and subtracts from accrued interest, net zero at that transition, not cash received or proof of lawful borrower-level capitalization. P.3 separately reports trustee revenue-fund receipts and bond payments; no assumption of reconciliation to borrower account receipt. Actual governing indenture, full waterfall, borrower-level authorization, cash settlement and security mapping remain unknown. Publication/first availability of this dated report not recovered.

Deterministic arithmetic (USD rounded reported inputs):
```python
assert 504200000-488500000 == 15700000
assert 768000+10740000 == 11508000
assert 11508000-9100000 == 2408000
assert 680000+8400000 == 9080000
assert round(9080000/100000) == 91
assert 965459-965459 == 0
assert round(508305993/403230206*10000) == 12606
```
Seven checks executed using equivalent integer/rounding operations.

## Rights-first oversight

Iowa Superintendent of Banking, legislature and Auditor of State: reconcile original audited statements and correction history, separate reserve adequacy from observed collection performance, and verify post-July 2026 preapplication federal-aid disclosures against actual institutional caps/credential eligibility and interim exceptions. Track actual origination/disbursement and asset mapping before attributing refinancing to federal policy. Neither the state review nor issuer report proves reliance, injury, scienter, purchase/sale, loss causation, statutory standing or state debt liability. No blanket risk weights, no actual loss finding. No external action authorized. Source byte hashes not recovered.

Coverage: current README, review protocol, spot JSON/HTML, evidence list and recent commits checked; targeted Supreme Court, Havens, Missouri litigation, FSA, DOJ, SEC, state and borrower-organization searches did not verify a fresh urgent disposition since last checkpoint; full dockets and six-state enforcement coverage incomplete. [FRED](https://fred.stlouisfed.org/series/DGS10) and [H.15](https://www.federalreserve.gov/releases/h15/) show December 4 5.01%, released December 7 (FRED 15:16 CST), December 8 release not yet shown. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately checked, numerical observation and vintage unrecovered. Spot unchanged.
