# EFMW Master Engine

**Scope:** one inventory and retrieval engine for the public enuminous corpus, and a single direct 3-SAT counterexample challenge. This is not a monolithic executable integration of all projects.

- [Repository manifest](repositories.json): 177 unique public default-branch repositories observed via paginated connector search, 1 nonpublic repository excluded from public indexing and publication.
- [Corpus ingestion](ingest.py): resolve branch to commit and tree; record returned file paths and blob IDs; bounded full-text index up to five UTF-8 documents per repository (256 KiB each), explicit partial status, priority source retrieval. No upstream code execution, no unbounded cloning or private disclosure. The collection is source data, not a certificate of truth.
- [Source map](source-map.json): actual evidence routing for the challenge.
- [One round protocol](protocol.json), [analytic proof](THEOREM.md), [executed result](result.json), [DIMACS input](instance.cnf), [runner](round.js).
- [Official workflow](../.github/workflows/master-pnp.yml): corpus ingestion followed by replay; artifact includes index and receipts. A missing source blocks the indexed replay gate.

## Reproduce
From the repository root:
```sh
python3 master-engine/ingest.py --self-test
# GITHUB_TOKEN can be a suitably scoped read-only token for public API rate limits.
python3 master-engine/ingest.py --out master-corpus
python3 master-engine/ingest.py --out master-corpus --query '"3-SAT"'
node master-engine/round.js > replay.json
cmp replay.json master-engine/result.json
node master-engine/round.js --dimacs > replay.cnf
cmp replay.cnf master-engine/instance.cnf
```
Do not commit the corpus database or tokens. Source receipts include pinned Git commits, blob hashes, failures and coverage. A private repository must be handled separately in a user-controlled private workspace; no private records are included here.

## Result
**WINNER: exact DPLL with checked witness. LOSER: bounded non-increasing Hamming descent from zero.** All allowed proper flips worsen the cost. This is a theorem about the declared transition class, not a solution to P vs NP.

No external source programs are executed. No claim of exhaustive file-byte ingestion, independent reproduction, formal Lean verification, or new general complexity bound.
