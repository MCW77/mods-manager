---
name: gortex-domain-14-dirs
description: "Work in the domain +14 dirs area — 122 symbols across 28 files (63% cohesion)"
---

# domain +14 dirs

122 symbols | 28 files | 63% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `src/components/ModDetail/ModDetail.tsx`
- `src/components/reactive/ReactiveMultiColumnSelect.tsx`
- `src/domain/Character.ts`
- `src/domain/CharacterSettings.ts`
- `src/domain/CharacterSummary.ts`
- `src/domain/CharacterSummaryStat.ts`
- `src/domain/ModLoadout.ts`
- `src/domain/OptimizationPlan.ts`
- `src/domain/Stat.ts`
- `src/domain/TargetStat.ts`
- `src/modules/charactersManagement/domain/CharactersManagementObservable.ts`
- `src/modules/charactersManagement/state/charactersManagement.ts`
- `src/modules/defaultCompilation/state/defaultCompilation.ts`
- `src/modules/optimizationSettings/domain/OptimizationSettingsObservable.ts`
- `src/modules/optimizationSettings/domain/ProfileOptimizationSettings.ts`
- `src/modules/optimizationSettings/state/optimizationSettings.ts`
- `src/modules/optimizerView/components/CharacterEditView/CharacterWidget.tsx`
- `src/modules/optimizerView/components/CharacterEditView/SelectionActions.tsx`
- `src/modules/optimizerView/components/CharacterEditView/TemplatesActions.tsx`
- `src/modules/planEditing/components/StatWeightsForm.tsx`
- `src/modules/planEditing/components/StatWeightsInputProps.ts`
- `src/modules/planEditing/components/TargetStatWidget.tsx`
- `src/modules/planEditing/domain/PlanEditing.ts`
- `src/modules/planEditing/pages/CharacterEditForm.tsx`
- `src/modules/review/components/ModLoadoutDetail.tsx`
- `src/modules/review/components/ModLoadoutView.tsx`
- `src/workers/optimizer.ts`

## Key Files

| File                                                                          | Symbols                                                                                                          |
| ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| ``                                                                            | localeCompare                                                                                                    |
| `src/components/ModDetail/ModDetail.tsx`                                      | CharacterNameProps                                                                                               |
| `src/components/reactive/ReactiveMultiColumnSelect.tsx`                       | MultiColumnSelectGroup, MultiColumnSelectItem                                                                    |
| `src/domain/Character.ts`                                                     | id, omis, thatChar, Character, thisChar, ...                                                                     |
| `src/domain/CharacterSettings.ts`                                             | extraTags, createCharacterSettings, targets, damageType                                                          |
| `src/domain/CharacterSummary.ts`                                              | CharacterSummary                                                                                                 |
| `src/domain/CharacterSummaryStat.ts`                                          | NonCalculatedCharacterSummaryStat                                                                                |
| `src/domain/ModLoadout.ts`                                                    | ModLoadout                                                                                                       |
| `src/domain/OptimizationPlan.ts`                                              | OptimizableStats, normalize, target, plan, isBlank, ...                                                          |
| `src/domain/Stat.ts`                                                          | Stat                                                                                                             |
| `src/domain/TargetStat.ts`                                                    | TargetStats, TargetStat                                                                                          |
| `src/modules/charactersManagement/domain/CharactersManagementObservable.ts`   | CharactersManagementObservable                                                                                   |
| `src/modules/charactersManagement/state/charactersManagement.ts`              | customFilterById.filterPredicate, actualZetasCount, character, customFilterById.filterPredicate, damageType, ... |
| `src/modules/defaultCompilation/state/defaultCompilation.ts`                  | target, index, defaultCompilation$.changeTarget                                                                  |
| `src/modules/optimizationSettings/domain/OptimizationSettingsObservable.ts`   | SettingsByProfile, OptimizationSettingsObservable                                                                |
| `src/modules/optimizationSettings/domain/ProfileOptimizationSettings.ts`      | ProfileOptimizationSettings                                                                                      |
| `src/modules/optimizationSettings/state/optimizationSettings.ts`              | optimizationSettings$.activeSettings                                                                             |
| `src/modules/optimizerView/components/CharacterEditView/CharacterWidget.tsx`  | CharacterBlockProps                                                                                              |
| `src/modules/optimizerView/components/CharacterEditView/SelectionActions.tsx` | SelectionActionsProps                                                                                            |
| `src/modules/optimizerView/components/CharacterEditView/TemplatesActions.tsx` | TemplatesActionsProps                                                                                            |
| `src/modules/planEditing/components/StatWeightsForm.tsx`                      | ComponentProps                                                                                                   |
| `src/modules/planEditing/components/StatWeightsInputProps.ts`                 | StatWeightsInputProps                                                                                            |
| `src/modules/planEditing/components/TargetStatWidget.tsx`                     | ComponentProps                                                                                                   |
| `src/modules/planEditing/domain/PlanEditing.ts`                               | PlanEditing                                                                                                      |
| `src/modules/planEditing/pages/CharacterEditForm.tsx`                         | ComponentProps                                                                                                   |
| `src/modules/review/components/ModLoadoutDetail.tsx`                          | ComponentProps                                                                                                   |
| `src/modules/review/components/ModLoadoutView.tsx`                            | ComponentProps                                                                                                   |
| `src/workers/optimizer.ts`                                                    | character, Cache, target, newMaximum, targetProperties, ...                                                      |

## Connected Communities

- **datacrons/components +4 dirs · findAffix** (1 cross-edges)
- **components/Filters +28 dirs** (1 cross-edges)
- **workers · get** (1 cross-edges)
- **domain +9 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-191")
explore(operation:"context", task:"understand domain +14 dirs", format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
