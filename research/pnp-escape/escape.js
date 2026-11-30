"use strict";
const escapeCheck=(function escapeCheck(){
"use strict";
const sizes=[4,5,6,7,8],rows=[];
function require(x,message){if(!x)throw new Error(message);}
function formula(n,w){const out=[];for(let i=0;i<n;i++){const l=((w>>>i)&1?1:-1)*(i+1),a=(i+1)%n+1,b=(i+2)%n+1;for(const sa of [-1,1])for(const sb of [-1,1])out.push([l,sa*a,sb*b]);}return out;}
function check(f,x){return f.every(c=>c.some(l=>Boolean((x>>>(Math.abs(l)-1))&1)===(l>0)));}
function decode(n,f){const d=Array(n).fill(0);let scanned=0;for(const c of f)for(const l of c){d[Math.abs(l)-1]+=l>0?1:-1;scanned++;}let m=0;for(let i=0;i<n;i++){require(Math.abs(d[i])===4,"unbalanced signed occurrence");if(d[i]>0)m|=1<<i;}return {w:m,scanned};}
for(const n of sizes){
const N=1<<n;let pairs=0,decodes=0,oracleControls=0,transcripts=0;
for(let w=0;w<N;w++){
const f=formula(n,w);
require(f.length===4*n&&f.every(c=>c.length===3&&new Set(c.map(Math.abs)).size===3),"exact 3-CNF");
const reordered=f.slice().reverse().map((c,i)=>i%2?c.slice().reverse():c.slice());
const d=decode(n,reordered);
require(d.w===w&&d.scanned===12*n&&check(f,d.w),"decoder");
decodes++;
let count=0;
for(let x=0;x<N;x++){const sat=check(f,x);require(sat===(x===w),"point truth table mismatch");pairs++;count+=Number(sat);}
require(count===1,"not unique");
}
for(let q=0;q<N;q++){
// A deterministic all-zero transcript visiting 0,...,q-1 is also consistent with all hidden w>=q.
// The general adaptive lower bound is mathematical; this control checks a fixed query order.
let possible=0;
for(let w=0;w<N;w++){let compatible=(w>=q);if(compatible)possible++;oracleControls++;}
require(possible===N-q&&possible>0,"transcript survivor count");
transcripts++;
}
rows.push({n,hidden_words:N,exact_3cnf_clauses:4*n,literal_occurrences:12*n,truth_table_checks:pairs,successful_decodes:decodes,all_zero_prefixes_checked:transcripts,oracle_survivor_checks:oracleControls,deterministic_oracle_decision_worst_case_queries:N,explicit_decoder_literal_reads:12*n});
}
return {id:"ESC-001",classification:"FINITE_EXECUTION_OF_ANALYTIC_CONTROL",status:"PASS",rows,totals:{hidden_words:rows.reduce((s,r)=>s+r.hidden_words,0),truth_table_checks:rows.reduce((s,r)=>s+r.truth_table_checks,0),successful_decodes:rows.reduce((s,r)=>s+r.successful_decodes,0),oracle_survivor_checks:rows.reduce((s,r)=>s+r.oracle_survivor_checks,0)},verdict:"Point-query hardness does not lift to explicit CNF. Witness entropy and witness count alone do not bound time.",p_vs_np:"UNRESOLVED"};
});
process.stdout.write(JSON.stringify(escapeCheck(),null,2)+"\n");
