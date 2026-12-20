import { CharSheet, ErrorDescription, Limits, PresetName } from "../domain";

export interface CombinedRootService
  extends PresetService, LimitService, CharSheetStorageService {}

export interface PresetService {
  preset: PresetName;
  setPreset(preset: PresetName): void;
}

export interface LimitService {
  limits: Limits;
}

export interface CharSheetStorageService {
  charSheet: CharSheet;

  setCharSheet(charSheet: CharSheet): void;
}

export interface ErrorDescriptionService {
  errorDescription: ErrorDescription | null;
  setErrorDescription(errorDescription: ErrorDescription | null): void;
}
