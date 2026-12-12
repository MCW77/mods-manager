---
name: gortex-components-ui-10-dirs
description: "Work in the components/ui +10 dirs area — 103 symbols across 22 files (81% cohesion)"
---

# components/ui +10 dirs

103 symbols | 22 files | 81% cohesion

## When to Use

Use this skill when working on files in:

- `src/components/custom/ClearableSelect.tsx`
- `src/components/reactive/Switch.tsx`
- `src/components/ui/card.tsx`
- `src/components/ui/charts.tsx`
- `src/components/ui/item.tsx`
- `src/components/ui/label.tsx`
- `src/components/ui/progress.tsx`
- `src/modules/datacrons/components/DatacronsList.tsx`
- `src/modules/datacrons/components/FilterCard.tsx`
- `src/modules/datacrons/components/MaterialsCard.tsx`
- `src/modules/help/pages/HelpView.tsx`
- `src/modules/modsView/components/ViewSetupWidget.tsx`
- `src/modules/planEditing/components/RelicSimulationWidget.tsx`
- `src/modules/planEditing/components/TargetStatWidget.tsx`
- `src/modules/statistics/components/ModQualityCard.tsx`
- `src/modules/statistics/components/ModSlots.tsx`
- `src/modules/statistics/components/ModsToFarm.tsx`
- `src/modules/statistics/components/OffenseDefenseCard.tsx`
- `src/modules/statistics/components/SpeedCard.tsx`
- `src/modules/statistics/pages/StatisticsView.tsx`
- `src/modules/ui/components/PageContent.tsx`
- `src/utils/legend-kit/as/booleanAsString.ts`

## Key Files

| File                                                           | Symbols                                                                                                                  |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `src/components/custom/ClearableSelect.tsx`                    | ClearableSelect, handleClear, e, handleClear                                                                             |
| `src/components/reactive/Switch.tsx`                           | newChecked, eventDetails, handleCheckedChange, handleCheckedChange, Switch, ...                                          |
| `src/components/ui/card.tsx`                                   | CardHeader, CardContent, Card, CardTitle, CardDescription                                                                |
| `src/components/ui/charts.tsx`                                 | ChartConfig, ChartContextProps                                                                                           |
| `src/components/ui/item.tsx`                                   | ItemGroup                                                                                                                |
| `src/components/ui/label.tsx`                                  | Label                                                                                                                    |
| `src/components/ui/progress.tsx`                               | ProgressLabel                                                                                                            |
| `src/modules/datacrons/components/DatacronsList.tsx`           | datacron$, id, className, DatacronItem, setName, ...                                                                     |
| `src/modules/datacrons/components/FilterCard.tsx`              | focused$, FilterCard, datacronSet$, isNamed$                                                                             |
| `src/modules/datacrons/components/MaterialsCard.tsx`           | upgrade1Quantity, credits, upgrade2Key, name, reroll3, ...                                                               |
| `src/modules/help/pages/HelpView.tsx`                          | AutoGenerationTopic, t                                                                                                   |
| `src/modules/modsView/components/ViewSetupWidget.tsx`          | t, ViewSetupWidget, _activeViewSetup                                                                                     |
| `src/modules/planEditing/components/RelicSimulationWidget.tsx` | StatsWidget                                                                                                              |
| `src/modules/planEditing/components/TargetStatWidget.tsx`      | default, null                                                                                                            |
| `src/modules/statistics/components/ModQualityCard.tsx`         | squadGP, squadGPFormatted, modQualityDSR, modQualityHU, ModQualityCard                                                   |
| `src/modules/statistics/components/ModSlots.tsx`               | createCustomTooltip, slotDistribution, ModSlots, chartConfig                                                             |
| `src/modules/statistics/components/ModsToFarm.tsx`             | isEmpty$, default, DefenseSection, isEmpty$, TenacitySection, ...                                                        |
| `src/modules/statistics/components/OffenseDefenseCard.tsx`     | offense6OrGreater, defense9OrGreater, OffenseDefenseCard, defense14OrGreater, offense4OrGreater                          |
| `src/modules/statistics/components/SpeedCard.tsx`              | isUsingAccumulatedDistribution, chartConfigAccumulated, chartConfigFull, SpeedCard, isUsingAccumulatedDistribution$, ... |
| `src/modules/statistics/pages/StatisticsView.tsx`              | StatisticsView                                                                                                           |
| `src/modules/ui/components/PageContent.tsx`                    | statistics                                                                                                               |
| `src/utils/legend-kit/as/booleanAsString.ts`                   | booleanAsString, bool$                                                                                                   |

## Entry Points

- `src/modules/planEditing/components/TargetStatWidget.tsx::default@102`
- `src/modules/datacrons/components/MaterialsCard.tsx::DatacronSetMaterials`
- `src/modules/help/pages/HelpView.tsx::AutoGenerationTopic`

## Connected Communities

- **. +3 dirs · toFixed** (3 cross-edges)
- **components/Filters +28 dirs** (2 cross-edges)
- **components/ui +3 dirs · MissingModsOfSlot** (1 cross-edges)
- **legend-kit/as +3 dirs · OptimizationSettingsForm** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-53")
explore(operation:"context", task:"understand components/ui +10 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/modules/planEditing/components/TargetStatWidget.tsx::default@102"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
