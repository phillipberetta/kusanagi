'use strict';

// Independent analytic fixtures; no network, external data, or dependencies.
// Run with: node --test event-study.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { mkdtempSync, readFileSync, writeFileSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { analyze, INPUT_SCHEMA, OUTPUT_SCHEMA, MODEL, MAX_CONDITION_NUMBER } = require('./event-study.js');

const ROLES = ['target', 'market', 'industry'];
const MARKET = [-0.02, -0.01, 0.01, 0.02];
const INDUSTRY = [0.01, -0.01, -0.01, 0.01];
const TARGET = [-0.027, -0.007, 0.017, 0.021];
const DAY = 24 * 60 * 60 * 1000;
const BASE_DATE = Date.UTC(2026, 0, 1);
const stamp = day => new Date(BASE_DATE + day * DAY).toISOString();

function observation(role, value, start, end) {
  return {
    seriesId: 'fixture-' + role, value, start, end, availableAt: end,
    unit: 'decimal', returnKind: 'simple', returnBasis: 'total',
    currency: 'USD', sourceId: 'fixture-source'
  };
}

function row(id, day, target, market, industry) {
  return {
    id,
    target: observation('target', target, stamp(day), stamp(day + 1)),
    market: observation('market', market, stamp(day), stamp(day + 1)),
    industry: observation('industry', industry, stamp(day), stamp(day + 1))
  };
}

function fixture(target = TARGET, market = MARKET, industry = INDUSTRY) {
  assert.equal(target.length, market.length);
  assert.equal(target.length, industry.length);
  return {
    schema: INPUT_SCHEMA,
    id: 'analytic-fixture',
    dataKind: 'synthetic',
    returnBasis: 'total', currency: 'USD',
    series: {
      target: { id: 'fixture-target' },
      market: { id: 'fixture-market' },
      industry: { id: 'fixture-industry' }
    },
    estimationCutoff: stamp(9),
    reportAsOf: stamp(14),
    sources: [{
      id: 'fixture-source', kind: 'synthetic',
      title: 'Synthetic analytic fixture',
      locator: 'Values stated in this test file', url: null
    }],
    event: {
      firstPublic: {
        status: 'observed', at: '2026-01-11T12:00:00Z',
        knownAt: '2026-01-11T12:00:00Z', sourceIds: ['fixture-source']
      },
      legalEffective: { status: 'unknown', at: null, knownAt: null, sourceIds: [] },
      operational: { status: 'unknown', at: null, knownAt: null, sourceIds: [] }
    },
    estimationRows: target.map((value, index) => row('fit-' + (index + 1), index,
      value, market[index], industry[index])),
    eventRows: [row('event-1', 10, 0.053, 0.03, 0.01)],
    sensitivity: null,
    ledgerLinks: []
  };
}

function near(actual, expected, absolute = 1e-12, relative = 1e-10) {
  assert.equal(typeof actual, 'number', 'Result must be numeric');
  assert.ok(Number.isFinite(actual), 'Result must be finite');
  const tolerance = absolute + relative * Math.abs(expected);
  assert.ok(Math.abs(actual - expected) <= tolerance,
    'Expected ' + actual + ' to be within ' + tolerance + ' of ' + expected);
}

function rejectsCode(input, expectedCode) {
  assert.throws(() => analyze(input), error => {
    assert.equal(error.code, expectedCode, error.message);
    assert.ok(error.message.length > 0);
    return true;
  });
}

function changeInterval(item, start, end) {
  for (const role of ROLES) {
    item[role].start = start;
    item[role].end = end;
    item[role].availableAt = end;
  }
}

function deepFreeze(value) {
  if (value !== null && typeof value === 'object') {
    Object.freeze(value);
    for (const child of Object.values(value)) deepFreeze(child);
  }
  return value;
}

// A separate scalar regression formula is used only for the restricted model.
// It does not reproduce the module's two-factor QR or beta geometry algorithm.
function industryOnlySSE(target, industry) {
  const n = target.length;
  const sy = target.reduce((a, b) => a + b, 0);
  const sx = industry.reduce((a, b) => a + b, 0);
  const sxx = industry.reduce((a, b) => a + b * b, 0);
  const sxy = target.reduce((a, value, i) => a + value * industry[i], 0);
  const slope = (n * sxy - sx * sy) / (n * sxx - sx * sx);
  const intercept = (sy - slope * sx) / n;
  return target.reduce((total, value, i) =>
    total + (value - intercept - slope * industry[i]) ** 2, 0);
}

