# EFMW Research Atlas
## Theory, experiments, engineering systems, verification, and open questions

**Version:** 0.1.0  
**As of:** 2026-12-08  
**Maintainer:** EFMW research program  
**Primary index:** https://github.com/enuminous/EFMW  
**Status:** Living research map; not a certification, scientific review, or claim that the portfolio is complete.

---

## 1. Purpose

The EFMW Research Atlas is the portfolio-level map for a distributed body of work spanning mathematical formulations, physical hypotheses, computational experiments, formal verification, autonomous-system governance, cognitive rights, and technical assurance.

Its purpose is not to make the projects appear more unified or more mature than their evidence supports. It is to make their relationships inspectable:

- What question is each project trying to answer?
- What exact artifact, revision, model, or dataset is under discussion?
- What has actually been proved, executed, observed, or independently reproduced?
- Which assumptions and dependencies remain open?
- What would change the current status?
- Who owns the underlying source, interpretation, and review decision?

**A link in this Atlas is a navigation aid unless an explicit relationship type and evidence are stated.** It does not establish derivation, equivalence, validation, endorsement, shared authorship, or independent replication.

## 2. Program-level research question

The portfolio is organized around a broad engineering and scientific question:

> How can complex, recursive, increasingly capable systems preserve coherence, make their behavior inspectable, remain corrigible, and be held accountable when their models, operators, or environments are wrong?

This question has several distinct domains. They may inform one another, but they are not interchangeable:

1. **Mathematical foundations:** define structures, equations, assumptions, and valid implications.
2. **Physical inquiry:** determine whether candidate structures describe measurable nature.
3. **Computational experiments:** expose models to controlled tests, nulls, perturbations, and counterexamples.
4. **Formal verification:** prove precisely scoped properties of specified implementations or mathematical objects.
5. **Autonomous-system governance:** define authority, refusal, review, correction, revocation, and responsibility.
6. **Independent assurance:** determine whether evidence is complete, reproducible, appropriately scoped, and controlled by parties capable of challenging it.

A result in one domain does not automatically discharge an obligation in another. A Lean theorem is not a physical observation; a simulation is not an experiment on nature; an internally consistent signed record is not proof of institutional independence; a policy declaration is not an effective control.

## 3. Architecture of the research program

| Layer | Function | Typical outputs | Does not establish by itself |
|---|---|---|---|
| Foundations | Define candidate mathematical and conceptual structures | Definitions, axioms, equations, derivations | Physical truth or empirical relevance |
| Models | Turn selected assumptions into executable systems | Simulators, reference implementations, analytic models | Generality beyond modeled conditions |
| Experiments | Test prespecified claims against controls and failure cases | Protocols, raw data, run logs, negative results | Independent replication unless independently run |
| Verification | Prove scoped properties and check artifacts | Lean proofs, build logs, invariant checkers | Correctness of assumptions or physical interpretation |
| Governance | Specify authority, rights, review and correction | Charters, protocols, decision records, challenge routes | Real-world enforceability without deployment evidence |
| Assurance | Independently assess claims and evidence | Audit reports, provenance ledgers, bounded findings | Certification beyond explicit scope |

The portfolio should move through these layers with explicit interfaces. Research can move backward: a failed experiment can revise a model; a counterexample can narrow a theorem; an audit can block a claim; an independent review can reopen a supposedly settled question.

## 4. Research families

### 4.1 EFMW foundations and mathematical structure

**Question:** Can the EFMW program be expressed as a coherent collection of typed mathematical objects, with explicit assumptions and valid derivations?

