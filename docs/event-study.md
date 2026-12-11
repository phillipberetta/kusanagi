# Market–industry event-study research module

[`event-study.js`](../event-study.js) fits a deterministic ordinary least squares model to supplied returns, freezes its coefficients at a declared estimation cutoff, and calculates abnormal returns for subsequent intervals. It accepts explicitly synthetic or observed inputs. It does not fetch prices, authenticate records, or produce inferential statistics. No current market data are bundled, and the module is not integrated with the existing interface.

The model is a research calculation. Its residuals do not establish legal responsibility, entitlement, causal attribution, completed performance, or monetary loss.

## Use

Run a JSON input through the command line:

```sh
node event-study.js path/to/study.json
```

Successful execution writes the result JSON to standard output. Invalid input produces an error object with `status`, `code`, and `message` on standard error and exits unsuccessfully. The CommonJS API exports `analyze(input)` and the schema, model, and condition-limit constants. Loading the script in a browser exposes `KusanagiEventStudy`; this does not add interface controls. The calculation makes no network requests or file writes.

## Model and local notation

For target return $r_t$, market return $m_t$, and industry return $x_t$, the fitted relationship is

$$
r_t=\alpha+\beta m_t+\gamma x_t+\varepsilon_t.
$$

The public source anchor is Easterbrook and Fischel, *Optimal Damages in Securities Cases* (1985), **Part I.D, pp. 627–628**: an unnumbered market–industry equation, historical benchmark prediction, and limits involving intervening news and longer windows. [Official article record](https://chicagounbound.uchicago.edu/uclrev/vol52/iss3/2/).

`EF91_MARKET_INDUSTRY` preserves the authors’ notation in a source-local namespace:

| Output field | Meaning |
|---|---|
| `intercept` | EF91 α; return per interval |
| `marketBeta` | EF91 β; market slope conditional on industry |
| `industryGamma` | EF91 γ; industry slope conditional on market |

The two slopes are dimensionless. **EF91 γ is not the operational-allocation γ used elsewhere in this repository.** Neither coefficient is assigned a meaning from another model.

## Input contract

The input schema is `kusanagi/event-study/0.1`.

| Fields | Required content |
|---|---|
| `id`, `dataKind` | Nonempty study ID; `synthetic` or `observed` |
| `returnBasis`, `currency` | `price` or `total`; three uppercase currency letters |
| `series` | `target`, `market`, and `industry`, each with a distinct nonempty `id` |
| `sources` | Nonempty registry described below |
| `estimationCutoff`, `reportAsOf` | Separate UTC timestamps |
| `event` | `firstPublic`, `legalEffective`, and `operational` timeline records |
| `estimationRows`, `eventRows` | Nonempty arrays with unique row IDs across both samples |
| `sensitivity` | Explicit `null`, or the `ASSUMED` scenario described below |
| `ledgerLinks` | Array, possibly empty, of declared record relationships |

Each row contains `id` and three observation objects named `target`, `market`, and `industry`. Every observation requires:

- `seriesId` matching its declared role, and a registered `sourceId`;
- `value`: a finite simple return of at least −1, or explicit `null`;
- `unit: "decimal"`, `returnKind: "simple"`, and the study’s `returnBasis` and `currency`;
- `start`, `end`, and `availableAt`, with the latter explicitly `null` if unknown.

For example, `0.01` denotes a 1% interval return. Price and total returns cannot be mixed; neither can declared currencies or simple and logarithmic returns. Each row’s three intervals must match exactly and use the convention **`(start,end]`**, excluding the opening boundary and including the closing boundary. Within each sample, intervals must be positive, distinct, and nonoverlapping; rows are sorted chronologically. Adjacent intervals may share a boundary. The module does not check trading calendars, equal interval duration, index composition, or the correctness of a supplied return calculation.

### Sources and explicit unknowns

Every source has a unique `id`, nonempty `title` and `locator`, and `kind`. A `public` source requires an HTTPS `url`. A `synthetic` source requires `url: null` and a synthetic study. A locator should identify the relevant table, observation, release, or other precise source location. The registry validates references and syntax; it does not retrieve the URL or establish authenticity.

Missing values and unknown availability must be `null`, not omitted or replaced with zero. An estimation row with any missing return or availability timestamp is excluded as a complete-case decision; its ID and missing fields are retained. At least **four complete rows** must remain. Invalid metadata is rejected even for a row that would otherwise be excluded.

Event rows remain in the report. A prediction is available when both factors are usable; the target is usable only when its value and availability are known. An abnormal return requires all three. Consequently, a row can retain a prediction while its abnormal return remains `null`.

## Frozen information and separate clocks

Timestamps use explicit UTC, such as `2026-01-02T16:00:00Z`, optionally with three fractional digits. Calendar validity is checked.

**`estimationCutoff` freezes the fitting information set. `reportAsOf` determines which evaluation observations and timeline records may appear in the report.** The report cannot precede the cutoff. Estimation intervals and their known availability timestamps must end by the cutoff; evaluation observations must satisfy the corresponding checks against `reportAsOf`. A realized return cannot be declared available before its interval ends. The first evaluation interval must begin at or after the cutoff.

Each timeline record has `status`, `at`, `knownAt`, and `sourceIds`. Unknown records require `at: null` and `knownAt: null`; their source list may be empty. Other records require registered sources and knowledge by `reportAsOf`. An `observed` event cannot be known before it occurs. `scheduled` is permitted for legal effectiveness and operations, including a future date. `firstPublic` must be observed or unknown; when observed, its timestamp must strictly follow the estimation cutoff.

Publication, legal effectiveness, and operational performance remain separate clocks. Recording a schedule does not establish completion. The module imposes no universal ordering between legal and operational events. `ledgerLinks` retain unresolved pointers with `recordId` and a relation of `authority`, `entitlement`, `performance`, or `incidence`; referenced records are not looked up.

Unknown first-public timing and a declared first-public event outside the evaluation span generate warnings. The first opening boundary is outside that span; the final closing boundary is inside. These are **checks against caller-declared times**, not an independent demonstration that the fit avoided all future information. MacKinlay’s **§5, pp. 19–20, Figure 1** explains why estimation and event windows are normally separated: event observations can otherwise influence the benchmark itself. [Public PDF, page 8](https://www.bu.edu/econ/files/2011/01/MacKinlay-1996-Event-Studies-in-Economics-and-Finance.pdf#page=8).

## Fit, identification, and profile geometry

The implementation centers the observations and fits the two factors through a scaled QR calculation with one reorthogonalization step. It does not invert the unscaled normal equations. Zero variation in either factor is rejected. The reported condition number concerns the **centered, unit-norm factor columns**. For their correlation ρ, its exact-arithmetic form is

$$
\kappa_2=\sqrt{\frac{1+|\rho|}{1-|\rho|}}.
$$

Exact collinearity, a nonfinite condition number, or a value above **1,000,000** produces `UNIDENTIFIED`. This cutoff is an implementation rule, not a universal statistical threshold. Nonfinite calculated results and underflow of residualized market variation cause errors; ordinary floating-point precision still limits very small quantities. With $n$ included rows and three fitted coefficients, residual degrees of freedom are $n-3$.

For the conditional market slope, let $Z=[\mathbf1,x]$, $M_Z=I-Z(Z^TZ)^{-1}Z^T$, $r^*=M_Zr$, and $m^*=M_Zm$. Under full column rank, the Frisch–Waugh–Lovell identity gives

$$
\widehat\beta=\frac{m^{*T}r^*}{m^{*T}m^*}.
$$

Thus β uses market variation remaining after the constant and industry term have been removed from both sides. Ding, **§2.1, Theorem 1**, supplies this coefficient equivalence as a linear-algebra result, not a causal-identification theorem. [Theorem and setup](https://arxiv.org/html/2009.06621v1#S2.SS1).

Profiling means refitting α and γ for each fixed market slope $b$. Expanding the resulting squared residual norm yields

$$
\begin{aligned}
SSE(b)&=\min_{a,g}\|r-a\mathbf1-bm-gx\|^2\\
&=SSE(\widehat\beta)+(b-\widehat\beta)^2Q,
\qquad Q=m^{*T}m^*.
\end{aligned}
$$

`betaGeometry` reports $Q$, `sseAtBetaZero`, and `improvementOverBetaZero` $=\widehat\beta^2Q$. The latter compares against a refitted constant-and-industry model. These are descriptive fit quantities, not significance tests. `residualMeanSquare` is $SSE/(n-3)$; `rSquared` is `null` when the target has no sample variation.

## Abnormal returns, sensitivity, and aggregation

For each usable evaluation row,

$$
\widehat r_t=\widehat\alpha+\widehat\beta m_t+\widehat\gamma x_t,
\qquad AR_t=r_t-\widehat r_t.
$$

The base coefficients stay frozen. An optional scenario must contain `label: "ASSUMED"`, a nonempty `reason`, and finite `deltaAlpha`, `deltaBeta`, and `deltaGamma`. It reports the assumed normal-return change

$$
d_t=\Delta\alpha+\Delta\beta m_t+\Delta\gamma x_t
$$

and adjusted residual $AR_t-d_t$. This explores coefficient drift without estimating it. Changing an assumption changes the residual; it does not identify the event’s causal contribution.

`additiveCAR` is $\sum_t AR_t$ over supplied event intervals, available only when **every** event abnormal return is known. It remains `null` if any is missing. Gaps generate a warning; the sum covers only supplied intervals. It is not compounded holding-period performance or a dollar amount. Basis-point fields multiply returns by 10,000: they are interval-return units, not annual interest-rate spreads.

The [synthetic example](../examples/event-study.synthetic.json), runnable with `node event-study.js examples/event-study.synthetic.json`, estimates α = 0.001, β = 1.2, and γ = 0.8. Event returns of 0.071, 0.02, and 0.03 produce expected return 0.049 and abnormal return 0.022, or **220 bp**. Assuming `deltaGamma: 0.4` adds 0.012 to the benchmark and leaves a **100 bp** adjusted residual. These are constructed inputs, not market findings; displayed JSON may retain floating-point rounding.

### When the industry control also responds

Suppose estimation gives α = β = 0 and γ = 1. During the event, both target and industry return +2%, while the market return is zero. The benchmark predicts +2%, so the target’s abnormal return is zero. If, in this stipulated example, a policy caused the entire shared +2% response, the policy changed target value despite leaving no residual relative to that industry control.

This counterexample follows from the equation. It shows why control selection changes the question being measured. MacKinlay **§4.C, p. 18** discusses industry factors and their incremental explanatory power; **§11, pp. 37–38** separately discusses anticipated regulatory changes entering prices gradually. Those passages do not establish that any particular policy has no effect when a chosen residual is zero. [Industry factors](https://www.bu.edu/econ/files/2011/01/MacKinlay-1996-Event-Studies-in-Economics-and-Finance.pdf#page=6); [regulatory timing](https://www.bu.edu/econ/files/2011/01/MacKinlay-1996-Event-Studies-in-Economics-and-Finance.pdf#page=25).

## Reading the result

The output schema is `kusanagi/event-study-result/0.1`. It retains the input observations, source registry, series identities, timeline, ledger links, and sensitivity assumptions alongside `fit`, `events`, `aggregation`, and `warnings`.

Overall `status` is `PARTIAL` if estimation excluded any rows or an event return is incomplete; otherwise it is `COMPLETE`. `aggregation.complete` concerns event-return completeness alone. `timingStatus` distinguishes unknown first-public timing from checks against declared times. None of these labels certifies source truth, event coverage, or identification. No standard errors, confidence intervals, p-values, causal estimates, or monetary conversions are produced.

## Bibliographic provenance

- **Easterbrook–Fischel (1991):** *The Economic Structure of Corporate Law*, Harvard University Press. [Institutional book record](https://chicagounbound.uchicago.edu/books/223/).
- **Public passage pinpoint:** Easterbrook–Fischel (1985), *52 University of Chicago Law Review* 611, **627–628**, Part I.D. The official record identifies the article; a [public OCR reproduction](https://paperzz.com/doc/7244968/optimal-damages-in-securities-cases) permits passage inspection. The equation above normalizes the typography rather than reproducing damaged OCR.
- **MacKinlay (1997):** *Journal of Economic Literature* **35(1), 13–39**. The linked BU file’s name contains “1996”; its published article is dated March 1997.
- **Ding (2020):** *The Frisch–Waugh–Lovell Theorem for Standard Errors*, **arXiv:2009.06621v1**, §2.1 and the [proof of Theorem 1](https://arxiv.org/html/2009.06621v1#Ax1.SS0.SSS0.Px1).