test('recovers analytic alpha, market beta, industry gamma, and event residual', () => {
  const result = analyze(fixture());
  assert.equal(result.schema, OUTPUT_SCHEMA);
  assert.equal(result.model, MODEL);
  assert.equal(result.status, 'COMPLETE');
  near(result.fit.coefficients.intercept, 0.001);
  near(result.fit.coefficients.marketBeta, 1.2);
  near(result.fit.coefficients.industryGamma, -0.4);
  assert.equal(result.fit.n, 4);
  assert.equal(result.fit.residualDegreesOfFreedom, 1);
  near(result.fit.sse, 0);
  near(result.fit.rSquared, 1);
  near(result.events[0].expectedReturn, 0.033);
  near(result.events[0].abnormalReturn, 0.020);
  near(result.events[0].abnormalReturnBps, 200);
  near(result.aggregation.additiveCAR, 0.020);
  near(result.aggregation.additiveCARBps, 200);
  assert.equal(result.aggregation.complete, true);
});

test('recovers the intercept when both factors have nonzero means', () => {
  const input = fixture([0.041, 0.061, 0.085, 0.089],
    [0.03, 0.04, 0.06, 0.07], [-0.01, -0.03, -0.03, -0.01]);
  input.eventRows = [row('event-1', 10, 0.121, 0.08, -0.01)];
  const result = analyze(input);
  near(result.fit.coefficients.intercept, 0.001);
  near(result.fit.coefficients.marketBeta, 1.2);
  near(result.fit.coefficients.industryGamma, -0.4);
  near(result.events[0].expectedReturn, 0.101);
  near(result.events[0].abnormalReturn, 0.020);
});

test('beta-zero profile SSE equals an independently fitted industry-only regression', () => {
  const target = [0.011, -0.004, 0.017, 0.031, 0.006, 0.029];
  const market = [-0.03, -0.02, -0.01, 0.01, 0.02, 0.03];
  const industry = [-0.02, -0.015, 0.005, 0.012, 0.008, 0.025];
  const result = analyze(fixture(target, market, industry));
  const restrictedSSE = industryOnlySSE(target, industry);
  const conditionalMarketSS = industryOnlySSE(market, industry);
  assert.ok(result.fit.sse > 0, 'This noisy fixture must have a positive unrestricted SSE');
  near(result.fit.betaGeometry.sseAtBetaZero, restrictedSSE);
  near(result.fit.betaGeometry.conditionalMarketSumSquares, conditionalMarketSS);
  near(result.fit.betaGeometry.improvementOverBetaZero, restrictedSSE - result.fit.sse);
  near(result.fit.betaGeometry.improvementOverBetaZero,
    result.fit.coefficients.marketBeta ** 2 * conditionalMarketSS);
  assert.ok(restrictedSSE >= result.fit.sse);
});

test('constant target is identified even though R squared is undefined', () => {
  const result = analyze(fixture([0.005, 0.005, 0.005, 0.005]));
  near(result.fit.coefficients.intercept, 0.005);
  near(result.fit.coefficients.marketBeta, 0);
  near(result.fit.coefficients.industryGamma, 0);
  near(result.fit.sse, 0);
  near(result.fit.betaGeometry.improvementOverBetaZero, 0);
  assert.equal(result.fit.rSquared, null);
  near(result.events[0].expectedReturn, 0.005);
  near(result.events[0].abnormalReturn, 0.048);
});

test('an exactly constant decimal target remains exactly constant despite averaging roundoff', () => {
  const result = analyze(fixture(Array(5).fill(0.021),
    [-0.02, -0.01, 0, 0.01, 0.02], [0.01, -0.01, 0, -0.01, 0.01]));
  assert.equal(result.fit.coefficients.intercept, 0.021);
  near(result.fit.coefficients.marketBeta, 0, 0, 0);
  near(result.fit.coefficients.industryGamma, 0, 0, 0);
  assert.equal(result.fit.sse, 0);
  assert.equal(result.fit.rSquared, null);
});

for (const role of ['market', 'industry']) {
  test('rejects zero variance in the ' + role + ' factor', () => {
    const input = fixture();
    for (const item of input.estimationRows) item[role].value = 0.01;
    rejectsCode(input, 'UNIDENTIFIED');
  });
  test('rejects an exactly constant decimal ' + role + ' despite averaging roundoff', () => {
    const input = fixture([0.005, 0.005, 0.005, 0.005, 0.005],
      [-0.02, -0.01, 0, 0.01, 0.02], [0.01, -0.01, 0, -0.01, 0.01]);
    for (const item of input.estimationRows) item[role].value = 0.021;
    rejectsCode(input, 'UNIDENTIFIED');
  });
}

