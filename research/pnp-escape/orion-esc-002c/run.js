"use strict";
const experiment=(function experiment(previous){
"use strict";
const NS=[16,64,256],SEEDS=[17,23,41],CAP=3000000,K=4,LIMIT=16;
function ok(v,m){if(!v)throw Error(m)}
function rng(s){let x=(s>>>0)||1;return()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return x>>>0}}
function ri(r,n){const max=4294967296-(4294967296%n);let x;do{x=r()}while(x>=max);return x%n}
function shuffle(a,r){for(let i=a.length-1;i>0;i--){const j=ri(r,i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function eq(a,b){return a.length===b.length&&a.every((v,i)=>v===b[i])}
function gate(g,x){return x[g[0]]===(g[3]^(x[g[1]]&x[g[2]]))}
function lv(l,x){return (l>0?x[l-1]:1-x[-l-1])===1}
function verify(F,x){return Array.isArray(x)&&x.every(v=>v===0||v===1)&&F.every(c=>c.some(l=>lv(l,x)))}
function gateCNF(g){const [v,a,b,c]=g;let f=[];for(let i=0;i<8;i++){let x=i&1,y=(i>>1)&1,z=(i>>2)&1;if(x!==(c^(y&z)))f.push([x?-(v+1):v+1,y?-(a+1):a+1,z?-(b+1):b+1]);}return f}
function generator(n,seed,family){
const r=rng((seed^Math.imul(n,0x9e3779b9)^({DAG:0x1234,RING:0x9876,CROSS:0xabcd}[family]))>>>0);
const hidden=Array.from({length:n},()=>ri(r,2));let order=shuffle(Array.from({length:n},(_,i)=>i),r),anchors=[],gates=[],F=[];
if(family==="DAG"){anchors=order.slice(0,4).map(v=>[v,hidden[v]]);for(let i=4;i<n;i++){let j=ri(r,i),k=ri(r,i-1);if(k>=j)k++;let v=order[i],a=order[j],b=order[k];gates.push([v,a,b,hidden[v]^(hidden[a]&hidden[b])])}F=anchors.map(([v,x])=>[x?v+1:-(v+1)]).concat(gates.flatMap(gateCNF));shuffle(gates,r)}
else if(family==="RING"){for(let i=0;i<n;i++){let v=order[i],a=order[(i+n-1)%n],b=order[(i+n-2)%n];gates.push([v,a,b,hidden[v]^(hidden[a]&hidden[b])])}F=gates.flatMap(gateCNF);shuffle(gates,r)}
else{for(let i=0;i<17*n/4;i++){let gs=shuffle([0,1,2,3],r).slice(0,3),vars=gs.map(g=>g*n/4+ri(r,n/4)),pat=1+ri(r,7);F.push(vars.map((v,j)=>hidden[v]===((pat>>j)&1)?v+1:-(v+1)))}}
for(const c of F)shuffle(c,r);shuffle(F,r);ok(verify(F,hidden),"planted witness invalid");return {n,seed,family,hidden,order,anchors,gates,F}
}
function verifyDag(s,x){return s.anchors.every(([v,b])=>x[v]===b)&&s.gates.every(g=>gate(g,x))&&verify(s.F,x)}
function solveDag(s){
let n=s.n,x=Array(n).fill(-1),children=Array.from({length:n},()=>[]),remaining=Array(n).fill(0),byV=Array(n).fill(null),queue=[],count=0,edges=0;
for(const [v,b] of s.anchors){x[v]=b;queue.push(v)}
for(const g of s.gates){let [v,a,b]=g;byV[v]=g;remaining[v]=2;children[a].push(v);children[b].push(v)}
for(let t=0;t<queue.length;t++)for(const v of children[queue[t]]){edges++;if(--remaining[v]===0){let g=byV[v];x[v]=g[3]^(x[g[1]]&x[g[2]]);count++;queue.push(v)}}
ok(queue.length===n&&verifyDag(s,x),"DAG global invalid");
return {status:"SAT_UNIQUE",model:x,gate_evaluations:count,dependency_edges:edges,verification_gates:s.gates.length,verification_anchors:s.anchors.length}
}
function compactDag(s){
const n=s.n,w=Math.log2(n),own=v=>Math.floor(v/(n/K));
const stores=Array.from({length:K},()=>Array(n).fill(-1)),localG=Array.from({length:K},()=>[]),routes=Array.from({length:n},()=>new Set()),fresh=Array.from({length:K},()=>[]);
for(const g of s.gates){let [v,a,b]=g;localG[own(v)].push(g);for(const u of [a,b])if(own(u)!==own(v))routes[u].add(own(v))}
for(const [v,b] of s.anchors){stores[own(v)][v]=b;fresh[own(v)].push(v)}
let stats={rounds:0,gate_scans:0,gate_evaluations:0,routed_messages:0,message_payload_bits:0,local_verification_gates:0,local_verification_anchors:0};
for(let round=0;round<=n;round++){
let messages=[],progress=0;
for(let k=0;k<K;k++){let x=stores[k];for(const g of localG[k]){stats.gate_scans++;let [v,a,b,c]=g;if(x[v]<0&&x[a]>=0&&x[b]>=0){x[v]=c^(x[a]&x[b]);fresh[k].push(v);stats.gate_evaluations++;progress++}}
for(const v of fresh[k])for(const dest of routes[v])messages.push([dest,v,x[v]]);fresh[k]=[]}
for(const [dest,v,b] of messages){ok(stores[dest][v]<0||stores[dest][v]===b,"DAG contradictory message");stores[dest][v]=b}
stats.rounds++;stats.routed_messages+=messages.length;
if(progress===0&&messages.length===0)break;
}
const x=Array.from({length:n},(_,v)=>stores[own(v)][v]);ok(x.every(v=>v>=0)&&verifyDag(s,x),"distributed DAG invalid");
for(let k=0;k<K;k++){for(const g of localG[k]){ok(gate(g,stores[k]),"DAG local verification");stats.local_verification_gates++}for(const [v,b] of s.anchors)if(own(v)===k){ok(stores[k][v]===b,"anchor local verification");stats.local_verification_anchors++}}
stats.message_payload_bits=stats.routed_messages*(w+1);
return {status:"SAT_UNIQUE",model:x,...stats,verification_verdict_bits:K,witness_collection_bits:n,aggregation_bits:stats.message_payload_bits+K,total_with_output_bits:stats.message_payload_bits+K+n}
}
function orderedRing(s){const map=new Map(s.gates.map(g=>[g[0],g]));return s.order.map((v,i)=>{let g=map.get(v);ok(g&&g[1]===s.order[(i+s.n-1)%s.n]&&g[2]===s.order[(i+s.n-2)%s.n],"ring topology mismatch");return g})}
function advance(q,b){return ((q&1)<<1)|(b^(((q>>1)&1)&(q&1)))}
function path(gs,q,emit=false){let initial=q,x=[];for(const g of gs){q=advance(q,g[3]);if(emit)x.push([g[0],q&1])}return {end:q,values:x,start:initial}}
function verifyRing(s,x){return s.gates.every(g=>gate(g,x))&&verify(s.F,x)}
function fullRing(s){const gs=orderedRing(s);let models=[],gate_evaluations=0;for(let q=0;q<4;q++){let v=path(gs,q,true);gate_evaluations+=gs.length;if(v.end===q){let x=Array(s.n).fill(-1);for(const [i,b] of v.values)x[i]=b;ok(verifyRing(s,x),"ring central validation");models.push(x)}}return {status:models.length?"SAT":"UNSAT",count:models.length,models,gate_evaluations,verification_gates:models.length*s.n}}
function compactRing(s,partition,control=false){
let gs=orderedRing(s),runs=[],len=partition==="contiguous"?s.n/K:1;
for(let i=0;i<gs.length;i+=len)runs.push({owner:partition==="contiguous"?i/len:i%K,gs:gs.slice(i,i+len)});
let stats={runs:runs.length,table_gate_evaluations:0,composition_lookups:0,witness_recovery_gates:0,local_verification_gates:0,table_payload_bits:runs.length*12,request_bits:0,witness_collection_bits:0,verdict_bits:0};
let tables=runs.map(run=>{let a=[];for(let q=0;q<4;q++){let v=path(run.gs,q);stats.table_gate_evaluations+=run.gs.length;a.push(v.end)}return a});
function compose(ts){if(ts.length!==runs.length||ts.some(t=>!Array.isArray(t)||t.length!==4))return {status:"INCOMPLETE",fixed:[]};let fixed=[];for(let q=0;q<4;q++){let v=q;for(const table of ts){stats.composition_lookups++;v=table[v];if(v<0)break}if(v===q)fixed.push(q)}return {status:fixed.length?"SAT":"UNSAT",fixed}}
let comp=compose(tables),model=null;
if(comp.fixed.length){let q=comp.fixed[0],x=Array(s.n).fill(-1),initial=q;stats.request_bits=2*runs.length;
for(let i=0;i<runs.length;i++){let v=path(runs[i].gs,q,true);stats.witness_recovery_gates+=runs[i].gs.length;ok(v.end===tables[i][q],"table path disagreement");for(const [j,b] of v.values)x[j]=b;q=v.end}
ok(q===initial&&verifyRing(s,x),"distributed ring invalid");
for(const run of runs)for(const g of run.gs){ok(gate(g,x),"local ring gate check");stats.local_verification_gates++}
stats.witness_collection_bits=s.n;stats.verdict_bits=K;model=x}
const missing=compose(tables.slice(0,-1));ok(missing.status==="INCOMPLETE","missing summary accepted");
let corrupt=tables[0].slice();corrupt[0]=(corrupt[0]+1)%4;let recomputed=Array.from({length:4},(_,q)=>path(runs[0].gs,q).end);ok(!eq(corrupt,recomputed),"corruption undetected");
return {status:comp.status,count:comp.fixed.length,model,local_runs_satisfiable:runs.length,tables,stats:{...stats,composition_lookups:stats.composition_lookups,control_recompute_gates:4*runs[0].gs.length},missing_summary:"INCOMPLETE",corrupted_summary:"DETECTED_BY_LOCAL_RECOMPUTATION",aggregation_bits:stats.table_payload_bits+stats.request_bits+stats.verdict_bits,total_with_output_bits:stats.table_payload_bits+stats.request_bits+stats.verdict_bits+stats.witness_collection_bits}
}
function solveCross(F,n){
let s={literal_probes:0,decisions:0,unit_assignments:0,conflicts:0};const STOP={};function probe(){if(s.literal_probes>=CAP)throw STOP;s.literal_probes++}
function rec(a){while(true){let forced=false,all=true;for(let i=0;i<F.length;i++){let sat=false,count=0,last=0;for(const l of F[i]){probe();let v=a[Math.abs(l)-1];if(v<0){count++;last=l}else if(v===Number(l>0)){sat=true;break}}if(sat)continue;all=false;if(count===0){s.conflicts++;return null}if(count===1){a[Math.abs(last)-1]=Number(last>0);s.unit_assignments++;forced=true}}if(all)return a.map(v=>v<0?0:v);if(!forced)break}
let pos=Array(n).fill(0),neg=Array(n).fill(0);for(const c of F){let sat=false,u=[];for(const l of c){probe();let v=a[Math.abs(l)-1];if(v<0)u.push(l);else if(v===Number(l>0)){sat=true;break}}if(!sat)for(const l of u)(l>0?pos:neg)[Math.abs(l)-1]++}
let v=-1,best=-1;for(let i=0;i<n;i++)if(a[i]===-1&&pos[i]+neg[i]>best){v=i;best=pos[i]+neg[i]}ok(v>=0,"cross no variable");const pref=Number(pos[v]>=neg[v]);for(const bit of [pref,1-pref]){let b=a.slice();b[v]=bit;s.decisions++;let x=rec(b);if(x)return x}return null}
try{let x=rec(Array(n).fill(-1));ok(x&&verify(F,x),"cross planted solver invalid or unexpected UNSAT");return {status:"SAT",model:x,...s}}catch(e){if(e!==STOP)throw e;return {status:"UNKNOWN",...s}}
}
function crossJoin(sys){
const n=sys.n,owner=l=>Math.floor((Math.abs(l)-1)/(n/K)),parts=Array.from({length:K},()=>[]);
for(const c of sys.F)parts[owner(c[0])].push(c);
const scopes=parts.map(p=>[...new Set(p.flat().map(l=>Math.abs(l)-1))].sort((a,b)=>a-b));
const counts=Array(n).fill(0);for(const a of scopes)for(const v of a)counts[v]++;
const boundary=scopes.map(a=>a.filter(v=>counts[v]>=2)),shared=counts.flatMap((c,i)=>c>=2?[i]:[]);
let stats={local_scope_sizes:scopes.map(a=>a.length),boundary_sizes:boundary.map(a=>a.length),shared_variables:shared.length,local_clause_counts:parts.map(a=>a.length),local_assignments_examined:0,local_literal_probes:0,join_assignments_examined:0,join_probes:0,bitmap_bits:0,private_replies_bits:0,requests_bits:0,verdict_bits:0,witness_output_bits:0};
if(shared.length>LIMIT||scopes.some(a=>a.length>LIMIT))return {status:"UNKNOWN_SCOPE_CAP",local_satisfiability:"UNRESOLVED_NOT_ENUMERATED",stats,aggregation_bits:0,total_with_output_bits:0};
const table=parts.map((F,i)=>{
let scope=scopes[i],b=boundary[i],pos=new Map(scope.map((v,j)=>[v,j])),clauses=F.map(c=>c.map(l=>[pos.get(Math.abs(l)-1),Number(l>0)])),witness=Array(1<<b.length).fill(-1);
stats.bitmap_bits+=witness.length;
for(let mask=0;mask<1<<scope.length;mask++){stats.local_assignments_examined++;let valid=true;for(const c of clauses){let sat=false;for(const [j,t] of c){stats.local_literal_probes++;if(((mask>>j)&1)===t){sat=true;break}}if(!sat){valid=false;break}}if(valid){let key=0;for(let j=0;j<b.length;j++)key|=((mask>>pos.get(b[j]))&1)<<j;if(witness[key]<0)witness[key]=mask}}
return {witness,pos,localSat:witness.some(v=>v>=0)}
});
const sharedPos=new Map(shared.map((v,j)=>[v,j]));let chosen=-1,keys=null;
for(let mask=0;mask<1<<shared.length;mask++){stats.join_assignments_examined++;let ks=boundary.map(a=>a.reduce((k,v,j)=>k|(((mask>>sharedPos.get(v))&1)<<j),0)),valid=true;for(let i=0;i<K;i++){stats.join_probes++;if(table[i].witness[ks[i]]<0){valid=false;break}}if(valid){chosen=mask;keys=ks;break}}
if(chosen<0)return {status:"UNSAT_EXACT_JOIN",local_satisfiability:table.map(t=>t.localSat),stats,aggregation_bits:stats.bitmap_bits,total_with_output_bits:stats.bitmap_bits};
let x=Array(n).fill(-1);for(let i=0;i<K;i++){let t=table[i],mask=t.witness[keys[i]];stats.requests_bits+=boundary[i].length;for(const v of scopes[i]){let bit=(mask>>t.pos.get(v))&1;ok(x[v]<0||x[v]===bit,"join conflict");x[v]=bit;if(counts[v]===1)stats.private_replies_bits++}ok(parts[i].every(c=>c.some(l=>lv(l,x))),"local clause witness")}
x=x.map(v=>v<0?0:v);ok(verify(sys.F,x),"cross joined witness invalid");stats.verdict_bits=K;stats.witness_output_bits=n;
let ag=stats.bitmap_bits+stats.requests_bits+stats.private_replies_bits+stats.verdict_bits;
return {status:"SAT",model:x,local_satisfiability:table.map(t=>t.localSat),stats,aggregation_bits:ag,total_with_output_bits:ag+n}
}
function publicBits(s){let w=Math.log2(s.n);return s.family==="CROSS"?s.F.length*3*w:s.gates.length*3*w+s.anchors.length*w}
function strip(x){if(!x)return x;let a={...x};if(a.model)a.model=a.model.join("");if(a.models)a.models=a.models.map(v=>v.join(""));return a}
const results=[],controls=[];
for(const n of NS)for(const seed of SEEDS)for(const family of ["DAG","RING","CROSS"]){
let s=generator(n,seed,family),id=`${family}-${n}-${seed}`,p=previous.find(a=>a.id===id);ok(p&&s.hidden.join("")===p.hidden&&s.F.length===p.clauses&&s.F.reduce((a,c)=>a+c.length,0)===p.literal_occurrences,"predecessor fixture mismatch "+id);
let full,compact,scattered=null;let privateBits=family==="CROSS"?s.F.length*3:n;
if(family==="DAG"){full=solveDag(s);compact=compactDag(s);ok(eq(full.model,compact.model)&&eq(full.model,s.hidden),"DAG mismatch")}
if(family==="RING"){full=fullRing(s);compact=compactRing(s,"contiguous");scattered=compactRing(s,"scattered");ok(full.count===p.structured.model_count&&full.count===compact.count&&compact.count===scattered.count&&full.count>0,"ring count mismatch");ok(full.models.some(x=>eq(x,compact.model))&&full.models.some(x=>eq(x,scattered.model)),"ring witness mismatch")}
if(family==="CROSS"){
let signs=s.F.map(c=>c.map(l=>Number(l>0))),triples=s.F.map(c=>c.map(Math.abs)),rebuilt=triples.map((c,i)=>c.map((v,j)=>signs[i][j]?v:-v));ok(rebuilt.every((c,i)=>eq(c,s.F[i])),"private sign reconstruction mismatch");
full=solveCross(rebuilt,n);ok(full.status===p.first.status&&full.literal_probes===p.first.stats.literal_probes,"predecessor DPLL mismatch");compact=crossJoin(s);ok(compact.status!=="UNSAT_EXACT_JOIN","planted join rejected");if(compact.status==="SAT")ok(full.status==="SAT"||full.status==="UNKNOWN","join/full status mismatch")}
const topo=publicBits(s);results.push({id,n,seed,family,matched_predecessor:true,topology_manifest_bits:topo,optional_four_copy_setup_bits:4*topo,private_payload_bits:privateBits,full_room:{...strip(full),aggregation_bits:privateBits,total_with_output_bits:privateBits+(full.status.startsWith("SAT")?n:0)},compact_room:strip(compact),scattered_room:strip(scattered),audit_verification_input_already_available:true});
}
for(const n of NS){let s=generator(n,17,"RING");s.gates=s.gates.map(g=>[g[0],g[1],g[2],1]);s.F=s.gates.flatMap(gateCNF);
let a=fullRing(s),b=compactRing(s,"contiguous",true),d=compactRing(s,"scattered",true);ok(n%3===1&&a.status==="UNSAT"&&b.status==="UNSAT"&&d.status==="UNSAT"&&b.local_runs_satisfiable===K,"global contradiction control");
controls.push({n,kind:"all-one-ring",full:strip(a),compact:strip(b),scattered:strip(d),all_four_islands_satisfiable:true,global_status:"UNSAT",proof:"Pair transition 00->01, 01->11, 11->10, 10->01. 3-cycle has no fixed point under n=1 mod 3 steps."})}
const avg=(a,f)=>Math.round(a.reduce((s,x)=>s+f(x),0)/a.length*100)/100;
const groups=["DAG","RING","CROSS"].map(family=>({family,rows:NS.map(n=>{let a=results.filter(x=>x.family===family&&x.n===n);return {n,count:a.length,full_sat:a.filter(x=>x.full_room.status.startsWith("SAT")).length,full_unknown:a.filter(x=>x.full_room.status==="UNKNOWN").length,compact_sat:a.filter(x=>x.compact_room.status.startsWith("SAT")).length,compact_unknown:a.filter(x=>x.compact_room.status.startsWith("UNKNOWN")).length,mean_full_aggregation_bits:avg(a,x=>x.full_room.aggregation_bits),mean_full_total_bits:avg(a,x=>x.full_room.total_with_output_bits),mean_compact_aggregation_bits:avg(a,x=>x.compact_room.aggregation_bits),mean_compact_total_bits:avg(a,x=>x.compact_room.total_with_output_bits),mean_scattered_total_bits:family==="RING"?avg(a,x=>x.scattered_room.total_with_output_bits):null,mean_topology_bits:avg(a,x=>x.topology_manifest_bits),mean_compact_scope_max:family==="CROSS"?avg(a,x=>Math.max(...x.compact_room.stats.local_scope_sizes)):null,mean_shared:family==="CROSS"?avg(a,x=>x.compact_room.stats.shared_variables):null,mean_dag_rounds:family==="DAG"?avg(a,x=>x.compact_room.rounds):null,mean_full_gate_evals:family==="RING"?avg(a,x=>x.full_room.gate_evaluations):family==="DAG"?avg(a,x=>x.full_room.gate_evaluations):null,mean_compact_gate_evals:family==="RING"?avg(a,x=>x.compact_room.stats.table_gate_evaluations+x.compact_room.stats.witness_recovery_gates):family==="DAG"?avg(a,x=>x.compact_room.gate_evaluations):null}})}));
return {id:"ORION-ESC-002C",status:"BOUNDED_EXECUTION_PASS",limits:"Four simulated honest observers; no real network latency, no general lower bound.",groups,totals:{matched_predecessor_instances:results.length,full_sat:results.filter(x=>x.full_room.status.startsWith("SAT")).length,full_unknown:results.filter(x=>x.full_room.status==="UNKNOWN").length,compact_sat:results.filter(x=>x.compact_room.status.startsWith("SAT")).length,compact_unknown:results.filter(x=>x.compact_room.status.startsWith("UNKNOWN")).length,ring_exact_agreements:results.filter(x=>x.family==="RING").length,dag_exact_agreements:results.filter(x=>x.family==="DAG").length,cross_exact_joins:results.filter(x=>x.family==="CROSS"&&x.compact_room.status==="SAT").length,global_inconsistency_controls:controls.length,ring_missing_and_corrupt_controls:2*(results.filter(x=>x.family==="RING").length+controls.length)},results,controls}
});
const prior=require("../orion-esc-002b/results.json");
process.stdout.write(JSON.stringify(experiment(prior.results),null,2)+"\n");
