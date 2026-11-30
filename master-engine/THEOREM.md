# MASTER-PNP-001 — A strict Hamming barrier for exact 3-CNF

November 30, 2026 · Monolithic LLC / EFMW · AI-assisted

## One round

We test a restricted candidate rule (monotone recursive clause-cost refinement, starting from the specified assignment) against conventional exact DPLL. The rule and scoring criteria are in protocol.json. This is an adversarial counterexample, not a speed race or a demonstration of general solver superiority. The corpus contributes source selection, counterexample design, and claim gates; it is not an unproved mathematical oracle.

## Theorem (analytic, for every n ≥ 4)

Let Boolean variables x_1,...,x_n lie on a cycle. Write x_(n+1)=x_1 and x_(n+2)=x_2. For edge i let a=x_i,b=x_(i+1),z=x_(i+2). Include the four exact 3-literal clauses

    (¬a ∨ b ∨ z) ∧ (¬a ∨ b ∨ ¬z)
    ∧ (a ∨ ¬b ∨ z) ∧ (a ∨ ¬b ∨ ¬z).

Add the single clause (x_1 ∨ x_2 ∨ x_3). The resulting formula F_n contains 4n+1 clauses and 12n+3 literal occurrences, each clause with three distinct variables.

For any assignment x, define d(x) = Σ_i 1[x_i ≠ x_(i+1)] and U(x) = number of false clauses. The first two clauses encode a→b, the next two b→a. If an implication is false exactly one of its two padded clauses is false, regardless of z. Hence

    U(x) = d(x) + 1[x_1=x_2=x_3=0].

At all zeros U=1, at all ones U=0. Any nonconstant cyclic binary word has at least two transitions (enter and leave the nonempty proper subset of true variables). Therefore any nonempty proper flip set starting at zero has U≥2. All ones is the unique satisfying assignment. Moreover for n≥4 flipping only x_1 gives exactly two transitions and satisfies the added clause, so the minimum proper-neighbor cost is exactly 2.

For every move radius r<n, no nontrivial non-increasing move exists at zero, even permitting sideways moves, arbitrary memory and tie-breaking that do not change the objective or permitted actions. The first non-worsening escape must flip all n bits. This strictly strengthens the old two-bit plateau obstruction in the limited sense of the permitted move radius. It does not forbid worsening moves, nonlocal search, auxiliary state that changes the objective, preprocessing, random restarts, branching or different initial assignments.

Despite the exact 3-CNF syntax, the family is structurally equivalent to a cycle of equalities plus one positive clause; setting all bits to one is a trivial satisfying witness. It is not a hard family for unrestricted SAT and does not establish a superpolynomial lower bound for any general decision algorithm. A global move can be found without enumerating its neighborhood for this special family.

## Executed instance
n=16; 65 exact 3-CNF clauses; radius 15. All 65,536 assignments and the 65,534 proper nonempty neighbors were enumerated. DPLL branches deterministically, unit propagates, and returns a model; a separate literal-by-literal checker verifies it. The candidate is blocked at cost 1; every allowed neighbor has cost ≥2. The unique satisfying assignment is 1111111111111111. See result.json and instance.cnf. Authoring execution occurred in JavaScript; the committed workflow replays it. No Lean proof claimed.

## Boundary
P=NP asks whether every NP language has a deterministic polynomial-time decision algorithm. This result rules out only a specifically constrained descent route from a specified initial state. No circuit lower bound, relativization barrier, natural-proofs barrier or algebrization barrier is overcome. P versus NP remains OPEN. Source: https://www.claymath.org/millennium/p-vs-np/. Existing EP-003 correction remains controlling. Familiar local-search barrier techniques may overlap; originality is not established.

## Next gate
If a specific generalized EFMW solver is proposed, specify its complete transition relation, initialization, memory, nonlocal moves, resource accounting and correctness obligations. Test whether its escape is uniform and polynomial across *all* 3-SAT inputs, or produce a lower bound on that actual model; do not silently strengthen a restricted theorem.
