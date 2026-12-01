"use strict";
const experiment=(function experiment(){
"use strict";
const N=[16,64,256],SEEDS=[17,23,41],CAP=3000000;
function ok(b,m){if(!b)throw Error(m)}
function rng(s){let x=(s>>>0)||1;return()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return x>>>0}}
function ri(r,n){const max=4294967296-(4294967296%n);let x;do{x=r()}while(x>=max);return x%n}
function shuffle(a,r){for(let i=a.length-1;i>0;i--){const j=ri(r,i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function eq(a,b){return a.length===b.length&&a.every((v,i)=>v===b[i])}
function gate(g,x){return x[g[0]]===(g[3]^(x[g[1]]&x[g[2]]))}
function litValue(l,x){return (l>0?x[l-1]:1-x[-l-1])===1}
function verify(F,x){return x!==null&&x.every(v=>v===0||v===1)&&F.every(c=>c.some(l=>litValue(l,x)))}
function gateCNF(g){const [v,a,b,c]=g;let f=[];for(let i=0;i<8;i++){let x=i&1,y=(i>>1)&1,z=(i>>2)&1;if(x!==(c^(y&z)))f.push([x?-(v+1):v+1,y?-(a+1):a+1,z?-(b+1):b+1]);}return f}
let truthChecks=0;
for(let c=0;c<2;c++){let g=[0,1,2,c],f=gateCNF(g);ok(f.length===4,"gate encoding width");for(let i=0;i<8;i++){let x=[i&1,(i>>1)&1,(i>>2)&1];ok(gate(g,x)===verify(f,x),"gate encoding mismatch");truthChecks++}}
ok((0&0)^(0&1)^(1&0)^(1&1),"AND not affine");
function generator(n,seed,family){
const r=rng((seed^Math.imul(n,0x9e3779b9)^({DAG:0x1234,RING:0x9876,CROSS:0xabcd}[family]))>>>0);
const hidden=Array.from({length:n},()=>ri(r,2));let order=shuffle(Array.from({length:n},(_,i)=>i),r),anchors=[],gates=[],F=[];
if(family==="DAG"){
anchors=order.slice(0,4).map(v=>[v,hidden[v]]);
for(let i=4;i<n;i++){let j=ri(r,i),k=ri(r,i-1);if(k>=j)k++;let v=order[i],a=order[j],b=order[k];gates.push([v,a,b,hidden[v]^(hidden[a]&hidden[b])])}
F=anchors.map(([v,x])=>[x?v+1:-(v+1)]).concat(gates.flatMap(gateCNF));shuffle(gates,r);
}else if(family==="RING"){
for(let i=0;i<n;i++){let v=order[i],a=order[(i+n-1)%n],b=order[(i+n-2)%n];gates.push([v,a,b,hidden[v]^(hidden[a]&hidden[b])])}
F=gates.flatMap(gateCNF);shuffle(gates,r);
}else{
for(let i=0;i<17*n/4;i++){let gs=shuffle([0,1,2,3],r).slice(0,3),vars=gs.map(g=>g*n/4+ri(r,n/4)),pat=1+ri(r,7);F.push(vars.map((v,j)=>hidden[v]===((pat>>j)&1)?v+1:-(v+1)))}
}
for(const c of F)shuffle(c,r);shuffle(F,r);
ok(verify(F,hidden),"generator planted model fails");
ok(F.every(c=>new Set(c.map(Math.abs)).size===c.length&&c.length<=3),"CNF width/distinctness");
if(family==="CROSS")ok(F.every(c=>c.length===3&&new Set(c.map(l=>Math.floor((Math.abs(l)-1)/(n/4)))).size===3),"cross groups");
return {n,seed,family,hidden,order,anchors,gates,F}}
function checkedProof(F,n,proof){
const s={nodes:0,forced_units:0,branch_nodes:0,conflict_leaves:0,literal_probes:0};
function evalClause(c,a){let sat=false,u=[];for(const l of c){s.literal_probes++;let x=a[Math.abs(l)-1];if(x<0)u.push(l);else if(x===Number(l>0))sat=true}return {sat,u}}
function rec(p,base){s.nodes++;ok(p&&Array.isArray(p.units),"invalid proof node");let a=base.slice();for(const [l,i] of p.units){ok(Number.isInteger(i)&&i>=0&&i<F.length,"invalid unit reason");let r=evalClause(F[i],a);ok(!r.sat&&r.u.length===1&&r.u[0]===l&&a[Math.abs(l)-1]===-1,"unit reason false");a[Math.abs(l)-1]=Number(l>0);s.forced_units++}
if("conflict" in p){ok(Number.isInteger(p.conflict)&&p.conflict>=0&&p.conflict<F.length,"invalid conflict index");let r=evalClause(F[p.conflict],a);ok(!r.sat&&r.u.length===0,"invalid conflict leaf");s.conflict_leaves++;return}
ok(Number.isInteger(p.v)&&p.v>=0&&p.v<n&&a[p.v]===-1&&p.zero&&p.one,"invalid exhaustive split");s.branch_nodes++;let b=a.slice();b[p.v]=0;rec(p.zero,b);b=a.slice();b[p.v]=1;rec(p.one,b)}
rec(proof,Array(n).fill(-1));ok(s.conflict_leaves===s.branch_nodes+1,"proof tree incomplete");return s}
function dpll(F,n){
const s={literal_probes:0,calls:0,branch_nodes:0,decisions:0,unit_assignments:0,conflicts:0,max_depth:0};const STOP={};
function probe(){if(s.literal_probes>=CAP)throw STOP;s.literal_probes++}
function rec(a,depth){s.calls++;s.max_depth=Math.max(s.max_depth,depth);let units=[];
while(true){let forced=false,all=true;for(let i=0;i<F.length;i++){let sat=false,count=0,last=0;for(const l of F[i]){probe();let v=a[Math.abs(l)-1];if(v<0){count++;last=l}else if(v===Number(l>0)){sat=true;break}}
if(sat)continue;all=false;if(count===0){s.conflicts++;return {status:"UNSAT",proof:{units,conflict:i}}}
if(count===1){a[Math.abs(last)-1]=Number(last>0);s.unit_assignments++;units.push([last,i]);forced=true}}
if(all)return {status:"SAT",model:a.map(v=>v<0?0:v)};if(!forced)break}
let pos=Array(n).fill(0),neg=Array(n).fill(0);
for(const c of F){let sat=false,u=[];for(const l of c){probe();let v=a[Math.abs(l)-1];if(v<0)u.push(l);else if(v===Number(l>0)){sat=true;break}}if(!sat)for(const l of u)(l>0?pos:neg)[Math.abs(l)-1]++}
let v=-1,best=-1;for(let i=0;i<n;i++)if(a[i]===-1&&pos[i]+neg[i]>best){v=i;best=pos[i]+neg[i]}
ok(v>=0,"no branch variable");s.branch_nodes++;const pref=Number(pos[v]>=neg[v]);let children={};for(const bit of [pref,1-pref]){let b=a.slice();b[v]=bit;s.decisions++;let child=rec(b,depth+1);if(child.status==="SAT")return child;children[bit]=child.proof}
return {status:"UNSAT",proof:{units,v,zero:children[0],one:children[1]}}
}
try{const r=rec(Array(n).fill(-1),0);if(r.status==="SAT"){ok(verify(F,r.model),"DPLL model invalid");return {status:"SAT",model:r.model,stats:s,checker:"SAT_WITNESS_PASS"}}
const certificate=checkedProof(F,n,r.proof);return {status:"UNSAT",stats:s,checker:"UNSAT_TREE_PASS",certificate,proof:r.proof}
}catch(e){if(e!==STOP)throw e;return {status:"UNKNOWN",stats:s,checker:"BUDGET_EXHAUSTED"}}
}
function structured(sys){
const {n,family,order,anchors,gates,F}=sys;let s={gate_descriptor_reads:0,dependency_edges_processed:0,gate_evaluations:0,seed_candidates:0,validation_gate_evaluations:0,validation_clause_checks:0},models=[];
function validate(x){let good=true;for(const g of gates){s.validation_gate_evaluations++;if(!gate(g,x))good=false}for(const [v,b] of anchors)if(x[v]!==b)good=false;for(const c of F){s.validation_clause_checks++;if(!c.some(l=>litValue(l,x)))good=false}return good}
if(family==="DAG"){
let x=Array(n).fill(-1),children=Array.from({length:n},()=>[]),remaining=Array(n).fill(0),byV=Array(n).fill(null),queue=[];
for(const [v,b] of anchors){ok(x[v]===-1,"duplicate anchor");x[v]=b;queue.push(v)}
for(const g of gates){s.gate_descriptor_reads++;let [v,a,b]=g;ok(x[v]===-1&&!byV[v]&&a!==b&&v!==a&&v!==b,"malformed DAG");byV[v]=g;remaining[v]=2;children[a].push(v);children[b].push(v)}
for(let t=0;t<queue.length;t++){let u=queue[t];for(const v of children[u]){s.dependency_edges_processed++;if(--remaining[v]===0){let g=byV[v];x[v]=g[3]^(x[g[1]]&x[g[2]]);s.gate_evaluations++;queue.push(v)}}}
ok(queue.length===n&&x.every(v=>v>=0),"not acyclic or unanchored");ok(validate(x),"structured DAG invalid");models=[x]
}else if(family==="RING"){
let map=Array(n).fill(null);for(const g of gates){s.gate_descriptor_reads++;ok(!map[g[0]],"duplicate cycle gate");map[g[0]]=g}
for(let i=0;i<n;i++){let g=map[order[i]];ok(g&&g[1]===order[(i+n-1)%n]&&g[2]===order[(i+n-2)%n],"ring order mismatch")}
for(let bits=0;bits<4;bits++){s.seed_candidates++;let x=Array(n).fill(-1);x[order[0]]=bits&1;x[order[1]]=(bits>>1)&1;for(let i=2;i<n;i++){let g=map[order[i]];x[g[0]]=g[3]^(x[g[1]]&x[g[2]]);s.gate_evaluations++}if(validate(x))models.push(x)}
}else return null;
return {model_count:models.length,contains_original:models.some(x=>eq(x,sys.hidden)),models,stats:s}
}
const result=[],controls=[],proofs=[];
function strip(q,id){let {proof,...rest}=q;if(proof){proofs.push({id,proof});}return rest}
for(const n of N)for(const seed of SEEDS)for(const family of ["DAG","RING","CROSS"]){
const sys=generator(n,seed,family),id=`${family}-${n}-${seed}`;
const direct=structured(sys);if(direct)ok(direct.contains_original&&direct.model_count>=1&&(family!=="DAG"||direct.model_count===1),"structured classification");
const q=dpll(sys.F,n);
ok(q.status!=="UNSAT","false UNSAT on planted formula");
const block=sys.hidden.map((v,i)=>v?-(i+1):i+1);
const alt=dpll(sys.F.concat([block]),n);
if(alt.status==="SAT")ok(!eq(alt.model,sys.hidden)&&verify(sys.F,alt.model),"alternative not distinct");
if(direct){ok(q.status==="SAT"||q.status==="UNKNOWN","generic/structured SAT mismatch");if(alt.status!=="UNKNOWN")ok((alt.status==="SAT")===(direct.model_count>1),"generic/structured uniqueness mismatch")}
let originalStatus=alt.status==="SAT"?"NONUNIQUE":alt.status==="UNSAT"?"UNIQUE_CERTIFIED":direct?(direct.model_count===1?"UNIQUE_STRUCTURED":"NONUNIQUE_STRUCTURED"):"UNRESOLVED";
result.push({id,n,seed,family,labels:{radix:4,digits:Math.round(Math.log(n)/Math.log(4))},clauses:sys.F.length,literal_occurrences:sys.F.reduce((t,c)=>t+c.length,0),input:{cnf_literal_index_bits:Math.ceil(Math.log2(n+1)),unit_anchors:sys.anchors.length,gate_descriptors:sys.gates.length,ring_order_entries:family==="RING"?n:0},hidden:sys.hidden.join(""),structured:direct?{...direct,models:direct.models.map(x=>x.join(""))}:null,first:{...strip(q,id+"-first"),model:q.model?.join(""),matches_original:q.status==="SAT"?eq(q.model,sys.hidden):null},alternative:{...strip(alt,id+"-blocked"),model:alt.model?.join("")},original_status:originalStatus});
if(n===64){
let extra,vars;
if(family==="CROSS"){vars=[0,n/4,n/2];extra=[];for(let m=0;m<8;m++)extra.push(vars.map((v,j)=>(m>>j)&1?-(v+1):v+1))}
else{let g=sys.gates[0];vars=g.slice(0,3);extra=gateCNF([g[0],g[1],g[2],1-g[3]])}
let F=sys.F.concat(extra);let sub=F.filter(c=>c.length===3&&c.every(l=>vars.includes(Math.abs(l)-1)));
let excluded=0;for(let m=0;m<8;m++){let x=Array(n).fill(0);for(let j=0;j<3;j++)x[vars[j]]=(m>>j)&1;ok(!verify(sub,x),"local contradiction control false");excluded++}
let z=dpll(F,n);ok(z.status!=="SAT","contradiction accepted");
controls.push({id:id+"-contradiction",n,seed,family,local_cube_exclusion_checks:excluded,analytic_status:"UNSAT_LOCAL_CERTIFICATE",generic:strip(z,id+"-contradiction")});
}
}
const groups=["DAG","RING","CROSS"].map(family=>({family,rows:N.map(n=>{const r=result.filter(x=>x.family===family&&x.n===n);const count=(a,k)=>r.filter(x=>x[a].status===k).length;const avg=f=>Math.round(r.reduce((s,x)=>s+f(x),0)/r.length*100)/100;return {n,instances:r.length,clauses:r[0].clauses,first_sat:count("first","SAT"),first_unknown:count("first","UNKNOWN"),alternative_sat:count("alternative","SAT"),alternative_unsat:count("alternative","UNSAT"),alternative_unknown:count("alternative","UNKNOWN"),unique_original:r.filter(x=>x.original_status.startsWith("UNIQUE")).length,nonunique_original:r.filter(x=>x.original_status.startsWith("NONUNIQUE")).length,structured_model_counts:r.map(x=>x.structured?.model_count??null),mean_first_probes:avg(x=>x.first.stats.literal_probes),mean_first_decisions:avg(x=>x.first.stats.decisions),mean_alt_probes:avg(x=>x.alternative.stats.literal_probes)}})}));
const totals={instances:result.length,first_sat:result.filter(x=>x.first.status==="SAT").length,first_unknown:result.filter(x=>x.first.status==="UNKNOWN").length,alternative_sat:result.filter(x=>x.alternative.status==="SAT").length,alternative_unsat:result.filter(x=>x.alternative.status==="UNSAT").length,alternative_unknown:result.filter(x=>x.alternative.status==="UNKNOWN").length,structured_instances:result.filter(x=>x.structured).length,unsat_tree_certificates:proofs.length,contradiction_controls:controls.length,contradiction_generic_unsat:controls.filter(x=>x.generic.status==="UNSAT").length,contradiction_generic_unknown:controls.filter(x=>x.generic.status==="UNKNOWN").length,truth_table_checks:truthChecks};
return {id:"ORION-ESC-002B",status:"BOUNDED_EXECUTION_PASS",limits:"Exact planted synthetic Boolean systems; no general computational lower bound. UNKNOWN is budget exhaustion.",budget_literal_probes_per_query:CAP,groups,totals,results:result,controls,proofs}
});
process.stdout.write(JSON.stringify(experiment(),null,2)+"\n");
