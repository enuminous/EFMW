# ORION-ESC-002C — The Room of Observers

**December 1, 2026 · bounded execution PASS · P versus NP unresolved.**

A. Beth Jones's TriSphere observer/Filter framing motivates the question of bringing observers into a room with the complete map. Monolithic LLC, AI-assisted, designed and executed the four-observer surrogate. The public Blueprint was consulted again on December 1; no authoritative Boolean adjacency or valve table is asserted. [Live Blueprint](https://tri-sphere-text.abethjones.workers.dev/) · [002A](../orion-esc-002a/README.md) · [002B](../orion-esc-002b/README.md).

[Frozen protocol](PROTOCOL.json) at `fce30e9be08b2d60d746fa6f4bb5ceb6147098d7`. Compare three information interfaces: isolated local fragments, a centralized full room, and compact cooperative messages. Replicate the 002B generator and match all 27 predecessor hidden words and clause/literal counts; CROSS also matches DPLL outcome and literal probes on every instance. No claim of running distinct independent agents or a network.

## 1. Communication model

Four observers, a known public wiring manifest and private constraint RHS/sign bits. Public topology size is charged separately: ceil(log2 n) bits per variable index, 3 indices per gate/clause, anchor indices included. Optional four-copy setup payload is 4 times that size. Ring order implicit in ordered gate records. No secret oracle, free transmission of private facts, or claimed network timing. All measurements are fixed-format logical payload bits, excluding framing, transport overhead and common instance identifiers. Setup assumes the manifest already exists, not cost-free discovery.

The full room sends all private RHS/sign bits to a central solver. DAG uses Kahn traversal; RING uses exact recurrence; CROSS uses the same bounded deterministic DPLL as 002B. Compact DAG sends a variable index and value to each distinct remote consumer group in synchronous rounds; dependencies known publicly. Compact RING assigns contiguous segments to observers (or one gate per run in a scattered-ownership ablation); each sends a 12-bit table (4 validity bits, 8 output bits). CROSS builds exact projected local relation bitmaps only for scope and shared separator <=16, otherwise abstains before enumeration.

Aggregation counts exclude output delivery but include routed messages, selected boundary requests, private replies and local verdict bits as applicable. Both interfaces count n output bits when delivering a SAT witness to the designated verifier. In the compact ring, observers send their witness chunks directly to that recipient. The test harness also has the complete original input for independent witness checking. An external verifier without that input must acquire it separately; these payload totals are not a free proof of honesty. Local recomputation checks corrupt messages but cannot defeat a dishonest observer controlling both data and verification. No security or latency claim.

## 2. Matched results

All numbers below are means over three seeds at each size, payload bits. A dash means not applicable. An UNKNOWN compact CROSS row has no table transmission because the scope guard abstains; zero bits is not a solved instance. At n=256 CROSS, full-map search exhausts its 3,000,000 literal-probe budget on every seed, so full total excludes nonexistent witness delivery.

| Family | n | Full SAT | Compact SAT | Full aggregation | Compact aggregation | Full + output | Compact + output | Scattered + output |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| DAG | 16 | 3/3 | 3/3 | 16 | 80.67 | 32 | 96.67 | — |
| DAG | 64 | 3/3 | 3/3 | 64 | 468.33 | 128 | 532.33 | — |
| DAG | 256 | 3/3 | 3/3 | 256 | 2347 | 512 | 2603 | — |
| RING | 16 | 3/3 | 3/3 | 16 | 60 | 32 | 76 | 244 |
| RING | 64 | 3/3 | 3/3 | 64 | 60 | 128 | 124 | 964 |
| RING | 256 | 3/3 | 3/3 | 256 | 60 | 512 | 316 | 3844 |
| CROSS | 16 | 3/3 | 3/3 | 204 | 193942.67 | 220 | 193958.67 | — |
| CROSS | 64 | 3/3 | 0/3 | 816 | 0 | 880 | 0 | — |
| CROSS | 256 | 0/3 | 0/3 | 3264 | 0 | 3264 | 0 | — |

### RING: cooperation compresses a bounded interface, not the universe

