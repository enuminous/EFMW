# ORION-ESC-002B — The nonlinear Filter test

**Date:** December 1, 2026. **Disposition:** bounded exact computational execution PASS. General P versus NP unresolved.

**Attribution:** A. Beth Jones's Universal 13-Layer TriSphere Blueprint provides the conceptual 64-node tetrahedral Filter and observer distinction. The 4-ary labels, discrete gates, clause generators and algorithms here are a Monolithic experimental surrogate, AI-assisted. The live Blueprint was checked on December 1; the retrieved passages specify the four-vertex shape and 64-node resolution but do not establish a discrete Boolean adjacency/rule specification. This experiment is not a reconstruction of the authoritative Orion matrix. [Live source](https://tri-sphere-text.abethjones.workers.dev/) · [ORION-ESC-002A](../orion-esc-002a/README.md).

[Frozen protocol](PROTOCOL.json), committed before the execution at `a309132705a831785b5171daaca4a567168662b1`. Each size has three fixed seeds. Exact Boolean arithmetic; no physical or consciousness model.

## Three families, one question

Do nonlinear valves by themselves create a computational obstruction that survives a change of representation?

Each node is a binary sign coordinate of a Hopf lift, not an entire continuous phase. At 64 nodes, the node labels are the 64 base-4 strings from 000 to 333, grouped by their first digit. The labels are experimental; they do not assert Euclidean coordinates or an authentic 64-node topology.

1. DAG-ANDXOR: four anchors, then gates x_v = b XOR (x_a AND x_c) along a permuted acyclic dependency order. The gate is genuinely non-affine (its two-input XOR second difference equals 1). The compiler forbids the four incorrect three-bit assignments as 3-CNF clauses. With the explicit gate representation, Kahn traversal reconstructs the unique state by evaluating each gate once. Clauses are scrambled for the general DPLL solver. The representations differ, so this is not a fair runtime race.
2. RING-ANDXOR: x_i = b_i XOR (x_(i-1) AND x_(i-2)) around a permuted cycle, with wraparound constraints. Given the first two bits, every subsequent bit is forced. Enumerate the four choices, then verify the entire ring. This is an exact complete solver on this explicit family, O(n) gate evaluations, despite nonlinearity and cyclic coupling.
3. CROSS-3SAT: planted exact 3-CNF with 4.25 clauses per node, each clause connecting three of the four top-level groups. Clause truth patterns sampled among the seven patterns satisfying the hidden word. No claim of unique solution or hard-instance distribution. Planting is used for input generation and checking; it is not supplied to DPLL in the first query. A separate query adds a clause excluding that original word to test for alternative solutions.

A common deterministic general DPLL solver with unit propagation and occurrence-based branching processes the compiled CNF. It can return SAT, UNSAT (only after checking a complete proof tree), or UNKNOWN (3,000,000 literal probes). It may use nonlocal branching; it is not restricted to improving local moves. All SAT witnesses are checked, all UNSAT trees independently checked against the input clauses. The proof checker replays unit reasons, conflict clauses and both branches; stored trees are in results.json. No timing claims; literal probes do not include every memory/bit operation, and are not a full Turing cost model.

## Results

| Family | n | First SAT | First UNKNOWN | Alternative SAT | Alternative UNSAT | Alternative UNKNOWN | Mean first literal probes | Mean first decisions |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| DAG | 16 | 3/3 | 0 | 0 | 3 | 0 | 451 | 0 |
| DAG | 64 | 3/3 | 0 | 0 | 3 | 0 | 3702.67 | 0 |
| DAG | 256 | 3/3 | 0 | 0 | 3 | 0 | 24549.33 | 0 |
| RING | 16 | 3/3 | 0 | 1 | 2 | 0 | 3522.67 | 8.33 |
| RING | 64 | 0/3 | 3 | 0 | 0 | 3 | 3000000 | 2644 |
| RING | 256 | 0/3 | 3 | 0 | 0 | 3 | 3000000 | 603.33 |
| CROSS | 16 | 3/3 | 0 | 3 | 0 | 0 | 2636.67 | 6 |
| CROSS | 64 | 3/3 | 0 | 3 | 0 | 0 | 68296.67 | 34.33 |
| CROSS | 256 | 0/3 | 3 | 0 | 0 | 3 | 3000000 | 322.67 |

Alternative UNSAT proves that the original planted solution is unique in the specified CNF. Alternative SAT proves nonuniqueness. UNKNOWN does not prove either. DAG/RING also have an exact structured count from the specific representations. Blocking clause is wide and used only for the uniqueness test.

At 64 nodes, all 9 full cases have 2^64 possible unconstrained sign words with identical Hopf observations. The geometric observation alone cannot identify which original word was used. The added constraints may or may not select a unique word.

## Controls and resource ledger

- 16 gate truth-table equivalence checks; all pass.
- 18 direct structured cases, all planted states within the complete solution set. Exact 3-CNF gate encoding verified against truth tables; DAG uses additional unit anchors.
- 9 64-node contradiction controls, each checked on all eight assignments of its implicated triple. DPLL: 6 certified UNSAT, 3 UNKNOWN.
- 17 DPLL UNSAT proof trees checked; all asserted SAT answers verified.
- Encoded literal-index width, literal occurrences, anchors, gate descriptors, ring order entries, solver probes, branch decisions, units and proof-check work are recorded. Literal probes are a bounded algorithm-specific counter; structured and generic work units differ. Full bit encoding includes sign bits, clause delimiters, framing, and order information.

## Interpretation

Nonlinearity alone does not block computational shortcuts. The DAG and ring constructions give exact, scalable counterexamples: one exploits topological order, the other a bounded interface of only two bits. The finite general 3-CNF arm tests what happens after structured assumptions are removed, but does not exclude stronger solvers, preprocessing, proof systems, or future algorithms. A resource cap is not a lower bound.

This is not evidence for P=NP or P≠NP. The necessary next theorem would be a uniform resource lower bound that survives all legal computations in an explicitly specified model, with a demonstrated bridge to unrestricted polynomial-time computation. No such theorem is supplied.

The Orion-derived distinction between a valid solution and recovery of an original hidden state remains important. No assertion about universal consciousness, free will, or the physical correctness of the Blueprint follows from this experiment.

## Reproduction

```sh
node research/pnp-escape/orion-esc-002b/run.js > replay.json
cmp replay.json research/pnp-escape/orion-esc-002b/results.json
```

The initial execution is an authoring-runtime run; GitHub CI replays it separately. No independent external replication or peer review is claimed.
