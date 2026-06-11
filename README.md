# bun-tui

`bun-tui` is a template repository for interactive terminal applications built
with Bun, TypeScript, React, and Ink.

The repository demonstrates explicit loading states, keyboard interaction,
abortable asynchronous data loading, isolated development sample data, and a
compiled production binary.

## Setup

```bash
bun install
```

## Usage

```bash
bun run dev
```

The development entrypoint renders deterministic sample items without external
services. Use the arrow keys to move, Enter to show details, `r` to reload, and
`q` to quit.

The production entrypoint intentionally reports an unconfigured data source:

```bash
bun run start
```

Replace `unconfiguredSource` in `src/main.tsx` with a product-owned
implementation of `ItemSource`.

## Tasks

```bash
bun run dev
bun run start
bun run build
bun run check
bun run test
```

`bun run fix` applies Biome formatting and safe lint fixes.

## Runtime

The package is ESM via `type: "module"` in `package.json`.
`src/dev.tsx` composes the TUI with deterministic sample data.
`src/main.tsx` is the production composition root and does not reference sample
data. The TUI receives its asynchronous data source through the `ItemSource`
contract in `src/items/source.ts`.

`bun run build` compiles the production composition root to `dist/bun-tui` and
verifies that the development sample source is absent from the binary.
