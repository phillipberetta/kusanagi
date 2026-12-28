/* Read-only ledger validator: no network, persistence, or writes. */
'use strict';
const fs=require('node:fs'), K=require('./engine.js');
const args=process.argv.slice(2), normalized=args[0]==='--normalized';
if(normalized)args.shift();
try{
 if(args.length!==1)throw Error('Usage: node metric-cli.js [--normalized] <ledger.json>');
 const d=K.validate(JSON.parse(fs.readFileSync(args[0],'utf8')));
 const ids=new Set(d.sources.map(s=>s.id));
 const typed=d.metrics.filter(m=>!K.isLegacyMetric(m));
 const summary={file:args[0],schema:d.schema,typed:typed.length,legacyViewOnly:d.metrics.length-typed.length,
   missing:typed.filter(m=>m.value===null).length, qualified:typed.filter(m=>m.status!=='observed'||!['exact','reported'].includes(m.qualifier)).length};
 if(normalized)console.log(JSON.stringify({summary,derivedMetrics:typed.map(m=>K.normalizeMetric(m,ids))},null,2));
 else console.log(JSON.stringify(summary));
}catch(e){console.error('REJECTED: '+e.message);process.exitCode=1;}
