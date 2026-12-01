"use strict";
const experiment=(function experiment(){
"use strict";
const ns=[8,16,32,64,128,256],seeds=[17,23,41],prec=[8,16,32,64,128];
function ok(b,m){if(!b)throw Error(m)}
function rng(seed){let s=seed>>>0;return()=>{s=(Math.imul(1664525,s)+1013904223)>>>0;return s}}
function shuffle(a,r){for(let i=a.length-1;i>0;i--){const j=r()%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function bits(r,n){let x=0n;for(let i=0;i<n;i+=32)x=(x<<32n)|BigInt(r());return x&((1n<<BigInt(n))-1n)}
const bl=x=>(x<0n?-x:x).toString(2).length;
function sqrt(x,s){ok(x>=0n,"negative root");s.root_calls++;if(x<2n)return x;let y=1n<<BigInt(Math.ceil(bl(x)/2));while(true){s.root_iterations++;const z=(y+x/y)>>1n;if(z>=y)return y;y=z}}
function div(x,y,s){ok(y!==0n&&x%y===0n,"not exact division");s.exact_divisions++;return x/y}
function hopf(z){const [a,b,c,d,D]=z;return [a*a+b*b-c*c-d*d,2n*(a*c+b*d),2n*(b*c-a*d),D*D]}
function equal(a,b){return a.length===b.length&&a.every((v,i)=>v===b[i])}
function sphere(z){return z.slice(0,4).reduce((v,x)=>v+x*x,0n)===z[4]*z[4]&&z[4]>0n}
function sign(z,x){return z.map((v,i)=>i<4&&x?-v:v)}
function geomStats(){return {root_calls:0,root_iterations:0,exact_divisions:0,max_geometry_field_bits:0,geometry_payload_bits:0,north:0,south:0,north_only_domain_failures:0}}
function lift(o,s){const [A,B,C,Q]=o;ok(Q>0n&&A*A+B*B+C*C===Q*Q,"not a unit base point");let D=sqrt(Q,s);ok(D*D===Q,"out of exact rational generator family");let north=A>=0n;let R2=div(Q+(north?A:-A),2n,s);let R=sqrt(R2,s);ok(R>0n&&R*R===R2,"out of exact rational generator family");let z=north?[R,0n,div(B,2n*R,s),div(-C,2n*R,s),D]:[div(B,2n*R,s),div(C,2n*R,s),R,0n,D];ok(sphere(z)&&equal(hopf(z),o),"lift verification");return z}
function geometry(n,r){let o=[],canonical=[],s=geomStats();for(let i=0;i<n;i++){let p=prec[i%prec.length],q=1n<<BigInt(p);let u=i%8<2?0n:bits(r,p-2),v=i%8<2?0n:bits(r,p-2);const D=q*q+u*u+v*v,R=q*q-u*u-v*v,X=2n*q*u,Y=2n*q*v;const north=i%2===0;let z=north?[R,0n,X,Y,D]:[X,Y,R,0n,D];ok(sphere(z),"generator not unit");let h=hopf(z);let a=lift(h,s);ok(equal(a,z),"canonical lift differs");ok(equal(hopf(sign(a,1)),h),"antipodal projection differs");let W=bl(h[3]);s.geometry_payload_bits+=16+4*W+3;s.max_geometry_field_bits=Math.max(s.max_geometry_field_bits,W);s[h[0]>=0n?"north":"south"]++;if(h[0]===-h[3])s.north_only_domain_failures++;o.push(h);canonical.push(a)}return {o,canonical,s}}
function makeSystem(n,r,x){
const perm=shuffle(Array.from({length:n},(_,i)=>i),r);
const base=[];
for(let i=0;i<n;i++){
let row=Array(n+1).fill(0);row[perm[i]]=1;let prev=shuffle(Array.from({length:i},(_,j)=>j),r);let k=i?Math.min(i,1+r()%3):0;for(let j=0;j<k;j++)row[perm[prev[j]]]=1;
row[n]=row.slice(0,n).reduce((p,c,j)=>p^(c&x[j]),0);base.push(row)}
let core=base.map(v=>v.slice());
for(let i=0;i<Math.ceil(n/4);i++){let a=base[r()%n],b=base[r()%n];core.push(a.map((v,j)=>v^b[j]))}
shuffle(core,r);for(let i=0;i<Math.ceil(n/8);i++)core.push(base[r()%n].slice());
return {base,rows:core}
}
function stats(){return {rows_read:0,row_xors:0,row_bit_xors:0,pivot_probes:0,back_coefficient_probes:0,back_xors:0,stream_check_probes:0,stream_check_xors:0,validation_probes:0,validation_xors:0,first_full_rank_row:null}}
function rx(a,b,s){s.row_xors++;s.row_bit_xors+=a.length;for(let j=0;j<a.length;j++)a[j]^=b[j]}
function checkRow(row,x,s=null,kind="validation"){let sum=0;for(let j=0;j<x.length;j++){if(s)s[kind+"_probes"]++;if(row[j]){sum^=x[j];if(s)s[kind+"_xors"]++}}return sum===row[x.length]}
function solveBasis(basis,n,s,freeOne=false){
let x=Array(n).fill(0);
if(freeOne){const free=basis.findIndex(a=>!a);ok(free>=0,"missing free variable");x[free]=1}
for(let i=n-1;i>=0;i--){let row=basis[i];if(!row)continue;let val=row[n];for(let j=i+1;j<n;j++){s.back_coefficient_probes++;if(row[j]){val^=x[j];s.back_xors++}}x[i]=val}
return x}
function validate(rows,x,s){return rows.every(r=>checkRow(r,x,s))}
function batch(rows,n){let s=stats(),m=rows.map(r=>r.slice());s.rows_read=m.length;let rank=0,basis=Array(n).fill(null);
for(let j=0;j<n;j++){let p=rank;while(p<m.length){s.pivot_probes++;if(m[p][j])break;p++}if(p===m.length)continue;[m[p],m[rank]]=[m[rank],m[p]];basis[j]=m[rank];for(let i=rank+1;i<m.length;i++){s.pivot_probes++;if(m[i][j])rx(m[i],m[rank],s)}rank++}
let inconsistent=false;for(let i=rank;i<m.length;i++){ok(m[i].slice(0,n).every(x=>x===0),"nonzero residual row");if(m[i][n])inconsistent=true}
if(inconsistent)return {status:"UNSAT",rank,s};
let x=solveBasis(basis,n,s),alt=rank<n?solveBasis(basis,n,s,true):null;ok(validate(rows,x,s),"batch witness invalid");if(alt)ok(validate(rows,alt,s)&&!equal(x,alt),"batch alternate invalid");return {status:rank===n?"UNIQUE":"MULTIPLE",rank,x,alt,s}
}
function adaptive(rows,n){let s=stats(),basis=Array(n).fill(null),rank=0,x=null,inconsistent=false;
for(let k=0;k<rows.length;k++){s.rows_read++;const input=rows[k];if(x!==null){if(!checkRow(input,x,s,"stream_check"))inconsistent=true;continue}
let a=input.slice(),inserted=false;for(let j=0;j<n;j++){s.pivot_probes++;if(!a[j])continue;if(basis[j])rx(a,basis[j],s);else{basis[j]=a;rank++;inserted=true;break}}
if(!inserted){ok(a.slice(0,n).every(v=>v===0),"nonzero adaptive residual");if(a[n])inconsistent=true}
if(rank===n){s.first_full_rank_row=k+1;x=solveBasis(basis,n,s)}
}
if(inconsistent)return {status:"UNSAT",rank,s};
if(x===null)x=solveBasis(basis,n,s);
let alt=rank<n?solveBasis(basis,n,s,true):null;ok(validate(rows,x,s),"adaptive witness invalid");if(alt)ok(validate(rows,alt,s)&&!equal(x,alt),"adaptive alternate invalid");return {status:rank===n?"UNIQUE":"MULTIPLE",rank,x,alt,s}
}
let results=[],collisions=[],controls=[];
for(const n of ns)for(const seed of seeds){
let r=rng(seed+n*65537),g=geometry(n,r);let x=Array.from({length:n},()=> (r()>>>24)&1);let sys=makeSystem(n,r,x);
const B=batch(sys.rows,n),D=adaptive(sys.rows,n);
ok(B.status==="UNIQUE"&&D.status==="UNIQUE"&&B.rank===n&&D.rank===n,"full rank failed");ok(equal(B.x,x)&&equal(D.x,x),"phase recovery failed");
for(let j=0;j<n;j++){const orig=sign(g.canonical[j],x[j]);for(const v of [B.x,D.x]){let rec=sign(g.canonical[j],v[j]);ok(equal(rec,orig)&&equal(hopf(rec),g.o[j]),"signed lift failed")}}
ok(B.s.rows_read===sys.rows.length&&D.s.rows_read===sys.rows.length,"unread constraints");ok(D.s.first_full_rank_row<sys.rows.length,"missing trailing rows");
if(n===8){let guesses=0,projectionChecks=0;for(let mask=0;mask<1<<n;mask++){if(mask===0)guesses++;for(let j=0;j<n;j++){ok(equal(hopf(sign(g.canonical[j],(mask>>>j)&1)),g.o[j]),"finite collision mismatch");projectionChecks++}}ok(guesses===1,"guess count");collisions.push({n,seed,phase_patterns:1<<n,matching_fixed_guess:guesses,projection_checks:projectionChecks})}
const short=sys.base.slice(0,-1);const b0=batch(short,n),d0=adaptive(short,n);ok(b0.status==="MULTIPLE"&&d0.status==="MULTIPLE"&&b0.rank===n-1&&d0.rank===n-1,"rank deficient control");
const bad=sys.rows.map(v=>v.slice()),flipped=sys.rows[0].slice();flipped[n]^=1;ok(equal(flipped.slice(0,n),bad[0].slice(0,n))&&flipped[n]!==bad[0][n],"contradiction fixture");bad.push(flipped);
const b1=batch(bad,n),d1=adaptive(bad,n);ok(b1.status==="UNSAT"&&d1.status==="UNSAT"&&d1.s.first_full_rank_row<bad.length&&d1.s.rows_read===bad.length,"late contradiction accepted");
controls.push({n,seed,rank_deficient:"PASS",rank:n-1,distinct_witnesses_each:2,late_contradiction:"PASS",rank_full_at:d1.s.first_full_rank_row,last_row:bad.length});
results.push({n,seed,rows:sys.rows.length,ego_binary_fiber_cardinality:(1n<<BigInt(n)).toString(),ego_uniform_recovery_upper_bound:"2^-"+n,canonical_lifts_verified:n,geometry:g.s,constraint_payload_bits:sys.rows.length*(n+1),source:{status:B.status,...B.s},adaptive:{status:D.status,...D.s},both_planted_witnesses_verified:true})
}
for(const [tag,o] of [["malformed",[2n,0n,0n,1n]],["rational_lift_out_of_scope",[0n,1n,0n,1n]]]){let rejected=false;try{lift(o,geomStats())}catch(e){rejected=true}ok(rejected,tag+" not rejected");controls.push({control:tag,status:"PASS_REJECTED_NOT_UNSAT"})}
const sum=(f)=>results.reduce((a,v)=>a+f(v),0);
const summary=ns.map(n=>{const rs=results.filter(v=>v.n===n);const mean=f=>Math.round(rs.reduce((a,v)=>a+f(v),0)/rs.length*100)/100;return {n,sites_total:rs.length*n,cases:rs.length,rows:rs[0].rows,fiber_cardinality:(1n<<BigInt(n)).toString(),geometry_payload_bits_mean:mean(x=>x.geometry.geometry_payload_bits),constraint_payload_bits:rs[0].constraint_payload_bits,source_row_bit_xors_mean:mean(x=>x.source.row_bit_xors),adaptive_row_bit_xors_mean:mean(x=>x.adaptive.row_bit_xors),adaptive_rank_full_row_mean:mean(x=>x.adaptive.first_full_rank_row),adaptive_rows_read:rs[0].rows}});
return {id:"ORION-ESC-002A",status:"BOUNDED_EXECUTION_PASS",class:"synthetic exact arithmetic; no universal lower bound",sizes:ns,seeds,precision_bits:prec,summary,totals:{full_rank_instances:results.length,canonical_lifts:sum(v=>v.canonical_lifts_verified),south_chart:sum(v=>v.geometry.south),north_chart:sum(v=>v.geometry.north),north_only_domain_failures:sum(v=>v.geometry.north_only_domain_failures),max_geometry_field_bits:Math.max(...results.map(v=>v.geometry.max_geometry_field_bits)),exhaustive_phase_patterns:collisions.reduce((a,v)=>a+v.phase_patterns,0),finite_projection_checks:collisions.reduce((a,v)=>a+v.projection_checks,0),source_unique_recoveries:results.length,adaptive_unique_recoveries:results.length,rank_deficient_controls:results.length,late_contradiction_controls:results.length,other_rejections:2},results,collisions,controls,conclusion:"A valid lift is directly computable on this family. The original binary phase is unidentifiable from Hopf observations alone; explicit parity constraints make unique reconstruction polynomial. Full rank does not waive remaining consistency checks.",p_vs_np:"UNRESOLVED"}
});
process.stdout.write(JSON.stringify(experiment(),null,2)+"\n");
