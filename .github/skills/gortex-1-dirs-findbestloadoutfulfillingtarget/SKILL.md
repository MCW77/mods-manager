---
name: gortex-1-dirs-findbestloadoutfulfillingtarget
description: "Work in the . +1 dirs · findBestLoadoutFulfillingTarget… area — 205 symbols across 2 files (78% cohesion)"
---

# . +1 dirs · findBestLoadoutFulfillingTarget…

205 symbols | 2 files | 78% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `src/workers/optimizer.ts`

## Key Files

| File                       | Symbols                                                                        |
| -------------------------- | ------------------------------------------------------------------------------ |
| ``                         | fill                                                                           |
| `src/workers/optimizer.ts` | bestLoadoutAndMessages, values, target, nextSlotIndex, updatedComposition, ... |

## Entry Points

- `src/workers/optimizer.ts::findBestLoadoutFulfillingTargetStats`

## Connected Communities

- **components/Filters +28 dirs** (29 cross-edges)
- **workers · get** (12 cross-edges)
- **. +8 dirs** (5 cross-edges)
- **statistics/components +9 dirs** (4 cross-edges)
- **workers · findBestLoadoutForCharacter** (3 cross-edges)
- **domain +3 dirs · findBestLoadoutWithoutChangingR…** (3 cross-edges)
- **. +5 dirs · from** (3 cross-edges)
- **. +2 dirs · addChildNodeOfSlot** (2 cross-edges)
- **domain +9 dirs** (2 cross-edges)
- **domain +5 dirs · every** (1 cross-edges)
- **domain +5 dirs · getStatValueForCharacterWithMods** (1 cross-edges)
- **. +5 dirs · add** (1 cross-edges)
- **domain +2 dirs · getCompositionFractionalScoreUp…** (1 cross-edges)
- **workers · pop** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-197")
explore(operation:"context", task:"understand . +1 dirs · findBestLoadoutFulfillingTarget…", format:"gcx")
relations(operation:"usages", target:{symbol:"src/workers/optimizer.ts::findBestLoadoutFulfillingTargetStats"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
