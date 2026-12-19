# EFMW Memory Integration

**Status:** integration specification; implementation and runtime validation are not claimed.

## Purpose

Connect EFMW's existing provenance-aware memory prototype to the shared [eNuminous Memory architecture](https://github.com/enuminous/Memory), while preserving EFMW's existing model, review boundaries, and canonical research artifacts.

The integration must make every retained memory item traceable to its source and must not promote a remembered statement into a scientific result merely because it was retrieved, repeated, or stored.

## Existing EFMW surface

The EFMW repository already describes the MillieComplex prototype as supporting provenance-aware memory records and optional JSON persistence. Its memory is in-process unless a path is explicitly supplied with `--memory`. The existing token-hash encoder is a deterministic feature sketch, not a semantic embedding. This integration specification does not claim that the current prototype already implements the full shared schema or governance model.

## Integration model

Use the shared Memory project as the canonical specification for record semantics, not as an implicit remote database.

1. **Capture:** retain the original source reference, source type, capture time, exact content or a privacy-appropriate excerpt, and content hash where appropriate.
2. **Normalize:** create a derived assertion only after preserving the source record. Record the transformation, version, and responsible process.
3. **Classify:** assign one SAM-compatible state: `SEALED`, `UNRESOLVED`, `HYPOTHETICAL`, `ASSERTED`, `VERIFIED`, `CONTRADICTED`, `SUPERSEDED`, or `REVOKED`.
4. **Link:** connect every derived assertion to one or more source records and any superseding or contradicting assertions.
5. **Retrieve:** return the assertion together with provenance, state, scope, timestamp, and known limitations. Retrieval is not validation.
6. **Use:** log which records were retrieved and which were used in an output or decision. Do not store hidden chain-of-thought; record observable inputs, transformations, outputs, and tool events only.
7. **Correct:** preserve a correction or revocation event and its authority. Do not silently rewrite historical evidence.

## EFMW-specific record classes

| Class | Meaning | Required boundary |
|---|---|---|
| Definition | A named EFMW term, symbol, or convention | Keep version and source; do not treat a definition as an empirical result |
| Equation | A source equation or derived equation | Preserve source form, convention, transformation, and sign/index changes |
| Proof artifact | Lean source, theorem, build, or kernel-check result | Pin repository, commit, toolchain, dependencies, command, and result |
| Experiment | Protocol, observation, dataset, or analysis | Separate preregistration, execution, raw observation, analysis, and interpretation |
| Claim | A proposition about mathematics, physics, or implementation | State exact scope, evidence, counterevidence, and epistemic state |
| Decision | A review disposition or authorized change | Record authority, scope, rationale, challenge route, and reversal path |

## Required lineage

A proof or experiment memory record should include, when applicable:

- repository and immutable commit or content identifier;
- file path and line/section locator;
- source hash and capture time;
- Lean, Mathlib, Lake, Python, and relevant dependency versions;
- exact command or workflow run identifier;
- generated artifact identifiers and hashes;
- reviewer identity/role and review status, if known;
- assumptions, exclusions, failed checks, and unresolved obligations.

A green CI result proves only what that workflow actually ran for that revision. It must not be generalized to unexecuted physical, analytic, or experimental claims.

## Discrepancy handling

When retrieved memory conflicts with a current source or project convention, create a discrepancy record containing expected value, observed value, source of each, scope, detection time, and resolution state. Keep cause as `UNRESOLVED` unless evidence establishes it. The spelling discrepancy documented in the shared Memory project is a model example, not a claim about the cause of any EFMW output.

## Privacy and governance

- Minimize personal or sensitive content; store references instead of duplicating content where feasible.
- Apply explicit retention, access, correction, revocation, and deletion rules.
- A hash can remain identifying when the underlying content is guessable.
- Do not use memory records to infer consent, authorship, identity, or authority.
- Distinguish user-provided claims, model-generated summaries, tool observations, and independently verified results.

## Rollout sequence

1. Map the current MillieComplex JSON record shape to the shared schema without changing runtime behavior.
2. Add a versioned export/import adapter and round-trip tests.
3. Add provenance and epistemic-state validation.
4. Add retrieval-use trace and discrepancy events.
5. Test against stale, conflicting, superseded, and revoked records.
6. Only then consider persistent or cross-project synchronization, with explicit access and retention controls.

## Acceptance tests

- Every derived assertion has resolvable source lineage.
- A record can be retrieved without changing its epistemic state.
- Contradiction and supersession preserve prior records and their history.
- Missing provenance is reported as missing, never fabricated.
- Export/import round-trips preserve identifiers, hashes, states, and links.
- A build or experiment result is scoped to its exact revision and execution.
- Deletion and revocation behavior is testable and documented.

## Related projects

- [Shared Memory architecture and lab](https://github.com/enuminous/Memory)
- [EFMW repository](https://github.com/enuminous/EFMW)
- [EFMW-Lagrangian audit](https://github.com/enuminous/EFMW-Lagrangian)
- [ORION Memory Integration](https://github.com/enuminous/Orion-Game/blob/main/docs/MEMORY_INTEGRATION.md)

**Current disposition:** specification only. No shared backend, live synchronization, production persistence, or new scientific validation is asserted.
