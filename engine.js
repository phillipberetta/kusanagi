/* KUSANAGI deterministic evidence engine; integer USD, explicit null. */
(function(root,factory){const x=factory();if(typeof module==='object'&&module.exports)module.exports=x;else root.K=x})(globalThis,function(){
'use strict';
const isInt=x=>Number.isSafeInteger(x)&&x>=0;
const text=x=>typeof x==='string'&&x.trim().length>0;
const nullable=(x,fn)=>x===null||fn(x);
function check(t){
 if(!isInt(t.total)||t.total===0||!isInt(t.totalCount)||!Array.isArray(t.rows)||!t.rows.length||!Number.isInteger(t.percentDigits)||t.percentDigits<0||t.percentDigits>4)throw Error('Invalid table '+t.id);
 const labels=new Set();for(const r of t.rows){if(!text(r.label)||labels.has(r.label)||!nullable(r.amount,isInt)||!nullable(r.count,isInt)||!nullable(r.percent,x=>typeof x==='number'&&Number.isFinite(x)&&x>=0&&x<=100))throw Error('Invalid or duplicate row '+r.label);labels.add(r.label)}
 const known=t.rows.filter(r=>r.amount!==null);const missing=t.rows.length-known.length;
 const subtotal=known.reduce((s,r)=>s+r.amount,0);if(!Number.isSafeInteger(subtotal))throw Error('Unsafe integer sum');
 const gap=subtotal-t.total;const tolerance=(known.length+1)/2; // maximum whole-dollar rounding envelope
 const knownCount=t.rows.filter(r=>r.count!==null);const countSum=knownCount.reduce((s,r)=>s+r.count,0);const countGap=countSum-t.totalCount;const missingCount=t.rows.length-knownCount.length;
 const percentTolerance=.5*10**(-t.percentDigits)+1e-9;
 const percentFlags=t.rows.filter(r=>r.amount!==null&&r.percent!==null).map(r=>({label:r.label,published:r.percent,computed:r.amount/t.total*100,difference:r.amount/t.total*100-r.percent})).filter(r=>Math.abs(r.difference)>percentTolerance);
 const amountStatus=missing?(gap>tolerance?'CONTRADICTION / INCOMPLETE':'INCOMPLETE'):(Math.abs(gap)>tolerance?'CONTRADICTION':'RECONCILES');
 const countStatus=missingCount?(countGap>0?'CONTRADICTION / INCOMPLETE':'INCOMPLETE'):(countGap!==0?'CONTRADICTION':'RECONCILES');
 const status=amountStatus.includes('CONTRADICTION')||countStatus.includes('CONTRADICTION')||percentFlags.length?'REVIEW':missing||missingCount||t.rows.some(r=>r.percent===null)?'INCOMPLETE':'RECONCILES';
 return {id:t.id,subtotal,gap,tolerance,missing,countSum,countGap,missingCount,amountStatus,countStatus,percentFlags,status};
}
function stable(x){if(Array.isArray(x))return '['+x.map(stable).join(',')+']';if(x!==null&&typeof x==='object')return '{'+Object.keys(x).sort().map(k=>JSON.stringify(k)+':'+stable(x[k])).join(',')+'}';return JSON.stringify(x)}
/* Typed quantitative evidence. Units retain their economic dimensions and source strings. */
const metricUnits=Object.freeze({
 'USD':['amount','USD cent',2], 'USD cent':['amount','USD cent',0],
 'USD thousand':['amount','USD cent',5], 'USD million':['amount','USD cent',8], 'USD billion':['amount','USD cent',11],
 'people':['count','people',0], 'borrowers':['count','borrowers',0], 'loans':['count','loans',0],
 'loan segments':['count','loan segments',0], 'accounts':['count','accounts',0], 'securities':['count','securities',0], 'responses':['count','responses',0], 'count':['count','count',0],
 'percent':['rate|share','bp',2], 'ratio':['rate|share|factor','bp',4],
 'bp':['rate|rate_change|share','bp',0], 'pp':['rate_change','bp',2],
 'days':['duration','days',0], 'months':['duration','months',0], 'years':['duration','years',0],
 'minutes':['duration','minutes',0], 'hours':['duration','minutes',0,60],
 'USD per response':['intensity','USD cent per response',2], 'USD cent per response':['intensity','USD cent per response',0],
 'minutes per response':['intensity','minutes per response',0], 'hours per response':['intensity','minutes per response',0,60]
});
const metricBases=new Set(['stock','flow','period_average','annual_rate','period_rate','cumulative','point_in_time','calendar_duration','business_duration','work_duration','per_response','annual_estimate']);
const metricPeriodBases=new Set(['flow','period_average','period_rate','cumulative']);
const metricKindBases=Object.freeze({
 amount:['stock','flow','period_average','point_in_time','cumulative','annual_estimate'],
 count:['stock','flow','period_average','point_in_time','cumulative','annual_estimate'],
 rate:['annual_rate','period_rate','point_in_time'],
 rate_change:['annual_rate','period_rate','cumulative','point_in_time'],
 share:['stock','period_average','cumulative','point_in_time','period_rate'],
 factor:['stock','point_in_time'],
 duration:['calendar_duration','business_duration','work_duration','flow','period_average','cumulative','annual_estimate'],
 intensity:['per_response']
});
const metricQualifiers=new Set(['exact','reported','approximately','greater than','less than','at least','at most','rounded','unknown','estimated','below reporting threshold','not reported']);
const metricMissingQualifiers=new Set(['unknown','below reporting threshold','not reported']);
const metricMax=BigInt(Number.MAX_SAFE_INTEGER);
const metricPow10=n=>10n**BigInt(n);
function metricDate(x){return typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&x.slice(0,4)!=='0000'&&Number.isFinite(Date.parse(x))&&new Date(x).toISOString().slice(0,10)===x;}
function metricTrim(d){let {n,s}=d;while(s>0&&n%10n===0n){n/=10n;s--;}return {n,s};}
// The shortest decimal representation of the supplied JS number is the recorded value.
// No floating-point multiplication: all rescaling is performed with decimal integers.
function metricDecimal(v){
 const match=String(v).match(/^(-?)(\d+)(?:\.(\d+))?(?:e([+-]?\d+))?$/i);
 if(!match)throw Error('Invalid decimal value');
 let n=BigInt((match[1]||'')+match[2]+(match[3]||''));
 let s=(match[3]||'').length-Number(match[4]||0);
 if(s<0){n*=metricPow10(-s);s=0;}
 return metricTrim({n,s});
}
function metricGuard(d){
 // Lossless decimal operands: guard the significant integer as well as magnitude.
 // Twelve fractional canonical places covers reported pool factors while rejecting
 // hidden floating point artifacts such as 0.1 + 0.2.
 if(d.s>12||d.n>metricMax||d.n < -metricMax)throw Error('Metric exceeds safe decimal precision');
 return d;
}
function metricShift(d,shift){const s=d.s-shift;return metricTrim(s<0?{n:d.n*metricPow10(-s),s:0}:{n:d.n,s});}
function metricString({n,s}){let a=(n<0n?-n:n).toString().padStart(s+1,'0');return (n<0n?'-':'')+(s?a.slice(0,-s)+'.'+a.slice(-s):a);}
function metricCanonical(m){
 const spec=metricUnits[m.unit], canonicalUnit=m.kind==='factor'?'ratio':spec[1];
 const shift=m.kind==='factor'?0:spec[2], family=m.kind+':'+canonicalUnit;
 if(m.value===null)return {canonicalUnit,canonicalValue:null,family};
 let d=metricGuard(metricDecimal(m.value)); d=metricShift(d,shift); if(spec[3])d=metricTrim({n:d.n*BigInt(spec[3]),s:d.s}); d=metricGuard(d);
 if((m.kind==='amount'||m.kind==='count')&&d.s!==0)throw Error('Metric must resolve to whole cents or whole count');
 if((m.kind==='count'||m.kind==='duration'||m.kind==='share')&&d.n<0n)throw Error('Metric must be nonnegative');
 if(m.kind==='share'&&d.n>10000n*metricPow10(d.s))throw Error('Share exceeds 100 percent');
 return {canonicalUnit,canonicalValue:metricString(d),family};
}
function validateMetric(m,sourceIds){
 if(!m||typeof m!=='object'||Array.isArray(m))throw Error('Invalid metric record');
 const fail=message=>{throw Error('Metric '+(typeof m.id==='string'?m.id:'(missing ID)')+': '+message)};
 for(const k of ['id','label','kind','concept','scope','basis','source','locator','status','qualifier','unit'])if(!text(m[k]))fail('missing or invalid '+k);
 if(!(sourceIds instanceof Set||Array.isArray(sourceIds))||!(sourceIds instanceof Set?sourceIds.has(m.source):sourceIds.includes(m.source)))fail('requires linked source ID');
 if(!Object.prototype.hasOwnProperty.call(metricUnits,m.unit)||!metricUnits[m.unit][0].split('|').includes(m.kind))fail('unit incompatible with kind');
 if(!metricBases.has(m.basis)||!metricKindBases[m.kind].includes(m.basis))fail('invalid basis for kind');
 if(m.asOf!==null&&!metricDate(m.asOf))fail('asOf must be an ISO calendar date or null');
 const hasStart=m.periodStart!==undefined,hasEnd=m.periodEnd!==undefined;
 if(metricPeriodBases.has(m.basis)||hasStart||hasEnd){
  if(!hasStart||!hasEnd||!metricDate(m.periodStart)||!metricDate(m.periodEnd)||m.periodStart>m.periodEnd)fail('requires valid periodStart and periodEnd');
 }
 for(const k of ['canonicalUnit','canonicalValue','family'])if(Object.prototype.hasOwnProperty.call(m,k))fail(k+' is derived; submit original evidence only');
 if(!['observed','inferred','missing'].includes(m.status)||!metricQualifiers.has(m.qualifier))fail('invalid status or qualifier');
 if(m.status==='missing'){
  if(m.value!==null||!metricMissingQualifiers.has(m.qualifier))fail('missing metric requires null and a missing qualifier');
 }else{
  if(typeof m.value!=='number'||!Number.isFinite(m.value)||Math.abs(m.value)>Number.MAX_SAFE_INTEGER)fail('value must be finite safe number');
  if(metricMissingQualifiers.has(m.qualifier))fail('numeric value requires a nonmissing qualifier; use an explicit bound qualifier for a known threshold');
 }
 if(m.basis==='annual_estimate'&&m.status!=='missing'&&!['estimated','approximately','rounded','greater than','less than','at least','at most'].includes(m.qualifier))fail('annual_estimate requires an estimate or bound qualifier');
 if(m.raw!==undefined&&!text(m.raw))fail('raw must be a nonempty source string');
 if(m.supersedes!==undefined&&!text(m.supersedes))fail('supersedes must be a nonempty record ID');
 for(const k of ['published','publicationDate','eventDate','effectiveDate','observed','observedDate','recorded','recordedDate'])if(m[k]!==undefined&&m[k]!==null&&!metricDate(m[k]))fail(k+' must be an ISO calendar date or null');
 try{metricCanonical(m)}catch(e){fail(e.message)};
 return m;
}
function normalizeMetric(m,sourceIds){validateMetric(m,sourceIds);return {...m,...metricCanonical(m)};}
function compareMetrics(a,b,sourceIds){
 const x=normalizeMetric(a,sourceIds),y=normalizeMetric(b,sourceIds);
 for(const k of ['kind','concept','scope','basis','asOf','periodStart','periodEnd','family'])if(x[k]!==y[k])throw Error('Incompatible metrics: '+k);
 if(x.asOf===null||x.canonicalValue===null||y.canonicalValue===null)throw Error('Metric comparison requires known date and values');
 if([x,y].some(m=>m.status!=='observed'||!['exact','reported'].includes(m.qualifier)))throw Error('Metric comparison requires observed exact or unqualified reported values');
 const p=metricDecimal(x.canonicalValue),q=metricDecimal(y.canonicalValue),s=Math.max(p.s,q.s);
 const result=metricGuard(metricTrim({n:q.n*metricPow10(s-q.s)-p.n*metricPow10(s-p.s),s}));
 return {difference:metricString(result),unit:x.canonicalUnit,kind:x.kind,resultKind:['rate','share'].includes(x.kind)?'rate_change':'difference',concept:x.concept,scope:x.scope,basis:x.basis,asOf:x.asOf,periodStart:x.periodStart,periodEnd:x.periodEnd,interpretation:'difference of displayed source values (right minus left)'};
}


// Exactly the original v0.1 seed metrics are grandfathered: view only, never arithmetic.
// This preserves old exports and BERSERKER's envelope without a permissive legacy bypass.
const legacyMetrics = [{"label":"Federal portfolio","value":1700000000000,"unit":"USD","qualifier":"greater than","source":"FSA-26-74","asOf":"2026-09-30","scope":"All federal loans; parent scope"},{"label":"Federally managed portfolio","value":1670000000000,"unit":"USD","qualifier":"approximately","source":"FSA-26-74","asOf":"2026-09-30","scope":"Subset of federal portfolio"},{"label":"Recipients","value":42800000,"unit":"people","qualifier":"approximately","source":"FSA-26-74","asOf":"2026-09-30","scope":"All federal loans"},{"label":"Defaulted balances","value":250000000000,"unit":"USD","qualifier":"greater than","source":"FSA-26-74","asOf":"2026-09-30","scope":"Federally managed; subset"},{"label":"FY2026 nondefaulted borrower payments","value":66800000000,"unit":"USD","qualifier":"reported","source":"FSA-26-74","asOf":"2026-09-30","scope":"Flow during FY2026; not stock"},{"label":"Forbearance balances","value":414000000000,"unit":"USD","qualifier":"approximately","source":"FSA-26-74","asOf":"2026-09-30","scope":"Federally managed; subset"},{"label":"Repayment balances","value":687000000000,"unit":"USD","qualifier":"approximately","source":"FSA-26-74","asOf":"2026-09-30","scope":"Federally managed; subset"}];
const legacyMetricKeys = new Set(legacyMetrics.map(stable));
function isLegacyMetric(m){return !!m&&typeof m==='object'&&!Array.isArray(m)&&m.id===undefined&&legacyMetricKeys.has(stable(m));}
function validateMetricLedger(metrics, sourceIds){
 const byId=new Map(), legacySeen=new Set();
 for(const m of metrics){
  if(isLegacyMetric(m)){
   const key=stable(m);if(legacySeen.has(key)||!sourceIds.has(m.source))throw Error('Duplicate or unlinked legacy metric: '+m.label);
   legacySeen.add(key);continue;
  }
  validateMetric(m,sourceIds);
  if(byId.has(m.id))throw Error('Duplicate or invalid ID in metrics: '+m.id);
  byId.set(m.id,m);
 }
 // Correction links are append-only, local to the ledger, and cannot form cycles.
 for(const m of byId.values()){
  let next=m, visited=new Set();
  while(next.supersedes!==undefined){
   if(visited.has(next.id))throw Error('Metric correction cycle: '+m.id);
   visited.add(next.id);
   const prior=byId.get(next.supersedes);
   if(!prior)throw Error('Unknown metric supersedes reference: '+next.supersedes);
   next=prior;
  }
 }
}

const sections=['sources','tables','metrics','findings','queue','attachments','events'];
function validate(d){if(!d||d.schema!=='kusanagi/0.1')throw Error('Unsupported schema');for(const k of sections)if(!Array.isArray(d[k]))throw Error('Missing '+k);
 for(const k of ['sources','tables','findings','attachments','events']){let ids=new Set();for(const r of d[k]){if(!r||!text(r.id)||ids.has(r.id))throw Error('Duplicate or invalid ID in '+k);ids.add(r.id)}}
 let ids=new Set(d.sources.map(x=>x.id));for(const s of d.sources){if(!text(s.title)||!text(s.url)||!/^https:\/\//i.test(s.url))throw Error('Invalid source '+s.id)}
 validateMetricLedger(d.metrics,ids);
 for(const t of d.tables){if(!ids.has(t.source)||!text(t.entity)||!text(t.kind)||t.unit!=='USD')throw Error('Table requires linked source and integer USD');check(t)}
 for(const f of d.findings){if(!text(f.title)||!text(f.observation)||!Array.isArray(f.sourceIds)||!f.sourceIds.length||f.sourceIds.some(x=>!ids.has(x)))throw Error('Finding requires source links: '+f.id)}
 for(const a of d.attachments){if(!ids.has(a.sourceId)||!(/^[0-9a-f]{64}$/.test(a.sha256))||!isInt(a.bytes))throw Error('Invalid attachment record')}
 return d;}
function merge(a,b){validate(a);validate(b);let d=JSON.parse(JSON.stringify(a));for(const k of sections){for(const r of b[k]){const key=r.id;const old=key?d[k].find(x=>x.id===key):undefined;if(old){if(stable(old)!==stable(r))throw Error('Conflicting ID '+key+'; use a new ID for a correction');}else if(!d[k].some(x=>stable(x)===stable(r)))d[k].push(r)}}return validate(d)}
function money(x){return x===null||x===undefined?'Unknown':new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(x)}
function packet(d,f){validate(d);const s=d.sources.filter(x=>f.sourceIds.includes(x.id));const lines=['# KUSANAGI | Evidence review (draft, not submitted)','',f.title,'',`Record: ${f.id} | ${f.status}`,`Entity / asset: ${f.entity||'Unresolved'} / ${f.asset||'Unresolved'}`,`Event: ${f.eventDate||'Unverified'} | Publication: ${f.publicationDate||'Unverified'} | Effective: ${f.effectiveDate||'Not established'}`,'','## Observation',f.observation,'','## Inference and boundaries',f.inference||'Unresolved','','## Missing evidence',f.missing||'Unresolved','','## Proposed remedy / review channel',f.remedy||'Unresolved',`Route: ${f.route||'Unresolved'}`,'','## Linked reconciliation (overlapping tables; do not add differences)'];for(const t of d.tables.filter(x=>f.sourceIds.includes(x.source))){const r=check(t);lines.push(`- ${t.id} ${t.kind}: reported ${money(t.total)}; populated sum ${money(r.subtotal)}; difference ${money(r.gap)}; ${r.amountStatus}; missing rows ${r.missing}; percentage flags ${r.percentFlags.length}.`)}lines.push('','## Sources',...s.map(x=>`- ${x.id}: ${x.title} — ${x.url} | ${x.locator||''} | checked ${x.verified||'unverified'}`),'','No finding of fraud, liability, completed transaction, or borrower loss is inferred solely from reconciliation. This is a draft for human review.');return lines.join('\n')}
return {check,validate,merge,stable,money,packet,validateMetric,normalizeMetric,compareMetrics,isLegacyMetric};});
