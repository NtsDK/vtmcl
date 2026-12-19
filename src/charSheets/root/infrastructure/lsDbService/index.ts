import { LS_KEY } from "../../../../constants";
import { CharSheet } from "../../domain/charSheet";
import { charSheetToJson, strToCharSheet } from "../dbLoader";

export function saveCharSheetInLS(charSheet: CharSheet): void {
  const serverDbForJson = charSheetToJson(charSheet);
  localStorage.setItem(LS_KEY, JSON.stringify(serverDbForJson));
}

export type SavedSheet = { sheet: CharSheet | null; unreadable: boolean };

export function getCharSheetFromLS(): SavedSheet {
  try {
    const str = localStorage.getItem(LS_KEY);
    return {
      sheet: str === null ? null : strToCharSheet(str),
      unreadable: false,
    };
  } catch {
    return { sheet: null, unreadable: true };
  }
}