**Primary entry points**
- [EFMW review entry](https://github.com/enuminous/EFMW)
- [Canonical 102-equation catalogue](https://github.com/enuminous/Monolithic_102_EFMW)
- [EFMW axioms](https://github.com/enuminous/EFMW-Axioms)
- [EFMW scientific-claims register](https://github.com/enuminous/EFMW-Scientific-Claims)
- [EFMW-Lagrangian](https://github.com/enuminous/EFMW-Lagrangian)
- [EFMW recursive-coherence paper family](https://github.com/enuminous/papers)

**Current disposition**
- The 102 identifiers are preserved as source labels; they must not be treated as 102 mutually equivalent or independently validated physical laws.
- The 25 October 2026 frozen Lean review target is explicitly pinned in the EFMW repository. Its recorded scope includes 53 structural encodings, 15 analytic models, one partial specialization, and 33 open analytic entries. The flat Minkowski specialization ME-003 is limited to its stated assumptions.
- The 30 November 2026 corrigendum records five historical error families and blocks dependent unconditional claims unless separately justified.
- The C1 Lagrangian candidate is a distinct, scoped candidate. It is not silently equivalent to all historical equation variants.
- The interpretability of the formal objects in a target physical theory remains an open obligation.

**Priority open questions**
1. Complete typed symbol, dimension, index, domain, and convention crosswalks for each promoted equation.
2. Discharge the contracted-Bianchi and curved-covariant obligations with non-circular derivations.
3. Separate formal consequences from physical interpretation.
4. Map every active claim to exact source revision, assumptions, dependencies, and counterexamples.
5. Keep withdrawn or contradicted applications visible in the historical record.

**Status:** Mixed. Some scoped formal results and corrections are documented; broad physical interpretation and several analytic obligations remain **UNRESOLVED**.

### 4.2 Formal verification, Lean, and reproducibility

**Question:** Can a claim be reduced to a precise object, built from pinned sources, and checked by a verifier whose own behavior is tested?

**Primary entry points**
- [Frozen Monolithic 102 Lean review](https://github.com/enuminous/Monolithic-102-Zoo-Lean4)
- [Monolithic Zoo Lean4](https://github.com/enuminous/Monolithic-Zoo-Lean4)
- [Ramtastic audit](https://github.com/enuminous/Ramtastic)
- [EFMW EXP-001 evidence index](https://github.com/enuminous/EFMW-EXP-001/blob/main/EVIDENCE_INDEX.md)
- [EFMW independent audit navigation](https://github.com/enuminous/EFMW/blob/main/REPOSITORY_NAVIGATION.md#lean-proofs-and-independent-audits)

**Current disposition**
- The frozen 102 review target has a pinned commit and documented toolchain versions; its recorded successful CI run is a build result, not independent scientific review.
- The portfolio includes Lean proof packages, Zoo-style audits, replay protocols, and evidence registries. Each result applies only to its named source revision and proof scope.
- Copied or transcribed runs are not counted as independent replications.
- The STOP lab is a local research implementation. On 8 December 2026, a reconstructed local execution of retrieved source produced the expected outcomes for four deterministic scenarios, but one corruption test exposed a verifier defect: a non-contiguous event sequence was accepted. This was not a clean checkout or CI run. See the [STOP simulation report](https://github.com/enuminous/Stop/blob/main/reports/EFMW-STOP-002-SIMULATION-RESULTS-2026-12-08.md).

**Priority open questions**
1. Repair the STOP verifier so event sequences must be contiguous and scenario outcomes are independently reconstructed from raw events/effects.
2. Run clean-checkout tests and confirm GitHub Actions on the exact commit.
3. Add concurrent writers, crash/restart, delayed/duplicated/reordered messages, partitions, and external-effect residuals.
4. For every formal result, publish toolchain pins, source hashes, exact command, logs, axiom dependencies, and known exclusions.
5. Obtain genuinely independent reproductions for claims that depend on replication.

**Status:** Mixed. Named local and CI results exist in individual projects; portfolio-wide reproducibility and independent replication are not established.

### 4.3 Recursive coherence and introspective systems

**Question:** Can recursive systems monitor changes in their own state and detect or correct loss of coherence without mistaking an internal stability metric for truth?

**Primary entry points**
- [EFMW-EXP-001](https://github.com/enuminous/EFMW-EXP-001)
- [EFMW-FULL](https://github.com/enuminous/EFMW-FULL)
- [Coherence Prediction Engine](https://github.com/enuminous/Coherence-Prediction-Engine)
- [On Introspective Machines and INT-001 materials](https://github.com/enuminous/papers)
- [EFMW review and error-propagation corrigendum](https://github.com/enuminous/EFMW/blob/main/review/ERROR_PROPAGATION_CORRIGENDUM_2026-11-30.md)

**Current disposition**
- EXP-001 has a frozen confirmatory reconciliation. The current canonical figures recorded by the corrigendum are raw pre-onset FPR 6.1506% and median paired gain +16.5 steps. The 1.129× compute-time ratio is environment-specific to one run. Older figures and some comparator results are noncanonical or unverified.
- EFMW-FULL is a historical transcribed-specification execution, not an independent second replication.
- EXP-002 and EXP-003 have distinct outcomes and limitations; they must not be collapsed into one generalized performance claim.
- INT-001's 60-item pilot passed construction checks, but the four-arm comparison was not run; the confirmatory protocol remains a draft according to the current navigation record.
- Internal state stability is not a truth metric, a consciousness test, or evidence of a physical law.

**Priority open questions**
1. Freeze a genuinely independent confirmatory corpus and preregistration.
2. Separate detection performance, calibration, compute cost, and robustness under distribution shift.
3. Use independent custody for labels, randomization, and adjudication.
4. Test adversarial and variance-fault conditions prospectively.
5. Publish null and failure results alongside positive results.

**Status:** Mixed; EXP-001 has a bounded confirmatory result with documented caveats; other experimental claims retain separate statuses and open work.

### 4.4 Autonomous agents, principals, and corrigibility

**Question:** What operational conditions distinguish an agent that merely produces a decision from a principal whose discretion is bounded, reviewable, and correctable?

**Primary entry points**
- [Autonomy — Principals framework](https://github.com/enuminous/Autonomy)
- [AUT-001 reversal test](https://github.com/enuminous/Autonomy/blob/main/docs/AUT-001.md)
- [Imperium](https://github.com/enuminous/Imperium)
- [STOP distributed revocation lab](https://github.com/enuminous/Stop)
- [Coordination](https://github.com/enuminous/Coordination)

**Working framework**
- A principal has a declared charter and bounded authority.
- It may accept, refuse, defer, or withdraw from a scoped mandate.
- Its decisions preserve accountable continuity and an evidence trail.
- A challenge route must be meaningfully independent of the original decider.
- Correction and reversal must have observable effects, not merely explanatory acknowledgements.
- STOP and revocation must be enforced at the effect boundary; residual operations must be separately accounted for.

**Current disposition**
- Autonomy's local reference model demonstrates programmed discretion and a synthetic reversal case. The README explicitly says the demo roles are controlled by one process; real-world independence and live reversal assurance remain **UNRESOLVED**.
- STOP's four deterministic local scenarios cover stale authority, duplicate delivery, commit-before-STOP, and STOP-before-commit. The verifier defect and execution boundary are recorded above.
- Imperium's bounded Lean theorems and executable checks concern a synthetic decision-governance model; they do not establish AGI, institutional efficacy, or EFMW physics.

**Priority open questions**
1. Establish independent control of review keys, custody, and authority—not merely separate labels or hashes.
2. Demonstrate real challenge and reversal against a live, bounded resource.
3. Model multi-host authority, external APIs, queued work, and partial failure.
4. Measure residual effects after revocation and specify who can declare a system safe to resume.
5. Define liability and escalation for ambiguous or contested decisions.

**Status:** Prototype and synthetic-model stage. Live institutional and deployment assurance remains **UNRESOLVED**.

### 4.5 Cognitive rights and human–AI interaction

**Question:** Can proposed cognitive protections be translated into controls that are specific, contestable, and testable?

**Primary entry point**
- [Cognitive Rights](https://github.com/enuminous/Cognitive-Rights)

**Current disposition**
- The repository translates a proposed declaration into a framework, rights-to-test matrix, permission model, evidence format, and synthetic cases.
- Its first executable case tests whether permission is respected when narrowed and revoked.
- The local fixture exercises 16 predetermined cases. Its unanchored evidence case deliberately returns UNRESOLVED because internal consistency does not establish trusted external custody.
- The project does not establish sentience, moral standing, legal personhood, or an authentication service. Those questions remain open and are not decided by fluent behavior or a passing software test.

**Priority open questions**
1. Independent custody and trusted external anchoring of evidence.
2. Conflict handling among privacy, safety, deletion, copying, and review obligations.
3. Human-centered accessibility and meaningful appeal routes.
4. Evaluation with independent reviewers and appropriately governed participants.
5. Clear separation between proposed rights, implemented controls, and legally enforceable protections.

**Status:** Proposal plus local reference implementation; independent and live assurance remain **UNRESOLVED**.

### 4.6 Fundamental physics, field theory, and cosmology

**Question:** Do candidate EFMW structures produce mathematically consistent, dimensionally valid, falsifiable physical models that survive comparison with established theory and independent data?

**Primary entry points**
- [Standard Model Reduction](https://github.com/enuminous/Standard-Model-Reduction)
- [Higgs Gauge Lab](https://github.com/enuminous/Higgs-Gauge-Lab)
- [EFMW Physics Lab](https://github.com/enuminous/EFMW-Physics-Lab)
- [EFMW-Lagrangian](https://github.com/enuminous/EFMW-Lagrangian)
- [Rotation lab](https://github.com/enuminous/Rotation)
- [Cosmology](https://github.com/enuminous/Cosmology)
- [EFMW neutron-star glitch resonance](https://github.com/enuminous/EFMW-Neutron-Star-Glitch-Resonance)
- [EFMW constants problem](https://github.com/enuminous/EFMW-Constants-Problem)

**Current disposition**
- Standard Model Reduction documents a notation-level reconstruction of the established classical gauge-invariant Standard Model and 16 targeted symbolic checks. Its own README explicitly distinguishes this from a new parameter-free theory and leaves the 39-strata hypothesis unresolved.
- EFMW Physics Lab is a matched classical lattice simulation with a candidate scalar and hypothetical portal coupling. It is not a full Standard Model, QFT, gravity model, or verification of new physics.
- Rotation materials include source-class exclusions on specified geometries; observed cosmic rotation remains unresolved.
- The 30 November corrigendum withdraws historical assertions that EFMW solved Millennium Prize problems. No such solution should be claimed without a complete independently checkable proof of the exact problem statement.
- The EFMW C1 candidate and historical equation variants must remain distinct until a typed derivation establishes a valid bridge.

**Priority open questions**
1. Complete dimensional, sign, index, conservation, and limiting-case audits for each candidate model.
2. Specify observables, data sources, null hypotheses, and preregistered acceptance criteria before examining outcomes.
3. Compare against established baselines and known failure modes.
4. Seek external review from domain specialists with access to the exact artifacts.
5. Require independent data and replication before describing a result as physical evidence.

**Status:** A combination of established-theory reconstructions, bounded computational checks, and proposed physical hypotheses. New physical validity is not established by the existence of these artifacts.

### 4.7 Quantum geometry and quantum-gravity candidates

**Question:** Can candidate discrete or information-geometric structures reproduce known continuum and quantum results under explicit assumptions, and do they make distinct testable predictions?

**Primary entry points**
- [Base888 Quantum Geometry](https://github.com/enuminous/Base888-Quantum-Geometry)
- [Quantum-Gravity / QST-001](https://github.com/enuminous/Quantum-Gravity)
- [QST / QST-002](https://github.com/enuminous/QST)
- [EFMW papers and research notes](https://github.com/enuminous/papers)

**Current disposition**
- The repository navigation identifies a research chain from Standard Model reconstruction through Higgs-gauge work and Base888 to QST-001 and QST-002. The chain is explicitly a set of connected research artifacts, not a proved derivation.
- Standard Model and continuum-gravity inputs in current QST calculations do not establish that these theories emerge from Base888.
- The physical status of the proposed quantum-geometry bridge remains **UNRESOLVED**.

**Priority open questions**
1. State the exact mathematical object, axioms, and continuum limit.
2. Demonstrate recovery of established results in controlled regimes.
3. Identify observables that distinguish the proposal from existing models.
4. Preserve negative and failed reconstruction attempts.
5. Obtain independent mathematical and physical review.

**Status:** Candidate research program; derivation and empirical validation remain **UNRESOLVED**.

### 4.8 Oscillators, dynamical systems, and TriSphere

**Question:** Which dynamical behaviors follow from the specified equations and event rules, and which interpretations exceed the model?

**Primary entry point**
- [TriSphere laboratory](https://github.com/enuminous/trisphere)

**Current disposition**
- The repository describes a corrected oscillator model with a timed-kick simulation at specified dimensionless parameters and a separate orbit-initialized layer-grazing run.
- Its README explicitly distinguishes the diagnostic oscillator from a measured physical coupling for the broader architecture.
- The attached manuscript is attributed to Beth / TGS:ATE / ORION; the proof, diagnostic models, and claim mappings are audit work. Preserve this boundary in all derivative publications and commercial materials.
- A successful replay or Lean proof applies to the named source and run conditions, not to a physical oscillator unless an empirical bridge is separately established.

**Priority open questions**
1. Reconcile each public number to exact run files, code revision, and protocol.
2. Test numerical stability, parameter sensitivity, and alternative event rules.
3. Distinguish mathematical existence, numerical behavior, and physical interpretation.
4. Obtain independent replay and domain review.
5. Maintain explicit authorship and source attribution.

**Status:** Executable mathematical/numerical laboratory with documented limitations; physical interpretation remains open.

### 4.9 Tokamak and plasma-control investigations

**Question:** Can candidate control or geometry hypotheses be tested against established plasma simulation tools and operationally relevant constraints?

**Known research context**
- OpenSTEP / EB-CC, UKAEA Fiesta, and FreeGS were identified as relevant modeling environments in the research program.
- A reported 5 cm coil-displacement heat-load cliff was treated as a candidate simulation finding requiring source, configuration, and independent replay before generalization.
- Relevant external contacts and institutional materials are leads, not endorsements or validation.

**Priority open questions**
1. Record exact code versions, equilibria, geometry, coil configurations, boundary conditions, and input files.
2. Reproduce the displacement result from a clean environment.
3. Compare against baseline configurations and sensitivity ranges.
4. Separate synthetic model output from experimental or operational measurements.
5. Seek independent review by plasma physicists and relevant code maintainers.

**Status:** Research direction and candidate simulation findings; exact reproducibility and physical significance require source-linked validation.

### 4.10 Cognitive Physics and cognition experiments

**Question:** Can claims about cognition, recursive state, memory, coherence, or agency be translated into operational variables and experiments that distinguish competing explanations?

**Program boundary**
Cognitive Physics is a proposed experimental family, not a settled physical discipline or evidence that cognition is reducible to a single EFMW quantity. The five-experiment program should be treated as five separately specified protocols, each with an explicit target, operational definition, control, null, data source, analysis plan, and failure criterion.

**Required experiment record**
- Hypothesis and competing hypotheses.
- Operational variables and measurement validity.
- Preregistered sample, protocol, exclusions, and stopping rule.
- Controls, null model, and adversarial alternatives.
- Raw data, code, environment, and analysis outputs.
- Independent custody and replication plan.
- Result status, including null and failed outcomes.

**Priority open questions**
1. Ensure all five protocols are fully specified before treating them as experiments.
2. Distinguish computational demonstrations from observations of biological or physical systems.
3. Test measurement reliability and construct validity.
4. Avoid inferring consciousness, sentience, or physical law from self-report or model fluency.
5. Publish nulls and adverse findings.

**Status:** Research program requiring protocol-by-protocol inventory; no portfolio-wide experimental conclusion is asserted here.

### 4.11 Monolithic assurance and translation

**Question:** Can the methods developed in the research program become bounded, commercially useful technical assurance without overstating what an audit can certify?

**Primary entry points**
- [Monolithic LLC](https://github.com/enuminous/Monolithic)
- [Monolithic Zoo](https://github.com/enuminous/Monolithic-Zoo-Lean4)
- [Tortoise / Zoo methodology](https://github.com/enuminous/Tortoise)
- [EFMW scientific claims register](https://github.com/enuminous/EFMW-Scientific-Claims)
- [STOP](https://github.com/enuminous/Stop)
- [Autonomy](https://github.com/enuminous/Autonomy)

**Assurance model**
- Scope the object and exact revision.
- Freeze inputs, environment, protocol, and acceptance criteria.
- Separate source inspection, formal proof, execution, replication, and external review.
- Report PASS / FAIL / UNRESOLVED / N/A at the level of individual claims.
- Record limitations, residual risks, dependencies, and reversal authority.
- Do not turn a bounded audit into a general safety certification.

**Priority open questions**
1. Establish independent reviewer capacity and conflict disclosure.
2. Maintain a buyer-facing scope that excludes unsupported certification claims.
3. Tie each service to a reproducible evidence package and explicit acceptance criteria.
4. Track commercial demand separately from technical validity.
5. Ensure research corrections propagate into sales materials and customer reports.

**Status:** Commercial translation in development; each engagement must be bounded by its actual evidence and scope.

## 5. Evidence and claim-status vocabulary

Use the following vocabulary consistently. A status applies to a specific claim, source revision, and scope—not to an entire project by implication.

| Status | Meaning | Minimum record |
|---|---|---|
| **ASSERTED** | A claim has been stated but its supporting evidence is not yet established | Exact claim, author/source, date |
| **HYPOTHETICAL** | A proposed mechanism or model awaiting discriminating tests | Assumptions, predictions, falsifiers |
| **UNRESOLVED** | Available evidence does not decide the claim | Missing evidence and closure test |
| **SIMULATED** | An executable model produced a result under stated modeled conditions | Code revision, inputs, environment, run artifact |
| **OBSERVED** | A measurement or event was recorded in a specified setting | Raw data, instrument/process, provenance |
| **REPRODUCED** | A separate execution reproduced a specified result | Independent environment, exact source/data, logs |
| **INDEPENDENTLY_REPLICATED** | A genuinely independent team or custody path replicated the result | Independence basis, protocol, raw results |
| **FORMALLY_PROVED** | A proof checker verified a theorem for its exact formal statement and assumptions | Source, theorem, toolchain, axioms, build log |
| **CONTRADICTED** | Evidence or a counterexample defeats the claim as stated | Counterexample, scope, affected dependencies |
| **SUPERSEDED** | A later controlled record replaces an earlier result or specification | Old and new revisions, reason, migration |
| **WITHDRAWN** | The claim is no longer asserted | Withdrawal reason and affected publications |
| **BLOCKED** | A required upstream premise is contradicted, withdrawn, or insufficient | Dependency ID and release gate |
| **PASS / FAIL / N/A** | Disposition of a specified test or audit criterion only | Test ID, criterion, artifact, evaluator |

**Important distinctions**
- FORMALLY_PROVED does not mean physically true.
- SIMULATED does not mean observed in nature.
- REPRODUCED does not mean independently replicated if the same person, custody, or specification controls both runs.
- PASS is always scoped to a named criterion.
- UNRESOLVED is not a weak PASS.
- A hash establishes byte identity relative to a reference; it does not establish truth, completeness, authorship, or independence.

## 6. Provenance record required for every promoted result

Every Atlas entry that is promoted beyond an informal note should have:

1. Stable claim or experiment ID.
2. Exact statement and intended scope.
3. Source repository, path, commit, and content hash where available.
4. Author, contributors, source owner, and attribution boundary.
5. Assumptions, definitions, units, and dependency IDs.
6. Protocol, preregistration, controls, and acceptance criteria.
7. Raw data and generated artifacts, with hashes.
8. Environment and toolchain versions.
9. Exact commands and execution logs.
10. Independent reviewer or replication status, including conflicts.
11. Current disposition and date.
12. Known limitations, adverse findings, and supersession history.
13. Explicit next test that could change the disposition.

Do not infer missing provenance. Mark it MISSING or UNRESOLVED.

## 7. Cross-project relationship types

Every edge in a future machine-readable research graph must use one of these relationship types:

- navigation — useful cross-link; no substantive dependency implied.
- depends-on — the downstream result requires the upstream premise or artifact.
- implements — code realizes a specified model or protocol.
- tests — an experiment evaluates a stated claim or property.
- replicates — a separate execution follows a replication protocol; independence must be justified.
- contradicts — evidence conflicts with a claim or result.
- supersedes — a later record replaces an earlier one within a declared scope.
- attributes-to — records authorship, ownership, or source attribution.
- audits — a bounded review examines a specified object and criteria.

Never use replicates for copied artifacts, reruns by the same controlling party without an independence claim, or a different experiment that merely resembles the original.

## 8. Research governance and release gates

### 8.1 Claim release
No claim should be promoted to a public headline, customer deliverable, or institutional statement without:
- an exact statement;
- a source revision and evidence class;
- assumptions and dependencies;
- adverse results and known limitations;
- a reviewer appropriate to the claim;
- a clear statement of what the evidence does not establish.

### 8.2 Correction propagation
When an upstream premise is contradicted, withdrawn, or superseded:
- preserve the original record;
- create a correction record;
- identify dependent claims;
- block affected unconditional claims;
- retain conditional claims only when the condition is explicit and valid;
- document downstream closure rather than claiming blanket remediation.

### 8.3 Independence
Independence is an empirical and governance property, not a label. Distinct accounts, keys, hashes, roles, or organizations do not by themselves establish independent control. Record who can set criteria, hold raw data, change the verifier, select reviewers, and reverse a decision.

### 8.4 Attribution and intellectual property
Preserve source ownership and contribution boundaries. In particular, ORION and TriSphere materials include source and manuscript attribution to A. Beth Jones / TGS:ATE. Monolithic implementation or audit work must not be represented as ownership of upstream concepts or source manuscripts absent an explicit agreement. Do not invent equity, licensing, endorsement, or authorship arrangements.

## 9. Priority roadmap

### P0 — integrity and reproducibility
1. Repair the STOP verifier's event-sequence validation and independent reconstruction.
2. Run STOP from a clean checkout and obtain an actual CI result on the published revision.
3. Update the EFMW Atlas with exact STOP repair commit and test logs only after they exist.
4. Reconcile the current scientific-claims register with all active public entry points.
5. Build a claim-to-artifact ledger for the most consequential live claims.

### P1 — independent review
1. Select a small number of claims with the clearest evidence and highest external relevance.
2. Prepare reviewer packets with source pins, protocols, raw data, and explicit questions.
3. Secure independent custody and reviewer challenge routes.
4. Publish reviewer findings, including disagreement and unresolved issues.

### P2 — research consolidation
1. Create one machine-readable registry of projects, claims, experiments, and artifacts.
2. Replace broad repository counts with a verified, dated inventory.
3. Identify duplicate, historical, inactive, and superseded repositories.
4. Record explicit dependencies rather than inferred conceptual similarity.
5. Create a publication map that distinguishes papers, protocols, software, data, and commentary.

### P3 — institutional translation
1. Convert the most reproducible methods into bounded Monolithic audit packages.
2. Keep research hypotheses separate from customer-facing findings.
3. Develop an external reviewer pool and conflict policy.
4. Define a correction and incident-response process.
5. Evaluate commercial adoption independently of scientific validation.

## 10. What success looks like

The Atlas succeeds when an informed outsider can:
- find the canonical artifact for a claim;
- reproduce the stated result or see exactly why it cannot be reproduced;
- identify the assumptions and dependencies;
- distinguish a proof from a simulation and a simulation from an observation;
- locate negative results and corrections;
- challenge the conclusion through an independent route;
- determine who is responsible for the next action.

The Atlas should make it easier to disagree with EFMW, revise it, or reject a claim without losing the useful work around it. A research institution becomes credible not when every branch confirms the central thesis, but when every branch can survive honest scrutiny—including evidence that it is wrong.

## 11. Maintenance

- Update the Atlas only from source-linked evidence.
- Date every status change.
- Do not overwrite historical outcomes.
- Keep project-level READMEs authoritative for implementation details; this document is the portfolio map.
- Treat the machine-readable project register as a curated index, not a complete crawl of the repository network.
- The Atlas maintainer must mark unknown fields as UNRESOLVED, not fill them by inference.

**Next review:** after the STOP verifier repair and the first claim-to-artifact registry pass.


## 4.8 MATHEMATICA MAGNA — mathematical research portfolio

**Programme overview:** [WEAVER NEXUS 369 ∞ — MATHEMATICA MAGNA](https://github.com/enuminous/papers/blob/main/WEAVER-NEXUS-369-MATHEMATICA-MAGNA-2026-12-13.md)  
**Source attribution:** Ryan (“Architect Weaver”); shared from X through ChatGPT chat-share in the Monolithic LLC Chatroom, as reported by Matthew. Original source and reuse permissions not independently authenticated. Monolithic's role is editorial integration, not a claim of authorship.
**Observatory integration:** [Programme mapping and evidence contract](https://github.com/enuminous/Observatory/blob/main/MATHEMATICA_MAGNA.md)

**Question:** Can discovery, finite classification, exceptional algebra, spectral analysis, arithmetic geometry, and proof-oriented computation be organized into a source-pinned, independently reviewable mathematical knowledge system?

**Programme map**
- INTELLECTUS MAGNA: NOESIS / LOGOS / SOPHIA — discovery, proof, interpretation.
- MATHOS PRIME — executable workbench and dependency records.
- LUDUS MATHEMATICUS — finite combinatorics and tournament overlap.
- MATHEMATICA SACRA — exceptional algebra and geometry.
- SPECTRALIS — spectral and operator correspondences.
- GOLAY × LATTICIS × MONSTER — codes, lattices, modular forms.
- INFINITAS × CURVAE — arithmetic geometry and elliptic curves.
- MASSA × COERCITAS × INTERACTIO — finite gauge dynamics, compatible excitations, overlapping interactions.
- DYNAMICA × PHYSIS — applied mathematics and scientific models.
- ASSIMILATIO × SCIENTIA — sources and dependencies.
- PROBATIO × PRAXIS — certificates, proof obligations, replay, challenge.

**Evidence boundary:** supplied counts are inherited and overlapping; candidate results remain unratified pending their stated review and formalization. The tournament interval, BSD computations, finite gauge bounds, and exceptional-structure calculations retain source-specific assumptions. No Millennium Prize solution, general intelligence, complete Yang–Mills construction, or physical unification is claimed.

**Integration rule:** cross-links are navigation, not proof of derivation or equivalence. Every promoted claim must be pinned to exact artifacts and commits, with definitions, assumptions, evidence class, reproduction instructions, review status, and open obligations. Existing MOC-001 counts and scorecard remain unchanged.
