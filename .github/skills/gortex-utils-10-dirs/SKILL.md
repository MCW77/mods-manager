---
name: gortex-utils-10-dirs
description: "Work in the utils +10 dirs area — 148 symbols across 12 files (84% cohesion)"
---

# utils +10 dirs

148 symbols | 12 files | 84% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `src/domain/BaseError.ts`
- `src/modules/characters/api/fetchBaseCharacters.ts`
- `src/modules/characters/state/characters.ts`
- `src/modules/dialog/state/dialog.tsx`
- `src/modules/mods/domain/Mods.ts`
- `src/modules/modsView/components/GroupedMods.tsx`
- `src/modules/modsView/domain/ModsViewOptions.ts`
- `src/modules/planEditing/state/planEditing.ts`
- `src/modules/progress/state/progress.ts`
- `src/utils/globalLegendPersistSettings.ts`
- `src/utils/objectEntries.ts`

## Key Files

| File                                                | Symbols                                                                                               |
| --------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| ``                                                  | info, forEach, error                                                                                  |
| `src/domain/BaseError.ts`                           | error, BaseError, reason, solution                                                                    |
| `src/modules/characters/api/fetchBaseCharacters.ts` | fetchBaseCharacters, error, response, data                                                            |
| `src/modules/characters/state/characters.ts`        | baseCharacterById, error, characters$.fetchBaseCharacters                                             |
| `src/modules/dialog/state/dialog.tsx`               | options, actionLabel, actionHandler, dialog$.showFlash, title, ...                                    |
| `src/modules/mods/domain/Mods.ts`                   | getModsFromPersisted, allycode, modsPersistedData, error, allycodes, ...                              |
| `src/modules/modsView/components/GroupedMods.tsx`   | modGroups$.closeAll, modGroups$.openAll                                                               |
| `src/modules/modsView/domain/ModsViewOptions.ts`    | SecondarySettings                                                                                     |
| `src/modules/planEditing/state/planEditing.ts`      | template, templateKeys, armor, characterTemplates, resistance, ...                                    |
| `src/modules/progress/state/progress.ts`            | progress$.start, progress$.resetProgress, progress$.init, progress$.finish, progress$.errorAbort, ... |
| `src/utils/globalLegendPersistSettings.ts`          | error, transaction, settled, error, error, ...                                                        |
| `src/utils/objectEntries.ts`                        | objectEntries, Entries, obj, T                                                                        |

## Entry Points

- `src/utils/globalLegendPersistSettings.ts::upgradeTo19`
- `src/utils/globalLegendPersistSettings.ts::upgradeTo18`
- `src/modules/progress/state/progress.ts::progress$.init@44`

## Connected Communities

- **. +3 dirs · isArray** (8 cross-edges)
- **. +6 dirs · defaultCompilation$.hardRequire…** (5 cross-edges)
- **domain +5 dirs · getStatValueForCharacterWithMods** (4 cross-edges)
- **domain +9 dirs** (3 cross-edges)
- **tests/migrations +2 dirs** (2 cross-edges)
- **components/Filters +28 dirs** (2 cross-edges)
- **domain +5 dirs · every** (1 cross-edges)
- **domain +14 dirs** (1 cross-edges)
- **modsView/domain +4 dirs** (1 cross-edges)
- **. +4 dirs · mergeCharacterTemplates** (1 cross-edges)
- **statistics/components +9 dirs** (1 cross-edges)
- **utils · upgradeRostersTo30** (1 cross-edges)
- **. +3 dirs · appState$.loadBackup** (1 cross-edges)
- **. +7 dirs** (1 cross-edges)
- **. +5 dirs · from** (1 cross-edges)
- **domain +2 dirs · createSecondaryStat** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-178")
explore(operation:"context", task:"understand utils +10 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/utils/globalLegendPersistSettings.ts::upgradeTo19"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
