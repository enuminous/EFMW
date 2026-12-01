# ORION-ESC-002A — The observer, the map and the shortcut

**Date:** December 1, 2026. **Status:** bounded exact computational execution PASS; general P versus NP unresolved. **Attribution:** A. Beth Jones's TriSphere geometry and observer framing inspire the model. Monolithic LLC, AI-assisted, constructed the independent finite sign-subgroup test. This is not the original physical or ontological model. [Frozen protocol](PROTOCOL.json) committed before execution at `8a7129f383f97baa6d5f3fbb4a4f521382f1dd24`.

Sources: [live blueprint](https://tri-sphere-text.abethjones.workers.dev/) (Equation 3, retrieved December 1), [ORION-002 formal kernel](https://github.com/enuminous/Coordination/blob/f439d696c35bbe73841fc96d381fec8206e222c0/Orion/Standing.lean), [ESC-001](../ESC-001.md). The blueprint is interpretive; the kernel's theorems have bounded mathematical meanings.

## Mathematical construction

On the normalized Hopf bundle let h(z1,z2)=(a,b) with a=|z1|^2-|z2|^2, b=2 z1 conjugate(z2). For a real and complex b with a^2+|b|^2=1, use z1=sqrt((1+a)/2), z2=conjugate(b)/(2z1) when a>=0; otherwise z2=sqrt((1-a)/2), z1=b/(2z2). The selected denominator never vanishes; its pivot has magnitude at least 1/sqrt(2). There is no continuous global section, but this piecewise selection is a valid computational lift and can be discontinuous. Under explicit rational input/precision assumptions, a numerical approximation costs polynomial in bit precision; the executed test is narrower and exact.

The generator uses rational normalized spinors, choosing q=2^p, u,v in [0,q/4), D=q^2+u^2+v^2, R=q^2-u^2-v^2, X=2qu, Y=2qv. Either z=(R,0,X,Y)/D or z=(X,Y,R,0)/D. Poles are included with u=v=0. Observe integer numerators (A,B,C,Q) with h=(A,B+iC)/Q and Q=D^2. Selected pivot R is recovered by exact square roots of Q and (Q+|A|)/2; the other component by exact division. A unit base point outside the chosen exact rational-lift domain is rejected by this implementation, **not** declared unsatisfiable.

At n sites define original signed lifts (-1)^x_i z_i. The Hopf map erases these signs; every one of 2^n sign words produces the same observations. The full continuous fiber is larger; the test counts only the binary subgroup. Given a uniform hidden word independent of the observed bases, any observer using those bases alone has probability at most 2^-n of identifying the original word (randomized guesses included). In contrast, obtaining *some* valid lift needs no recovery of the hidden word. Finding a preimage and recovering the original preimage are distinct problems.

## Three interfaces

- Ego: base points only. Two-chart canonical lift; no sign oracle, no hidden state; original reconstruction impossible in general.
- Source: complete explicit base points and dense binary augmented matrix; ordinary batch Gaussian elimination, back substitution, independently check equations.
- Adaptive: same base points plus a stream of the same matrix rows. Incremental elimination, recover candidate at first full rank, verify every remaining row, independently validate all equations. No privileged data.

Constraints are a planted, full-rank GF(2) system, built from a permuted unit lower-triangular matrix with redundant equations. This is deliberately a polynomial-time control, not NP-hard by construction. It represents explicit cross-site constraints added to the finite signs, **not** a derivation of constraints from the TriSphere blueprint.

## Execution

Exact BigInt geometry; arrays of bits for elimination; no floating-point geometric acceptance criterion. Three fixed seeds at n=8,16,32,64,128,256. Geometry parameter precision p cycles through 8,16,32,64,128 bits. 18 full-rank systems; 1512 exact canonical lifts; 18/18 source and 18/18 adaptive recoveries; all verified against equations and planted signed lifts. 189 south-pole instances defeat the domain of the single north chart; the two-chart selection succeeds throughout the generator family.

| n | Matrix rows | Indistinguishable binary states | Source row-bit XORs (mean) | Adaptive row-bit XORs (mean) | Adaptive full rank first row (mean) | Rows actually read |
|---:|---:|---:|---:|---:|---:|---:|
| 8 | 11 | 2^8 | 165 | 117 | 9.33 | 11 |
| 16 | 22 | 2^16 | 901 | 731 | 19 | 22 |
| 32 | 44 | 2^32 | 3399 | 2530 | 38 | 44 |
| 64 | 88 | 2^64 | 21818.33 | 18720 | 79.33 | 88 |
| 128 | 176 | 2^128 | 94815 | 84796 | 160 | 176 |
| 256 | 352 | 2^256 | 562144.67 | 479133.67 | 318 | 352 |

These are counts of XORs in elimination, not total runtime and not a claim of adaptive superiority. Complete input costs are recorded separately: geometry fields width W=bitlength(Q), payload 16+4W+3 bits/site (16-bit width header, unsigned Q and three signed fields); dense matrix m(n+1) bits. Common instance framing is excluded. Integer square-root iterations/exact divisions, pivot checks, back substitution, streaming checks and validation scans recorded in JSON. Operand sizes vary. In this bounded generator, geometry is polynomial in n and p, dense elimination uses O(n^2 m) bit XORs plus polynomial other operations. An arbitrary precision arithmetic operation is not counted as a unit-cost Turing step. No timing comparison.

## Negative controls

- Exhaustive n=8: 768 sign words across three distinct matched base tuples, 6144 exact per-site projection checks. A fixed all-zero sign guess matches one of 256 words for each tuple. This is exhaustive finite illustration; the 2^-n bound is analytic, not estimated from the seeds.
- 18 rank n-1 systems: two distinct checked witnesses in both arms. A valid answer need not identify the planted answer.
- 18 late flipped-duplicate systems: both arms rejected all. Full rank before the final row does not prove consistency.
- Malformed base point and valid base outside exact rational generator class: rejected, not called UNSAT.

**Bounded verdict:** the global topological obstruction and the loss of phase information survive as structural facts; the claim that those facts alone force expensive computation does not survive. In this explicit family, efficient chart changes and algebraic inference supply the shortcut. The difference between information loss and computational resource hardness is precisely the point of the result.

## What follows — and does not

No general lower bound for explicit SAT, no general efficient SAT solver, no theorem that all geometric constraint problems are easy, no validation of consciousness or physical ontology. This is an additional negative control for ESC-002, not completion of its universal transformation calculus.

The next legitimate target is a scalable, explicit constraint model whose alleged obstruction survives chart changes, global access, nonlocal rewrites and algebraic inference, with a proved bit-cost law. Embedding general Boolean clauses into the phase signs would merely encode SAT; it would not by itself establish a new bound. Do not treat non-injective observation, a fixed-dimensional Hopf invariant, or the size of the hidden state space as a proof.

## Reproduce

From EFMW root:
```sh
node research/pnp-escape/orion-esc-002a/run.js > replay.json
cmp replay.json research/pnp-escape/orion-esc-002a/results.json
```

Execution performed in a JavaScript authoring runtime; the GitHub Actions replay is separate. No independent external replication claimed.
