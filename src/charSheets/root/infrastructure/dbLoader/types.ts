import { Arts, Realms } from "../../../ctd/domain";
import { NuminaAndOtherTraits } from "../../../hh2/domain";
import { Settings, Version } from "../../../misc/domain";
import { Spheres } from "../../../mta/domain";
import { DisciplinePaths, Disciplines, Rituals } from "../../../vtm/domain";
import {
  Abilities,
  AbilitiesExtension,
  AlliesAndContacts,
  AppearanceDescription,
  Attributes,
  Backgrounds,
  CharacterImage,
  CharHistory,
  Flaws,
  Goals,
  Health,
  Merits,
  Notes,
  OtherTraits,
  Possessions,
  PresetName,
  Profile,
  State,
  Virtues,
} from "../../domain";

export interface CharSheetData {
  preset: PresetName;
  profile: Profile;
  attributes: Attributes;
  abilities: Abilities;
  abilitiesExtension: AbilitiesExtension;
  disciplines: Disciplines;
  disciplinePaths: DisciplinePaths;
  rituals: Rituals;
  backgrounds: Backgrounds;
  virtues: Virtues;
  merits: Merits;
  flaws: Flaws;
  state: State;
  health: Health;
  healthChimerical: Health;
  notes: Notes;
  charHistory: CharHistory;
  goals: Goals;
  otherTraits: OtherTraits;
  appearanceDescription: AppearanceDescription;
  characterImage: CharacterImage;
  alliesAndContacts: AlliesAndContacts;
  possessions: Possessions;
  arts: Arts;
  realms: Realms;
  numinaAndOtherTraits: NuminaAndOtherTraits;
  spheres: Spheres;
}

export interface CharSheetInJson {
  Version: Version;
  Charsheet: CharSheetData;
  Settings: Settings;
}