for (const direction of [1, -1]) {
  test('rejects exact affine factor collinearity with sign ' + direction, () => {
    const input = fixture();
    for (const item of input.estimationRows)
      item.industry.value = 0.04 + direction * 2 * item.market.value;
    rejectsCode(input, 'UNIDENTIFIED');
  });
  for (const scale of [1e-8, 1, 10]) {
    test('rejects near-collinearity with sign ' + direction + ' at scale ' + scale, () => {
      const market = [-0.01, -0.01, 0.01, 0.01].map(value => value * scale);
      const perturbation = [-0.01, 0.01, -0.01, 0.01];
      const industry = market.map((value, i) => direction * value + 1e-7 * scale * perturbation[i]);
      rejectsCode(fixture(TARGET, market, industry), 'UNIDENTIFIED');
    });
  }
}

test('accepts a condition number below the declared limit', () => {
  const market = [-0.01, -0.01, 0.01, 0.01];
  const perturbation = [-0.01, 0.01, -0.01, 0.01];
  const epsilon = 1e-5;
  const industry = market.map((value, i) => value + epsilon * perturbation[i]);
  const result = analyze(fixture([0.005, 0.005, 0.005, 0.005], market, industry));
  const expectedCondition = (Math.sqrt(1 + epsilon ** 2) + 1) / epsilon;
  near(result.fit.conditionNumber, expectedCondition, 1e-5, 1e-8);
  assert.equal(result.fit.maxConditionNumber, MAX_CONDITION_NUMBER);
  assert.ok(result.fit.conditionNumber < MAX_CONDITION_NUMBER);
});

for (const scale of [1e-8, 1e-4, 10]) {
  test('uniform return rescaling preserves loadings and scales residuals by ' + scale, () => {
    const input = fixture();
    for (const item of [...input.estimationRows, ...input.eventRows])
      for (const role of ROLES) item[role].value *= scale;
    const result = analyze(input);
    near(result.fit.coefficients.intercept, 0.001 * scale, 1e-12 * scale);
    near(result.fit.coefficients.marketBeta, 1.2);
    near(result.fit.coefficients.industryGamma, -0.4);
    near(result.fit.conditionNumber, 1);
    near(result.events[0].expectedReturn, 0.033 * scale, 1e-12 * scale);
    near(result.events[0].abnormalReturn, 0.020 * scale, 1e-12 * scale);
  });
}

test('independent predictor scaling preserves predictions and numerical rank', () => {
  const input = fixture();
  for (const item of [...input.estimationRows, ...input.eventRows]) {
    item.market.value *= 1e-8;
    item.industry.value *= 10;
  }
  const result = analyze(input);
  near(result.fit.coefficients.marketBeta, 1.2e8);
  near(result.fit.coefficients.industryGamma, -0.04);
  near(result.fit.coefficients.intercept, 0.001);
  near(result.fit.conditionNumber, 1);
  near(result.events[0].expectedReturn, 0.033);
  near(result.events[0].abnormalReturn, 0.020);
});

test('complete-case exclusions retain exact null values and disclose missing fields', () => {
  const input = fixture();
  input.estimationRows.push(row('missing-value', 4, null, 0.04, 0.02));
  input.estimationRows.push(row('missing-vintage', 5, 0.04, 0.02, 0.01));
  input.estimationRows[5].industry.availableAt = null;
  const result = analyze(input);
  assert.equal(result.status, 'PARTIAL');
  assert.equal(result.fit.n, 4);
  assert.deepEqual(result.fit.includedRowIds, ['fit-1', 'fit-2', 'fit-3', 'fit-4']);
  assert.deepEqual(result.fit.excludedRows, [
    { id: 'missing-value', missing: ['target.value'] },
    { id: 'missing-vintage', missing: ['industry.availableAt'] }
  ]);
  assert.equal(result.inputRecords.estimationRows[4].target.value, null);
  assert.equal(result.inputRecords.estimationRows[5].industry.availableAt, null);
  assert.equal(result.inputRecords.estimationRows[5].industry.value, 0.01);
  near(result.fit.coefficients.marketBeta, 1.2);
  near(result.events[0].abnormalReturn, 0.020);
});

