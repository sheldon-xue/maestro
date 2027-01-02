# Maestro × Orca P0 Local Contract POC

**Date:** 2026-12-30  
**Host:** Linux x86_64  
**Node:** v22.16.0  
**Git:** 2.47.3

This bundle contains independent Maestro-facing contract/behavior harnesses prepared after static inspection of public Orca v1.4.327 source files.

## Important limitation

The environment could not resolve `github.com`, so the Orca repository could not be cloned. `rustc`, `cargo`, `pnpm`, and real Agent CLIs were not installed. Therefore:

- These scripts do **not** compile or run transplanted Orca source code.
- The PTY harness tests the `pty-bridge-v1` frame contract only; it does not create a real PTY.
- The process harness validates a Maestro-side contract implementation on this Linux host; it is not the upstream Process Host package test suite.
- Git tests use a temporary local bare remote and real Git worktrees, but do not execute Orca Worktree source code.
- No macOS or Windows POC was run.

See `Maestro_Orca_P0_Source_Audit_POC_Report_v1.0.md` for the detailed boundary and pending tasks.

## Run

```bash
node scripts/process-host-contract-poc.mjs
node scripts/pty-wire-contract-poc.mjs
node scripts/attempt-fencing-poc.mjs
node scripts/runtime-part-graph-poc.mjs
bash scripts/git-worktree-claim-poc.sh
```

## Included checks

- Process spawn, UTF-8 output, bounded output, timeout and POSIX process-group termination.
- Length-prefixed PTY frame encode/decode, JSON/data frames, max frame size and truncated payload rejection.
- Execution Attempt fencing and Maestro/Provider Session ID separation.
- Runtime Part dependency topological ordering and cycle detection.
- Git main-branch concurrent task claim, Worktree creation only after claim sync, feature commit/merge, completion sync and cleanup.

## Boundary (binding)

These harnesses are **strategy-contract POC only** (5 groups / 18 checks, Linux x86_64, 2026-12-30): they do not compile or integrate upstream Orca source, do not create a real PTY or desktop-client E2E evidence, and must not be read as product-capability `PASS`. The binding scope statement is maintained in `docs/reviews/i0-09-contract-poc-boundary.md`; the `E2E:7` evidence template is in `docs/evidence/README.md` and the capability ledger in `docs/ledgers/capability-status-ledger.md`.
