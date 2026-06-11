# Contributing

## Scope

`bun-tui` is a Bun, TypeScript, React, and Ink template repository for
interactive terminal applications.

The repository owns:

- the production composition root in `src/main.tsx`
- the sample-backed development composition root in `src/dev.tsx`
- the interactive screen in `src/screen.tsx`
- the data source contract and sample feature in `src/items/`
- the repository-owned tests in `tests/`
- the validation surface in `package.json`
- the GitHub Actions automation in `.github/workflows/`

## Local Verification

`bun` is the canonical local task surface.

The repository-owned tasks are:

- `bun run dev`
- `bun run start`
- `bun run build`
- `bun run fix`
- `bun run check`
- `bun run test`

`bun run fix` applies Biome formatting and safe lint fixes.
`bun run build` compiles a standalone executable with `bun build --compile`
and verifies that development sample data is absent from the production binary.
`bun run check` runs Biome validation and TypeScript typechecking.
`bun run test` runs the Bun test suite.

## Runtime Version

The Bun version is fixed by the `packageManager` field in `package.json`.
Local development and GitHub Actions read the same repository-owned version.