test('missing estimation values cannot create a spurious fourth observation', () => {
  const input = fixture();
  input.estimationRows[0].target.value = null;
  rejectsCode(input, 'INSUFFICIENT_ESTIMATION_DATA');
});

test('a missing event target retains its expected return but makes aggregation incomplete', () => {
  const input = fixture();
  input.eventRows.push(row('event-2', 11, null, 0.03, 0.01));
  const result = analyze(input);
  assert.equal(result.status, 'PARTIAL');
  assert.equal(result.events[1].status, 'INCOMPLETE');
  assert.deepEqual(result.events[1].missing, ['target.value']);
  assert.equal(result.events[1].observedReturn, null);
  near(result.events[1].expectedReturn, 0.033);
  assert.equal(result.events[1].abnormalReturn, null);
  assert.equal(result.events[1].abnormalReturnBps, null);
  assert.equal(result.inputRecords.eventRows[1].target.value, null);
  assert.equal(result.aggregation.complete, false);
  assert.equal(result.aggregation.additiveCAR, null);
  assert.equal(result.aggregation.additiveCARBps, null);
});

for (const role of ['market', 'industry']) {
  test('missing event ' + role + ' does not become a zero factor', () => {
    const input = fixture();
    input.eventRows[0][role].value = null;
    const result = analyze(input);
    assert.equal(result.events[0].observedReturn, 0.053);
    assert.equal(result.events[0].expectedReturn, null);
    assert.equal(result.events[0].abnormalReturn, null);
    assert.equal(result.aggregation.additiveCAR, null);
  });
}

test('an event target with unknown availability remains unavailable while its raw value is retained', () => {
  const input = fixture();
  input.eventRows[0].target.availableAt = null;
  const result = analyze(input);
  assert.equal(result.events[0].observedReturn, null);
  assert.equal(result.events[0].abnormalReturn, null);
  assert.deepEqual(result.events[0].missing, ['target.availableAt']);
  assert.equal(result.inputRecords.eventRows[0].target.value, 0.053);
  assert.equal(result.inputRecords.eventRows[0].target.availableAt, null);
});

test('a numeric zero is an observed return, not missing data', () => {
  const input = fixture();
  input.eventRows[0].target.value = 0;
  const result = analyze(input);
  assert.equal(result.events[0].status, 'COMPLETE');
  assert.equal(result.events[0].observedReturn, 0);
  near(result.events[0].abnormalReturn, -0.033);
});

test('changing event targets does not alter the frozen estimation fit', () => {
  const input = fixture();
  const original = analyze(input);
  input.eventRows[0].target.value += 0.4;
  const changed = analyze(input);
  assert.deepEqual(changed.fit, original.fit);
  assert.equal(changed.events[0].expectedReturn, original.events[0].expectedReturn);
  near(changed.events[0].abnormalReturn - original.events[0].abnormalReturn, 0.4);
});

test('ASSUMED sensitivity subtracts the normal-return change and preserves the baseline', () => {
  const input = fixture();
  const baseline = analyze(input);
  input.sensitivity = {
    label: 'ASSUMED', reason: 'Explicit synthetic coefficient scenario',
    deltaAlpha: 0.001, deltaBeta: 0.1, deltaGamma: -0.2
  };
  const result = analyze(input);
  assert.deepEqual(result.fit, baseline.fit);
  assert.equal(result.events[0].expectedReturn, baseline.events[0].expectedReturn);
  assert.equal(result.events[0].abnormalReturn, baseline.events[0].abnormalReturn);
  assert.equal(result.events[0].sensitivity.label, 'ASSUMED');
  near(result.events[0].sensitivity.assumedNormalReturnChange, 0.002);
  near(result.events[0].sensitivity.assumedAdjustedResidual, 0.018);
  near(result.events[0].sensitivity.assumedAdjustedResidualBps, 180);
  assert.deepEqual(result.sensitivityAssumptions, input.sensitivity);
});

test('missing sensitivity inputs propagate null without changing the baseline', () => {
  const input = fixture();
  input.sensitivity = {
    label: 'ASSUMED', reason: 'Explicit synthetic coefficient scenario',
    deltaAlpha: 0.001, deltaBeta: 0.1, deltaGamma: -0.2
  };
  input.eventRows[0].market.value = null;
  const result = analyze(input);
  assert.equal(result.events[0].abnormalReturn, null);
  assert.equal(result.events[0].sensitivity.assumedNormalReturnChange, null);
  assert.equal(result.events[0].sensitivity.assumedAdjustedResidual, null);
  assert.equal(result.events[0].sensitivity.assumedAdjustedResidualBps, null);
});

