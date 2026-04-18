# soll-node-examples

Demonstrates [soll](https://github.com/marginallyuseful/soll) test selection with **bun test**, **jest**, and **vitest**. Each test runner only executes tests affected by your changes.

## How it works

The `packages/app` library has three modules with this dependency graph:

```
format.ts --> math.ts
validate.ts (standalone)
```

Each runner package (`bun-example`, `jest-example`, `vitest-example`) has tests for all three modules. When you change `math.ts`, soll detects that `format.ts` depends on it and runs `math.test` + `format.test` — but skips `validate.test` entirely.

## Prerequisites

- [bun](https://bun.sh) >= 1.0

## Setup

```sh
bun install
```

## Running the examples

### Bun

```sh
cd packages/bun-example
bun test
```

### Jest

```sh
cd packages/jest-example
bunx jest
```

### Vitest

```sh
cd packages/vitest-example
bunx vitest run
```

## Try it

1. Make a change to `packages/app/src/math.ts` (e.g. add a comment)
2. Run any of the test commands above
3. Observe that `validate.test.ts` is skipped

## Runner configuration

Each runner integrates soll via a single config line:

**Bun** (`bunfig.toml`):
```toml
[test]
preload = ["@marginallyuseful/soll-bun/preload"]
```

**Jest** (`jest.config.ts`):
```ts
{ preset: "@marginallyuseful/soll-jest" }
```

**Vitest** (`vitest.config.ts`):
```ts
{ test: { sequence: { sequencer: "@marginallyuseful/soll-vitest/sequencer" } } }
```

## Packages

| Package | Description |
|---------|-------------|
| [@marginallyuseful/soll-bun](https://www.npmjs.com/package/@marginallyuseful/soll-bun) | Bun test adapter |
| [@marginallyuseful/soll-jest](https://www.npmjs.com/package/@marginallyuseful/soll-jest) | Jest adapter |
| [@marginallyuseful/soll-vitest](https://www.npmjs.com/package/@marginallyuseful/soll-vitest) | Vitest adapter |
| [@marginallyuseful/soll-native](https://www.npmjs.com/package/@marginallyuseful/soll-native) | Native bindings |
