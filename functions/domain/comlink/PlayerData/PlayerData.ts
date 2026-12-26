import { PlayerUnit } from "./PlayerUnit";

interface PlayerData {
  name: string;
  allyCode: string;
  guildName?: string;
  rosterUnit: PlayerUnit[];
  datacron?: unknown;
}

export type { PlayerData };
