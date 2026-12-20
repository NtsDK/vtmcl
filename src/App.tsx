import React, { useEffect } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import "./i18n";
import "bootstrap/dist/css/bootstrap.min.css";
import "./tailwind.css";
import "./App.css";
import { ErrorNotification, StorageWarning } from "./uiLib/ErrorNotification";
import { CharSheetPage } from "./ui/CharSheetPage";
import { AboutPage } from "./ui/AboutPage";
import { ControlPanel } from "./ui/ControlPanel";
import { InstructionPage } from "./ui/InstructionPage";
import { useTranslateDropdownOptions } from "./charSheets";
import { useSettings } from "./charSheets/misc/services/storageAdapter";

function App(): React.JSX.Element {
  const { settings } = useSettings();
  useTranslateDropdownOptions();

  useEffect(() => {
    document.body.style.backgroundColor = settings.backgroundColor;
    return () => {
      document.body.style.backgroundColor = "";
    };
  }, [settings.backgroundColor]);

  return (
    <div className="app">
      <div className="app-panel print:tw-hidden">
        <ControlPanel />
      </div>
      <div className="app-content">
        <StorageWarning />
        <Routes>
          <Route path="/charsheet" element={<CharSheetPage />} />
          <Route path="/instruction" element={<InstructionPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/" element={<CharSheetPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <ErrorNotification />
    </div>
  );
}

export default App;
