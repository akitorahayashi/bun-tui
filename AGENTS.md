
# Agent Guide

## Purpose

Template repository for interactive terminal applications built with Bun,
TypeScript, React, and Ink.

## Runtime

- Use Bun commands only.
- Keep the package as ESM with `type: "module"` in `package.json`.
- Install dependencies with `bun install`.
- Run the sample-backed development TUI with `bun run dev`.
- Run the production composition root with `bun run start`.
- Build the standalone binary with `bun run build`.
- Run static validation with `bun run check`.
- Run tests with `bun run test`.
- Apply repository formatting with `bun run fix`.

## Development Rules

- Keep dependencies minimal and clearly justified.
- Keep the TUI independent from concrete data sources through an injected
  asynchronous source contract.
- Keep development scenarios behind a dedicated development composition root.
- Keep sample and fixture data out of the production composition root and
  standalone binary.
- Keep loading, ready, empty, and failed states explicit.
- Abort active asynchronous work when it is replaced or the TUI exits.
- Do not add silent fallback behavior.
- Keep tests focused on externally observable behavior.
- Do not read `.mx/*.md` unless explicitly requested by the user.
