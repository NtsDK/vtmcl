import React from "react";

import { useExternalPresetProps } from "../../charSheets";
import { useMediaQuery } from "../useMediaQuery";

import { GameUtilsPanel } from "./GameUtilsPanel";

export function CharSheetPage(): React.JSX.Element {
  const { CharSheet } = useExternalPresetProps();
  const toolsAbove = useMediaQuery("(max-width: 86rem)");

  return (
    <main className="CharSheetPage">
      {toolsAbove && <GameUtilsPanel />}
      <div className="sheet-pages">
        <CharSheet />
      </div>
      {!toolsAbove && <GameUtilsPanel />}
    </main>
  );
}
