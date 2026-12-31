# Traceability · operating notes

Read the [annex](../docs/traceability.md) first. Each question concerns one arrangement, one population and one time frame. The annex is a selection of public records. It cannot resolve an individual account.

## Run locally

From the repository root, with Node 18 or newer, no packages or network required.

```sh
node test.js
node trace/check.js
node --test trace/test.js
node trace/check.js --json
```

The checker validates [the ledger](ledger.json), reproduces the arithmetic and verifies the entire rendered Markdown. The last command emits the open and documented step IDs for each active trace, its calculations and the next record to find. The commands read a snapshot. The separate [hourly checkpoint](../docs/hourly-checkpoint.md) handles public-source review. Running the checker cannot certify that a source remains current.

## How to read a trace

- **Scope** identifies the instrument, cohort, transaction or reporting window. A source's `appliesTo` lists the original trace IDs for which its use was reviewed. `permits` limits what kinds of evidence it may supply. Shared origins flag common inputs even when a document has several URLs.
- **Checks** ask narrowly stated questions. A non-null proof must name the same trace, step and kind. A report of aggregate receipts, a rule, an instruction, receipt of that instruction, a settled amount, a posting and a delivered remedy are separate observations. No check activates another. Conditional steps stay open when their applicability is uncertain.
- **Timing** separates the source's issuance, filing, publication, first availability, effective date and review from a transaction date or measured interval. A dated receipt needs an event day. For authority, the event is the date of the action being tested and the source must already have taken effect. Check amendments, expiration, delegation and coverage against that date. Later discovery cannot establish what the actor knew then.
- **Amounts** retain original values in integer dollars, cents or cases. A relation combines named measures in a single trace with matching units and accounting basis. Measures from different steps, including a control total, must share an explicit event date or measurement period. Undated figures can be compared within one observation, as in MANDATE. A leading minus sign subtracts. An optional `equals` identifies a published control total. Missing fields have no operand. Preserve any printed dash or blank in the finding. A measured zero remains zero.
- **Review** concerns evidence. Tests check the recorded classifications, dates, arithmetic and links between entries. They cannot authenticate documents, read the underlying transaction, infer a right, assign liability or confirm compliance. Keep personal records out of this project.

## Add or correct a finding

1. Inspect the current main commit, the existing evidence and the correction ledger. If directory listing fails, fetch the recursive Git tree for that commit and check for truncation. Read the affected records and the underlying source, including adverse evidence. Record any unresolved acquisition privately.
2. Save a copy of the prior ledger outside the working tree. Add a dated source with a new ID, exact link, pinpoint and review limits. Reuse an origin for material derived from the same input. Give a new instrument or changed scope its own trace.
3. Append a full revised trace with a new ID and `prior` pointing to the active predecessor. Keep the scope, update the review date and rebind every retained proof to the new ID. Explain what changed in the finding and preserve the unresolved steps. Retain earlier entries, including sources. The comparison below rejects edits to the old prefix.
4. Regenerate the annex and test it. Review the diff for sensitive information and unsupported conclusions. Keep unrelated evidence, market inputs and other branches untouched.

```sh
node trace/check.js --write
node trace/check.js --against /path/to/previous-ledger.json
node --test trace/test.js
node test.js
```

A private, missing document is a reason to leave a step open. Record only new, independently checked public information. A quiet checkpoint needs no new commit.