test('a missing event target permits an assumed factor change but not an adjusted residual', () => {
  const input = fixture();
  input.sensitivity = {
    label: 'ASSUMED', reason: 'Explicit synthetic coefficient scenario',
    deltaAlpha: 0.001, deltaBeta: 0.1, deltaGamma: -0.2
  };
  input.eventRows[0].target.value = null;
  const result = analyze(input);
  near(result.events[0].sensitivity.assumedNormalReturnChange, 0.002);
  assert.equal(result.events[0].sensitivity.assumedAdjustedResidual, null);
});

test('does not mutate inputs and returns detached records and metadata', () => {
  const input = fixture();
  input.estimationRows.reverse();
  input.eventRows.unshift(row('event-2', 11, 0.053, 0.03, 0.01));
  const before = structuredClone(input);
  deepFreeze(input);
  const result = analyze(input);
  assert.deepEqual(input, before);
  assert.deepEqual(result.fit.includedRowIds, ['fit-1', 'fit-2', 'fit-3', 'fit-4']);
  assert.deepEqual(result.events.map(item => item.id), ['event-1', 'event-2']);
  result.inputRecords.estimationRows[0].target.value = 999;
  result.sources[0].title = 'Changed output';
  result.event.firstPublic.sourceIds.push('changed-output');
  result.series.target.id = 'changed-output';
  assert.deepEqual(input, before);
});

test('all unknown event dates remain null and do not imply announcement identification', () => {
  const input = fixture();
  input.event.firstPublic = { status: 'unknown', at: null, knownAt: null, sourceIds: [] };
  const result = analyze(input);
  assert.equal(result.timingStatus, 'FIRST_PUBLIC_TIME_UNKNOWN');
  for (const item of Object.values(result.event)) {
    assert.equal(item.at, null);
    assert.equal(item.knownAt, null);
  }
  assert.ok(result.warnings.some(warning => /pre-announcement identification is unverified/i.test(warning)));
  near(result.events[0].abnormalReturn, 0.020);
});

test('future effectiveness and operations may be known schedules', () => {
  const input = fixture();
  input.event.legalEffective = {
    status: 'scheduled', at: '2026-02-01T00:00:00Z',
    knownAt: '2026-01-11T12:00:00Z', sourceIds: ['fixture-source']
  };
  input.event.operational = {
    status: 'scheduled', at: '2026-03-01T00:00:00Z',
    knownAt: '2026-01-12T12:00:00Z', sourceIds: ['fixture-source']
  };
  const result = analyze(input);
  assert.equal(result.event.legalEffective.status, 'scheduled');
  assert.equal(result.event.legalEffective.at, '2026-02-01T00:00:00Z');
  assert.equal(result.event.operational.status, 'scheduled');
  assert.equal(result.event.operational.at, '2026-03-01T00:00:00Z');
  near(result.events[0].abnormalReturn, 0.020);
});

test('a valid observed study requires public sources but does not fetch them', () => {
  const input = fixture();
  input.dataKind = 'observed';
  input.sources[0].kind = 'public';
  input.sources[0].url = 'https://example.invalid/declared-source';
  const result = analyze(input);
  assert.equal(result.dataKind, 'observed');
  assert.equal(result.sources[0].url, input.sources[0].url);
  assert.ok(result.warnings.some(warning => /not independently authenticated/i.test(warning)));
});

test('gaps are disclosed and additive CAR covers only the supplied intervals', () => {
  const input = fixture();
  input.eventRows.push(row('event-2', 12, 0.053, 0.03, 0.01));
  const result = analyze(input);
  near(result.aggregation.additiveCAR, 0.040);
  assert.ok(result.warnings.some(warning => /intervals contain gaps/i.test(warning)));
});

test('an event window excluding the declared public timestamp is disclosed', () => {
  const input = fixture();
  changeInterval(input.eventRows[0], stamp(12), stamp(13));
  const result = analyze(input);
  assert.ok(result.warnings.some(warning => /outside the selected event span/i.test(warning)));
});

test('the declared close-to-close convention excludes the starting endpoint', () => {
  const input = fixture();
  input.event.firstPublic.at = input.eventRows[0].target.start;
  input.event.firstPublic.knownAt = input.eventRows[0].target.start;
  const result = analyze(input);
  assert.equal(result.units.intervalConvention, '(start,end]');
  assert.ok(result.warnings.some(warning => /outside the selected event span/i.test(warning)));
});

