import { CommonFreebiePointName } from "../../generic/domain";
import {
  CtDAbilities,
  CtDFreebiePointName,
  CtDPresetName,
  CtDProfile,
  CtDState,
} from "../../ctd/domain";
import {
  VtMAbilities,
  VtMFreebiePointName,
  VtMPresetName,
  VtMProfile,
  VtMState,
} from "../../vtm/domain";
import {
  VtDAAbilities,
  VtDAFreebiePointName,
  VtDAPresetName,
  VtDAProfile,
  VtDAState,
} from "../../vtda/domain";
import {
  HH2Abilities,
  HH2FreebiePointName,
  HH2PresetName,
  HH2Profile,
  HH2State,
} from "../../hh2/domain";
import {
  VtM_V3Abilities,
  VtM_V3PresetName,
  VtM_V3Profile,
  VtM_V3State,
} from "../../vtm_v3/domain";
import {
  MtAAbilities,
  MtAFreebiePointName,
  MtAPresetName,
  MtAProfile,
  MtAState,
} from "../../mta/domain";

// Profile
export interface Profile
  extends
    VtMProfile,
    CtDProfile,
    HH2Profile,
    VtDAProfile,
    VtM_V3Profile,
    MtAProfile {}

export interface State
  extends VtMState, CtDState, HH2State, VtDAState, VtM_V3State, MtAState {}

export interface Abilities
  extends
    VtMAbilities,
    CtDAbilities,
    HH2Abilities,
    VtDAAbilities,
    VtM_V3Abilities,
    MtAAbilities {}

export type PresetName =
  | VtMPresetName
  | CtDPresetName
  | HH2PresetName
  | VtDAPresetName
  | VtM_V3PresetName
  | MtAPresetName;

export type FreebiePointName =
  | CommonFreebiePointName
  | VtMFreebiePointName
  | CtDFreebiePointName
  | HH2FreebiePointName
  | VtDAFreebiePointName
  | MtAFreebiePointName;
