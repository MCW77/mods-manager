---
name: gortex-modscores-domain-16-dirs
description: "Work in the modScores/domain +16 dirs area — 85 symbols across 20 files (73% cohesion)"
---

# modScores/domain +16 dirs

85 symbols | 20 files | 73% cohesion

## When to Use

Use this skill when working on files in:

- `src/components/ModDetail/ModDetail.tsx`
- `src/components/ModImage/ModImage.tsx`
- `src/components/ModScores/ModScores.tsx`
- `src/components/ModStats/ModStats.tsx`
- `src/components/SellModButton/SellModButton.tsx`
- `src/domain/Mod.ts`
- `src/modules/compilations/domain/CharacterModdings.ts`
- `src/modules/modScores/domain/ModScore.ts`
- `src/modules/modScores/domain/ModScorer.ts`
- `src/modules/modScores/state/modScores.ts`
- `src/modules/mods/domain/Mods.ts`
- `src/modules/mods/domain/ModsObservable.ts`
- `src/modules/mods/state/mods.ts`
- `src/modules/modsView/components/DeleteModsModal.tsx`
- `src/modules/modsView/components/GroupedMods.tsx`
- `src/modules/modsView/domain/sortValue.ts`
- `src/modules/profileFetch/profileFetch.tsx`
- `src/modules/review/domain/ModListFilter.ts`
- `src/modules/review/state/review.ts`
- `src/modules/statistics/domain/StatisticsObservable.ts`

## Key Files

| File                                                    | Symbols                                                                            |
| ------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `src/components/ModDetail/ModDetail.tsx`                | ModDetailProps                                                                     |
| `src/components/ModImage/ModImage.tsx`                  | ComponentProps                                                                     |
| `src/components/ModScores/ModScores.tsx`                | ModScoresProps                                                                     |
| `src/components/ModStats/ModStats.tsx`                  | ComponentProps                                                                     |
| `src/components/SellModButton/SellModButton.tsx`        | ComponentProps                                                                     |
| `src/domain/Mod.ts`                                     | cloneMod, Mod, mod                                                                 |
| `src/modules/compilations/domain/CharacterModdings.ts`  | target, createCharacterModding, previousScore, currentScore, messages, ...         |
| `src/modules/modScores/domain/ModScore.ts`              | ModScore                                                                           |
| `src/modules/modScores/domain/ModScorer.ts`             | isFlatOrPercentage, scoringAlgorithm, displayName, createModScorer, ModScorer, ... |
| `src/modules/modScores/state/modScores.ts`              | ModscoreByName, ModScoresObservable                                                |
| `src/modules/mods/domain/Mods.ts`                       | ModById                                                                            |
| `src/modules/mods/domain/ModsObservable.ts`             | ModsObservable                                                                     |
| `src/modules/mods/state/mods.ts`                        | mods$.unequipMods, mod, mods$.reassignMods, mods, mods, ...                        |
| `src/modules/modsView/components/DeleteModsModal.tsx`   | ComponentProps                                                                     |
| `src/modules/modsView/components/GroupedMods.tsx`       | ModItemProps                                                                       |
| `src/modules/modsView/domain/sortValue.ts`              | SortValueHandler                                                                   |
| `src/modules/profileFetch/profileFetch.tsx`             | currency, material, keepOldMods, profile, profileMod, ...                          |
| `src/modules/review/domain/ModListFilter.ts`            | SortOptions, ShowOptions, ModListFilter, ViewOptions                               |
| `src/modules/review/state/review.ts`                    | OptimizerView                                                                      |
| `src/modules/statistics/domain/StatisticsObservable.ts` | StatisticsObservable                                                               |

## Connected Communities

- **mods/domain +4 dirs** (2 cross-edges)
- **statistics/components +9 dirs** (2 cross-edges)
- **components/Filters +28 dirs** (2 cross-edges)
- **components/ui +9 dirs** (1 cross-edges)
- **utils +10 dirs** (1 cross-edges)
- **domain +9 dirs** (1 cross-edges)
- **domain +1 dirs · createMod** (1 cross-edges)
- **. +7 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-92")
explore(operation:"context", task:"understand modScores/domain +16 dirs", format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