test('the declared close-to-close convention includes the ending endpoint', () => {
  const input = fixture();
  input.event.firstPublic.at = input.eventRows[0].target.end;
  input.event.firstPublic.knownAt = input.eventRows[0].target.end;
  const result = analyze(input);
  assert.equal(result.units.intervalConvention, '(start,end]');
  assert.ok(!result.warnings.some(warning => /outside the selected event span/i.test(warning)));
});

test('the supplied synthetic example matches its independent constructed coefficients and scenario', () => {
  const input = JSON.parse(readFileSync(join(__dirname, 'examples', 'event-study.synthetic.json'), 'utf8'));
  const result = analyze(input);
  assert.equal(result.dataKind, 'synthetic');
  near(result.fit.coefficients.intercept, 0.001);
  near(result.fit.coefficients.marketBeta, 1.2);
  near(result.fit.coefficients.industryGamma, 0.8);
  near(result.fit.sse, 0.000002, 1e-16);
  near(result.events[0].abnormalReturnBps, 220);
  assert.equal(result.events[0].sensitivity.label, 'ASSUMED');
  near(result.events[0].sensitivity.assumedNormalReturnChange, 0.012);
  near(result.events[0].sensitivity.assumedAdjustedResidualBps, 100);
});

const invalidCases = [
  ['unsupported schema', 'INVALID_SCHEMA', input => { input.schema = 'unsupported'; }],
  ['empty study ID', 'INVALID_ID', input => { input.id = ' '; }],
  ['invalid data kind', 'INVALID_METADATA', input => { input.dataKind = 'unknown'; }],
  ['invalid basis', 'INVALID_METADATA', input => { input.returnBasis = 'unspecified'; }],
  ['invalid currency', 'INVALID_METADATA', input => { input.currency = 'usd'; }],
  ['duplicate series IDs', 'INVALID_METADATA', input => { input.series.industry.id = input.series.market.id; }],
  ['unknown observation series ID', 'SERIES_MISMATCH', input => { input.eventRows[0].market.seriesId = 'other-series'; }],
  ['percent return unit', 'UNIT_MISMATCH', input => { input.eventRows[0].target.unit = 'percent'; }],
  ['mixed simple/log returns', 'UNIT_MISMATCH', input => { input.estimationRows[0].market.returnKind = 'log'; }],
  ['mixed return bases', 'UNIT_MISMATCH', input => { input.eventRows[0].industry.returnBasis = 'price'; }],
  ['mixed currencies', 'UNIT_MISMATCH', input => { input.estimationRows[0].target.currency = 'EUR'; }],
  ['numeric string', 'INVALID_VALUE', input => { input.eventRows[0].target.value = '0.053'; }],
  ['missing return key', 'INVALID_VALUE', input => { delete input.eventRows[0].target.value; }],
  ['NaN return', 'INVALID_VALUE', input => { input.eventRows[0].target.value = NaN; }],
  ['infinite return', 'INVALID_VALUE', input => { input.estimationRows[0].market.value = Infinity; }],
  ['finite inputs whose basis-point output would overflow', 'NUMERIC_RANGE', input => { input.eventRows[0].target.value = 1e308; }],
  ['negative infinite return', 'INVALID_VALUE', input => { input.estimationRows[0].industry.value = -Infinity; }],
  ['simple return below minus one', 'INVALID_VALUE', input => { input.eventRows[0].target.value = -1.01; }],
  ['invalid calendar date', 'INVALID_TIME', input => { input.reportAsOf = '2026-02-30T00:00:00Z'; }],
  ['timestamp without timezone', 'INVALID_TIME', input => { input.estimationCutoff = '2026-01-10T00:00:00'; }],
  ['missing explicit availability', 'INVALID_TIME', input => { delete input.eventRows[0].market.availableAt; }],
  ['report before training cutoff', 'INVALID_TIME_ORDER', input => { input.reportAsOf = stamp(8); }],
  ['nonpositive interval', 'INVALID_INTERVAL', input => { input.estimationRows[0].target.end = input.estimationRows[0].target.start; }],
  ['mismatched target/control intervals', 'INTERVAL_MISMATCH', input => { input.eventRows[0].industry.start = '2026-01-11T01:00:00Z'; }],
  ['return available before its end', 'INVALID_AVAILABILITY', input => { input.eventRows[0].target.availableAt = input.eventRows[0].target.start; }],
  ['estimation interval after its cutoff', 'LOOK_AHEAD', input => { changeInterval(input.estimationRows[0], stamp(9), stamp(10)); }],
  ['estimation vintage after its cutoff', 'LOOK_AHEAD', input => { input.estimationRows[0].industry.availableAt = stamp(10); }],
  ['event interval after the report', 'LOOK_AHEAD', input => { changeInterval(input.eventRows[0], stamp(14), stamp(15)); }],
  ['event vintage after the report', 'LOOK_AHEAD', input => { input.eventRows[0].market.availableAt = stamp(15); }],
  ['event starts before the frozen cutoff', 'LOOK_AHEAD', input => { changeInterval(input.eventRows[0], stamp(8), stamp(9)); }],
  ['first public information at the training cutoff', 'LOOK_AHEAD', input => {
    input.event.firstPublic.at = input.estimationCutoff;
    input.event.firstPublic.knownAt = input.estimationCutoff;
  }],
  ['first public information before the training cutoff', 'LOOK_AHEAD', input => {
    input.event.firstPublic.at = stamp(8);
    input.event.firstPublic.knownAt = stamp(8);
  }],
  ['timeline fact learned after report time', 'LOOK_AHEAD', input => { input.event.firstPublic.knownAt = stamp(15); }],
  ['scheduled first public information', 'INVALID_EVENT', input => { input.event.firstPublic.status = 'scheduled'; }],
  ['observed future effectiveness', 'INVALID_EVENT', input => {
    input.event.legalEffective = { status: 'observed', at: stamp(20), knownAt: stamp(11), sourceIds: ['fixture-source'] };
  }],
  ['future schedule learned after report time', 'LOOK_AHEAD', input => {
    input.event.operational = { status: 'scheduled', at: stamp(30), knownAt: stamp(15), sourceIds: ['fixture-source'] };
  }],
  ['unknown time with a nonnull date', 'INVALID_EVENT', input => { input.event.operational.at = stamp(11); }],
  ['unknown time with a nonnull knownAt', 'INVALID_EVENT', input => { input.event.legalEffective.knownAt = stamp(11); }],
  ['duplicate row ID across samples', 'INVALID_ID', input => { input.eventRows[0].id = input.estimationRows[0].id; }],
  ['duplicate estimation interval', 'OVERLAPPING_INTERVALS', input => {
    const duplicate = structuredClone(input.estimationRows[0]); duplicate.id = 'duplicate-interval';
    input.estimationRows.push(duplicate);
  }],
  ['overlapping estimation intervals', 'OVERLAPPING_INTERVALS', input => {
    changeInterval(input.estimationRows[1], '2026-01-01T12:00:00Z', stamp(2));
  }],
  ['overlapping event intervals', 'OVERLAPPING_INTERVALS', input => {
    const overlapping = row('event-overlap', 11, 0.053, 0.03, 0.01);
    changeInterval(overlapping, '2026-01-11T12:00:00Z', stamp(12));
    input.eventRows.push(overlapping);
  }],
  ['empty event rows', 'INVALID_ROWS', input => { input.eventRows = []; }],
  ['empty estimation rows', 'INVALID_ROWS', input => { input.estimationRows = []; }],
  ['empty source registry', 'INVALID_SOURCE', input => { input.sources = []; }],
  ['duplicate source IDs', 'INVALID_SOURCE', input => { input.sources.push(structuredClone(input.sources[0])); }],
  ['blank source title', 'INVALID_SOURCE', input => { input.sources[0].title = ' '; }],
  ['blank source locator', 'INVALID_SOURCE', input => { input.sources[0].locator = ' '; }],
  ['unregistered observation source', 'INVALID_SOURCE', input => { input.eventRows[0].market.sourceId = 'missing-source'; }],
  ['unregistered timeline source', 'INVALID_SOURCE', input => { input.event.firstPublic.sourceIds = ['missing-source']; }],
  ['observed timeline without a source', 'INVALID_SOURCE', input => { input.event.firstPublic.sourceIds = []; }],
  ['duplicate timeline source links', 'INVALID_SOURCE', input => { input.event.firstPublic.sourceIds = ['fixture-source', 'fixture-source']; }],
  ['synthetic source with a URL', 'INVALID_SOURCE', input => { input.sources[0].url = 'https://example.invalid/data'; }],
  ['synthetic source in an observed study', 'INVALID_SOURCE', input => { input.dataKind = 'observed'; }],
  ['public source with a non-HTTPS URL', 'INVALID_SOURCE', input => {
    input.sources[0].kind = 'public'; input.sources[0].url = 'http://example.invalid/data';
  }],
  ['public source with an invalid URL', 'INVALID_SOURCE', input => {
    input.sources[0].kind = 'public'; input.sources[0].url = 'not-a-url';
  }],
  ['missing sensitivity declaration', 'INVALID_SENSITIVITY', input => { delete input.sensitivity; }],
  ['unlabelled coefficient sensitivity', 'INVALID_SENSITIVITY', input => {
    input.sensitivity = { label: 'ESTIMATED', reason: 'Fixture', deltaAlpha: 0, deltaBeta: 0, deltaGamma: 0 };
  }],
  ['sensitivity without a reason', 'INVALID_SENSITIVITY', input => {
    input.sensitivity = { label: 'ASSUMED', reason: '', deltaAlpha: 0, deltaBeta: 0, deltaGamma: 0 };
  }],
  ['nonnull sensitivity with a null coefficient', 'INVALID_SENSITIVITY', input => {
    input.sensitivity = { label: 'ASSUMED', reason: 'Fixture', deltaAlpha: 0, deltaBeta: null, deltaGamma: 0 };
  }],
  ['sensitivity with an infinite coefficient', 'INVALID_SENSITIVITY', input => {
    input.sensitivity = { label: 'ASSUMED', reason: 'Fixture', deltaAlpha: 0, deltaBeta: Infinity, deltaGamma: 0 };
  }],
  ['unknown ledger relation', 'INVALID_LINK', input => { input.ledgerLinks = [{ recordId: 'record-1', relation: 'verdict' }]; }]
];

