/* Typed metric regressions. Values are arithmetic fixtures, not fresh source verification. */
'use strict';
const assert = require('node:assert/strict');
const K = require('./engine.js');
const seed = require('./seed.json');

const source = seed.sources[0].id;
const sourceIds = new Set(seed.sources.map(s => s.id));
let n = 0;
function test(label, f) {
  try { f(); n++; }
  catch (err) { console.error('FAIL: '+label); throw err; }
}
const m = (overrides = {}) => ({
  id: 'TYPED-1', label: 'Fixture: published portfolio amount',
  kind: 'amount', concept: 'portfolio_balance', scope: 'fixture: identified trust only',
  basis: 'stock', asOf: '2026-12-18', value: 132, unit: 'USD million',
  status: 'observed', qualifier: 'exact', source, locator: 'Test fixture; published table, row 1',
  ...overrides
});
const second = (overrides={}) => m({id: 'TYPED-2', ...overrides});
const rate = (overrides={}) => m({value: 0.61, unit:'percent', kind:'rate',
  concept:'fixture_term_premium', basis:'annual_rate', ...overrides});
const flow = (overrides={}) => m({basis:'flow', concept:'receipt_flow',
  periodStart:'2026-12-01', periodEnd:'2026-12-18', ...overrides});
const count = (overrides={}) => m({kind:'count', concept:'security_population',
  value:34280, unit:'loan segments', basis:'point_in_time', ...overrides});
const normalize = x=>K.normalizeMetric(x,sourceIds);
const compare = (a,b)=>K.compareMetrics(a,b,sourceIds);
const reject = x=>assert.throws(()=>K.validateMetric(x,sourceIds));
const incompatible = (a,b)=>assert.throws(()=>compare(a,b));

