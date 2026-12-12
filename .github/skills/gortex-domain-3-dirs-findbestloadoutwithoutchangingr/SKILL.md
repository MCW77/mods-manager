---
name: gortex-domain-3-dirs-findbestloadoutwithoutchangingr
description: "Work in the domain +3 dirs · findBestLoadoutWithoutChangingR… area — 174 symbols across 5 files (75% cohesion)"
---

# domain +3 dirs · findBestLoadoutWithoutChangingR…

174 symbols | 5 files | 75% cohesion

## When to Use

Use this skill when working on files in:

- `src/domain/GIMOStatNames.ts`
- `src/domain/SetRestrictions.ts`
- `src/domain/types/ModTypes.ts`
- `src/modules/planEditing/components/SetRestrictionsWidget.tsx`
- `src/workers/optimizer.ts`

## Key Files

| File                                                           | Symbols                                                                                    |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `src/domain/GIMOStatNames.ts`                                  | GIMOSetStatNames                                                                           |
| `src/domain/SetRestrictions.ts`                                | SetRestrictions                                                                            |
| `src/domain/types/ModTypes.ts`                                 | GIMOSlots                                                                                  |
| `src/modules/planEditing/components/SetRestrictionsWidget.tsx` | setRestrictions, getSelectedSetOccurrences, SelectedSetButtonProps, count, occurrence, ... |
| `src/workers/optimizer.ts`                                     | setlessMods, modPartiallyScoredStats, r, setName, loadoutScore, ...                        |

## Entry Points

- `src/workers/optimizer.ts::findBestLoadoutWithoutChangingRestrictions`

## Connected Communities

- **components/Filters +28 dirs** (10 cross-edges)
- **. +5 dirs · add** (6 cross-edges)
- **. +8 dirs** (5 cross-edges)
- **workers · get** (5 cross-edges)
- **. +6 dirs · defaultCompilation$.hardRequire…** (4 cross-edges)
- **domain +9 dirs** (3 cross-edges)
- **workers · findBestLoadoutForCharacter** (2 cross-edges)
- **domain +5 dirs · every** (1 cross-edges)
- **. +7 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-198")
explore(operation:"context", task:"understand domain +3 dirs · findBestLoadoutWithoutChangingR…", format:"gcx")
relations(operation:"usages", target:{symbol:"src/workers/optimizer.ts::findBestLoadoutWithoutChangingRestrictions"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
