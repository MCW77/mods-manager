---
name: gortex-8-dirs
description: "Work in the . +8 dirs area — 89 symbols across 9 files (62% cohesion)"
---

# . +8 dirs

89 symbols | 9 files | 62% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `src/domain/OptimizationPlan.ts`
- `src/modules/charactersManagement/state/charactersManagement.ts`
- `src/modules/compilations/state/compilations.ts`
- `src/modules/hotUtils/state/hotUtils.tsx`
- `src/modules/lockedStatus/state/lockedStatus.ts`
- `src/modules/modScores/state/modScores.ts`
- `src/modules/optimizerView/components/CharacterEditView/CharacterActions.tsx`
- `src/workers/optimizer.ts`

## Key Files

| File                                                                          | Symbols                                                                                   |
| ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| ``                                                                            | has                                                                                       |
| `src/domain/OptimizationPlan.ts`                                              | PrimaryStatRestrictions                                                                   |
| `src/modules/charactersManagement/state/charactersManagement.ts`              | character, customFilterById, id, character, customFilterById.filterPredicate, ...         |
| `src/modules/compilations/state/compilations.ts`                              | compilations$.addCompilation, category, description, allycode, id, ...                    |
| `src/modules/hotUtils/state/hotUtils.tsx`                                     | hotutils$.addProfile, allycode                                                            |
| `src/modules/lockedStatus/state/lockedStatus.ts`                              | characterId, lockedStatus$.isCharacterLockedForActivePlayer                               |
| `src/modules/modScores/state/modScores.ts`                                    | scoreName, modScorer, modsScoreValue, modScores$.getModScore, mod, ...                    |
| `src/modules/optimizerView/components/CharacterEditView/CharacterActions.tsx` | e, handleSubmit                                                                           |
| `src/workers/optimizer.ts`                                                    | optimizerResults, usableMods, setCharacter, optimizeMods, canReusePreviousAssignment, ... |

## Entry Points

- `src/workers/optimizer.ts::optimizeMods`
- `src/modules/optimizerView/components/CharacterEditView/CharacterActions.tsx::handleSubmit`

## Connected Communities

- **components/Filters +28 dirs** (10 cross-edges)
- **workers · get** (7 cross-edges)
- **domain +5 dirs · getStatValueForCharacterWithMods** (4 cross-edges)
- **. +5 dirs · add** (3 cross-edges)
- **domain +14 dirs** (3 cross-edges)
- **. +6 dirs · includes** (3 cross-edges)
- **workers · findBestLoadoutForCharacter** (2 cross-edges)
- **domain +3 dirs · findBestLoadoutWithoutChangingR…** (1 cross-edges)
- **statistics/components +9 dirs** (1 cross-edges)
- **. +2 dirs · addChildNodeOfSlot** (1 cross-edges)
- **workers · resetCaches** (1 cross-edges)
- **workers · pop** (1 cross-edges)
- **domain +5 dirs · every** (1 cross-edges)
- **utils +10 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-202")
explore(operation:"context", task:"understand . +8 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/workers/optimizer.ts::optimizeMods"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
