---
name: gortex-3-dirs-isarray
description: "Work in the . +3 dirs · isArray area — 72 symbols across 4 files (78% cohesion)"
---

# . +3 dirs · isArray

72 symbols | 4 files | 78% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `src/components/ui/slider.tsx`
- `src/modules/planEditing/state/planEditing.ts`
- `src/utils/globalLegendPersistSettings.ts`

## Key Files

| File                                           | Symbols                                            |
| ---------------------------------------------- | -------------------------------------------------- |
| ``                                             | isArray                                            |
| `src/components/ui/slider.tsx`                 | _values, Slider                                    |
| `src/modules/planEditing/state/planEditing.ts` | isCharacterTemplates, obj                          |
| `src/utils/globalLegendPersistSettings.ts`     | newRosters, character, isRosters, obj, result, ... |

## Connected Communities

- **. +4 dirs · convertTemplates** (4 cross-edges)
- **. +6 dirs · defaultCompilation$.hardRequire…** (2 cross-edges)
- **domain +9 dirs** (2 cross-edges)
- **statistics/components +9 dirs** (1 cross-edges)
- **. +5 dirs · from** (1 cross-edges)
- **domain +5 dirs · every** (1 cross-edges)
- **. +7 dirs** (1 cross-edges)
- **components/Filters +28 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-19")
explore(operation:"context", task:"understand . +3 dirs · isArray", format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
