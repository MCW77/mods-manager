import { GGAffix } from "../swgohgg/GGAffix";

interface ResponseAffixAbility {
  abilityId: string;
  targetRule: string;
  scopeIcon: string;
  fullText: string;
  shortText: string;
  targetCategory: string;
  targetCharacter: string;
}

type ResponseAffixes = Record<string, ResponseAffixAbility[]>;

function fromGGAffixes(ggAffixes: GGAffix[]): ResponseAffixes {
  const mmaffixes: ResponseAffixes = {};

  for (const ggAffix of ggAffixes) {
    const abilityId = ggAffix.base_id;
    const affixAbilities: ResponseAffixAbility[] = ggAffix.affix_templates.map((template) => ({
      abilityId,
      targetRule: template.target_rule_id,
      scopeIcon: template.scope_icon,
      fullText: template.ability_description,
      shortText: template.short_description,
      targetCategory: template.scope_target_name,
      targetCharacter: "", // Placeholder, will be filled later
    }));

    mmaffixes[abilityId] = affixAbilities;
  }
  return mmaffixes;
}

export { fromGGAffixes, type ResponseAffixes };
