'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {check,render,appendOnly} = require('./check');
const fs = require('node:fs');
const path = require('node:path');
const ledger = require('./ledger.json');
const trace = (d,id) => d.traces.find(t => t.id === id);
const source = (d,id) => d.sources.find(s => s.id === id);
const step = (d,id,k) => trace(d,id).checks.find(c => c.id === k);
const metric = (d,id,k) => trace(d,id).measures.find(m => m.id === k);
const state = (d,id) => check(d).active.find(t => t.id === id);
const reject = (fn, err) => {
  const d = structuredClone(seed);
  fn(d);
  assert.throws(()=>check(d),err);
};
// Preserve the original cases as regression fixtures when new revisions are appended.
const seed = {...ledger, sources:ledger.sources.slice(0,14), traces:ledger.traces.slice(0,9)};
test('current report is reproducible from the complete ledger',()=>{
  assert.equal(render(ledger),fs.readFileSync(path.join(__dirname,'../docs/traceability.md'),'utf8'));
});
test('vintage controls and arithmetic',()=>{
  assert.deepEqual(check(seed).active.flatMap(r=>r.calculations.map(a=>a.value)),[95,1838,82890219,5000000]);
  assert.equal(metric(seed,'FUND','shortfall').value,0);
  assert.equal(step(seed,'FEE','paid').proof,null);
  assert.deepEqual(state(seed,'FUND').open,['bank','use']);
  assert.deepEqual(state(seed,'TRUST').documented,['report','noncash','stock']);
  assert.deepEqual(state(seed,'BUYBACK').documented,['received','processed']);
  assert.deepEqual(state(seed,'NOTICE').documented,['fsa','aid']);
});
test('receipt closes only the exact named step, without deciding, paying or curing',()=>{
  const d=structuredClone(seed);
  d.sources.push({...source(d,'VFA'),id:'SYN',origin:'SYN',title:'Synthetic receipt',
    url:'https://example.org/fixture',pin:'Synthetic, test only',permits:['receipt'],appliesTo:['DISPUTE']});
  trace(d,'DISPUTE').basis.push('SYN');
  const c = step(d,'DISPUTE','received');
  c.proof = {trace:'DISPUTE',step:'received',kind:'receipt',source:'SYN',
    finding:'Synthetic intake only',event:'2026-10-01',period:null};
  assert.deepEqual(state(d,'DISPUTE').documented,['terms','received']);
  assert.deepEqual(state(d,'DISPUTE').open,['initial','submitted','decided','paid']);
  assert(state(d,'FEE').open.includes('writing'));
  c.proof.event=null;
  assert.throws(()=>check(d),/dated receipt/);
});
test('contract text and reported intake cannot supply actual authority or delivery',()=>{
  reject(d=>{step(d,'FEE','writing').proof=step(d,'FEE','terms').proof},/crossed/);
  reject(d=>{step(d,'BUYBACK','matched').proof=step(d,'BUYBACK','received').proof},/crossed/);
  reject(d=>{step(d,'NOTICE','sent').proof=step(d,'NOTICE','aid').proof},/crossed/);
  reject(d=>{step(d,'TRUST','receipt').proof=step(d,'TRUST','report').proof},/crossed/);
  reject(d=>{step(d,'MANDATE','amended').proof=step(d,'MANDATE','opinion').proof},/crossed/);
  reject(d=>{step(d,'FEE','writing').proof={...step(d,'FEE','terms').proof,
    step:'writing',kind:'authority',event:'2026-09-01'}},/source cannot/);
});
test('do not borrow a payment or a power from another arrangement',()=>{
  reject(d=>trace(d,'FEE').basis.push('DUTY'),/unrelated/);
  reject(d=>trace(d,'TRUST').basis.push('VFA'),/unrelated/);
  reject(d=>{step(d,'FEE','paid').proof=step(d,'FUND','transfer').proof},/source cannot/);
  reject(d=>{step(d,'FEE','terms').proof=step(d,'DISPUTE','terms').proof},/crossed/);
});
test('no backdating or manufactured dates',()=>{
  reject(d=>{source(d,'DUTY').effective='2017-01-01'},/not yet effective/);
  reject(d=>{source(d,'DUTY').effective=null},/dates required/);
  reject(d=>{source(d,'FUND').reviewed='2027-01-01'},/invalid date/);
  reject(d=>{step(d,'MANDATE','opinion').proof.event='2006-02-29'},/invalid date/);
  reject(d=>{step(d,'BUYBACK','processed').proof.period.reverse()},/invalid date/);
});
test('unknown, cash, stocks, noncash flows and periods remain distinct',()=>{
  reject(d=>{metric(d,'TRUST','guarantor').value=null},/inexact/);
  reject(d=>{metric(d,'TRUST','total').value++},/total mismatch/);
  reject(d=>{metric(d,'TRUST','guarantor').unit='USD'},/basis mismatch/);
  reject(d=>{step(d,'BUYBACK','processed').proof.period[0]='2025-05-02'},/basis mismatch/);
  for (const k of ['capitalized','awaiting']) reject(d=>{
    trace(d,'TRUST').relations.push({label:'Invalid cash',terms:['borrower',k],equals:null});
  },/basis mismatch/);
  reject(d=>{trace(d,'TRUST').relations[0].terms.push('borrower')},/duplicate operand/);
  reject(d=>{trace(d,'BUYBACK').relations[0].terms[1]='unknown'},/unknown operand/);
});
test('undated measures can be compared only within the same observation',()=>{
  assert.equal(state(seed,'MANDATE').calculations[0].value,95);
  for (const reverse of [false,true]) reject(d=>{
    for (const id of ['received','processed']) step(d,'BUYBACK',id).proof.period=null;
    if (reverse) trace(d,'BUYBACK').relations[0].terms.reverse();
  },/dated observations/);
  reject(d=>{
    // The control total alone comes from a second undated step.
    metric(d,'FUND','interest').step='transfer';
    for (const id of ['transfer','installment']) step(d,'FUND',id).proof.period=null;
  },/dated observations/);
  const d=structuredClone(seed);
  for (const id of ['received','processed']) {
    const p=step(d,'BUYBACK',id).proof;
    p.event=p.period[1];
    p.period=null;
  }
  assert.equal(state(d,'BUYBACK').calculations[0].value,1838);
});
test('URL and memo fields reject arrays that coerce to valid strings',()=>{
  reject(d=>{source(d,'VFA').url=[source(d,'VFA').url]},/invalid public URL/);
  reject(d=>{trace(d,'FEE').memo=[trace(d,'FEE').memo]},/invalid memo path/);
});
test('append a revision, preserve original, reject competing changes and overwrites',()=>{
  const next=structuredClone(seed), revised=structuredClone(trace(next,'FEE'));
  revised.id='FEE-2'; revised.prior='FEE'; revised.checks[0].proof.trace=revised.id;
  next.traces.push(revised); appendOnly(seed,next);
  assert.equal(check(next).active.length,9);
  assert.deepEqual(check(next).superseded,['FEE']);
  assert(!state(next,'FEE'));
  const fork=structuredClone(revised);
  fork.id='FEE-3'; next.traces.push(fork);
  assert.throws(()=>check(next),/competing/);
  reject(d=>d.traces.push(d.traces[0]),/duplicate ID/);
  reject(d=>{d.traces.push({...revised,prior:'Z'})},/missing parent/);
  const overwrite=structuredClone(seed);
  trace(overwrite,'FEE').rule='Unlogged change';
  assert.throws(()=>appendOnly(seed,overwrite),/preserve prior traces/);
});
test('missing sources and private worksheet data have no place in this schema',()=>{
  reject(d=>{step(d,'NOTICE','fsa').proof.source='X'},/source cannot/);
  reject(d=>{d.entries=[]},/unexpected/);
  reject(d=>{trace(d,'FEE').accountNumber='synthetic'},/unexpected/);
  reject(d=>{source(d,'SLM').url='file:///test'},/invalid public/);
});
