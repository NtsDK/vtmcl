import { useMemo } from "react";
import { useTranslation } from "react-i18next";

import { Merge } from "../../../lib/types";
import { CommonDropdownOptions, OptionGroup } from "../../root/domain";

import { arts_en, arts_ru } from "./resources/arts";
import {
  c20_backgrounds_en,
  c20_backgrounds_ru,
} from "./resources/backgrounds";
import { courts_en, courts_ru } from "./resources/courts";
import {
  houseDisplayGroups_en,
  houseDisplayGroups_ru,
} from "./resources/houses";
import { kiths_en, kiths_ru } from "./resources/kiths";
import { legacies_en, legacies_ru } from "./resources/legacies";
import {
  c20_flaws_en,
  c20_flaws_ru,
  c20_merits_en,
  c20_merits_ru,
} from "./resources/meritsAndFlaws";
import { seemings_en, seemings_ru } from "./resources/seemings";

export type CtDDropdownOptions = Merge<
  CommonDropdownOptions,
  {
    courtOptions: string[];
    houseOptions: OptionGroup[];
    seemingOptions: string[];
    kithOptions: OptionGroup[];
    legacyOptions: OptionGroup[];
    artOptions: string[];
  }
>;

export function getDropdownOptions(language: string): CtDDropdownOptions {
  return language === "ru"
    ? {
        backgroundOptions: c20_backgrounds_ru,
        flawOptions: c20_flaws_ru,
        meritOptions: c20_merits_ru,
        courtOptions: courts_ru,
        houseOptions: houseDisplayGroups_ru,
        seemingOptions: seemings_ru,
        kithOptions: kiths_ru,
        legacyOptions: legacies_ru,
        artOptions: arts_ru,
      }
    : {
        backgroundOptions: c20_backgrounds_en,
        flawOptions: c20_flaws_en,
        meritOptions: c20_merits_en,
        courtOptions: courts_en,
        houseOptions: houseDisplayGroups_en,
        seemingOptions: seemings_en,
        kithOptions: kiths_en,
        legacyOptions: legacies_en,
        artOptions: arts_en,
      };
}

export function useCtDDropdownOptions(): CtDDropdownOptions {
  const { i18n } = useTranslation();
  const { language } = i18n;

  return useMemo(() => getDropdownOptions(language), [language]);
}
