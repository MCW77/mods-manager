---
name: gortex-components-filters-28-dirs
description: "Work in the components/Filters +28 dirs area — 263 symbols across 43 files (71% cohesion)"
---

# components/Filters +28 dirs

263 symbols | 43 files | 71% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `src/components/custom/CollapsibleCard.tsx`
- `src/components/reactive/ReactiveMultiColumnSelect.tsx`
- `src/components/reactive/Select.tsx`
- `src/components/ui/badge.tsx`
- `src/components/ui/select.tsx`
- `src/domain/OptimizationPlan.ts`
- `src/modules/characters/domain/BaseCharacter.ts`
- `src/modules/charactersManagement/state/charactersManagement.ts`
- `src/modules/compilations/domain/CharacterModdings.ts`
- `src/modules/defaultCompilation/state/defaultCompilation.ts`
- `src/modules/help/pages/HelpView.tsx`
- `src/modules/hotUtils/components/CreateProfileModal.tsx`
- `src/modules/modMove/components/MoveModsModal.tsx`
- `src/modules/mods/state/mods.ts`
- `src/modules/modsView/components/FilterWidget.tsx`
- `src/modules/modsView/components/Filters/CalibrationFilter.tsx`
- `src/modules/modsView/components/Filters/LevelFilter.tsx`
- `src/modules/modsView/components/Filters/PrimaryFilter.tsx`
- `src/modules/modsView/components/Filters/RarityFilter.tsx`
- `src/modules/modsView/components/Filters/SecondaryFilter.tsx`
- `src/modules/modsView/components/Filters/SetFilter.tsx`
- `src/modules/modsView/components/Filters/SlotFilter.tsx`
- `src/modules/modsView/components/Filters/TierFilter.tsx`
- `src/modules/modsView/components/ScoreSelector.tsx`
- `src/modules/modsView/components/SortManager.tsx`
- `src/modules/modsView/state/modsView.ts`
- `src/modules/optimizerView/components/CharacterEditView/CharacterWidget.tsx`
- `src/modules/planEditing/components/SetRestrictionsWidget.tsx`
- `src/modules/planEditing/state/planEditing.ts`
- `src/modules/progress/components/MissedGoals.tsx`
- `src/modules/review/components/ActionsWidget.tsx`
- `src/modules/review/components/DisplayWidget.tsx`
- `src/modules/review/components/TextualReview.tsx`
- `src/modules/review/domain/ModsByCharacterNames.ts`
- `src/modules/review/state/review.ts`
- `src/modules/statistics/state/statistics.ts`
- `src/modules/templates/mappers/GIMOCharacterTemplatesMapper.ts`
- `src/modules/templates/state/templates.ts`
- `src/modules/ui/components/ThemeToggle.tsx`
- `src/utils/flatten.ts`
- `src/utils/groupBy.ts`
- `src/workers/optimizer.ts`

## Key Files

