---
name: gortex-workers-get
description: "Work in the workers · get area — 139 symbols across 1 files (75% cohesion)"
---

# workers · get

139 symbols | 1 files | 75% cohesion

## When to Use

Use this skill when working on files in:

- `src/workers/optimizer.ts`

## Key Files

| File                       | Symbols                                                             |
| -------------------------- | ------------------------------------------------------------------- |
| `src/workers/optimizer.ts` | slotMinimum, cacheHit, flattenedStats, targetValues, signature, ... |

## Connected Communities

- **. +8 dirs** (11 cross-edges)
- **components/Filters +28 dirs** (10 cross-edges)
- **. +1 dirs · findBestLoadoutFulfillingTarget…** (6 cross-edges)
- **domain +14 dirs** (2 cross-edges)
- **domain +9 dirs** (2 cross-edges)
- **domain +3 dirs · findBestLoadoutWithoutChangingR…** (2 cross-edges)
- **. +5 dirs · from** (2 cross-edges)
- **domain +5 dirs · getStatValueForCharacterWithMods** (1 cross-edges)
- **. +2 dirs · addChildNodeOfSlot** (1 cross-edges)
- **. +4 dirs · mergeCharacterTemplates** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-203")
explore(operation:"context", task:"understand workers · get", format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