for (const [name, code, mutate] of invalidCases) {
  test('rejects ' + name, () => {
    const input = fixture();
    mutate(input);
    rejectsCode(input, code);
  });
}

test('permits exactly minus one as a simple return', () => {
  const input = fixture();
  input.eventRows[0].target.value = -1;
  const result = analyze(input);
  assert.equal(result.events[0].observedReturn, -1);
  near(result.events[0].abnormalReturn, -1.033);
});

test('accepts an event beginning exactly at the frozen cutoff', () => {
  const input = fixture();
  changeInterval(input.eventRows[0], input.estimationCutoff, stamp(10));
  near(analyze(input).events[0].abnormalReturn, 0.020);
});

test('CLI reports malformed JSON on stderr with a failure exit code and no partial result', () => {
  const directory = mkdtempSync(join(tmpdir(), 'event-study-cli-'));
  try {
    const pathname = join(directory, 'malformed.json');
    writeFileSync(pathname, '{"schema":', 'utf8');
    const child = spawnSync(process.execPath, [join(__dirname, 'event-study.js'), pathname], { encoding: 'utf8' });
    assert.equal(child.error, undefined);
    assert.equal(child.status, 1);
    assert.equal(child.stdout, '');
    const error = JSON.parse(child.stderr);
    assert.equal(error.status, 'ERROR');
    assert.equal(error.code, 'INPUT_ERROR');
    assert.ok(error.message.length > 0);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

test('CLI rejects semantically invalid JSON without emitting a result', () => {
  const directory = mkdtempSync(join(tmpdir(), 'event-study-cli-'));
  try {
    const pathname = join(directory, 'invalid.json');
    const input = fixture();
    input.eventRows[0].target.value = '0.053';
    writeFileSync(pathname, JSON.stringify(input), 'utf8');
    const child = spawnSync(process.execPath, [join(__dirname, 'event-study.js'), pathname], { encoding: 'utf8' });
    assert.equal(child.error, undefined);
    assert.equal(child.status, 1);
    assert.equal(child.stdout, '');
    const error = JSON.parse(child.stderr);
    assert.equal(error.status, 'ERROR');
    assert.equal(error.code, 'INVALID_VALUE');
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

test('CLI emits the same analytic result as the API', () => {
  const directory = mkdtempSync(join(tmpdir(), 'event-study-cli-'));
  try {
    const pathname = join(directory, 'valid.json');
    const input = fixture();
    writeFileSync(pathname, JSON.stringify(input), 'utf8');
    const child = spawnSync(process.execPath, [join(__dirname, 'event-study.js'), pathname], { encoding: 'utf8' });
    assert.equal(child.error, undefined);
    assert.equal(child.status, 0, child.stderr);
    assert.equal(child.stderr, '');
    assert.deepEqual(JSON.parse(child.stdout), analyze(input));
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
