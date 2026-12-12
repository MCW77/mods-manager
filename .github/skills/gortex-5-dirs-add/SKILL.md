---
name: gortex-5-dirs-add
description: "Work in the . +5 dirs · add area — 55 symbols across 6 files (79% cohesion)"
---

# . +5 dirs · add

55 symbols | 6 files | 79% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `src/modules/datacrons/state/datacrons.ts`
- `src/modules/lockedStatus/state/lockedStatus.ts`
- `src/modules/optimizerView/components/CharacterList/CharacterList.tsx`
- `src/modules/review/state/review.ts`
- `src/workers/optimizer.ts`

## Key Files

| File                                                                   | Symbols                                                                                |
| ---------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| ``                                                                     | add                                                                                    |
| `src/modules/datacrons/state/datacrons.ts`                             | datacrons$.availableAlignments, datacronById, nameModes, datacronIds, datacronIds, ... |
| `src/modules/lockedStatus/state/lockedStatus.ts`                       | lockedStatus$.lockAll, characterId                                                     |
| `src/modules/optimizerView/components/CharacterList/CharacterList.tsx` | mouseY, rect, i, event, el, ...                                                        |
| `src/modules/review/state/review.ts`                                   | removedMods, oldLoadoutOfCharacters, compilationModdings, review$.removedMods          |
| `src/workers/optimizer.ts`                                             | mod, triangleSets, crossSets, getSetsBySlot, setRelevantStats, ...                     |

## Entry Points

- `src/modules/optimizerView/components/CharacterList/CharacterList.tsx::handleDragOver`

## Connected Communities

- **. +8 dirs** (2 cross-edges)
- **datacrons/components +4 dirs · findAffix** (2 cross-edges)
- **components/Filters +28 dirs** (1 cross-edges)
- **utils +10 dirs** (1 cross-edges)
- **. +1 dirs · handleDrop** (1 cross-edges)
- **. +5 dirs · from** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-205")
explore(operation:"context", task:"understand . +5 dirs · add", format:"gcx")
relations(operation:"usages", target:{symbol:"src/modules/optimizerView/components/CharacterList/CharacterList.tsx::handleDragOver"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
