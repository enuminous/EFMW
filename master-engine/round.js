"use strict";
const runRound = (function runRound(){
"use strict";
const n=16,radius=15;
function formula(n){if(!Number.isInteger(n)||n<4||n>20)throw Error("n in [4,20]");const f=[];for(let i=0;i<n;i++){const a=i+1,b=(i+1)%n+1,z=(i+2)%n+1;f.push([-a,b,z],[-a,b,-z],[a,-b,z],[a,-b,-z]);}f.push([1,2,3]);return f;}
const f=formula(n);
function bad(f,x){let u=0;for(const c of f){let sat=false;for(const l of c){const bit=(x>>>(Math.abs(l)-1))&1;if(l>0?bit:!bit){sat=true;break;}}if(!sat)u++;}return u;}
function independentCheck(f,values){return f.every(c=>c.some(l=>values[Math.abs(l)-1]===(l>0)));}
function popcnt(x){let v=0;while(x){x&=x-1;v++;}return v;}
function identity(mask){let cut=0;for(let i=0;i<n;i++)cut+=((mask>>>i)&1)!==((mask>>>((i+1)%n))&1)?1:0;return cut+Number((mask&7)===0);}
const all=(1<<n)-1, start=bad(f,0);
let min=Infinity,minimumMask=null,neighbors=0,nonworsening=0,unique=0,satMask=null,identities=0;
const spectrum={};
if(f.length!==4*n+1||!f.every(c=>c.length===3&&new Set(c.map(Math.abs)).size===3))throw Error("Not exact 3-CNF");
for(let m=0;m<=all;m++){const u=bad(f,m);if(u!==identity(m))throw Error("Cut identity mismatch");identities++;if(u===0){unique++;satMask=m;}if(m!==0&&popcnt(m)<=radius){neighbors++;if(u<=start)nonworsening++;if(u<min){min=u;minimumMask=m;}spectrum[u]=(spectrum[u]??0)+1;}}
function dpll(clauses,n){
const stats={recursive_calls:0,branch_nodes:0,unit_assignments:0,conflicts:0};
function go(a){stats.recursive_calls++;let changed=true;
while(changed){changed=false;for(const clause of clauses){let satisfied=false,unassigned=0,last=0;for(const l of clause){const v=a[Math.abs(l)-1];if(v===-1){unassigned++;last=l;}else if(v===Number(l>0)){satisfied=true;break;}}if(satisfied)continue;if(unassigned===0){stats.conflicts++;return null;}if(unassigned===1){const idx=Math.abs(last)-1;a[idx]=Number(last>0);stats.unit_assignments++;changed=true;}}}
const idx=a.indexOf(-1);if(idx<0)return a.map(Boolean);stats.branch_nodes++;for(const bit of [0,1]){const b=a.slice();b[idx]=bit;const ans=go(b);if(ans!==null)return ans;}return null;}
const model=go(Array(n).fill(-1));return {model,stats};}
const exact=dpll(f,n);const checked=exact.model!==null&&independentCheck(f,exact.model);
if(unique!==1||satMask!==all||start!==1||neighbors!==all-1||nonworsening!==0||!checked||min!==2)throw Error("Gate failed");
return {id:"MASTER-PNP-001",n,clauses:f.length,literals:3*f.length,radius,initial_cost:start,neighbors_tested:neighbors,nonworsening_neighbors:nonworsening,minimum_neighbor_cost:min,minimum_neighbor_mask:minimumMask,neighbor_cost_histogram:spectrum,assignments_checked:identities,unique_sat_models:unique,verified_witness:exact.model.map(Number).join(""),exact_solver_stats:exact.stats,exact_solver_witness_valid:checked,winner:"Exact SAT search (DPLL)",loser:"Non-increasing bounded-Hamming descent from all zeros",verdict:"RESTRICTED_OBSTRUCTION",p_vs_np:"UNRESOLVED",dimacs:"p cnf "+n+" "+f.length+"\n"+f.map(c=>c.join(" ")+" 0").join("\n")+"\n"};
});
const fs=require("node:fs");
const result=runRound();
if(process.argv[2]==="--dimacs"){process.stdout.write(result.dimacs);}else {process.stdout.write(JSON.stringify(result,null,2)+"\n");}
