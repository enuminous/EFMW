# Lucien V. Lavictoire — CirculationHaarness + Omega, Gate 0 (V3.8)

**Contributor / source author:** Lucien V. Lavictoire  
**Artifact version supplied:** V3.8  
**Ingested:** 2026-12-23  
**Disposition:** External formalization; source-documented theorem inventory; independent reproduction pending.

## Scope

This directory records an externally supplied Lean 4 formalization titled *CirculationHaarness + Omega — Gate 0 V3.8*. It is preserved as a separately attributed contribution. It is not merged into, substituted for, or declared equivalent to the frozen EFMW 102-equation Lean review target.

The source documents define a state-dependent circulation functional, an energy-adjusted functional, and an Omega functional with a zero-gate veto. They list boundedness, non-negativity, involution, invariance, and relational-structure results.

## Source artifacts and provenance

Two PDFs were supplied directly by Lucien and ingested on 2026-12-23:

| Original filename | Pages | SHA-256 |
|---|---:|---|
| `les_theorems_0_gate_de_Lavictoire_V3.8.pdf` | 2 | `8c72bade1b0f0312249e893bdc66581c710ad93d391f434b27bb7400446c83fb` |
| `CirculationHaarness_Lean_V3.8.pdf` | 4 | `f7a833bb1541c3ab1aa70c93494acac2381610b3e10ddbefa8184e7b7c393c05` |

The PDFs remain the primary supplied artifacts. This repository note is a structured inventory and review record, not a replacement for the original source files or a claim that a complete compilable `.lean` source package has been recovered.

## Formal object summary

The supplied code defines, among other objects:

- `clip01`: clipping to the interval [0, 1].
- `chi_L_from`: a threshold/width response using `Real.tanh` and clipping.
- `Gamma`: a clipped smoothstep-style gate response.
- `sigmaFactor`, `rho`, `B_hat`, `Phi_tilde`, and `S_hat`.
- `gateCirculation`: a product of six gate/state fields.
- `equilibriumFactors`: a product of bounded factors.
- `EnergyFactor`: a clipped energy expression parameterized by `EnergyParams`.
- `CirculationHaarness`, `CirculationHaarnessEnergy`, and `Omega`.
- `involutionSwap`: an exchange of selected state fields.

The source defines the zero-gate behavior:
`gateCirculation s = 0` implies `CirculationHaarness s = 0` and `Omega s p = 0`.

The non-negativity theorem for Omega is conditional on the stated time and gate non-negativity hypotheses. The definitions use clipping in several factors; boundedness of a clipped expression alone does not establish physical meaning, calibration, or empirical validity.

## Theorem inventory

The theorem names below are transcribed from the supplied theorem-reference PDF and visible Lean listing. Their presence in the document is **source-documented**, not independently compiled or reproduced here.

### 1. Bounds and clipping

- `clip01_bounds`
- `chi_L_from_bounds`
- `Gamma_bounds`
- `sigmaFactor_bounds`
- `rho_bounds`
- `EnergyFactor_bounds`

### 2. Veto and non-negativity

- `circulation_zero`
- `Omega_zero`
- `Omega_nonneg`

### 3. Involution and invariance

- `involutionSwap_involutive`
- `gateCirculation_invariant_under_involution`
- `S_hat_invariant_under_involution`
- `equilibriumFactors_invariant_under_involution`
- `EnergyFactor_invariant_under_involution`
- `Omega_invariant_under_involution`

### 4. Relational structures and other results

- `lattice_active_implies_gate_nonzero`
- `current_invariants_values`
- `tDual_swaps_dplus_dminus`
- `matchings_all_active`
- `aureumDrive_clipped_bounds`
- `energyWithCoulomb_clipped_bounds`

See [FORMAL_REVIEW.md](FORMAL_REVIEW.md) for the verification boundary, source limitations, and reproduction requirements.

## Explicit limitations preserved from Lucien's note

The supplied theorem inventory states that `IndependentMatchings`, `ThreeMatchings`, and `tDualIndependent` implement the three perfect matchings of R. W. H. Marr. They are **not derived from a Klein four-group** in the current formalization. The commutation table is simplified and is **not** the standard `sl(2)` bracket.

These limitations are part of the contribution's provenance and must accompany any downstream citation or reuse.

## Relationship to EFMW

Relationship type: `navigation` / `external-contribution`.

No derivation from the canonical EFMW 102-equation catalogue, no equivalence to an EFMW equation, no physical interpretation, and no empirical validation is asserted by this ingestion. Any future relationship must be stated as a separate, typed claim with explicit evidence and proof obligations.

## Status vocabulary

- **INGESTED:** supplied documents and theorem inventory recorded.
- **SOURCE-DOCUMENTED:** theorem names and selected definitions appear in supplied PDFs.
- **UNRESOLVED:** exact complete Lean source, toolchain pins, dependency lock, clean build, and independent reproduction have not been established.
- **NOT ESTABLISHED:** physical correspondence, empirical support, or equivalence to EFMW foundations.

