---
name: gortex-schemas-mods-manager-1-dirs-loadmodsmanagerbackup
description: "Work in the schemas/mods-manager +1 dirs · loadModsManagerBackup area — 68 symbols across 2 files (86% cohesion)"
---

# schemas/mods-manager +1 dirs · loadModsManagerBackup

68 symbols | 2 files | 86% cohesion

## When to Use

Use this skill when working on files in:

- `src/domain/schemas/mods-manager/ModsManagerSchemas.ts`
- `src/modules/appState/state/appState.ts`

## Key Files

| File                                                    | Symbols                                                                                     |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `src/domain/schemas/mods-manager/ModsManagerSchemas.ts` | LatestModsManagerBackupDataSchemaOutput                                                     |
| `src/modules/appState/state/appState.ts`                | currentProfileLockedStatus, compilation, backupRoster, backupDatacronsOfProfile, modId, ... |

## Connected Communities

- **utils +10 dirs** (7 cross-edges)
- **. +6 dirs · defaultCompilation$.hardRequire…** (4 cross-edges)
- **domain +9 dirs** (1 cross-edges)
- **. +4 dirs · mergeCharacterTemplates** (1 cross-edges)
- **. +8 dirs** (1 cross-edges)
- **domain +2 dirs · createSecondaryStat** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-41")
explore(operation:"context", task:"understand schemas/mods-manager +1 dirs · loadModsManagerBackup", format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
