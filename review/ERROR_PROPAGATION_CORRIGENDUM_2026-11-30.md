# EFMW error-propagation corrigendum — 2026-11-30

**Scope:** five documented error families raised in the November 30 research review. This is a corrective disposition, not an exhaustive mathematical re-audit, new proof, or new simulator run. Historical source bytes, frozen artifacts, source identifiers and successful bounded results are retained. Do not silently replace them or alter original result numbers.

**Current rule:** a claim inheriting a contradicted, withdrawn, or unresolved premise must not be released as established unless it has a separate valid derivation or evidence. The status propagates through the actual dependency, not merely a cross-link. An explicitly conditional statement can survive if the condition is named and the implication is valid. An unrelated theorem is not automatically invalidated.

Machine-readable companion: [error-propagation-register.json](error-propagation-register.json).

## EP-001 — Full-vector FieldSpace reconstruction

**Status:** `CONTRADICTED_APPLICATION`.

Withdraw application of the old full-vector premise; use projected input/output gluing only inside |S ∪ {s}| ≤ k. The conditional abstract theorem is retained.

**Primary correction evidence:** [1](https://github.com/enuminous/EFMW_Post156_Zoo_Audit/blob/6fbd8beddf442e7adb752ec30ae054a25857602b/docs/FIELDSPACE_CLOSURE_AUDIT.md) · [2](https://github.com/enuminous/EFMW_Post156_Zoo_Audit/blob/6fbd8beddf442e7adb752ec30ae054a25857602b/docs/PROJECTED_GLUING_REPAIR.md)

**Known affected records / entry points:** [1](https://github.com/enuminous/Einsteinian-156-Aristotle/blob/main/GLUING_AUDIT.md) · [2](https://github.com/enuminous/Einsteinian-156-Aristotle/blob/main/GLOBAL_RECONSTRUCTION.md) · [3](https://github.com/enuminous/Einsteinian-156-Aristotle/blob/main/RECONSTRUCTION.md) · [4](https://github.com/enuminous/FieldSpace)

**Release gate:** Any downstream global-reconstruction assertion must show that its actual input and output restrictions, compatibility hypotheses, and interaction class match the corrected theorem. No general physical closure follows.

## EP-002 — FieldSpace source/action inconsistency

**Status:** `CONTRADICTED_LITERAL_SOURCE`.

Reject literal plus-potential equations as variations of the stated (-+++) action. The 360 scalar signs and 88 nonvariational + 2 unspecified gauge equations are affected occurrences, not independent new errors. Use the separately frozen C1 candidate when its assumptions apply; do not claim equivalence to all historical equations.

**Primary correction evidence:** [1](https://github.com/enuminous/EFMW-Lagrangian/blob/83f9d2ec03e055c6cd09aa6359189161ad1571f6/candidate/CANDIDATE.md) · [2](https://github.com/enuminous/papers/blob/main/research/efmw-c1-obs-001/sources/DERIVATION.md) · [3](https://github.com/enuminous/papers/blob/main/research/unity-001/phase-1/provenance-ledger.md)

**Known affected records / entry points:** [1](https://github.com/enuminous/FieldSpace/blob/4f994c45c319b44eaa43133280a7671e768da87c/EFMW_165_field_equations.txt) · [2](https://github.com/enuminous/FieldSpace/blob/4f994c45c319b44eaa43133280a7671e768da87c/fieldspace_master_action.md) · [3](https://github.com/enuminous/Monolithic_102_EFMW) · [4](https://github.com/enuminous/Monolithic-102-Zoo-Lean4)

**Release gate:** Identify the exact source branch, convention, action and variation; explicitly derive current/stress and reciprocity. Historical source and C1 are not interchangeable. No physical validation is inferred.

## EP-003 — Historical claims of Millennium Prize problem solutions

**Status:** `VERIFICATION_CLAIM_WITHDRAWN`.

Withdraw assertions that RH, P vs NP, Yang–Mills mass gap, Navier–Stokes, Hodge or BSD were solved or verified by EFMW. Proposed arguments are not certified proofs. Dependent uses of RH as a proven premise are blocked unless explicitly conditional or supported by a valid proof. Retain the bounded P-NP local-search obstruction as a different result.

**Primary correction evidence:** [1](https://github.com/enuminous/EFMW-Scientific-Claims/blob/main/SCIENTIFIC_CLAIMS.md) · [2](https://github.com/enuminous/P-NP/blob/main/README.md)

**Known affected records / entry points:** [1](https://github.com/enuminous/medium) · [2](https://github.com/enuminous/Medium2) · [3](https://github.com/enuminous/EFMW-Scientific-Claims)

**Release gate:** Do not announce a solution or use it unconditionally without a complete independently checkable proof of the exact problem statement. No assertion that the conjectures themselves are false.

## EP-004 — Equating distinct historical EFMW equations

**Status:** `EQUIVALENCE_UNESTABLISHED`.

Withdraw any inference of equivalence based on shared naming. The Jan 27 tensor equation has mismatched free index rank as written; the June 6 added terms lack a specified vector contraction and force dimensions. Other forms require distinct typed models. Preserve the 102 IDs as source labels, not equivalent laws.

**Primary correction evidence:** [1](https://github.com/enuminous/EFMW-Scientific-Claims/blob/main/SCIENTIFIC_CLAIMS.md#canonical-equation-crosswalk) · [2](https://github.com/enuminous/Monolithic_102_EFMW/blob/4129cc6e86396b6752433c80a78439662b441836/CANONICAL_102.md) · [3](https://github.com/enuminous/papers/blob/main/NOVEL-PHYSICAL-LAW-CANDIDATE-REGISTER.md)

**Known affected records / entry points:** [1](https://github.com/enuminous/medium) · [2](https://github.com/enuminous/Medium2) · [3](https://github.com/enuminous/EFMW-Axioms) · [4](https://github.com/enuminous/Monolithic_102_EFMW) · [5](https://github.com/enuminous/EFMW)

**Release gate:** For every asserted bridge require an explicit map of symbols, units, indices, domains, assumptions and a derivation (with counterexamples where appropriate). Otherwise record unresolved equivalence.

## EP-005 — EXP-001 performance report and copied evidence

**Status:** `SUPERSEDED_FIGURES_AND_UNVERIFIED_COMPARATORS`.

Use frozen reproduced raw pre-onset FPR 6.1506% and median paired gain +16.5 steps. 1.129× is a single-run environment-specific median compute-time ratio, not a universal correction to runtime. Older 6.05% and 1.002× figures and RMS-EWMA/CUSUM section 7 results are unverified/noncanonical. EFMW-FULL is a historical transcribed-specification execution, not a second independent frozen replication.

**Primary correction evidence:** [1](https://github.com/enuminous/EFMW-EXP-001/blob/main/CONFIRMATORY_RECONCILIATION.md) · [2](https://github.com/enuminous/EFMW-EXP-001/blob/main/EVIDENCE_INDEX.md) · [3](https://github.com/enuminous/EFMW-FULL/blob/main/README.md)

**Known affected records / entry points:** [1](https://github.com/enuminous/EFMW-EXP-001/blob/main/EFMW_EXP_001_Confirmatory_Results.docx) · [2](https://github.com/enuminous/EFMW-FULL) · [3](https://github.com/enuminous/papers)

**Release gate:** Require frozen version, artifact path, seed split, endpoint, comparison and custody; count copied evidence once. Distinguish EXP-002 whole-run failure and EXP-003 mean-drift pass / exploratory variance-fault reversal from EXP-001 pointwise result.

## Correct mathematical reference for EP-002

With signature `(-,+,+,+)` and canonical kinetic term, let the potential be (U). The field equation is `Box_g φ_a − ∂U/∂φ_a = 0`, not the historical plus-potential equation. For a positive free mass term, `ω² = |k|² + m²`. The C1 source-free gauge equation is `∇_μ[(1+4 U_X)F^{μν}] = 0` (and analogously for H). For neutral real scalars, `∇_ν(φ∇^νφ) = (∇φ)² + φ Box_g φ` is not identically zero; the free Minkowski example `φ=t` gives −1. Nonminimal curvature term `U=ξRφ²/2` contributes `ξ[φ²G_{μν}+(g_{μν}Box_g−∇_μ∇_ν)φ²]` to stress. See the complete pinned C1 definition and derivation; this note is not a replacement action. The original master's restriction/equivalence assertion is superseded insofar as it claims literal source equivalence.

## Propagation controls

1. Every released assertion must cite the source version, exact statement, evidence class and dependency IDs.
2. For a blocked dependency, mark the downstream unconditional claim BLOCKED until a distinct valid derivation or adequate evidence removes it. An unknown dependency is UNRESOLVED, not PASS.
3. Do not count a copied article, a transcribed run, a hash match, an AI re-explanation, or a different proof scope as an independent confirmation.
4. Keep historical originals and immutable IDs; publish correction and supersession links in active documentation. Distinguish a false statement, a failed method, a conditional proof, and an unproved claim.
5. For each new dependent artifact record its path, revision, claim, upstream premise, replacement evidence, and terminal disposition. Re-run actual tests only when justified by changed code/model or an independent reproduction protocol.

## Remaining work

No complete scan of all later publications, external Medium posts, repositories, binaries, archives, or correspondence has been performed here. Some historical errors are already explicitly superseded in local audits. Their full downstream closure is **UNRESOLVED**; no blanket claim of an error-free corpus is permitted. In particular, dimensional analysis of all historical variants, physical currents/stresses, physical validation of C1, and any original Millennium-problem proof are not supplied by this corrigendum. No new scientific result or independent certification is claimed.
