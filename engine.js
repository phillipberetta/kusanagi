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
const sections=['sources','tables','metrics','findings','queue','attachments','events'];
function validate(d){if(!d||d.schema!=='kusanagi/0.1')throw Error('Unsupported schema');for(const k of sections)if(!Array.isArray(d[k]))throw Error('Missing '+k);
 for(const k of ['sources','tables','findings','attachments','events']){let ids=new Set();for(const r of d[k]){if(!r||!text(r.id)||ids.has(r.id))throw Error('Duplicate or invalid ID in '+k);ids.add(r.id)}}
 let ids=new Set(d.sources.map(x=>x.id));for(const s of d.sources){if(!text(s.title)||!text(s.url)||!/^https:\/\//i.test(s.url))throw Error('Invalid source '+s.id)}
 for(const t of d.tables){if(!ids.has(t.source)||!text(t.entity)||!text(t.kind)||t.unit!=='USD')throw Error('Table requires linked source and integer USD');check(t)}
 for(const f of d.findings){if(!text(f.title)||!text(f.observation)||!Array.isArray(f.sourceIds)||!f.sourceIds.length||f.sourceIds.some(x=>!ids.has(x)))throw Error('Finding requires source links: '+f.id)}
 for(const a of d.attachments){if(!ids.has(a.sourceId)||!(/^[0-9a-f]{64}$/.test(a.sha256))||!isInt(a.bytes))throw Error('Invalid attachment record')}
 return d;}
function merge(a,b){validate(a);validate(b);let d=JSON.parse(JSON.stringify(a));for(const k of sections){for(const r of b[k]){const key=r.id;const old=key?d[k].find(x=>x.id===key):undefined;if(old){if(stable(old)!==stable(r))throw Error('Conflicting ID '+key+'; use a new ID for a correction');}else if(!d[k].some(x=>stable(x)===stable(r)))d[k].push(r)}}return validate(d)}
function money(x){return x===null||x===undefined?'Unknown':new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(x)}
function packet(d,f){validate(d);const s=d.sources.filter(x=>f.sourceIds.includes(x.id));const lines=['# KUSANAGI | Evidence review (draft, not submitted)','',f.title,'',`Record: ${f.id} | ${f.status}`,`Entity / asset: ${f.entity||'Unresolved'} / ${f.asset||'Unresolved'}`,`Event: ${f.eventDate||'Unverified'} | Publication: ${f.publicationDate||'Unverified'} | Effective: ${f.effectiveDate||'Not established'}`,'','## Observation',f.observation,'','## Inference and boundaries',f.inference||'Unresolved','','## Missing evidence',f.missing||'Unresolved','','## Proposed remedy / review channel',f.remedy||'Unresolved',`Route: ${f.route||'Unresolved'}`,'','## Linked reconciliation (overlapping tables; do not add differences)'];for(const t of d.tables.filter(x=>f.sourceIds.includes(x.source))){const r=check(t);lines.push(`- ${t.id} ${t.kind}: reported ${money(t.total)}; populated sum ${money(r.subtotal)}; difference ${money(r.gap)}; ${r.amountStatus}; missing rows ${r.missing}; percentage flags ${r.percentFlags.length}.`)}lines.push('','## Sources',...s.map(x=>`- ${x.id}: ${x.title} — ${x.url} | ${x.locator||''} | checked ${x.verified||'unverified'}`),'','No finding of fraud, liability, completed transaction, or borrower loss is inferred solely from reconciliation. This is a draft for human review.');return lines.join('\n')}
return {check,validate,merge,stable,money,packet};});
