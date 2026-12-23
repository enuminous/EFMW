# Formal review boundary — Lavictoire Gate 0 V3.8

**Review state:** DOCUMENTARY INTAKE COMPLETE; INDEPENDENT REPRODUCTION UNRESOLVED  
**Review date:** 2026-12-23  
**Source author:** Lucien V. Lavictoire  
**Reviewer / integrator:** EFMW research corpus intake  
**Target:** The two supplied PDFs, not an independently recovered repository checkout.

## 1. What the supplied source supports

The four-page Lean PDF contains imports, a `State` structure, definitions for several gate and energy factors, the circulation and Omega functionals, and proof terms for a subset of the listed properties. It explicitly indicates near the end that further definitions follow the same structure, including `SymmetryElement`, `SeitzElement`, `latticeGenerators`, `IndependentMatchings`, `ThreeMatchings`, `tDualIndependent`, `LieGenerator`, `aureumDrive`, and `coulombLike`.

The two-page theorem-reference PDF lists 21 theorem identifiers in four groups. The inventory is reproduced in [README.md](README.md).

### 1.1 Main definitions visible in the Lean PDF

The source defines:

```lean
def gateCirculation (s : State) : ℝ :=
  s.chi_L * s.chi_Delta * s.chi_W *
  s.chi_TL_plus * s.chi_93_plus * s.chi_core
```

The PDF extraction renders some type and exponent glyphs as replacement squares. The above mathematical type annotation is therefore normalized for readability from the evident real-valued operations; it is **not** a byte-exact transcription of the PDF. Recover the original `.lean` file before treating this block as source code.

The circulation functional is gated:

```lean
def CirculationHaarness (s : State) : ℝ :=
  if gateCirculation s = 0 then 0
  else gateCirculation s * S_hat s *
       equilibriumFactors s * alphaFactor
```

The energy-adjusted functional multiplies this by `EnergyFactor`; `Omega` further multiplies by `Phi_93_39`. The clipping wrapper `Omega_clipped` is separately defined.

### 1.2 Conditional proof scope

The visible `Omega_nonneg` theorem assumes:

- `0 ≤ s.t`;
- non-negativity of each of the six gate/state factors used in `gateCirculation`.

Under those hypotheses, the proof composes the non-negativity of the clipped factors, `rho`, `EnergyFactor`, `alphaFactor`, and `Phi_93_39`. The result is conditional. It does not establish non-negativity for arbitrary unconstrained states, nor does it establish that the factors represent measured physical quantities.

The zero-gate results are definitional consequences of the `if gateCirculation s = 0 then 0 else ...` branches. They should be described as formal veto properties of this definition.

The involution swaps `chi_L` with `chi_TL_plus`, and `chi_W` with `chi_93_plus`. The listed invariance results concern this specific state transformation and the specific defined products. They do not establish a general symmetry principle beyond the formalized objects.

## 2. Source limitations and discrepancies

1. **Version discrepancy:** Both PDF filenames and document titles identify V3.8, while the Lean module comment on page 1 says `CirculationHaarness + Omega — Gate 0 V4.0`. This is recorded as a source discrepancy, not resolved by assumption.
2. **Incomplete source listing:** The four-page PDF says the remaining definitions follow the same structure and names further declarations. It does not provide enough material to reconstruct every declaration and theorem in the two-page inventory.
3. **Glyph loss in extraction:** Some Lean type and operator glyphs appear as black squares in the PDF text/image rendering. The supplied artifact therefore cannot safely be treated as a byte-exact compilable source file.
4. **No build environment supplied:** The PDFs do not provide a `lean-toolchain`, `lakefile`, `lake-manifest.json`, exact Lean version, Mathlib revision, or build logs.
5. **Theorem inventory versus proof listing:** The theorem-reference PDF lists relational-structure results whose complete definitions and proof terms are not present in the visible four-page listing.
6. **No independent execution:** No clean-checkout compilation or independent reproduction has been performed for this intake.

## 3. Mathematical caveats retained from the author

The theorem-reference PDF explicitly says:

- `IndependentMatchings`, `ThreeMatchings`, and `tDualIndependent` implement the three perfect matchings of R. W. H. Marr.
- They are not derived from a Klein four-group in the current formalization.
- The commutation table is simplified and is not the standard `sl(2)` bracket.

These are mandatory caveats for reuse. Do not describe the current formalization as a derivation from the Klein four-group or as a standard `sl(2)` representation.

## 4. Verification classification

| Claim | Intake classification | Reason |
|---|---|---|
| The supplied PDFs document the listed theorem names | SOURCE-DOCUMENTED | Names appear in the theorem inventory |
| The visible Lean listing contains definitions and proof terms for selected bounds, veto, and invariance results | SOURCE-DOCUMENTED | Present in the supplied 4-page PDF |
| `Omega_nonneg` is conditional on stated hypotheses | SOURCE-DOCUMENTED | Explicit theorem signature and proof |
| All 21 listed results compile together | UNRESOLVED | Complete source and build environment absent |
| The source is exactly V3.8 | UNRESOLVED | Embedded module comment says V4.0 |
| The matching structures derive from a Klein four-group | NOT ESTABLISHED | Explicitly disclaimed by the author |
| The commutation table is the standard `sl(2)` bracket | NOT ESTABLISHED | Explicitly disclaimed by the author |
| The definitions describe a physical system | NOT ESTABLISHED | No physical interpretation or empirical correspondence established by these PDFs |
| The contribution is equivalent to any canonical EFMW equation or Lean module | NOT ESTABLISHED | No typed derivation or equivalence proof supplied |

## 5. Required closure package for independent reproduction

Request from the source author:

1. The complete original `.lean` source file(s), without PDF conversion.
2. The exact version designation intended to govern the source (V3.8 or V4.0).
3. `lean-toolchain`, `lakefile.lean` or `lakefile.toml`, and `lake-manifest.json`.
4. Exact Lean and Mathlib versions / commit pins.
5. The complete theorem inventory-to-source mapping, including the relational structures.
6. A clean build command and unedited build output.
7. Clarification of the intended domains and assumptions for every state field and parameter.

Then:

- Hash the received source and manifests.
- Build in a clean environment from the pinned dependencies.
- Record all warnings, axioms, admitted goals, and external constants.
- Reconcile every theorem-inventory entry with an exact declaration.
- Check theorem statements and assumptions independently of the source author's descriptions.
- Preserve the original source and report any normalized or repaired transcription separately.
- Do not promote a physical interpretation without a distinct dimensional, semantic, and empirical review.

## 6. EFMW corpus relationship

This intake is an attributed external contribution linked by research navigation only. It does not modify the frozen EFMW 102-equation Lean review target, its commit, or its acceptance criteria.

A future formal relationship must be represented explicitly as one of:

- `implements` — a documented implementation of a specified object;
- `depends-on` — an explicit dependency;
- `tests` — a test of a specified claim;
- `replicates` — an independent reproduction under controlled conditions;
- `derived-from` — a checked derivation with stated assumptions;
- `equivalent-to` — a proved equivalence with an explicit mapping.

No relationship beyond external contribution / navigation is asserted by this intake.

