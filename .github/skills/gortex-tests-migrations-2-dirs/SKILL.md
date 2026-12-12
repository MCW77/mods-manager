---
name: gortex-tests-migrations-2-dirs
description: "Work in the tests/migrations +2 dirs area — 58 symbols across 5 files (89% cohesion)"
---

# tests/migrations +2 dirs

58 symbols | 5 files | 89% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `src/tests/migrations/database-migrations.test.ts`
- `src/tests/migrations/fixtures-loader.ts`
- `src/tests/migrations/migration-utils.ts`
- `src/utils/globalLegendPersistSettings.ts`

## Key Files

| File                                               | Symbols                                                       |
| -------------------------------------------------- | ------------------------------------------------------------- |
| ``                                                 | contains                                                      |
| `src/tests/migrations/database-migrations.test.ts` | oldDBVersion, newDBVersion, dbName, data, oldDb, ...          |
| `src/tests/migrations/fixtures-loader.ts`          | loader, mod, loadFixture, key, fixtureName, ...               |
| `src/tests/migrations/migration-utils.ts`          | storeName, key, version, oldVersion, dbName, ...              |
| `src/utils/globalLegendPersistSettings.ts`         | upgradeTo25, event, storeNames, upgradeTo24, transaction, ... |

## Connected Communities

- **utils +10 dirs** (2 cross-edges)
- **. +6 dirs · defaultCompilation$.hardRequire…** (1 cross-edges)
- **. +3 dirs · isArray** (1 cross-edges)
- **. +7 dirs** (1 cross-edges)
- **. +5 dirs · add** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-167")
explore(operation:"context", task:"understand tests/migrations +2 dirs", format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
