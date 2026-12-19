import { presetList } from "../../domain";
import { initialCharSheet } from "../../services/initialValues";

import { charSheetToJson, strToCharSheet } from "./index";

describe("character sheet files", () => {
  it.each(presetList)("restores %s without losing manual values", (preset) => {
    const sheet = {
      ...initialCharSheet,
      preset,
      profile: { ...initialCharSheet.profile, name: "Лис", generation: "4-е" },
      state: { ...initialCharSheet.state, bloodPerTurn: "8" },
      notes: "Первая строка\nSecond line",
    };
    expect(strToCharSheet(JSON.stringify(charSheetToJson(sheet)))).toEqual(
      sheet,
    );
  });

  it.each(["0x7x0", "0.7.01"])("rejects unsupported version %s", (Version) => {
    const data = { ...charSheetToJson(initialCharSheet), Version };
    expect(() => strToCharSheet(JSON.stringify(data))).toThrow();
  });

  it("rejects a damage level with no matching control", () => {
    const data = charSheetToJson(initialCharSheet);
    data.Charsheet.health = { ...data.Charsheet.health, hurt: 4 };
    expect(() => strToCharSheet(JSON.stringify(data))).toThrow();
  });
});
