---
name: gortex-4-dirs-converttemplates
description: "Work in the . +4 dirs · convertTemplates area — 55 symbols across 5 files (88% cohesion)"
---

# . +4 dirs · convertTemplates

55 symbols | 5 files | 88% cohesion

## When to Use

Use this skill when working on files in:

- `external-call::stdlib:valibot`
- `src/modules/appState/domain/Backup.ts`
- `src/modules/mods/domain/Mods.ts`
- `src/modules/templates/domain/Backup.ts`
- `src/tests/migrations/migration-utils.ts`

## Key Files

| File                                      | Symbols                                                                            |
| ----------------------------------------- | ---------------------------------------------------------------------------------- |
| `external-call::stdlib:valibot`           | valibot                                                                            |
| `src/modules/appState/domain/Backup.ts`   | NormalizedBackup, parseResult, dataWithDates, modsManagerParseResult, version, ... |
| `src/modules/mods/domain/Mods.ts`         | isPersistedModByIdForProfileByAllycode, safeParseResult, obj                       |
| `src/modules/templates/domain/Backup.ts`  | v31ParseResult, migrate, parameters, parsedJSON, normalizeTemplatesJSON, ...       |
| `src/tests/migrations/migration-utils.ts` | validation, validateAgainstLatestSchema, error, data                               |

## Connected Communities

- **components/Filters +28 dirs** (2 cross-edges)
- **schemas/mods-manager +1 dirs · fromGIMOLastRuns** (1 cross-edges)
- **. +3 dirs · finishModOptimization** (1 cross-edges)
- **utils +10 dirs** (1 cross-edges)
- **. +3 dirs · isArray** (1 cross-edges)
- **. +6 dirs · defaultCompilation$.hardRequire…** (1 cross-edges)
- **profilesManagement/components +2 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-157")
explore(operation:"context", task:"understand . +4 dirs · convertTemplates", format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
