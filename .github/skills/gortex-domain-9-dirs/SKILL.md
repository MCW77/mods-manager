---
name: gortex-domain-9-dirs
description: "Work in the domain +9 dirs area — 81 symbols across 13 files (70% cohesion)"
---

# domain +9 dirs

81 symbols | 13 files | 70% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `src/domain/Character.ts`
- `src/domain/CharacterSettings.ts`
- `src/domain/OptimizationPlan.ts`
- `src/modules/charactersManagement/state/charactersManagement.ts`
- `src/modules/compilations/state/compilations.ts`
- `src/modules/modsView/domain/sortValue.ts`
- `src/modules/modsView/state/modsView.ts`
- `src/modules/planEditing/state/planEditing.ts`
- `src/modules/roster/state/roster.ts`
- `src/modules/templates/state/templates.ts`
- `src/utils/globalLegendPersistSettings.ts`
- `src/utils/groupByKey.ts`

## Key Files

| File                                                             | Symbols                                                                                                       |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| ``                                                               | values                                                                                                        |
| `src/domain/Character.ts`                                        | char, characterSettings, targets, char, defaultTargets, ...                                                   |
| `src/domain/CharacterSettings.ts`                                | CharacterSettingsIndexer, CharacterSettings                                                                   |
| `src/domain/OptimizationPlan.ts`                                 | health, physDmg, accuracy, createOptimizationPlan, critChance, ...                                            |
| `src/modules/charactersManagement/state/charactersManagement.ts` | customFilterById.filterPredicate, modsEquippedOnCharacter, modAssignments, character, modsAssignedToCharacter |
| `src/modules/compilations/state/compilations.ts`                 | allycode, compilation, compilations$.resetOptimizationConditions, compilationById$                            |
| `src/modules/modsView/domain/sortValue.ts`                       | value, cached, mod, sortBy, getSortValue, ...                                                                 |
| `src/modules/modsView/state/modsView.ts`                         | modsView$.transformedMods, grouped, sortDirections, mods, sortOptions, ...                                    |
| `src/modules/planEditing/state/planEditing.ts`                   | character, target$.namesOfBuiltinTargets                                                                      |
| `src/modules/roster/state/roster.ts`                             | characters, roster$.squadGP                                                                                   |
| `src/modules/templates/state/templates.ts`                       | templates$.userTemplates                                                                                      |
| `src/utils/globalLegendPersistSettings.ts`                       | mod, character, upgradeProfilesTo23, upgradeProfilesTo21, profile, ...                                        |
| `src/utils/groupByKey.ts`                                        | T, groupByKey, arr, keyFunc                                                                                   |

## Entry Points

- `src/modules/modsView/state/modsView.ts::modsView$.transformedMods@160`

## Connected Communities

- **components/Filters +28 dirs** (4 cross-edges)
- **domain +5 dirs · getStatValueForCharacterWithMods** (2 cross-edges)
- **statistics/components +9 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-176")
explore(operation:"context", task:"understand domain +9 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/modules/modsView/state/modsView.ts::modsView$.transformedMods@160"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
