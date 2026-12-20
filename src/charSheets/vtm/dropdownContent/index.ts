import { useMemo } from "react";
import { useTranslation } from "react-i18next";

import {
  CommonDropdownOptions,
  OptionGroup,
} from "../../../charSheets/root/domain";
import { Merge } from "../../../lib/types";

import { archetypes_en, archetypes_ru } from "./resources/archetypes";
import {
  v20_backgrounds_en,
  v20_backgrounds_ru,
} from "./resources/backgrounds";
import { clanDisplayGroups_en, clanDisplayGroups_ru } from "./resources/clans";
import { concepts_en, concepts_ru } from "./resources/concepts";
import {
  disciplinePathDisplayGroups_en,
  disciplinePathDisplayGroups_ru,
} from "./resources/disciplinePaths";
import {
  disciplineDisplayGroups_en,
  disciplineDisplayGroups_ru,
} from "./resources/disciplines";
import { generations_en, generations_ru } from "./resources/generations";
import {
  v20_flaws_en,
  v20_flaws_ru,
  v20_merits_en,
  v20_merits_ru,
} from "./resources/meritsAndFlaws";
import { paths_en, paths_ru } from "./resources/paths";
import {
  ritualDisplayGroups_en,
  ritualDisplayGroups_ru,
  ritualValueOptions,
} from "./resources/rituals";

export type VtMDropdownOptions = Merge<
  CommonDropdownOptions,
  {
    archetypeOptions: string[];
    conceptOptions: string[];
    generationOptions: string[];
    clanOptions: OptionGroup[];
    disciplineOptions: OptionGroup[];
    disciplinePathOptions: OptionGroup[];
    pathOptions: string[];
    ritualOptions: OptionGroup[];
    ritualValueOptions: string[];
  }
>;

export function getDropdownOptions(language: string): VtMDropdownOptions {
  return language === "ru"
    ? {
        archetypeOptions: archetypes_ru,
        conceptOptions: concepts_ru,
        generationOptions: generations_ru,
        clanOptions: clanDisplayGroups_ru,
        backgroundOptions: v20_backgrounds_ru,
        disciplineOptions: disciplineDisplayGroups_ru,
        disciplinePathOptions: disciplinePathDisplayGroups_ru,
        pathOptions: paths_ru,
        flawOptions: v20_flaws_ru,
        meritOptions: v20_merits_ru,
        ritualOptions: ritualDisplayGroups_ru,
        ritualValueOptions,
      }
    : {
        archetypeOptions: archetypes_en,
        conceptOptions: concepts_en,
        generationOptions: generations_en,
        clanOptions: clanDisplayGroups_en,
        backgroundOptions: v20_backgrounds_en,
        disciplineOptions: disciplineDisplayGroups_en,
        disciplinePathOptions: disciplinePathDisplayGroups_en,
        pathOptions: paths_en,
        flawOptions: v20_flaws_en,
        meritOptions: v20_merits_en,
        ritualOptions: ritualDisplayGroups_en,
        ritualValueOptions,
      };
}

export function useDropdownOptions(): VtMDropdownOptions {
  const { i18n } = useTranslation();
  const { language } = i18n;

  return useMemo(() => getDropdownOptions(language), [language]);
}
