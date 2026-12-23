# Development Environment Setup Guide

This repository has two separate development paths: the deliberately incomplete TypeScript + Jest exercise, and the review-stage four-player C# local table.

## What these commands actually run

Read [canon and implementation boundaries](CANON_AND_CONTINUITY.md) before selecting work. The root Node/Jest workflow tests a six-position, two-owner exercise and an RPG actor compatibility contract; it is not the canonical four-player game. The local C# review table now runs with .NET 8, and has separate [browser and canonical replay checks](../local/README.md#trace-a-move). It is loopback-only, not a public hosted match or full rule implementation. Follow the current source-family boundary and known limits described there; do not extend the alternate lowercase C# scaffold.

At the 7 November 2026 audit, typecheck passed; Jest reported 24 passed and 24 failed. The current Repo Hygiene workflow explicitly checks the four unchanged starter files and permits only the same two known twelve-test failure suites (`Not implemented` and `GameEngine is not a constructor`); every non-candidate suite must pass. This is a documented incomplete candidate exercise, not an acceptance pass. The maintained beginner exercise is [Training](https://github.com/Loptr-Lab/training/blob/main/CANDIDATE.md).

For a working exercise state-inspection helper, follow `types.ts`: `isSteam(board, position)` reads `board.squareStatus` by coordinate and compares the turn to `steamUntilTurn`. It is pure; an entry expiring at turn 2 gives true at turn 2 and false at turn 3. This is exercise state, not canonical Veiled duration. `getLegalMoves` in `engine.ts` still stops at the placeholder.

## Quick Start

### Prerequisites
- Node.js 20+
- npm 10+

### Local setup
```bash
git clone https://github.com/Loptr-Lab/veiled-dominion-engine.git
cd veiled-dominion-engine
npm ci
```

### Verify
```bash
node --version
npm --version
npm run typecheck
npm test
```

## Dev Container

The repo includes `.devcontainer/devcontainer.json` for VS Code Dev Containers/Codespaces.

- Base image: `mcr.microsoft.com/devcontainers/javascript-node:1-20-bookworm`
- Post-create bootstrap: `npm ci`
- Forwarded ports: none required for default test workflow

To use it:
1. Open the repository in VS Code.
2. Run **Dev Containers: Reopen in Container**.
3. Wait for `npm ci` to complete.
4. Run `npm run typecheck && npm test`.

## Environment variables

No environment variables are required for current local development flows.

If future features introduce runtime config, copy `.env.example` to `.env` and fill the documented values.

## Common commands

```bash
npm ci
npm test
npm run test:watch
npm run typecheck
```
