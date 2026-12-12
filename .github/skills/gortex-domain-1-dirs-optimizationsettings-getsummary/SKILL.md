---
name: gortex-domain-1-dirs-optimizationsettings-getsummary
description: "Work in the domain +1 dirs · optimizationSettings$.getSummary area — 54 symbols across 3 files (83% cohesion)"
---

# domain +1 dirs · optimizationSettings$.getSummary

54 symbols | 3 files | 83% cohesion

## When to Use

Use this skill when working on files in:

- `src/domain/CharacterSummaryStat.ts`
- `src/domain/GIMOStatNames.ts`
- `src/modules/optimizationSettings/state/optimizationSettings.ts`

## Key Files

| File                                                             | Symbols                                                            |
| ---------------------------------------------------------------- | ------------------------------------------------------------------ |
| `src/domain/CharacterSummaryStat.ts`                             | stat, cloneStat, result, stat, value, ...                          |
| `src/domain/GIMOStatNames.ts`                                    | CalculatedCharacterSummaryStatNames, GIMOCharacterSummaryStatNames |
| `src/modules/optimizationSettings/state/optimizationSettings.ts` | modLoadout, summary, stat, i, withUpgrades, ...                    |

## Entry Points

- `src/modules/optimizationSettings/state/optimizationSettings.ts::optimizationSettings$.getSummary@148`

## Connected Communities

- **domain +1 dirs · fromScaled** (4 cross-edges)
- **mods/domain +4 dirs** (3 cross-edges)
- **domain +1 dirs · createMod** (2 cross-edges)
- **domain +2 dirs · deserializePrimaryStat** (2 cross-edges)
- **utils +10 dirs** (1 cross-edges)
- **domain +9 dirs** (1 cross-edges)
- **. +6 dirs · includes** (1 cross-edges)
- **domain +2 dirs · createCombinedPredicate** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-108")
explore(operation:"context", task:"understand domain +1 dirs · optimizationSettings$.getSummary", format:"gcx")
relations(operation:"usages", target:{symbol:"src/modules/optimizationSettings/state/optimizationSettings.ts::optimizationSettings$.getSummary@148"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
