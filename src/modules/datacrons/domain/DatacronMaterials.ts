type DatacronRotationId = "a" | "b" | "c" | "d";
const datacronMaterials: Record<
  DatacronRotationId,
  {
    upgrade1: { displayName: string; icon: string };
    upgrade2: { displayName: string; icon: string };
    upgrade3: { displayName: string; icon: string };
    reroll1: { displayName: string; icon: string };
    reroll2: { displayName: string; icon: string };
    reroll3: { displayName: string; icon: string };
  }
> = {
  a: {
    upgrade1: { displayName: "Acumen Mk1", icon: "tex.icon_datacrons_upgrade_a_1.png" },
    upgrade2: { displayName: "Acumen Mk2", icon: "tex.icon_datacrons_upgrade_a_2.png" },
    upgrade3: { displayName: "Acumen Mk3", icon: "tex.icon_datacrons_upgrade_a_3.png" },
    reroll1: { displayName: "Alteration Mk1", icon: "tex.icon_datacrons_reroll_a_1.png" },
    reroll2: { displayName: "Alteration Mk2", icon: "tex.icon_datacrons_reroll_a_2.png" },
    reroll3: { displayName: "Alteration Mk3", icon: "tex.icon_datacrons_reroll_a_3.png" },
  },
  b: {
    upgrade1: { displayName: "Binding Mk1", icon: "tex.icon_datacrons_upgrade_b_1.png" },
    upgrade2: { displayName: "Binding Mk2", icon: "tex.icon_datacrons_upgrade_b_2.png" },
    upgrade3: { displayName: "Binding Mk3", icon: "tex.icon_datacrons_upgrade_b_3.png" },
    reroll1: { displayName: "Breakdown Mk1", icon: "tex.icon_datacrons_reroll_b_1.png" },
    reroll2: { displayName: "Breakdown Mk2", icon: "tex.icon_datacrons_reroll_b_2.png" },
    reroll3: { displayName: "Breakdown Mk3", icon: "tex.icon_datacrons_reroll_b_3.png" },
  },
  c: {
    upgrade1: { displayName: "Coding Mk1", icon: "tex.icon_datacrons_upgrade_c_1.png" },
    upgrade2: { displayName: "Coding Mk2", icon: "tex.icon_datacrons_upgrade_c_2.png" },
    upgrade3: { displayName: "Coding Mk3", icon: "tex.icon_datacrons_upgrade_c_3.png" },
    reroll1: { displayName: "Converter Mk1", icon: "tex.icon_datacrons_reroll_c_1.png" },
    reroll2: { displayName: "Converter Mk2", icon: "tex.icon_datacrons_reroll_c_2.png" },
    reroll3: { displayName: "Converter Mk3", icon: "tex.icon_datacrons_reroll_c_3.png" },
  },
  d: {
    upgrade1: { displayName: "Deboss Mk1", icon: "tex.icon_datacrons_upgrade_d_1.png" },
    upgrade2: { displayName: "Deboss Mk2", icon: "tex.icon_datacrons_upgrade_d_2.png" },
    upgrade3: { displayName: "Deboss Mk3", icon: "tex.icon_datacrons_upgrade_d_3.png" },
    reroll1: { displayName: "Downlink Mk1", icon: "tex.icon_datacrons_reroll_d_1.png" },
    reroll2: { displayName: "Downlink Mk2", icon: "tex.icon_datacrons_reroll_d_2.png" },
    reroll3: { displayName: "Downlink Mk3", icon: "tex.icon_datacrons_reroll_d_3.png" },
  },
};

export { datacronMaterials, type DatacronRotationId };