test('legacy seed still passes without changing source records', ()=>{
  const before=structuredClone(seed);
  assert.equal(K.validate(seed),seed);
  assert.deepEqual(seed,before);
});
test('validate and normalize retain literal value, unit and provenance', ()=>{
  const original=m({raw:'132 million dollars'});
  const before=structuredClone(original);
  assert.equal(K.validateMetric(original,sourceIds),original);
  const normalized=normalize(original);
  assert.equal(normalized.canonicalValue,'13200000000');
  assert.equal(normalized.canonicalUnit,'USD cent');
  assert.equal(normalized.unit,'USD million');
  assert.equal(normalized.value,132);
  assert.equal(normalized.raw,original.raw);
  assert.equal(normalized.source,source);
  assert.equal(normalized.locator,original.locator);
  assert.deepEqual(original,before);
});
test('scaled dollar values reconcile exactly across unlike printed units', ()=>{
  const a=m(),b=second({value:0.132, unit:'USD billion'});
  assert.equal(compare(a,b).difference,'0');
  assert.equal(compare(a,b).unit,'USD cent');
  assert.equal(compare(a,second({value:132000001,unit:'USD'})).difference,'100');
  assert.equal(compare(a,second({value:131999999,unit:'USD'})).difference,'-100');
});
test('USD thousand, million, billion and cent normalization', ()=>{
  for(const [value,unit,want] of [
    [477869,'USD thousand','47786900000'],
    [14646,'USD million','1464600000000'],
    [14646,'USD billion','1464600000000000'],
    [814832578.39,'USD','81483257839'],
    [1,'USD cent','1'],
  ]) assert.equal(normalize(m({value,unit})).canonicalValue,want);
});
test('original billion representation cannot silently become inferred million', ()=>{
  const printed=m({value:14646,unit:'USD billion',raw:'$14,646 billion'});
  const inferred=second({value:14646,unit:'USD million',status:'inferred',raw:'$14,646 billion'});
  assert.notEqual(normalize(printed).canonicalValue,normalize(inferred).canonicalValue);
  incompatible(printed,inferred);
});
test('unsafe magnitude and sub-cent amount are refused, not rounded', ()=>{
  reject(m({value:90071992547410,unit:'USD'}));
  reject(m({value:0.001,unit:'USD'}));
  reject(m({value:0.5,unit:'USD cent'}));
});
test('rate levels normalize from percent; decimal difference exact', ()=>{
  assert.equal(normalize(rate()).canonicalValue,'61');
  const result=compare(rate(),rate({id:'TYPED-2',value:0.65}));
  assert.equal(result.difference,'4');
  assert.equal(result.unit,'bp');
});
test('basis point and percentage-point changes normalize at the same scale', ()=>{
  const a=m({kind:'rate_change',unit:'pp',value:0.04,concept:'change',basis:'annual_rate'});
  const b=second({kind:'rate_change',unit:'bp',value:4,concept:'change',basis:'annual_rate'});
  assert.equal(normalize(a).canonicalValue,'4');
  assert.equal(compare(a,b).difference,'0');
});
test('a rate level is not a rate change', ()=>{
  incompatible(rate(),rate({id:'TYPED-2',kind:'rate_change',unit:'bp',value:4}));
});
test('annual rate change and cumulative value change remain separate', ()=>{
  const a=m({kind:'rate_change',unit:'bp',value:25,concept:'annual_rate_difference',basis:'annual_rate'});
  const b=second({kind:'rate_change',unit:'bp',value:1.369863,concept:'cumulative_value_difference',
    basis:'cumulative',periodStart:'2026-12-01',periodEnd:'2026-12-18'});
  incompatible(a,b);
});
test('no cross-entity count arithmetic', ()=>{
  assert.equal(normalize(count()).canonicalValue,'34280');
  incompatible(count(),count({id:'TYPED-2',unit:'loans'}));
  incompatible(count(),count({id:'TYPED-2',unit:'borrowers'}));
  reject(count({value:1.5}));
});
test('factor without dollar unit is distinguishable from rate/share', ()=>{
  const a=m({kind:'factor',concept:'pool_factor',basis:'point_in_time',value:0.730776371,unit:'ratio'});
  assert.equal(normalize(a).canonicalValue,'0.730776371');
  incompatible(a,m({kind:'share',concept:'pool_factor',basis:'point_in_time',value:73.0776371,unit:'percent'}));
});
test('null, missing and zero are separate', ()=>{
  const unknown=m({value:null,status:'missing',qualifier:'unknown'});
  assert.equal(normalize(unknown).canonicalValue,null);
  assert.equal(normalize(m({value:0})).canonicalValue,'0');
  incompatible(unknown,m({value:0}));
  reject(m({value:null}));
  reject(m({value:0,status:'missing',qualifier:'unknown'}));
  reject(m({value:'—',status:'missing',qualifier:'unknown'}));
});
test('below threshold and not reported remain unknown rather than zero', ()=>{
  for(const qualifier of ['below reporting threshold','not reported']) {
    const a=m({value:null,status:'missing',qualifier});
    assert.equal(normalize(a).canonicalValue,null);
    incompatible(a,m({value:0}));
  }
});
test('inexact reports are not treated as exact observed values', ()=>{
  for(const qualifier of ['approximately','greater than','less than','at least','at most','rounded'])
    incompatible(m({qualifier}),second());
  incompatible(m({status:'inferred'}),second());
});
test('work-duration and per-response rates use typed time and count denominators', ()=>{
  const hour=m({kind:'duration',basis:'work_duration',value:1.25,unit:'hours',concept:'work_time'});
  const minutes=second({kind:'duration',basis:'work_duration',value:75,unit:'minutes',concept:'work_time'});
  assert.equal(normalize(hour).canonicalValue,'75');
  assert.equal(compare(hour,minutes).difference,'0');
  const intensity=m({kind:'intensity',basis:'per_response',value:1.25,unit:'hours per response',concept:'workload_per_response'});
  const perMinute=second({kind:'intensity',basis:'per_response',value:75,unit:'minutes per response',concept:'workload_per_response'});
  assert.equal(normalize(intensity).canonicalValue,'75');
  assert.equal(compare(intensity,perMinute).difference,'0');
  incompatible(intensity,hour);
});
test('activity without a sourced observation is not a receipt, payment, or balance', ()=>{
  const open=m({status:'missing',qualifier:'unknown',value:null,concept:'authorized_fiscal_activity'});
  const paid=second({concept:'settled_payment',value:132});
  assert.equal(normalize(open).canonicalValue,null);
  incompatible(open,paid);
  incompatible(m({concept:'authorized_fiscal_activity'}),paid);
});
test('concept, scope, basis, dates and period windows are comparison guards', ()=>{
  for (const overrides of [
    {concept:'actual_receipt'},
    {scope:'fixture: different trust'},
    {basis:'point_in_time'},
    {asOf:'2026-12-17'},
  ]) incompatible(m(),second(overrides));
  incompatible(flow(),flow({id:'TYPED-2',periodStart:'2026-12-02'}));
  incompatible(flow(),flow({id:'TYPED-2',basis:'period_average'}));
});
test('period-average and stock cannot substitute for each other', ()=>{
  const avg=m({value:477869,unit:'USD thousand',kind:'amount',concept:'FFELP_average_assets',
    basis:'period_average',asOf:'2026-09-30',periodStart:'2026-07-01',periodEnd:'2026-09-30'});
  assert.equal(normalize(avg).canonicalValue,'47786900000');
  incompatible(avg,m({value:477869,unit:'USD thousand',kind:'amount',concept:'FFELP_average_assets',
    asOf:'2026-09-30',basis:'stock'}));
});
test('reject unit/kind mismatch, missing required metadata and malformed inputs', ()=>{
  for (const overrides of [
    {unit:'dollars?'},
    {unit:'bp'},
    {unit:'EUR'},
    {kind:'float'},
    {concept:''},
    {scope:''},
    {basis:'whatever'},
    {id:''},
    {label:''},
    {source:'NO-SUCH-SOURCE'},
    {locator:''},
    {asOf:'2026-02-30'},
    {asOf:'December 18'},
    {value:'132'},
    {value:NaN},
    {value:Infinity},
    {value:9007199254740992},
    {status:'maybe'},
    {qualifier:'sort of'},
  ]) reject(m(overrides));
  reject(m({basis:'annual_rate'}));
  reject(rate({basis:'stock'}));
  reject(m({value:0,qualifier:'below reporting threshold'}));
  reject(m({publicationDate:'2026-13-01'}));
  reject(m({supersedes:''}));
  reject(flow({periodStart:undefined}));
  reject(flow({periodStart:'2026-12-19',periodEnd:'2026-12-18'}));
});
test('new typed metrics enter the ledger via validated merge', ()=>{
  const d=structuredClone(seed);
  d.metrics.push(m());
  const merged=K.merge(seed,d);
  assert.equal(merged.metrics.length,seed.metrics.length+1);
  assert.deepEqual(merged.metrics.find(x=>x.id==='TYPED-1'),m());
  assert.equal(K.merge(merged,merged).metrics.length,merged.metrics.length);
  assert.equal(seed.metrics.some(x=>x.id==='TYPED-1'),false);
});
test('conflicting metric IDs cannot overwrite and duplicates fail validation', ()=>{
  const d=structuredClone(seed);
  d.metrics.push(m());
  const duplicate=structuredClone(d);
  duplicate.metrics.push(m());
  assert.throws(()=>K.validate(duplicate));
  const conflict=structuredClone(d);
  conflict.metrics[conflict.metrics.length-1].value=999;
  assert.throws(()=>K.merge(d,conflict),/Conflict|duplicate/i);
  assert.equal(d.metrics[d.metrics.length-1].value,132);
});
test('ledger validates provenance and rejects untyped new metric imports', ()=>{
  const d=structuredClone(seed);
  d.metrics.push(m({source:'NO-SUCH-SOURCE'}));
  assert.throws(()=>K.merge(seed,d));
  const untyped=structuredClone(seed);
  untyped.metrics.push({label:'Untyped new number',value:100,unit:'USD',source,asOf:'2026-12-18',
    qualifier:'reported',scope:'Not an original baseline metric'});
  assert.throws(()=>K.merge(seed,untyped));
});

