import { CharSheet } from "../../domain";
import { migrate } from "../../domainServices";

import { charSheetFromJson } from "./utils";
import { validateCharSheetInJson } from "./validateCharSheetInJson";

export * from "./validateCharSheetInJson";

export * from "./types";

export * from "./utils";

export function strToCharSheet(str: string): CharSheet {
  const parsed: unknown = JSON.parse(str);
  if (validateCharSheetInJson(parsed)) return charSheetFromJson(parsed);

  const migrated = migrate(parsed);
  if (!validateCharSheetInJson(migrated)) {
    throw new Error("Invalid character sheet");
  }
  return charSheetFromJson(migrated);
}
