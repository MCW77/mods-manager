---
name: gortex-statistics-components-9-dirs
description: "Work in the statistics/components +9 dirs area — 93 symbols across 11 files (76% cohesion)"
---

# statistics/components +9 dirs

93 symbols | 11 files | 76% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `src/containers/TemplatesManager/TemplatesManager.tsx`
- `src/domain/ModLoadout.ts`
- `src/modules/charactersManagement/state/charactersManagement.ts`
- `src/modules/defaultCompilation/state/defaultCompilation.ts`
- `src/modules/review/state/review.ts`
- `src/modules/roster/state/roster.ts`
- `src/modules/statistics/components/Mods6DotBySlot.tsx`
- `src/modules/statistics/components/ModsetsCard.tsx`
- `src/modules/statistics/state/statistics.ts`
- `src/modules/templateToCompilationAdder/templateToCompilationAdder.ts`

## Key Files

| File                                                                   | Symbols                                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| ``                                                                     | indexOf, find                                                                      |
| `src/containers/TemplatesManager/TemplatesManager.tsx`                 | userTemplates, template, TemplateItem                                              |
| `src/domain/ModLoadout.ts`                                             | slotSort, rightMod, leftIndex, rightIndex, leftMod                                 |
| `src/modules/charactersManagement/state/charactersManagement.ts`       | selectedCharacters, customFilterById.filterPredicate, character, selectedCharacter |
| `src/modules/defaultCompilation/state/defaultCompilation.ts`           | newTarget, characterId, defaultCompilation$.saveTarget                             |
| `src/modules/review/state/review.ts`                                   | modding, selectedCharacter, compilationModdings, review$.selectedCharacterModding  |
| `src/modules/roster/state/roster.ts`                                   | roster$.saveTarget, character, characterId, newTarget, characterTarget             |
| `src/modules/statistics/components/Mods6DotBySlot.tsx`                 | Mods6DotBySlot, entry, mods6DotBySlot, isPayload, data                             |
| `src/modules/statistics/components/ModsetsCard.tsx`                    | allModsByModset, data, ModsetsCard, isPayload, entry                               |
| `src/modules/statistics/state/statistics.ts`                           | nonSpeedArrows, speedMods, defenseMods, filteredMods, filteredMods, ...            |
| `src/modules/templateToCompilationAdder/templateToCompilationAdder.ts` | template, character, template, templateName, template, ...                         |

## Entry Points

- `src/containers/TemplatesManager/TemplatesManager.tsx::TemplateItem`

## Connected Communities

- **components/Filters +28 dirs** (13 cross-edges)
- **. +7 dirs** (2 cross-edges)
- **. +6 dirs · includes** (2 cross-edges)
- **domain +5 dirs · getStatValueForCharacterWithMods** (1 cross-edges)
- **. +2 dirs · addChildNodeOfSlot** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-152")
explore(operation:"context", task:"understand statistics/components +9 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/containers/TemplatesManager/TemplatesManager.tsx::TemplateItem"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
