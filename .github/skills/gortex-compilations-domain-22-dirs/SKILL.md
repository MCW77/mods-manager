---
name: gortex-compilations-domain-22-dirs
description: "Work in the compilations/domain +22 dirs area — 65 symbols across 33 files (65% cohesion)"
---

# compilations/domain +22 dirs

65 symbols | 33 files | 65% cohesion

## When to Use

Use this skill when working on files in:

- `src/constants/CharacterNames.ts`
- `src/domain/Character.ts`
- `src/domain/SelectedCharacters.ts`
- `src/modules/about/domain/AboutObservable.ts`
- `src/modules/appState/domain/Backup.ts`
- `src/modules/appState/state/appState.ts`
- `src/modules/characters/domain/BaseCharacter.ts`
- `src/modules/characters/domain/CharactersObservable.ts`
- `src/modules/compilations/domain/CharacterModdings.ts`
- `src/modules/compilations/domain/Compilation.ts`
- `src/modules/compilations/domain/CompilationsObservable.ts`
- `src/modules/compilations/domain/OptimizationConditions.ts`
- `src/modules/defaultCompilation/domain/DefaultCompilation.ts`
- `src/modules/defaultCompilation/domain/DefaultCompilationObservable.ts`
- `src/modules/incrementalOptimization/domain/IncrementalOptimizationObservable.ts`
- `src/modules/lockedStatus/domain/LockedStatusByCharacterId.ts`
- `src/modules/lockedStatus/domain/LockedStatusObservable.ts`
- `src/modules/lockedStatus/state/lockedStatus.ts`
- `src/modules/modMove/components/MoveModsModal.tsx`
- `src/modules/optimizerView/components/CharacterEditView/CharacterActions.tsx`
- `src/modules/optimizerView/components/CharacterList/CharacterBlock.tsx`
- `src/modules/optimizerView/state/optimizerView.ts`
- `src/modules/profilesManagement/domain/Profiles.ts`
- `src/modules/profilesManagement/domain/ProfilesManagement.ts`
- `src/modules/profilesManagement/state/profilesManagement.ts`
- `src/modules/review/components/CharacterAvatar.tsx`
- `src/modules/review/components/CharacterModdingView.tsx`
- `src/modules/roster/domain/Roster.ts`
- `src/modules/roster/domain/RosterObservable.ts`
- `src/modules/roster/state/roster.ts`
- `src/modules/stateLoader/stateLoader.ts`
- `src/modules/ui/components/PageContent.tsx`
- `src/workers/optimizer.ts`

## Key Files

| File                                                                              | Symbols                                                                                                   |
| --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `src/constants/CharacterNames.ts`                                                 | CharacterNames                                                                                            |
| `src/domain/Character.ts`                                                         | CharacterById                                                                                             |
| `src/domain/SelectedCharacters.ts`                                                | SelectedCharacters, SelectedCharacter                                                                     |
| `src/modules/about/domain/AboutObservable.ts`                                     | AboutObservable                                                                                           |
| `src/modules/appState/domain/Backup.ts`                                           | BackupData, Backup                                                                                        |
| `src/modules/appState/state/appState.ts`                                          | appState$.saveBackup, compilationsMap, compilations, backup, backupData, ...                              |
| `src/modules/characters/domain/BaseCharacter.ts`                                  | APIBaseCharacterCategory, APIBaseCharacter, BaseCharacterById, APITarget, APIBaseCharacterAlignments, ... |
| `src/modules/characters/domain/CharactersObservable.ts`                           | CharactersObservable                                                                                      |
| `src/modules/compilations/domain/CharacterModdings.ts`                            | FlatCharacterModdings                                                                                     |
| `src/modules/compilations/domain/Compilation.ts`                                  | getDefaultCompilation, Compilation                                                                        |
| `src/modules/compilations/domain/CompilationsObservable.ts`                       | CompilationsObservable                                                                                    |
| `src/modules/compilations/domain/OptimizationConditions.ts`                       | OptimizationConditions                                                                                    |
| `src/modules/defaultCompilation/domain/DefaultCompilation.ts`                     | getDefaultCompilation                                                                                     |
| `src/modules/defaultCompilation/domain/DefaultCompilationObservable.ts`           | DefaultCompilationObservable                                                                              |
| `src/modules/incrementalOptimization/domain/IncrementalOptimizationObservable.ts` | IncrementalOptimizationObservable, IndicesByProfile                                                       |
| `src/modules/lockedStatus/domain/LockedStatusByCharacterId.ts`                    | LockedCharacters, LockedStatusPersistedData, LockedCharactersByAllycode                                   |
| `src/modules/lockedStatus/domain/LockedStatusObservable.ts`                       | LockedStatusObservable, lockedStatus, getInitialLockedStatus                                              |
| `src/modules/lockedStatus/state/lockedStatus.ts`                                  | lockedStatus$.lockedCharactersForActivePlayer                                                             |
| `src/modules/modMove/components/MoveModsModal.tsx`                                | HUModsProfiles, HUModsMoveProfile, HUModsProfile                                                          |
| `src/modules/optimizerView/components/CharacterEditView/CharacterActions.tsx`     | IndexOfCharacters                                                                                         |
| `src/modules/optimizerView/components/CharacterList/CharacterBlock.tsx`           | CharacterBlockProps                                                                                       |
| `src/modules/optimizerView/state/optimizerView.ts`                                | CurrentCharacter, OptimizerView, Views                                                                    |
| `src/modules/profilesManagement/domain/Profiles.ts`                               | Profiles, ProfilesManagementPersistedData                                                                 |
| `src/modules/profilesManagement/domain/ProfilesManagement.ts`                     | ProfilesManagementObservable                                                                              |
| `src/modules/profilesManagement/state/profilesManagement.ts`                      | initialProfiles, getInitialProfiles                                                                       |
| `src/modules/review/components/CharacterAvatar.tsx`                               | ComponentProps                                                                                            |
| `src/modules/review/components/CharacterModdingView.tsx`                          | CharacterModdingViewProps                                                                                 |
| `src/modules/roster/domain/Roster.ts`                                             | RosterPersistedData, CharacterByIdForProfile                                                              |
| `src/modules/roster/domain/RosterObservable.ts`                                   | RosterObservable, getInitialRoster, roster                                                                |
| `src/modules/roster/state/roster.ts`                                              | activeAllycode, roster$.reset, roster$.activeCharacterById                                                |
| `src/modules/stateLoader/stateLoader.ts`                                          | StateLoaderObservable                                                                                     |
| `src/modules/ui/components/PageContent.tsx`                                       | optimize                                                                                                  |
| `src/workers/optimizer.ts`                                                        | result, optimizationSuccessMessage                                                                        |

## Entry Points

- `src/modules/appState/state/appState.ts::appState$.saveBackup@479`

## Connected Communities

- **. +5 dirs · from** (1 cross-edges)
- **. +2 dirs · addChildNodeOfSlot** (1 cross-edges)
- **. +3 dirs · appState$.loadBackup** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-58")
explore(operation:"context", task:"understand compilations/domain +22 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/modules/appState/state/appState.ts::appState$.saveBackup@479"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
