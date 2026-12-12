---
name: gortex-15-dirs
description: "Work in the . +15 dirs area — 83 symbols across 16 files (87% cohesion)"
---

# . +15 dirs

83 symbols | 16 files | 87% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `src/components/RenderIfVisible/RenderIfVisible.tsx`
- `src/modules/compilations/state/compilations.ts`
- `src/modules/currencies/state/currencies.ts`
- `src/modules/datacrons/state/datacrons.ts`
- `src/modules/hotUtils/state/hotUtils.tsx`
- `src/modules/incrementalOptimization/state/incrementalOptimization.ts`
- `src/modules/lockedStatus/state/lockedStatus.ts`
- `src/modules/materials/state/materials.ts`
- `src/modules/modsView/state/modsView.ts`
- `src/modules/optimizationSettings/state/optimizationSettings.ts`
- `src/modules/planEditing/state/planEditing.ts`
- `src/modules/profilesManagement/state/profilesManagement.ts`
- `src/modules/stackRank/state/stackRank.ts`
- `src/modules/statistics/state/statistics.ts`
- `src/utils/intersectionObserver.ts`

## Key Files

| File                                                                   | Symbols                                                                          |
| ---------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| ``                                                                     | delete                                                                           |
| `src/components/RenderIfVisible/RenderIfVisible.tsx`                   | RenderIfVisible, setIsVisible, setVisibleOnIdle, isVisible, intersectionRef, ... |
| `src/modules/compilations/state/compilations.ts`                       | compilations$.deleteCompilation, compilations$.deleteProfile, allycode, id       |
| `src/modules/currencies/state/currencies.ts`                           | allycode, currencies$.deleteProfile                                              |
| `src/modules/datacrons/state/datacrons.ts`                             | datacrons$.deleteProfile, allycode                                               |
| `src/modules/hotUtils/state/hotUtils.tsx`                              | allycode, hotutils$.deleteProfile                                                |
| `src/modules/incrementalOptimization/state/incrementalOptimization.ts` | incrementalOptimization$.deleteProfile, allycode                                 |
| `src/modules/lockedStatus/state/lockedStatus.ts`                       | characterId, lockedStatus$.toggleCharacterForActivePlayer                        |
| `src/modules/materials/state/materials.ts`                             | allycode, materials$.deleteProfile                                               |
| `src/modules/modsView/state/modsView.ts`                               | category, id, isIdActive, newName, modsView$.removeViewSetup, ...                |
| `src/modules/optimizationSettings/state/optimizationSettings.ts`       | allycode, optimizationSettings$.deleteProfile                                    |
| `src/modules/planEditing/state/planEditing.ts`                         | setName, target$.removeSetBonus, restrictions                                    |
| `src/modules/profilesManagement/state/profilesManagement.ts`           | profilesByAllycode, allycode, profilesManagement$.deleteProfile, activeAllycode  |
| `src/modules/stackRank/state/stackRank.ts`                             | allycode, stackRank$.deleteProfile                                               |
| `src/modules/statistics/state/statistics.ts`                           | key5dot, remainingMods, visitedCombos, handleSlotEntries, entry5dot, ...         |
| `src/utils/intersectionObserver.ts`                                    | observer, observerInfo, root, element, rootMap, ...                              |

## Entry Points

- `src/components/RenderIfVisible/RenderIfVisible.tsx::RenderIfVisible`

## Connected Communities

- **. +8 dirs** (4 cross-edges)
- **statistics/components +9 dirs** (2 cross-edges)
- **. +5 dirs · add** (2 cross-edges)
- **utils +10 dirs** (1 cross-edges)
- **. +7 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-180")
explore(operation:"context", task:"understand . +15 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/components/RenderIfVisible/RenderIfVisible.tsx::RenderIfVisible"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
