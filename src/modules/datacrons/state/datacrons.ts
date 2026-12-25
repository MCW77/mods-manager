// utils
import { findAffix } from "../utils/findAffix";

// state
import { beginBatch, endBatch, observable, type ObservableObject } from "@legendapp/state";
import { syncObservable } from "@legendapp/state/sync";
import { persistOptions } from "#/utils/globalLegendPersistSettings";

import { profilesManagement$ } from "#/modules/profilesManagement/state/profilesManagement";

// domain
import { getInitialDatacrons, type DatacronsObservable } from "../domain/DatacronsObservable";
import { filterDatacrons, type DatacronSet } from "../domain/DatacronFilter";
import DatacronSets from "../DatacronSets.json";
import type { Datacron, DatacronById } from "../domain/Datacrons";

const WORKER_BASE_URL = "https://mods-manager.pages.dev";
const API_URL = !import.meta.env.DEV
  ? new URL("/api/datacrons", window.location.origin)
  : import.meta.env.VITE_NoMock
    ? new URL("/api/datacrons", WORKER_BASE_URL)
    : new URL("/datacronsMock", "http://localhost:3005");

const datacrons$: ObservableObject<DatacronsObservable> = observable<DatacronsObservable>({
  persistedData: getInitialDatacrons(),
  datacronByIdForActiveAllycode: () => {
    const allycode = profilesManagement$.activeAllycode.get();
    return (
      datacrons$.persistedData[allycode]?.datacronById ??
      observable(new Map<string, Datacron>() as DatacronById)
    );
  },
  datacronByIdByAllycode: () => {
    return datacrons$.persistedData;
  },
  filteredDatacronsIdsForActiveAllycode: () => {
    const allycode = profilesManagement$.activeAllycode.get();
    const datacronById = datacrons$.persistedData[allycode]?.datacronById.get();
    let datacrons = datacronById ? Array.from(datacronById.values()) : [];
    datacrons = filterDatacrons(datacrons$.filter.get(), datacrons);
    return datacrons.map((d) => d.id);
  },
  addProfile: (allycode: string) => {
    if (Object.hasOwn(datacrons$.datacronByIdByAllycode.peek(), allycode)) return;
    datacrons$.datacronByIdByAllycode[allycode].set({
      id: allycode,
      datacronById: new Map<string, Datacron>(),
    });
  },
  deleteProfile: (allycode: string) => {
    if (!Object.hasOwn(datacrons$.datacronByIdByAllycode, allycode)) return;
    datacrons$.datacronByIdByAllycode.allycode.delete();
  },
  availableDatacronSets: () => {
    const uniqueSetIds = new Set<number>();
    const datacronIds = datacrons$.filteredDatacronsIdsForActiveAllycode.get();
    const datacronById = datacrons$.datacronByIdForActiveAllycode.get();
    for (const id of datacronIds) {
      const datacron = datacronById.get(id);
      if (!datacron) continue;
      uniqueSetIds.add(datacron.setId);
    }
    const SetsById = new Map<number, DatacronSet>();
    for (const setId of uniqueSetIds) {
      const stringSetId = `${setId}`;
      const set = (DatacronSets as Record<string, { displayName: string }>)[stringSetId];
      const name = set?.displayName || `${setId}`;
      SetsById.set(setId, { id: setId, name });
    }
    return SetsById;
  },
  availableFocusedStates: () => {
    const focusedStates = new Set<boolean>();
    const datacronIds = datacrons$.filteredDatacronsIdsForActiveAllycode.get();
    const datacronById = datacrons$.datacronByIdForActiveAllycode.get();
    for (const id of datacronIds) {
      const datacron = datacronById.get(id);
      if (!datacron) continue;
      focusedStates.add(!!datacron.focused);
    }
    return Array.from(focusedStates).map((value) => ({
      id: value ? "focused" : "unfocused",
      value,
    }));
  },
  availableAlignments: () => {
    const alignments = [];
    const alignmentTargetRules = new Set<string>();
    const datacronIds = datacrons$.filteredDatacronsIdsForActiveAllycode.get();
    const datacronById = datacrons$.datacronByIdForActiveAllycode.get();
    for (const id of datacronIds) {
      const datacron = datacronById.get(id);
      if (
        !datacron ||
        datacron.affix.length < 3 ||
        alignmentTargetRules.has(datacron.affix[2].targetRule) ||
        !datacron.affix[2].abilityId.startsWith("datacron_alignment")
      )
        continue;
      alignmentTargetRules.add(datacron.affix[2].targetRule);
      alignments.push(datacron.affix[2]);
    }
    return alignments;
  },
  availableAlignmentAbilities: () => {
    const abilities = [];
    const abilityIds = new Set<string>();

    const datacronIds = datacrons$.filteredDatacronsIdsForActiveAllycode.get();
    const datacronById = datacrons$.datacronByIdForActiveAllycode.get();

    for (const id of datacronIds) {
      const datacron = datacronById.get(id);
      if (!datacron || datacron.affix.length < 3) continue;
      const abilityId = datacron.affix[2].abilityId;
      const alignment = datacrons$.filter.alignment.get();

      if (
        (alignment === undefined || datacron.affix[2].targetRule === alignment) &&
        !abilityIds.has(abilityId) &&
        abilityId.startsWith("datacron_alignment")
      ) {
        abilityIds.add(abilityId);
        abilities.push(datacron.affix[2]);
      }
    }
    return abilities;
  },
  availableCharacterAbilities: () => {
    const abilities = [];
    const abilityIds = new Set<string>();
    const datacronIds = datacrons$.filteredDatacronsIdsForActiveAllycode.get();
    const datacronById = datacrons$.datacronByIdForActiveAllycode.get();

    for (const id of datacronIds) {
      const datacron = datacronById.get(id);
      if (!datacron) continue;

      for (const affix of datacron.affix) {
        if (!affix.abilityId.startsWith("datacron_character")) continue;
        const affixData = findAffix(affix);
        if (affixData && !abilityIds.has(affix.abilityId)) {
          abilityIds.add(affix.abilityId);
          abilities.push(affix);
        }
      }
    }
    return abilities;
  },
  availableCharacters: () => {
    const characters = [];
    const characterIds = new Set<string>();
    const datacronIds = datacrons$.filteredDatacronsIdsForActiveAllycode.get();
    const datacronById = datacrons$.datacronByIdForActiveAllycode.get();

    for (const id of datacronIds) {
      const datacron = datacronById.get(id);
      if (!datacron) continue;

      for (const affix of datacron.affix) {
        if (!affix.abilityId.startsWith("datacron_character")) continue;
        const affixData = findAffix(affix);
        if (affixData && !characterIds.has(affixData.targetCharacter)) {
          characterIds.add(affixData.targetCharacter);
          characters.push(affix);
        }
      }
    }
    return characters;
  },
  availableFactionAbilities: () => {
    const abilities = [];
    const abilityIds = new Set<string>();
    const datacronIds = datacrons$.filteredDatacronsIdsForActiveAllycode.get();
    const datacronById = datacrons$.datacronByIdForActiveAllycode.get();

    for (const id of datacronIds) {
      const datacron = datacronById.get(id);
      if (!datacron) continue;

      for (const affix of datacron.affix) {
        if (
          !affix.abilityId.startsWith("datacron_faction") &&
          !affix.abilityId.startsWith("datacron_role")
        )
          continue;
        const affixData = findAffix(affix);
        if (affixData && !abilityIds.has(affix.abilityId)) {
          abilityIds.add(affix.abilityId);
          abilities.push(affix);
        }
      }
    }
    return abilities;
  },
  availableFactions: () => {
    const abilities = [];
    const categories = new Set<string>();
    const datacronIds = datacrons$.filteredDatacronsIdsForActiveAllycode.get();
    const datacronById = datacrons$.datacronByIdForActiveAllycode.get();

    for (const id of datacronIds) {
      const datacron = datacronById.get(id);
      if (!datacron) continue;

      for (const affix of datacron.affix) {
        if (
          !affix.abilityId.startsWith("datacron_faction") &&
          !affix.abilityId.startsWith("datacron_role")
        )
          continue;
        const affixData = findAffix(affix);
        if (affixData && !categories.has(affixData.targetCategory)) {
          categories.add(affixData.targetCategory);
          abilities.push(affix);
        }
      }
    }
    return abilities;
  },
  availableNames: () => {
    const names = new Set<string>();
    const datacronIds = datacrons$.filteredDatacronsIdsForActiveAllycode.get();
    const datacronById = datacrons$.datacronByIdForActiveAllycode.get();
    for (const id of datacronIds) {
      const datacron = datacronById.get(id);
      if (!datacron || datacron.name === "") continue;
      names.add(datacron.name);
    }
    return Array.from(names).map((name) => ({
      id: name,
      name,
    }));
  },
  availableNameModes: () => {
    const nameModes = new Set<boolean>();
    const datacronIds = datacrons$.filteredDatacronsIdsForActiveAllycode.get();
    const datacronById = datacrons$.datacronByIdForActiveAllycode.get();
    for (const id of datacronIds) {
      const datacron = datacronById.get(id);
      if (!datacron) continue;
      const name = datacron.name.trim();
      if (name.length === 0) {
        nameModes.add(false);
      } else {
        nameModes.add(true);
      }
    }
    return Array.from(nameModes).map((value) => ({
      id: value ? "named" : "unnamed",
      value,
    }));
  },
  filter: {
    datacronSet: undefined,
    alignment: undefined,
    alignmentAbility: undefined,
    faction: undefined,
    factionAbility: undefined,
    character: undefined,
    characterAbility: undefined,
    focused: undefined,
    isNamed: undefined,
    name: undefined,
  },
  abilitiesDisplayMode: "Show Full Abilities",
  resetFilters: () => {
    beginBatch();
    datacrons$.filter.datacronSet.set(undefined);
    datacrons$.filter.alignment.set(undefined);
    datacrons$.filter.alignmentAbility.set(undefined);
    datacrons$.filter.faction.set(undefined);
    datacrons$.filter.factionAbility.set(undefined);
    datacrons$.filter.character.set(undefined);
    datacrons$.filter.characterAbility.set(undefined);
    datacrons$.filter.focused.set(undefined);
    datacrons$.filter.isNamed.set(undefined);
    datacrons$.filter.name.set(undefined);
    endBatch();
  },
  reset: () => {
    void syncStatus$.reset();
  },
  updateActiveDatacrons: (datacrons: Datacron[]) => {
    const oldDatacronById = datacrons$.datacronByIdForActiveAllycode.peek();
    const newDatacronById: DatacronById = new Map<string, Datacron>();
    for (const datacron of datacrons) {
      newDatacronById.set(datacron.id, {
        ...datacron,
        name: oldDatacronById.get(datacron.id)?.name ?? "",
      });
    }
    datacrons$.datacronByIdForActiveAllycode.set(newDatacronById);
  },
  fetchGamedata: async (savedVersion = null) => {
    // 1. URL zusammenbauen (mit ?version=..., falls bereits Daten vorhanden sind)
    if (savedVersion) {
      API_URL.searchParams.set("version", savedVersion);
    }

    // 2. Request absenden (mit Timeout für eventuelle Railway Cold-Starts)
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 Sek.

    try {
      const response = await fetch(API_URL.toString(), {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        signal: controller.signal,
      });

      // 3. Fall A: 304 Not Modified -> Keine neuen Daten, lokale Daten weiterverwenden
      if (response.status === 304) {
        return {
          updated: false,
          data: null,
        };
      }

      // 4. Fehler abfangen (z. B. 403 oder 502)
      if (!response.ok) {
        throw new Error(`HTTP-Fehler: ${response.status}`);
      }

      // 5. Fall B: 200 OK -> Neue Daten liegen vor
      const freshData = await response.json();
      return {
        updated: true,
        data: freshData, // Enthält: { version, datacronSet, datacronTemplate, affixes }
      };
    } catch (error) {
      console.error("Error fetching datacrons:", error);
      throw error;
    } finally {
      clearTimeout(timeoutId);
    }
  },
});

profilesManagement$.lastProfileAdded.onChange(({ value }) => {
  datacrons$.addProfile(value);
});

profilesManagement$.lastProfileDeleted.onChange(({ value }) => {
  if (value === "all") {
    datacrons$.datacronByIdByAllycode.set({});
    return;
  }
  datacrons$.deleteProfile(value);
});

try {
  const _datacrons = await datacrons$.fetchGamedata();
  console.log("Fetched datacrons:", _datacrons);
} catch (error) {
  console.error("Error fetching datacrons:", error);
}

const syncStatus$ = syncObservable(
  datacrons$.persistedData,
  persistOptions({
    persist: {
      name: "Datacrons",
    },
    initial: getInitialDatacrons(),
  }),
);

export { datacrons$, syncStatus$ };
