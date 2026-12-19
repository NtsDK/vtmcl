import {
  AbilitiesConfig,
  AttributesConfig,
  DropdownOptions,
  FreebiePointsConfig,
  ProfileConfig,
} from "./root/domain";
import { StateStore } from "./root/services/store";

export type Preset = {
  displayName: string;
  profileConfig: ProfileConfig;
  attributesConfig: AttributesConfig;
  abilitiesConfig: AbilitiesConfig;

  freebiePointsConfig?: FreebiePointsConfig;
  dropdownOptions?: DropdownOptions;

  CharSheet: (props: {}) => import("react").JSX.Element;
  CheckList?: (props: {}) => import("react").JSX.Element;
  translateDropdownOptions?: (
    store: StateStore,
    prevLanguage: string,
    lng: string,
  ) => void;
  getDropdownOptions?(language: string): DropdownOptions;
};

export type ExternalPresetProps = Pick<
  Preset,
  "CharSheet" | "CheckList" | "freebiePointsConfig"
>;
