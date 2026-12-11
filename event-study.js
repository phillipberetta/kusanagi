/* KUSANAGI market–industry research module. No network, inference of liability,
 * or writes. All availability times and source descriptions are caller supplied. */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.KusanagiEventStudy = api;
})(globalThis, function () {
  'use strict';

  const INPUT_SCHEMA = 'kusanagi/event-study/0.1';
  const OUTPUT_SCHEMA = 'kusanagi/event-study-result/0.1';
  const MODEL = 'EF91_MARKET_INDUSTRY';
  const MAX_CONDITION_NUMBER = 1e6;
  const ROLES = ['target', 'market', 'industry'];

  function requireThat(condition, code, message) {
    if (!condition) {
      const error = new Error(message);
      error.code = code;
      throw error;
    }
  }
  const text = value => typeof value === 'string' && value.trim().length > 0;
  const number = value => typeof value === 'number' && Number.isFinite(value);
  const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  const clone = value => JSON.parse(JSON.stringify(value));

  function instant(value, field) {
    requireThat(typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?Z$/.test(value),
      'INVALID_TIME', field + ' must be an explicit UTC timestamp, or null where allowed');
    const result = Date.parse(value);
    requireThat(Number.isFinite(result) && new Date(result).toISOString() ===
      (value.includes('.') ? value : value.replace('Z', '.000Z')),
    'INVALID_TIME', field + ' is not a valid calendar timestamp');
    return result;
  }

  function finite(value, field) {
    requireThat(number(value), 'NUMERIC_RANGE', field + ' exceeded finite numerical precision');
    return value;
  }
  function sum(values) {
    let total = 0, correction = 0;
    for (const value of values) {
      const next = value - correction;
      const updated = total + next;
      correction = (updated - total) - next;
      total = updated;
    }
    return finite(total, 'Sum');
  }
  const dot = (a, b) => sum(a.map((value, i) => value * b[i]));
  function norm(values) {
    let scale = 0;
    for (const value of values) scale = Math.max(scale, Math.abs(value));
    if (scale === 0) return 0;
    return finite(scale * Math.sqrt(sum(values.map(value => (value / scale) ** 2))), 'Norm');
  }

  function fit(rows) {
    requireThat(rows.length >= 4, 'INSUFFICIENT_ESTIMATION_DATA',
      'At least four complete estimation rows are required for three coefficients and one residual degree of freedom');
    const y = rows.map(row => row.target.value);
    const m = rows.map(row => row.market.value);
    const x = rows.map(row => row.industry.value);
    const mean = values => values.every(value => value === values[0]) ? values[0] :
      sum(values.map(value => value / values.length));
    const means = { target: mean(y), market: mean(m), industry: mean(x) };
    const yc = y.map(value => finite(value - means.target, 'Centered target'));
    const mc = m.map(value => finite(value - means.market, 'Centered market'));
    const xc = x.map(value => finite(value - means.industry, 'Centered industry'));
    const nm = norm(mc), nx = norm(xc);
    requireThat(nm > 0 && nx > 0, 'UNIDENTIFIED', 'Both factors must have nonzero estimation-sample variation');
    const q1 = mc.map(value => value / nm);
    const xn = xc.map(value => value / nx);
    let rho = dot(q1, xn);
    let u = xn.map((value, i) => value - rho * q1[i]);
    // Reorthogonalize once; do not invert the unscaled normal equations.
    const correction = dot(q1, u);
    rho += correction;
    u = u.map((value, i) => value - correction * q1[i]);
    const r22 = norm(u);
    const conditionNumber = r22 === 0 ? Infinity : (1 + Math.abs(rho)) / r22;
    requireThat(Number.isFinite(conditionNumber) && conditionNumber <= MAX_CONDITION_NUMBER,
      'UNIDENTIFIED', 'Market and industry factors are collinear or exceed the standardized condition-number limit of ' + MAX_CONDITION_NUMBER);
    const q2 = u.map(value => value / r22);
    const normalizedGamma = dot(q2, yc) / r22;
    const normalizedBeta = dot(q1, yc) - rho * normalizedGamma;
    const marketBeta = finite(normalizedBeta / nm, 'Market beta');
    const industryGamma = finite(normalizedGamma / nx, 'Industry gamma');
    const intercept = finite(means.target - marketBeta * means.market - industryGamma * means.industry, 'Intercept');
    const predict = (market, industry) => finite(means.target +
      marketBeta * (market - means.market) + industryGamma * (industry - means.industry), 'Prediction');
    const residuals = rows.map(row => finite(row.target.value - predict(row.market.value, row.industry.value), 'Residual'));
    const sse = finite(norm(residuals) ** 2, 'Residual sum of squares');
    const sst = finite(norm(yc) ** 2, 'Total sum of squares');
    const conditionalMarketSumSquares = finite((nm * r22) ** 2, 'Conditional market sum of squares');
    requireThat(conditionalMarketSumSquares > 0, 'NUMERIC_RANGE', 'Conditional market variation underflowed');
    const improvement = finite((marketBeta * nm * r22) ** 2, 'Profile improvement');
    return {
      coefficients: { intercept, marketBeta, industryGamma }, means, predict,
      n: rows.length, residualDegreesOfFreedom: rows.length - 3,
      sse, residualMeanSquare: sse / (rows.length - 3),
      rSquared: sst === 0 ? null : finite(1 - sse / sst, 'R squared'),
      conditionNumber, maxConditionNumber: MAX_CONDITION_NUMBER,
      betaGeometry: {
        conditionalMarketSumSquares,
        improvementOverBetaZero: improvement,
        sseAtBetaZero: finite(sse + improvement, 'Profile sum of squares'),
        units: 'decimal return squared'
      }
    };
  }

  function analyze(input) {
    requireThat(object(input) && input.schema === INPUT_SCHEMA, 'INVALID_SCHEMA', 'Unsupported event-study input schema');
    requireThat(text(input.id), 'INVALID_ID', 'A study ID is required');
    requireThat(['synthetic', 'observed'].includes(input.dataKind), 'INVALID_METADATA', 'dataKind must be synthetic or observed');
    requireThat(['price', 'total'].includes(input.returnBasis) && /^[A-Z]{3}$/.test(input.currency),
      'INVALID_METADATA', 'Declare price or total return basis and a three-letter currency');
    requireThat(object(input.series) && ROLES.every(role => object(input.series[role]) && text(input.series[role].id)),
      'INVALID_METADATA', 'Declare the target, market and industry series identities');
    requireThat(new Set(ROLES.map(role => input.series[role].id)).size === 3,
      'INVALID_METADATA', 'Target, market and industry series must have distinct declared IDs');
    const cutoff = instant(input.estimationCutoff, 'estimationCutoff');
    const asOf = instant(input.reportAsOf, 'reportAsOf');
    requireThat(cutoff <= asOf, 'INVALID_TIME_ORDER', 'The report cannot precede the estimation cutoff');

    requireThat(Array.isArray(input.sources) && input.sources.length > 0, 'INVALID_SOURCE', 'A source registry is required');
    const sources = new Map();
    for (const source of input.sources) {
      requireThat(object(source) && text(source.id) && !sources.has(source.id) && text(source.title) && text(source.locator),
        'INVALID_SOURCE', 'Each source needs a unique ID, title and locator');
      requireThat(['public', 'synthetic'].includes(source.kind), 'INVALID_SOURCE', 'Sources must be public or explicitly synthetic');
      if (source.kind === 'public') {
        let validUrl = false;
        try { validUrl = new URL(source.url).protocol === 'https:'; } catch (_) { /* Reject below. */ }
        requireThat(validUrl, 'INVALID_SOURCE', 'Public sources require an HTTPS URL');
      } else {
        requireThat(input.dataKind === 'synthetic' && source.url === null,
          'INVALID_SOURCE', 'Synthetic sources need a synthetic study and an explicit null URL');
      }
      sources.set(source.id, source);
    }
    const checkSourceIds = (ids, field, allowEmpty) => {
      requireThat(Array.isArray(ids) && (allowEmpty || ids.length > 0) &&
        new Set(ids).size === ids.length && ids.every(id => sources.has(id)),
      'INVALID_SOURCE', field + ' must link to unique registered source IDs');
    };

    requireThat(object(input.event), 'INVALID_EVENT', 'An event timeline with explicit unknowns is required');
    const event = {};
    for (const field of ['firstPublic', 'legalEffective', 'operational']) {
      const item = input.event[field];
      requireThat(object(item) && ['unknown', 'observed', 'scheduled'].includes(item.status),
        'INVALID_EVENT', field + ' needs an explicit status');
      if (item.status === 'unknown') {
        requireThat(item.at === null && item.knownAt === null, 'INVALID_EVENT', field + ' unknown times must remain null');
        checkSourceIds(item.sourceIds, field, true);
      } else {
        const at = instant(item.at, field + '.at');
        const known = instant(item.knownAt, field + '.knownAt');
        requireThat(known <= asOf, 'LOOK_AHEAD', field + ' was not known by reportAsOf');
        requireThat(item.status !== 'observed' || at <= known, 'INVALID_EVENT', 'An observed event cannot be known before it occurs');
        requireThat(field !== 'firstPublic' || item.status === 'observed', 'INVALID_EVENT', 'First public information must be observed or unknown');
        checkSourceIds(item.sourceIds, field, false);
        if (field === 'firstPublic') requireThat(cutoff < at, 'LOOK_AHEAD', 'Estimation cutoff must strictly precede the declared first public information');
      }
      event[field] = clone(item);
    }

    const ids = new Set();
    function validateRows(rows, sample, horizon) {
      requireThat(Array.isArray(rows) && rows.length > 0, 'INVALID_ROWS', sample + ' rows are required');
      const intervals = [];
      for (const row of rows) {
        requireThat(object(row) && text(row.id) && !ids.has(row.id), 'INVALID_ID', 'Row IDs must be unique across both samples');
        ids.add(row.id);
        let alignment = null;
        for (const role of ROLES) {
          const obs = row[role];
          requireThat(object(obs) && obs.seriesId === input.series[role].id, 'SERIES_MISMATCH', row.id + ' has a missing or incorrect ' + role + ' series ID');
          requireThat(obs.unit === 'decimal' && obs.returnKind === 'simple' && obs.returnBasis === input.returnBasis && obs.currency === input.currency,
            'UNIT_MISMATCH', row.id + ' must use matched simple decimal returns, basis and currency');
          requireThat(obs.value === null || (number(obs.value) && obs.value >= -1), 'INVALID_VALUE', row.id + ' returns must be finite numbers >= -1 or explicit null');
          requireThat(sources.has(obs.sourceId), 'INVALID_SOURCE', row.id + ' requires a registered source for each series');
          const start = instant(obs.start, row.id + '.' + role + '.start');
          const end = instant(obs.end, row.id + '.' + role + '.end');
          requireThat(start < end, 'INVALID_INTERVAL', row.id + ' interval must have positive length');
          requireThat(end <= horizon, 'LOOK_AHEAD', row.id + ' interval ends after its information cutoff');
          if (obs.availableAt !== null) {
            const available = instant(obs.availableAt, row.id + '.' + role + '.availableAt');
            requireThat(available >= end, 'INVALID_AVAILABILITY', 'A realized return cannot be available before its interval ends');
            requireThat(available <= horizon, 'LOOK_AHEAD', row.id + ' input vintage became available after its information cutoff');
          }
          if (alignment === null) alignment = { start, end, id: row.id };
          else requireThat(alignment.start === start && alignment.end === end,
            'INTERVAL_MISMATCH', row.id + ' series must cover exactly the same interval');
        }
        intervals.push(alignment);
      }
      intervals.sort((a, b) => a.start - b.start || a.end - b.end);
      for (let i = 1; i < intervals.length; i++) requireThat(intervals[i].start >= intervals[i - 1].end,
        'OVERLAPPING_INTERVALS', sample + ' intervals overlap or duplicate one another');
      return { rows: rows.slice().sort((a, b) => Date.parse(a.target.start) - Date.parse(b.target.start)), intervals };
    }
    const estimation = validateRows(input.estimationRows, 'Estimation', cutoff);
    const evaluation = validateRows(input.eventRows, 'Event', asOf);
    requireThat(cutoff <= evaluation.intervals[0].start, 'LOOK_AHEAD', 'The frozen estimation cutoff must precede or equal the first event interval start');
    const missing = row => ROLES.flatMap(role => [
      ...(row[role].value === null ? [role + '.value'] : []),
      ...(row[role].availableAt === null ? [role + '.availableAt'] : [])
    ]);
    const excludedRows = estimation.rows.filter(row => missing(row).length > 0)
      .map(row => ({ id: row.id, missing: missing(row) }));
    const included = estimation.rows.filter(row => missing(row).length === 0);
    const model = fit(included);

    requireThat(input.sensitivity === null || (object(input.sensitivity) && input.sensitivity.label === 'ASSUMED' &&
      text(input.sensitivity.reason) && ['deltaAlpha', 'deltaBeta', 'deltaGamma'].every(key => number(input.sensitivity[key]))),
    'INVALID_SENSITIVITY', 'Sensitivity must be explicit null or ASSUMED deltas with a reason');
    requireThat(Array.isArray(input.ledgerLinks), 'INVALID_LINK', 'ledgerLinks must be an array, including when empty');
    for (const link of input.ledgerLinks) requireThat(object(link) && text(link.recordId) &&
      ['authority', 'entitlement', 'performance', 'incidence'].includes(link.relation),
    'INVALID_LINK', 'Ledger links need a recordId and declared relation');

    const events = evaluation.rows.map(row => {
      const absent = missing(row);
      const usable = role => row[role].value !== null && row[role].availableAt !== null;
      const hasFactors = usable('market') && usable('industry');
      const expectedReturn = hasFactors ? model.predict(row.market.value, row.industry.value) : null;
      const observedReturn = usable('target') ? row.target.value : null;
      const abnormalReturn = expectedReturn === null || observedReturn === null ? null :
        finite(observedReturn - expectedReturn, 'Event abnormal return');
      let sensitivity = null;
      if (input.sensitivity !== null) {
        const s = input.sensitivity;
        const change = hasFactors ? finite(s.deltaAlpha + s.deltaBeta * row.market.value + s.deltaGamma * row.industry.value, 'Assumed normal-return change') : null;
        const adjusted = change === null || abnormalReturn === null ? null : finite(abnormalReturn - change, 'Assumed adjusted residual');
        sensitivity = { label: 'ASSUMED', assumedNormalReturnChange: change,
          assumedAdjustedResidual: adjusted,
          assumedAdjustedResidualBps: adjusted === null ? null : finite(adjusted * 10000, 'Sensitivity basis points') };
      }
      return { id: row.id, start: row.target.start, end: row.target.end,
        status: absent.length ? 'INCOMPLETE' : 'COMPLETE', missing: absent,
        observedReturn, expectedReturn, abnormalReturn,
        abnormalReturnBps: abnormalReturn === null ? null : finite(abnormalReturn * 10000, 'Return basis points'), sensitivity };
    });
    const complete = events.every(row => row.abnormalReturn !== null);
    const additiveCAR = complete ? sum(events.map(row => row.abnormalReturn)) : null;
    const warnings = [
      'Residuals are conditional on the selected market and industry controls; common event effects may be absorbed by those controls.',
      'Declared source links and timestamps are retained, not independently authenticated by this module.',
      'Ledger references are unresolved pointers; this calculation does not determine authority, entitlement, causation or cash-flow incidence.'
    ];
    if (event.firstPublic.status === 'unknown') warnings.push('First public information is unknown; pre-announcement identification is unverified.');
    if (event.firstPublic.status !== 'unknown' && (Date.parse(event.firstPublic.at) <= evaluation.intervals[0].start ||
      Date.parse(event.firstPublic.at) > evaluation.intervals[evaluation.intervals.length - 1].end))
      warnings.push('Declared first public information is outside the selected event span.');
    if (excludedRows.length) warnings.push('Estimation used complete cases; every excluded row and missing field is listed.');
    for (let i = 1; i < evaluation.intervals.length; i++) if (evaluation.intervals[i].start > evaluation.intervals[i - 1].end) {
      warnings.push('Event intervals contain gaps; the additive sum covers supplied intervals only.');
      break;
    }
    const { predict, ...fitOutput } = model;
    return {
      schema: OUTPUT_SCHEMA, id: input.id, model: MODEL, dataKind: input.dataKind,
      status: excludedRows.length || !complete ? 'PARTIAL' : 'COMPLETE',
      timingStatus: event.firstPublic.status === 'unknown' ? 'FIRST_PUBLIC_TIME_UNKNOWN' : 'CHECKED_AGAINST_DECLARED_TIMES',
      namespace: { intercept: 'EF91 alpha', marketBeta: 'EF91 beta', industryGamma: 'EF91 gamma' },
      units: { input: 'simple decimal return', intervalConvention: '(start,end]', returnBasis: input.returnBasis, currency: input.currency,
        abnormalReturnBps: 'one basis point = 0.0001 return; not an annual interest-rate spread',
        coefficientUnits: 'intercept: return per interval; beta and gamma: dimensionless' },
      estimationCutoff: input.estimationCutoff, reportAsOf: input.reportAsOf,
      event, series: clone(input.series), sources: clone(input.sources), ledgerLinks: clone(input.ledgerLinks),
      fit: { ...fitOutput, includedRowIds: included.map(row => row.id), excludedRows },
      events, aggregation: { complete, additiveCAR,
        additiveCARBps: additiveCAR === null ? null : finite(additiveCAR * 10000, 'Aggregate basis points'),
        interpretation: 'Arithmetic sum over supplied event intervals; not a compounded holding-period return or monetary loss.' },
      sensitivityAssumptions: clone(input.sensitivity),
      inputRecords: { estimationRows: clone(input.estimationRows), eventRows: clone(input.eventRows) },
      warnings
    };
  }

  return { analyze, INPUT_SCHEMA, OUTPUT_SCHEMA, MODEL, MAX_CONDITION_NUMBER };
});

if (typeof module === 'object' && module.exports && typeof require === 'function' && require.main === module) {
  try {
    if (process.argv.length !== 3) throw new Error('Usage: node event-study.js path/to/study.json');
    const input = JSON.parse(require('node:fs').readFileSync(process.argv[2], 'utf8'));
    process.stdout.write(JSON.stringify(module.exports.analyze(input), null, 2) + '\n');
  } catch (error) {
    process.stderr.write(JSON.stringify({ status: 'ERROR', code: error.code || 'INPUT_ERROR', message: error.message }) + '\n');
    process.exitCode = 1;
  }
}
