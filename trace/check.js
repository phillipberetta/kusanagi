'use strict';
// Offline, deterministic. Evidence admission and legal interpretation remain human review tasks.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const kinds = new Set(('term guidance report scope direction intake processing reported-receipt ' +
  'reported-posting reported-transfer reported-credit creation dispatch delivery receipt access ' +
  'authority decision posting settlement credit performance correction').split(' '));

function shape(o, keys) {
  assert(o && typeof o === 'object' && !Array.isArray(o), 'expected an object');
  assert.deepEqual(Object.keys(o).sort(), keys.split(' ').sort(), 'unexpected or missing field');
}
function label(s) {
  assert(typeof s === 'string' && s.trim() && !/[\r\n|<>]/.test(s), 'missing or unsafe label');
}
function day(value, latest = '9999-12-31') {
  assert(typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0,10) === value &&
    value <= latest, 'invalid date or later than review: ' + value);
}
function index(rows) {
  assert(Array.isArray(rows), 'expected array');
  const result = new Map();
  for (const obj of rows) {
    assert(typeof obj.id === 'string' && /^[A-Za-z][A-Za-z0-9-]*$/.test(obj.id), 'invalid ID');
    assert(!result.has(obj.id), 'duplicate ID: ' + obj.id);
    result.set(obj.id, obj);
  }
  return result;
}
function format(n, unit) {
  const a = Math.abs(n);
  const whole = unit === 'USD-cent' ? Math.floor(a / 100) : a;
  const digits = String(whole).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const value = unit === 'case' ? digits + ' cases' :
    '$' + digits + (unit === 'USD-cent' ? '.' + String(a%100).padStart(2,'0') : '');
  return (n < 0 ? '−' : '') + value;
}
function calculations(t, steps) {
  const measures = index(t.measures);
  for (const m of t.measures) {
    shape(m, 'id step unit value basis');
    label(m.basis);
    assert(steps.get(m.step)?.proof, 'measure requires a documented observation');
    assert(['case', 'USD', 'USD-cent'].includes(m.unit), 'unsupported unit');
    assert(Number.isSafeInteger(m.value), 'missing or inexact measure');
  }
  return t.relations.map(r => {
    shape(r,'label terms equals');
    label(r.label);
    assert(Array.isArray(r.terms) && r.terms.length >= 2, 'missing operands');
    const used = new Set();
    let unit, sum = 0, interval, basis, firstStep;
    for (const name of [...r.terms, ...(r.equals === null ? [] : [r.equals])]) {
      const id = name.replace(/^-/,'');
      assert(!used.has(id), 'duplicate operand');
      used.add(id);
      const m = measures.get(id);
      assert(m, 'unknown operand: ' + id);
      const p = steps.get(m.step).proof;
      const clock = JSON.stringify([p.event,p.period]);
      if (unit === undefined) { unit = m.unit; interval = clock; basis = m.basis; firstStep = m.step; }
      assert(unit === m.unit && clock === interval && basis === m.basis, 'unit, period or basis mismatch');
      assert(m.step === firstStep || p.event !== null || p.period !== null,
        'comparisons across steps require dated observations');
      if (name === r.equals) {
        assert(name === id && m.value === sum, 'reported total mismatch');
      } else {
        sum += name.startsWith('-') ? -m.value : m.value;
        assert(Number.isSafeInteger(sum), 'arithmetic overflow');
      }
    }
    return {label:r.label, value:sum, unit, display:format(sum,unit), reconciled:r.equals !== null};
  });
}
function check(data) {
  shape(data,'schema reviewed sources traces');
  assert.equal(data.schema, 'kusanagi/traceability/1');
  day(data.reviewed);
  const sources = index(data.sources), traces = index(data.traces);
  assert(sources.size && traces.size, 'empty annex');
  for (const s of sources.values()) {
    shape(s,'id title url pin permits reviewed issued published filed effective available origin appliesTo');
    assert(Array.isArray(s.appliesTo) && s.appliesTo.length && s.appliesTo.every(id => traces.get(id)?.prior === null), 'unrecognized source scope');
    [s.title,s.pin,s.origin].forEach(label);
    assert(typeof s.url === 'string', 'invalid public URL');
    const url = new URL(s.url);
    assert(url.protocol === 'https:' && !url.username && !url.password, 'invalid public URL');
    assert(Array.isArray(s.permits) && s.permits.length && s.permits.every(k => kinds.has(k)), 'source types');
    day(s.reviewed,data.reviewed);
    for (const k of ['issued','published','filed','available']) if (s[k] !== null) day(s[k],s.reviewed);
    if (s.effective !== null) day(s.effective); // future terms can be observed today
  }
  const prior = new Set(), roots = new Map(), results = [];
  for (const t of traces.values()) {
    shape(t,'id prior reviewed title scope actor benefit basis rule limit next memo checks measures relations');
    [t.title,t.scope,t.actor,t.benefit,t.rule,t.limit,t.next].forEach(label);
    day(t.reviewed,data.reviewed);
    if (t.prior !== null) {
      assert(roots.has(t.prior) && !prior.has(t.prior), 'missing parent or competing revision');
      const parent = traces.get(t.prior);
      assert(parent.scope === t.scope && parent.reviewed <= t.reviewed, 'correction scope or chronology');
      prior.add(t.prior);
    }
    const root = t.prior === null ? t.id : roots.get(t.prior);
    roots.set(t.id,root);
    if (t.memo !== null) assert(typeof t.memo === 'string' && /^[a-z0-9-]+\.md$/.test(t.memo), 'invalid memo path');
    assert(Array.isArray(t.basis) && t.basis.length && new Set(t.basis).size === t.basis.length, 'invalid basis');
    for (const id of t.basis) {
      assert(sources.get(id)?.reviewed <= t.reviewed, 'unknown or later source');
      assert(sources.get(id).appliesTo.includes(root), 'unrelated source scope');
    }
    const steps = index(t.checks), open = [], documented = [];
    assert(steps.size && t.checks.some(c => c.kind === 'receipt'), 'explicit receipt test required');
    for (const c of steps.values()) {
      shape(c,'id kind test proof');
      label(c.test);
      assert(kinds.has(c.kind), 'unknown evidence type');
      const p = c.proof;
      if (p === null) { open.push(c.id); continue; }
      shape(p,'trace step kind source finding event period');
      const s = sources.get(p.source);
      assert(t.basis.includes(p.source) && s?.permits.includes(p.kind), 'source cannot prove this event');
      assert(p.trace === t.id && p.step === c.id && p.kind === c.kind, 'crossed trace, step or type');
      label(p.finding);
      assert(p.event === null || p.period === null, 'choose event or period');
      if (p.event !== null) day(p.event,s.reviewed);
      if (p.period !== null) {
        assert(Array.isArray(p.period) && p.period.length === 2, 'period bounds');
        day(p.period[1],s.reviewed); day(p.period[0],p.period[1]);
      }
      if (c.kind === 'receipt') assert(p.event, 'dated receipt required');
      if (c.kind === 'authority') {
        assert(s.effective && p.event, 'effective and action dates required');
        assert(s.effective <= p.event, 'authority not yet effective');
      }
      documented.push(c.id);
    }
    results.push({id:t.id, documented, open, next:t.next, calculations:calculations(t,steps)});
  }
  return {reviewed:data.reviewed, active:results.filter(r => !prior.has(r.id)), superseded:[...prior]};
}
function appendOnly(previous, data) {
  check(previous); check(data);
  assert(previous.reviewed <= data.reviewed, 'review regression');
  for (const field of ['sources','traces']) {
    assert.deepEqual(data[field].slice(0,previous[field].length), previous[field], 'preserve prior ' + field);
  }
}
function render(data) {
  const result = check(data), sources = index(data.sources);
  const traces = index(data.traces);
  const rows = ['# KUSANAGI · Traceability annex', '',
    'Reviewed **' + data.reviewed + '** · ' + result.active.length + ' active traces · [Structured evidence](../trace/ledger.json) · [Reproduce](../trace/README.md)', '',
    'A receipt can start a clock. Look separately for the instrument that authorizes the action, the person or institution acting under it, and evidence that the intended recipient got the result.', '',
    '**Open** means the cited record does not establish that specific step. A documented reporting figure can coexist with an open settlement or correction. No count here measures compliance.', '',
    '| Arrangement | Question | Evidence still needed |','|---|---|---|'];
  for (const r of result.active) {
    const t = traces.get(r.id);
    rows.push('| [' + t.id + '](#' + t.id.toLowerCase() + ') | ' + t.title + ' | ' + t.next + ' |');
  }
  const citation = id => '[' + id + '](' + sources.get(id).url + ')';
  for (const r of result.active) {
    const t = traces.get(r.id);
    rows.push('', '## ' + t.id, '', '### ' + t.title, '', t.scope + '  ',
      'Reviewed ' + t.reviewed + (t.prior ? ' · Revises ' + t.prior : '') + ' · ' + t.basis.map(citation).join(' · ') +
      (t.memo ? ' · [Earlier research](../evidence/' + t.memo + ')' : ''), '',
      t.rule, '', '**Responsibility.** ' + t.actor + ' ' + t.benefit,'',
      '| Evidence sought | Finding |','|---|---|');
    for (const c of t.checks) {
      const p = c.proof;
      const stamp = p && (p.kind === 'authority' ? 'Tested as of ' + p.event : p.event || p.period?.join(' to '));
      rows.push('| ' + c.test + ' | ' + (p ? p.finding + (stamp ? ' ' + stamp + '.' : '') +
        ' ' + citation(p.source) : 'Open') + ' |');
    }
    for (const a of r.calculations) rows.push('', '**' + a.label + ' · ' + a.display + '**' +
      (a.reconciled ? '  ↔  Matches the published total.' : ''));
    rows.push('',t.limit,'','**Next record.** ' + t.next);
  }
  rows.push('', '## Sources and corrections', '',
    'Each entry gives its own review date. The ledger keeps issuance, publication, filing, first availability and effectiveness separate. Unrecovered dates remain null. Shared origin labels flag related sources. No source files were archived here.', '');
  for (const s of data.sources) {
    const dates = ['issued','published','filed','effective','available','reviewed'].filter(k => s[k]).map(k => k+' '+s[k]);
    rows.push('- ' + citation(s.id) + ' · **' + s.title + '** · ' + s.pin + ' ' + dates.join(' · ') + ' · origin ' + s.origin);
  }
  rows.push('', result.superseded.length ? 'Earlier versions retained in the ledger: ' + result.superseded.join(', ') + '.' :
    'Initial edition. Earlier research links supply context. Each finding here is limited to its cited sources.', '');
  return rows.join('\n');
}

module.exports = {check,render,appendOnly};
if (require.main === module) {
  const args = process.argv.slice(2);
  const read = file => JSON.parse(fs.readFileSync(file,'utf8'));
  const data = read(path.join(__dirname,'ledger.json'));
  const output = path.join(__dirname,'../docs/traceability.md');
  const result = check(data);
  if (args[0] === '--against') {
    assert.equal(args.length,2);
    appendOnly(read(args[1]),data);
  } else {
    assert(args.length === 0 || (args.length === 1 && ['--json','--write'].includes(args[0])),
      'Usage: node trace/check.js [--write | --json | --against previous.json]');
  }
  const md = render(data);
  if (args[0] === '--write') fs.writeFileSync(output,md);
  assert(fs.readFileSync(output,'utf8') === md, 'stale view: run node trace/check.js --write');
  if (args[0] === '--json') console.log(JSON.stringify(result,null,2));
  else console.log('PASS · ' + result.active.length + ' active traces · ' + data.sources.length +
    ' sources · ' + result.active.reduce((n,r)=>n+r.calculations.length,0) + ' calculations · view matches ledger');
}
