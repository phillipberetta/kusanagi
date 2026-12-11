# KUSANAGI — factfinding

**Public-record factfinding, source verification, portfolio trends, and reproducible legal-financial analysis.**

This is the evidentiary research layer. Private refinancing, Rule 10b-5 materiality, borrower entitlements and capital structures are priority domains, not limits on its subject matter. [BERSERKER](https://github.com/phillipberetta/berserker) is the separate usability layer: interfaces, account reconciliation, accessible workflows and controlled handoff. Neither interface changes the truth status of a finding. The public research repository is not a record of all personal activity or private correspondence. Signed submissions remain separately authorized.


December 7, 2026. Local, public-record workstation. Open `KUSANAGI.html` in a modern browser; no installation, account, API key or network required for core functions. Source links require internet and open only on selection. The app uses browser storage when available; export JSON backups explicitly. An existing ID cannot be overwritten by merging an imported ledger. Corrections require new IDs and references to earlier records. This is an append-oriented workflow, not an immutable or signed audit log. No automated submission, telemetry or private account collection is configured. The separate hourly factfinding task is documented in [the checkpoint protocol](docs/hourly-checkpoint.md).

## Contents
- `KUSANAGI.html`: standalone interface, embedded deterministic engine and source-transcribed seed.
- `seed.json`: source registry, five complete or explicitly incomplete published table transcriptions, portfolio metrics, four findings and seven coverage lanes.
- `engine.js`: deterministic checks, ledger validation/merge, draft review export.
- `test.js`: runnable regression tests (`node test.js`, Node 18+).
- `README.md`: operating and evidence boundaries.

## Current operational workflow
1. Review sources and record separate publication, event, and effective dates. Save original documents outside the interface; optional SHA-256 fingerprinting records file identity only, not authenticity, in Sources. The seed is a transcription of primary records inspected on Dec 7, not a copy of original source bytes. Actual source snapshots are not included.
2. Inspect reconciliation and compare published amounts, counts and percentage denominators. Missing values remain null. The tool checks only whole-dollar USD, with a conservative rounding envelope of half a dollar per populated entry plus total. Percentage comparisons use half of the last displayed digit. Treat discrepancies across distributions of the same pool as overlapping, never additive loss. Incomplete tables may still be internally contradictory.
3. Append observations with linked source IDs; keep inference and missing evidence separate. To add tables, edit a copy of the JSON using existing table structure, new IDs, and matching source IDs. Use explicit null for unknown cells; do not coerce blanks to zero. Import merges records, rejects conflicting IDs, and does not overwrite. The UI does not yet include a table-entry editor or automated extraction.
4. Export draft Markdown review packets for the relevant channel. Human authorization and independent legal/materiality review precede any external use. The arithmetic engine does not decide liability, entitlement, scienter, purchase/sale, reliance, or loss causation.
5. Export the ledger and retain original files plus exports in a separately versioned repository or storage. Local browser history can be modified or lost. Source fingerprinting uses Web Crypto; if unavailable in a local-file browser context, serve from localhost or compute hashes separately.

## Next build gates (not implemented)
- Docket, SEC, ED/FSA, OIG/GAO and market-data ingestion with rate limits, raw bytes, metadata, hashed snapshots, change detection and replayable parsing; no automatic claims from unverified extractions.
- Relational ownership/control/servicing/guarantee/recourse graph with legal responsibility distinct from ultimate payment, dated contracts and actual transfer records.
- Cohort transition model plan × PSLF eligibility × milestone × processing lane; separate lawful PV, market claims and operational collections; preserve Î_N and unresolved branches.
- Transaction-specific waterfall/funding and capital sensitivities; no blanket Basel weights or portfolio-wide ABCP characterization. Keep monetary-policy exposure separate.
- Independent review and source-to-disclosure contradictions, time-aware attribution, remedy completion and recipient delivery; no autonomous filing or public deployment.
- Coverage validation of actual current appellate records, historical SoFi licensing and executed VFA/assignment records. The current seed does not prove exhaustive docket or asset coverage.

## Test
`node test.js` checks five source-derived table differences, blank preservation, comparator tolerance, percentage inconsistency, merge behavior and export. Test success establishes engine behavior on these fixtures, not correctness of underlying borrower records or legal claims.

## Round 7 / spot extension
Open [spot.html](spot.html) for the dated market-input and court-dependent professional-degree snapshot; the structured record is `spot.json`. DGS10 is a released daily observation, not a live quote. Missing values remain null. See [public review protocol](docs/major-answers.md). The existing MIT license is retained. The original local release was reconstructed from the standalone file; no claim of byte-for-byte archive identity. No personal correspondence, account files or health data are part of this commit. The new spot view is not yet browser-tested.

## Kansas coalition and basis-point accountability

[December 8 coalition memo](evidence/2026-12-08-kansas-good-basis-point-accountability.md) extends the existing MOHELA and payment-routing records with the eleven-state SAVE / nineteen-state Good overlap, claim-specific recourse, and the 25 + 75 = 100 bp reconciliation. [Structured evidence and scenario arithmetic](evidence/2026-12-08-kansas-good-basis-point-accountability.json) retain unknown outcomes as null and distinguish annual rate bp from cumulative value bp. [Authored-file fingerprints](evidence/2026-12-08-kansas-good-basis-point-accountability.sha256) cover this memo and JSON, not original source documents.

## Market–industry event study (experimental)

[The model and input contract](docs/event-study.md) describe a standalone research module in [event-study.js](event-study.js). It fits a frozen pre-event market–industry baseline, preserves EF91 beta as the market loading and gamma as the industry loading, and reports conditional abnormal returns plus an optional, explicitly assumed coefficient-drift sensitivity. Each series carries its own identity, interval, units and availability time. Information, legal effectiveness and operational performance have distinct timeline records; ledger links remain references requiring substantive review.

Run the constructed example and its regression tests with Node 18 or newer:

```sh
node event-study.js examples/event-study.synthetic.json
node --test event-study.test.js
node test.js
```

The [synthetic fixture](examples/event-study.synthetic.json) contains no market observations or borrower data. It produces a 220 bp conditional residual; an assumed industry-loading increase accounts for 120 bp, leaving a 100 bp adjusted residual. The calculation demonstrates sensitivity arithmetic, not an estimate of an actual event. Null inputs remain explicit, incomplete event intervals prevent a complete cumulative result, and collinear factors fail identification. Return bp are distinct from annual interest-rate bp and monetary incidence. This module does not supply causal estimates, inferential statistics or legal findings, and it is not yet integrated into the standalone browser interface.