| File                                                                         | Symbols                                                                                                                        |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| ``                                                                           | concat, toUpperCase, some, charAt, filter, ...                                                                                 |
| `src/components/custom/CollapsibleCard.tsx`                                  | CollapsibleCardHeader, CollapsibleCardContent, CollapsibleCard, CollapsibleCardTitle                                           |
| `src/components/reactive/ReactiveMultiColumnSelect.tsx`                      | Value, items, ReactiveMultiColumnSelectProps, newProps, ReactiveMultiColumnSelect, ...                                         |
| `src/components/reactive/Select.tsx`                                         | SelectValue, SelectProps                                                                                                       |
| `src/components/ui/badge.tsx`                                                | badgeVariants, Badge                                                                                                           |
| `src/components/ui/select.tsx`                                               | SelectScrollDownButton, SelectTrigger, SelectContent, SelectLabel, SelectScrollUpButton, ...                                   |
| `src/domain/OptimizationPlan.ts`                                             | fromShortOptimizationPlan                                                                                                      |
| `src/modules/characters/domain/BaseCharacter.ts`                             | baseCharacters, mapAPI2BaseCharacterById                                                                                       |
| `src/modules/charactersManagement/state/charactersManagement.ts`             | customFilterById.filterPredicate, character, actualOmicronsCount, possibleOmicronsCount, customFilterById.filterPredicate, ... |
| `src/modules/compilations/domain/CharacterModdings.ts`                       | CharacterModdings                                                                                                              |
| `src/modules/defaultCompilation/state/defaultCompilation.ts`                 | selectedCharacters, newSelectedCharacters, rankingForSelected, ranking, defaultCompilation$.applyRanking                       |
| `src/modules/help/pages/HelpView.tsx`                                        | currentSection, t, Topics, currentTopic                                                                                        |
| `src/modules/hotUtils/components/CreateProfileModal.tsx`                     | assignedMods, profile, generateHotUtilsProfile, createLoudout, lockedMods                                                      |
| `src/modules/modMove/components/MoveModsModal.tsx`                           | movingModsByAssignedCharacter, generateHotUtilsProfile, characterById, modAssignments, lockedMods, ...                         |
| `src/modules/mods/state/mods.ts`                                             | slot, mods$.minimalFull6Dot, mods, minimalFull6Dot, all6DotMods, ...                                                           |
| `src/modules/modsView/components/FilterWidget.tsx`                           | FilterWidget, t                                                                                                                |
| `src/modules/modsView/components/Filters/CalibrationFilter.tsx`              | t, CalibrationFilter                                                                                                           |
| `src/modules/modsView/components/Filters/LevelFilter.tsx`                    | t, LevelFilter                                                                                                                 |
| `src/modules/modsView/components/Filters/PrimaryFilter.tsx`                  | PrimaryFilter, t                                                                                                               |
| `src/modules/modsView/components/Filters/RarityFilter.tsx`                   | t, RarityFilter                                                                                                                |
| `src/modules/modsView/components/Filters/SecondaryFilter.tsx`                | t, SecondaryFilter                                                                                                             |
| `src/modules/modsView/components/Filters/SetFilter.tsx`                      | t, SetFilter                                                                                                                   |
| `src/modules/modsView/components/Filters/SlotFilter.tsx`                     | SlotFilter, t                                                                                                                  |
| `src/modules/modsView/components/Filters/TierFilter.tsx`                     | TierFilter, t                                                                                                                  |
| `src/modules/modsView/components/ScoreSelector.tsx`                          | ScoreSelector, t                                                                                                               |
| `src/modules/modsView/components/SortManager.tsx`                            | sortOptions, sortConfig, SortItem, t                                                                                           |
| `src/modules/modsView/state/modsView.ts`                                     | result, modsView$.groupedMods, mods, viewSetup                                                                                 |
| `src/modules/optimizerView/components/CharacterEditView/CharacterWidget.tsx` | characterID, isCharacterSelected                                                                                               |
| `src/modules/planEditing/components/SetRestrictionsWidget.tsx`               | t, selectedSets, SetRestrictionsWidget, emptySlots                                                                             |
| `src/modules/planEditing/state/planEditing.ts`                               | target$.isBuiltinTarget                                                                                                        |
| `src/modules/progress/components/MissedGoals.tsx`                            | MissedGoals                                                                                                                    |
| `src/modules/review/components/ActionsWidget.tsx`                            | modAssignments2, modAssignments, hasActiveSession, t, movingModsByAssignedCharacter, ...                                       |
| `src/modules/review/components/DisplayWidget.tsx`                            | modAssignments, inputCSS, DisplayWidget, mods, removedMods, ...                                                                |
| `src/modules/review/components/TextualReview.tsx`                            | TextualReviewProps, text, modAssignments, characterById, capitalize, ...                                                       |
| `src/modules/review/domain/ModsByCharacterNames.ts`                          | ModsByCharacterNames                                                                                                           |
| `src/modules/review/state/review.ts`                                         | modsById, modAssignments, baseCharacterById, review$.compilationModdings, allCharacters, ...                                   |
| `src/modules/statistics/state/statistics.ts`                                 | speedMods, primaryStat, modsOfSlot, available6Dot, count6Dot, ...                                                              |
| `src/modules/templates/mappers/GIMOCharacterTemplatesMapper.ts`              | templates, GIMOCharacterTemplates, fromGIMOCharacterTemplates                                                                  |
| `src/modules/templates/state/templates.ts`                                   | templates$.templatesNames, result, templates$.allTemplates                                                                     |
| `src/modules/ui/components/ThemeToggle.tsx`                                  | ThemeToggle                                                                                                                    |
| `src/utils/flatten.ts`                                                       | arr, T, flatten                                                                                                                |
| `src/utils/groupBy.ts`                                                       | groupBy, Keys, arr, keyFunc, T                                                                                                 |
| `src/workers/optimizer.ts`                                                   | mod, modFilters.hasScoredStats                                                                                                 |

## Entry Points

- `src/modules/review/components/DisplayWidget.tsx::DisplayWidget`
- `src/modules/modMove/components/MoveModsModal.tsx::MoveModsModal`
- `src/modules/statistics/state/statistics.ts::statistics$.modsBySlot@51`
- `src/modules/review/components/ActionsWidget.tsx::ActionsWidget`
- `src/modules/statistics/state/statistics.ts::statistics$.modsToFarmOfModset@329`

## Connected Communities

- **statistics/components +9 dirs** (14 cross-edges)
- **domain +9 dirs** (8 cross-edges)
- **. +8 dirs** (5 cross-edges)
- **. +6 dirs · defaultCompilation$.hardRequire…** (5 cross-edges)
- **domain +5 dirs · getStatValueForCharacterWithMods** (5 cross-edges)
- **. +6 dirs · includes** (5 cross-edges)
- **. +15 dirs** (4 cross-edges)
- **. +5 dirs · from** (4 cross-edges)
- **. +2 dirs · addChildNodeOfSlot** (2 cross-edges)
- **. +3 dirs · toFixed** (2 cross-edges)
- **utils +2 dirs** (1 cross-edges)
- **. +3 dirs · isArray** (1 cross-edges)
- **domain +3 dirs · findBestLoadoutWithoutChangingR…** (1 cross-edges)
- **. +5 dirs · add** (1 cross-edges)
- **. +7 dirs** (1 cross-edges)
- **domain +14 dirs** (1 cross-edges)
- **templates/mappers +2 dirs** (1 cross-edges)
- **domain +3 dirs · CharacterTargetStatusIcons** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-131")
explore(operation:"context", task:"understand components/Filters +28 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/modules/review/components/DisplayWidget.tsx::DisplayWidget"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
