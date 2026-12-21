# Typed metric contract — KUSANAGI

## Purpose and compatibility

KUSANAGI is the public-source evidence layer; BERSERKER is the review and usability layer. Retain `kusanagi/0.1`, file-scoped `sources[].id`, `metrics[].source` and `label`: BERSERKER 0.2 can import the complete typed record and its linked source without interpreting it or changing private review state.

Only the seven original seed metrics may remain untyped, identified by their complete original fields. They are view-only; copies of old seed exports still merge. New metrics require the contract below. Existing untyped, non-seed records must be explicitly assigned types and provenance in a fresh import; the original file is retained, not overwritten. The existing whole-dollar table reconciler and separate spot schema are unchanged. Markdown evidence and historical JSON bridge files are not silently converted; keep printed originals and add a typed ledger sidecar when needed.

## Metric record

A full ledger consists of the existing envelope and arrays `sources`, `tables`, `metrics`, `findings`, `queue`, `attachments`, `events`. For a metric-only sidecar include the linked source objects and use empty arrays for other sections. A typed metric has:

- `id` (unique), `label` (display text); `concept` (what is measured, not just its unit); `scope` (entity, security/cohort, population, denominator, aggregation and relevant vintage); `kind`, `unit`, `basis`.
- `value`: JSON finite number or explicit `null`. Never replace a dash, censored observation, unknown input or unverified performance with zero.
- `asOf`: measurement date YYYY-MM-DD, or null if not established. `periodStart` and `periodEnd` are required for flow, period average, period rate, and cumulative values. Use known measurement dates, not retrieval dates. For estimated annual totals without a known measurement window use `annual_estimate` with the estimate qualification and a null asOf if appropriate.
- `source`: exact ledger source ID; `locator`: document/table/row or exact source passage. Optional `raw` preserves the printed expression, including an original erroneous unit. Optional separate `publicationDate`, `eventDate`, `effectiveDate`, `observedDate`, `recordedDate` are calendar dates or null; record timestamp-level delivery and acquisition in the event/source provenance separately.
- `status`: observed (a reported statement, not certification of truth), inferred (calculation/interpretation), missing. `qualifier`: exact, reported, approximately, rounded, estimated, greater than, less than, at least, at most, unknown, below reporting threshold, not reported. A missing record must have null and a missing qualifier; an explicit numeric threshold uses a bound qualifier, not a guessed observation.
- Optional `supersedes` references another typed metric in the same ledger. Append a new ID; no destructive correction, self-reference, cyclic correction, or missing predecessor. An inferred correction is not an official erratum. If original and inferred observations are alternatives rather than a replacement, retain both as separate records.

Supported kinds, units, and measurement bases:

| Kind | Exact accepted units | Bases |
|---|---|---|
| amount | USD, USD cent, USD thousand, USD million, USD billion | stock, flow, period_average, point_in_time, cumulative, annual_estimate |
| count | people, borrowers, loans, loan segments, accounts, securities, responses, count | stock, flow, period_average, point_in_time, cumulative, annual_estimate |
| rate | percent, ratio, bp | annual_rate, period_rate, point_in_time |
| rate_change | bp, pp | annual_rate, period_rate, cumulative, point_in_time |
| share | percent, ratio, bp | stock, period_average, cumulative, point_in_time, period_rate |
| factor | ratio | stock, point_in_time |
| duration | days, months, years, minutes, hours | calendar_duration, business_duration, work_duration, flow, period_average, cumulative, annual_estimate |
| intensity | USD per response, USD cent per response, minutes per response, hours per response | per_response |

Use explicit `concept` and `scope` for annual-rate vs cumulative-value basis points, elapsed vs qualified months, principal vs uncharged interest, agency vs borrower counts, model vs actual, gross vs net and originator vs servicer. The engine will not infer the correct concept or population from prose. No FX, business-day calendar, date conversion, cross-period time-series calculation, cross-denominator ratio, aggregation, discounted value or legal determination is performed.

## Deterministic interface

`validateMetric(record, sourceIds)` rejects incompatible unit/kind/basis, invalid or incomplete fields, insufficient precision, or missing links. `normalizeMetric` returns a new view preserving original fields, plus `canonicalUnit`, `canonicalValue` (decimal string or null) and `family`. These derived fields are not accepted as original evidence. USD converts to cents; rate, share and changes convert to bp **as separate kinds**; factor stays ratio; hours convert to minutes; count units never alias. The supplied JSON number must resolve to safe decimal precision and whole cents or whole counts where applicable. Intensity can have fractional cents per response. Very large or sub-cent amounts, unsupported dimensions, nonfinite values, and excessive fractional precision fail rather than silently round. Raw source strings preserve expressions; parse JSON numbers accurately before submission.

`compareMetrics(left,right,sourceIds)` computes **right minus left of displayed values only**; it requires matching kind, concept, scope, basis, date, period and unit family, with known observed exact or unqualified reported values. A displayed difference is not a verified underlying unrounded change, gain/loss, or settlement. Bounds, estimates, censored/missing observations and inferred amounts are barred from comparison. Rate/share differences are identified as changes rather than a level. Source truth, semantic correctness of labels, completeness, overlap and legal authority remain review questions.

## Overnight evidence gate: fiscal service / borrower rights

A Bureau of the Fiscal Service certification, referral, acceptance, offset, collection, remittance, reversal, account credit and refund are distinct events, not interchangeable metrics. A notice sent/received, an election, plan designation, an eligibility finding, PRA clearance, a TROR verification deadline and a signed submission are also separate. Establish actor, scope, dates, source, actual delivery and performance independently; no inference that absence of correspondence means either action or inaction. Never impute a monetary object from a borrower entitlement, a plan steering question or an absent record. No private chronology belongs in this public repository; review that separately in BERSERKER.

Four distinct FY26 TROR amounts remain separate even when all are unknown: TROR receivables, reconciliation amount, amount unable to verify, and financial statement receivables. The Sept 30 measurement date is different from a certification deadline or actual receipt. Treasury servicing does not prove a book-entry transfer. PRA annual responses, hours and cost estimates, and inferred per-response intensities, cannot establish actual borrower counts or cash disbursement.

## Reproduction

```sh
node test.js
node metric-test.js
node metric-cli.js fixtures/typed-metrics.json
node metric-cli.js --normalized fixtures/typed-metrics.json
```

The CLI is read-only and exits nonzero on invalid input; use it as an overnight pre-commit gate for new structured ledgers. The normalized output is a derived review report, not an importable evidence ledger. The fixture sidecar transcribes public research memo examples (not fresh primary-source verification), retains their uncertainty, and imports in both KUSANAGI and BERSERKER. No scheduling change or source collection occurs just from running the validator.
