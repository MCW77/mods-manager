---
name: gortex-datacrons-components-4-dirs-findaffix
description: "Work in the datacrons/components +4 dirs · findAffix area — 91 symbols across 6 files (85% cohesion)"
---

# datacrons/components +4 dirs · findAffix

91 symbols | 6 files | 85% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `src/modules/datacrons/components/DatacronImage.tsx`
- `src/modules/datacrons/components/FilterCard.tsx`
- `src/modules/datacrons/domain/DatacronFilter.ts`
- `src/modules/datacrons/state/datacrons.ts`
- `src/modules/datacrons/utils/findAffix.ts`

## Key Files

| File                                                 | Symbols                                                                  |
| ---------------------------------------------------- | ------------------------------------------------------------------------ |
| ``                                                   | trim, startsWith                                                         |
| `src/modules/datacrons/components/DatacronImage.tsx` | displayedAffix, matchingAffix, iconContainer, datacron, tier9, ...       |
| `src/modules/datacrons/components/FilterCard.tsx`    | id, AlignmentAbilityItem, affixData, baseCharacterById, affixData, ...   |
| `src/modules/datacrons/domain/DatacronFilter.ts`     | filters, datacrons, filter, alignmentAbility, filterDatacrons            |
| `src/modules/datacrons/state/datacrons.ts`           | abilityIds, datacrons$.availableFactions, datacron, datacronIds, id, ... |
| `src/modules/datacrons/utils/findAffix.ts`           | affix, key, findAffix, AffixData                                         |

## Connected Communities

- **. +5 dirs · add** (5 cross-edges)
- **. +8 dirs** (5 cross-edges)
- **. +6 dirs · includes** (2 cross-edges)
- **components/Filters +28 dirs** (1 cross-edges)
- **profilesManagement/components +7 dirs** (1 cross-edges)
- **domain +5 dirs · every** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-56")
explore(operation:"context", task:"understand datacrons/components +4 dirs · findAffix", format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