test('public fixture sidecar validates without making unknown TROR values zero', ()=>{
 const d=require('./fixtures/typed-metrics.json');
 assert.equal(K.validate(d),d);
 assert.equal(d.metrics.filter(m=>m.id.startsWith('TROR-')).length,4);
 assert.ok(d.metrics.filter(m=>m.id.startsWith('TROR-')).every(m=>m.value===null));
 const result=K.merge(seed,d);assert.equal(result.metrics.length,seed.metrics.length+16);
});
test('corrections are new IDs, reject cycles and unresolved predecessors', ()=>{
 const d=structuredClone(seed); d.metrics.push(m(),second({supersedes:'TYPED-1'}));
 assert.equal(K.validate(d),d);
 const bad=structuredClone(d);bad.metrics.at(-1).supersedes='MISSING';assert.throws(()=>K.validate(bad));
 const cycle=structuredClone(d);cycle.metrics.find(x=>x.id==='TYPED-1').supersedes='TYPED-2';assert.throws(()=>K.validate(cycle));
});
test('annual estimate and derived reports cannot masquerade as observed amounts', ()=>{
 const annual=m({basis:'annual_estimate',qualifier:'estimated'});assert.equal(normalize(annual).canonicalValue,'13200000000');
 reject(m({basis:'annual_estimate',qualifier:'exact'}));
 reject(normalize(m()));
});
test('both offline HTML copies embed exactly the tested engine', ()=>{
 const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
 const base=__dirname,engine=fs.readFileSync(path.join(base,'engine.js'),'utf8');
 const htmls=['index.html','KUSANAGI.html'].map(n=>fs.readFileSync(path.join(base,n),'utf8'));
 assert.equal(htmls[0],htmls[1]);
 const scripts=[...htmls[0].matchAll(/<script(?: [^>]*)?>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
 assert.equal(scripts[0],engine);new vm.Script(scripts[0]);new vm.Script(scripts[2]);
 const ctx=vm.createContext({});vm.runInContext(scripts[0],ctx);
 assert.equal(typeof ctx.K.validateMetric,'function');
 vm.runInContext('K.validate('+scripts[1]+')',ctx);
});
console.log('PASS: '+n+' typed metric regression cases; original evidence, nulls, cross-unit and cross-perimeter guards, merge rejection.');
