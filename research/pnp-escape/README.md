# MASTER-PNP-002 — The Computational Escape Problem

**Research question:** What, if anything, cannot be compressed away when an explicit NP-complete instance is transformed into a correct answer?

**State:** ACTIVE RESEARCH / P vs NP UNSOLVED. This is a gated program, not a predicted proof. Round 001 showed a restriction on non-increasing Hamming descent. It did not demonstrate general hardness. The initial corpus engine workflow [46514171603](https://github.com/enuminous/EFMW/actions/runs/46514171603) completed; that run indexes bounded public source texts and metadata, not every byte or executable in the account. [Master engine](../../master-engine/README.md).

## Exact target (the quantifiers are the experiment's spine)

Fix a standard explicit binary encoding of 3-SAT; L is total input bit length, not the number of variables alone. A sufficient target for P≠NP is:

    For every total, correct deterministic SAT decision machine M,
    for every constant k≥1 and C>0,
    there is an explicit valid formula F such that T_M(F)>C L(F)^k.

Equivalent: no correct SAT decider has a worst-case polynomial bound. A machine may read the whole formula, use arbitrary permitted memory and transformations, and choose any strategy. Proving hardness for each machine using a possibly machine-dependent adversarial instance is sufficient if the quantifiers and construction are valid. No restriction on initial assignment, locality or objective is part of this target.

A polynomial-time SAT decider gives polynomial-time witness search by self-reduction: fix variables sequentially, ask whether the remaining formula is satisfiable and retain a satisfiable branch (standard SAT or polynomial encoding to exact 3-SAT). Conversely a total polynomial-time algorithm that returns a valid witness on all satisfiable instances gives a decision algorithm by verification; on unsatisfiable inputs no valid witness exists. A failure on one heuristic or even on every solver in a restricted class is not the desired theorem.

## Phases

### ESC-001 — Negative control: separate representation and information [COMPLETE, bounded]
[Analytic note](ESC-001.md), [result](result.json), [runner](escape.js). Same point functions have exponential classical black-box decision-query complexity but explicit exact-width CNF encoding admits a signed-occurrence decoder. Reject raw entropy, witness counts and black-box query costs as universal time lower bounds. Neither oracle hardness nor success of a special decoder decides P vs NP.

### ESC-002 — Build a resource-accounted transformation calculus [NEXT]

**December 1 — [ORION-ESC-002C](orion-esc-002c/README.md):** four-observer matched constraint test, explicit communication ledger, transfer-table composition, partition ablation, local/global contradiction controls. Bounded execution PASS; full access does not remove computational cost. No general lower bound.

**December 1 — [ORION-ESC-002B](orion-esc-002b/README.md):** 64-node nonlinear Filter surrogate with scaling controls, structured nonlinear shortcuts, and a bounded general 3-CNF solver. Separates valid witness from recovery of an original. No general lower bound.

**December 1 — [ORION-ESC-002A](orion-esc-002a/README.md):** exact two-chart Hopf reconstruction and finite sign constraints, with full versus compressed access. Bounded execution PASS; direct computational escape defeats inference from non-injectivity/topology alone. ESC-002 remains open as a general transformation calculus.
Define a finite-string state containing original formula, work tape, proof/constraint database, derived facts, output, and an explicit cost ledger. Start with ordinary uniform deterministic bit computation, not a specially weak EFMW machine. An adapted EFMW trace is merely a view of a computation unless its semantics and overhead are proved.

Candidate ledger L(F,state) = unresolved obligations under a declared inference system (not a scalar asserted to be entropy). Establish soundness of each rewrite, exact allowed operations, equivalence or equisatisfiability (and witness translation), and charge for producing each auxiliary object. Require invariance only at an appropriate scale: polynomial-time intertranslatable encodings preserve polynomial-time decidability, not exact step counts. A hard-to-compute measure may be legitimate but its cost-law proof must not assume the lower bound. No uncharged advice, precomputation, hidden oracle, arbitrary-precision arithmetic, or infinite state.

Concrete tasks:
- Define standard machine model and trace simulation with proven polynomial overhead in the claimed direction; document any restriction. Preserve input length, including auxiliary definitions.
- Implement/verify decision-to-search reduction and witness checker. Add explicit SAT/UNSAT distinctions, malformed input tests, and invalid-witness rejection.
- Construct paired equivalent or equisatisfiable encodings: variable renaming, reorderings, Tseitin extension, implication collapse, XOR-to-CNF. For each prove witness maps where relevant and charge rewrite cost. If the candidate invariant is broken by an efficient rewrite, either revise the candidate with independent justification or reject it.
- Freeze symbolic definitions and release gates before numerical probes. Record all counterexamples.

Exit: a mathematically specified cost model and compiler/translation lemma, with independent review. A universal simulation is not an assumed property.

### ESC-003 — Proof complexity calibration [PROPOSED]
Move from satisfiable optimization landscapes to actual unsatisfiable instances. Use odd-charge Tseitin contradictions on explicit bounded-degree expanders. Encode vertex parities into constant-width CNF, derive the parity contradiction by summing equations over GF(2), and independently check a Gaussian-elimination certificate. Reconstruct the known Ben-Sasson–Wigderson width-size theorem: if a constant-width formula on N variables requires resolution width Ω(N), it requires resolution size exp(Ω(N)). Verify graph expansion and all parameters before applying the theorem. Finite small-instance search is a negative-control supplement, not a substitute for the asymptotic proof.

A short algebraic proof can defeat the resolution lower-bound route. This contrast is a success of calibration, not a reason to ban parity inference. Keep proof size, search time, proof-system simulation, and solver time separate. No claim of novelty for known results.

Exit: a correctly scoped resolution lower bound, a polynomial algebraic escape for the parity family, a verified proof/certificate checker, and a precise account of which information measure is lost.

### ESC-004 — Seek a genuinely liftable invariant [PROPOSED]
Investigate exact quantitative relationships under resolution DAG sharing, extended resolution/Frege-style definitions and polynomial calculus (or other specified systems). For each system state the inference rules and proof size model. To transfer a lower bound from system A to system B, prove a polynomial-cost translation of arbitrary B-proofs into A-proofs of the same required conclusion (the direction matters). A simulating stronger system need not inherit a weaker system's lower bound. Algebraic and nonlocal inference controls must remain available.

Try to find a potential R with a provable initial-to-terminal gap and an upper bound on change per unit of computation, after charging all steps. Telescoping or potential methods may be useful only if the inequalities are proved without assuming hardness and do not collapse under the ESC-001/003 controls. If the gap is exponential only because the model stores an exponentially large hidden object or forbids a permitted shortcut, reject it. Do not assert that such an invariant exists.

Proof-system route: Cook–Reckhow establishes NP=coNP iff some polynomially bounded propositional proof system exists. Ruling out **every** such system would therefore prove NP≠coNP, a sufficient stronger separation (since P=NP implies NP=coNP), not an equivalent formulation of P≠NP. A lower bound for any one proof system is insufficient without a valid universality bridge. Efficient proof existence and efficient proof search are different.

Exit: new exact theorem for a specified stronger system, or documented rejection; no automatic progression to a universal result.

### ESC-005 — Universal lower bound [UNRESOLVED]
Required: a uniform deterministic lower bound with the quantifiers above, or a mathematically sufficient stronger result (e.g., superpolynomial unrestricted Boolean circuit complexity for a language in NP). A circuit lower bound for one restricted circuit class does not suffice. Analyze relativization (Baker–Gill–Solovay), natural proofs (Razborov–Rudich; conditional on pseudorandomness/hardness assumptions and applicable to a particular kind of circuit argument), and algebrization (Aaronson–Wigderson). These are constraints on proof techniques, not a checklist that certifies any proof.

Exit: explicit statement, full derivation, audited dependencies, independent adversarial mathematical review, formal verification of exact claims where feasible. Any missing implication remains UNRESOLVED. If an actual polynomial-time solver is established instead, accept that result; EFMW has no preferred truth outcome.

## Research governance

- Each record includes exact input, theorem/model class, hypotheses, bit length, permitted operations, proof obligations, provenance, counterexamples, status and supersession.
- Follow the central [corrigendum](../../review/ERROR_PROPAGATION_CORRIGENDUM_2026-11-30.md) (EP-003). No claim inherits historical unverified solutions.
- No finite experiment, trace checksum, corpus retrieval or successful compiler run is a general complexity proof.
- Stop an individual route when a verified counterexample falsifies its premise. Preserve the result, adjust the hypothesis only prospectively, and rerun only the newly scoped question. External replication is not established by our own CI.
- Do not allow escalating scale to substitute for the missing universal theorem.

## Primary literature
- [Clay Mathematics Institute: P vs NP](https://www.claymath.org/millennium/p-vs-np/)
- [Ben-Sasson & Wigderson: Short Proofs Are Narrow](https://eccc.weizmann.ac.il/eccc-reports/1999/TR99-022/)
- [Cook & Reckhow: The Relative Efficiency of Propositional Proof Systems](https://doi.org/10.2307/2273702)
- [Baker, Gill & Solovay: Relativizations](https://doi.org/10.1137/0204037)
- [Razborov & Rudich: Natural Proofs](https://doi.org/10.1006/jcss.1997.1494)
- [Aaronson & Wigderson: Algebrization](https://eccc.weizmann.ac.il/eccc-reports/2008/TR08-005/)

The exact target is not a promised discovery. The method is to eliminate invalid paths while preserving any warranted restricted theorem.