Use state pair q=(x_(i-2),x_(i-1)); one nonlinear gate transforms q into (x_(i-1), b_i XOR (x_(i-2) AND x_(i-1))). Each block is a function on four states. The global ring closes iff the composition has a fixed point. Each local table evaluates four input pairs; composition tries four global start pairs. Unique and multiple solutions have exact counts, matching the central recurrence for all nine planted rings. Recover one witness by requesting the chosen input pair for each run, recomputing the local path, then checking wraparound and all constraints.

The same structured baseline solves directly in 4n gate evaluations. Compact table creation costs 4n gate evaluations, plus n for a selected witness and composition lookups; independent gate checks and control recomputation are additional. No total-computation saving is established. For four contiguous runs, aggregation payload is 48+8+4=60 bits on SAT; total with witness is n+60, versus 2n centralized. At n=64: 124 versus 128 bits, only a four-bit saving with the shared topology assumption. At n=256: 316 versus 512 bits. At n=16 the compact protocol costs more. With round-robin ownership there are n one-gate runs: 12n table bits + 2n requests + 4 verdict bits + n output = 15n+4, destroying the saving. The communication savings are conditional on the partition and the already-public structural description; common setup is much larger and does not disappear.

### DAG: a full room need not speed up the work

All nine cases recovered the same unique state under both methods. Each evaluates the same n-4 gates; distributed rounds add scans and variable-ID/value traffic. Shared topology permits routing but does not make remote delivery free. See per-instance counts for dependency edges, rounds, message bits and verification. No parallel runtime measured.

### CROSS: shared constraints can have large separators

Partition clauses by the owner of the first literal's variable in their public ordering. Each observer enumerates assignments on its local scope (up to 16 variables), projects satisfying assignments onto shared variables, and sends a dense feasibility bitmap; join enumerates shared assignments (also capped at 16), then recovers private witnesses. Three 16-node joins succeed, with larger messages than gathering the original signs. For 64 and 256 nodes the scope cap refuses exact dense tables on all six cases. Mean shared-variable counts for 16/64/256 sites: 16, 64, 256. Full room solves all three 64-node cases; all three 256-node full-room queries remain UNKNOWN at the fixed DPLL cap. Neither cap is a lower bound and neither rules out sparse representations or another solver.

## 3. The room can disagree while every island agrees

Set every RHS b_i=1 on the ring. The state transition is 00->01, 01->11, 11->10, 10->01. It enters a 3-cycle. For n=16,64,256, n=1 mod 3; the n-fold map has no fixed point, hence no satisfying cyclic assignment. Every contiguous local block has a satisfying path for each incoming pair. The four islands can each be consistent but the global problem is UNSAT. Central recurrence and both compact partitions correctly reject all three controls.

Every ring run also checks missing and corrupted summary controls. Missing table produces INCOMPLETE; a changed entry is detected by recomputing the source segment. This is an honest audit control, not Byzantine consensus. Corruption-control recomputation cost is separately recorded. All SAT witnesses independently checked against original clauses/equations; UNSAT claims here come from exact fixed-point classification, not failed searches.

## 4. What survives

Coordination can solve access fragmentation if the union of evidence contains the relevant distinctions. Even complete access does not guarantee computational tractability or factual truth. A compact sufficient message can replace raw data **only for a declared task** and only when its preservation of possible boundary states is proved. The width of a good partition, the cost of finding it, communication and verification remain material. No information can be restored if absent from the union.

This is a known-style finite-state transfer/join construction, no originality claim for those methods. It eliminates the proposed inference from isolated ignorance to universal computational hardness. No proof of P=NP or P!=NP, no physical or consciousness validation, no independent peer review. Full ESC-002 remains open.

## Reproduce

```sh
node research/pnp-escape/orion-esc-002c/run.js > replay.json
cmp replay.json research/pnp-escape/orion-esc-002c/results.json
```

Authoring-runtime execution performed before publication; GitHub Actions provides a separate deterministic replay. Source reads predecessor results for consistency checks. All per-case results, witnesses, transfer tables, counters and controls retained in results.json.
