# EFMW-COORD-001 — Recursive dynamics coordination
2026-11-29. Source-level coordination; no new Lean kernel replay.

## Source registry
| Repository/path | inspected blob | role |
|---|---|---|
| Oroboros/formal/Oroboros.lean | ee4d3423b6042a20a712b919754501a5324f0e9d | normalized periodic recurrence |
| Oroboros/RequestProject/Oroboros.lean | e87e26b541364b8336ca1df203acf2d61d0a8861 | overlapping extended formalization; equivalence pending |
| Emergentology/Emergentology/Core.lean | 97da000217c6213e380a264c091d24e10c1b180f | fixed-point persistence |
| papers/formal/efmw-local-repair/Core.lean | 50a802ac4a65208f5ee13d444d159cc4314000df | contraction and local repair |
| papers/research/rotation-convergence-001/RotationBridge.lean | 60e76fb61cd1170b7121a2638fdf589c60c2e715 | planar quarter turn |
| Alchemy-of-Emergence/formal/AlchemyHarmonics.lean | 736fd6513686a4ff8e8508f2b4fb6d957a2534ea | algebraic jets, not analytic PDE |
| papers/research/efmw-c1-rel-001/sources/constants/Core.lean | d19305daf4e570a09355e630f1c2502fedac483a | supplied constants and generative specification |

## Bridges
T01 planar J corresponds to multiplication by i under (x,y)↦x+iy.
T02 J²=−I; normalized Oroboros step equals −I. J⁴=I.
T03 a nonconstant periodic sequence cannot converge in a metric space: each residue-class subsequence has its own constant limit.
T04 affine contraction around c can have vanishing successive residual while distance from stipulated reference s remains nonzero.
T05 local repair alone does not imply global convergence; existing swap and identity counterexamples should be reused.
T06 c'=(1−η)c+ηs gives c'−s=(1−η)(c−s); requires independently warranted s.
T07 identical observation maps imply identical deterministic decisions, and identical decision distributions for randomized rules using independent shared-law randomness.
All bridges are elementary candidate statements, not new kernel-certified results. See Core.lean for a standalone draft covering algebraic portions; it does not import original repositories.

## Canonical ownership
Keep each source project authoritative for its own declarations. Do not count overlapping Oroboros proofs twice until semantic equivalence and provenance are mapped. Shared bridge layer owns only new cross-model statements. Do not infer physical rotation, metaphysical Source truth, or emergence of constants from algebraic identities.

## Remaining network coverage
Prior authenticated enumeration returned 100 repositories; other known repositories exist. Search index is partial. Need paginated complete inventory, recursive trees, pinned commits, every Lean source, toolchain/manifest, imports, declaration and axiom extraction, clean builds, negative controls and semantic duplicate review. Current full network certification UNRESOLVED. No source proofs rewritten.
