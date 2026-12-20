import React, { ChangeEvent, useRef, useState } from "react";
import Dropdown from "react-bootstrap/cjs/Dropdown";
import { useTranslation } from "react-i18next";
import classnames from "classnames";

import { strToCharSheet } from "../../../../charSheets/root/infrastructure/dbLoader";
import {
  CharSheetStorageService,
  ErrorDescriptionService,
} from "../../../../charSheets/root/application/ports";

interface UploadDatabaseButtonProps
  extends ErrorDescriptionService, CharSheetStorageService {
  className?: string;
}

export function UploadDatabaseButton(
  props: UploadDatabaseButtonProps,
): React.JSX.Element {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const { setErrorDescription, setCharSheet, className } = props;

  async function onUploadFileSelected(
    evt: ChangeEvent<HTMLInputElement>,
  ): Promise<void> {
    const file = evt.currentTarget.files?.[0];
    if (!file) return;
    evt.currentTarget.value = "";
    setLoading(true);
    try {
      setCharSheet(strToCharSheet(await file.text()));
      setErrorDescription(null);
    } catch {
      setErrorDescription({
        title: t("errors.error-on-file-loading"),
        text: t("errors.invalidFile"),
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Dropdown.Item
        as="button"
        type="button"
        disabled={loading}
        onClick={() => input.current?.click()}
        className={classnames("UploadDatabaseButton tw-bg-gray-100", className)}
        id="uploadDatabaseButton"
      >
        {t(loading ? "actionMenu.loading" : "actionMenu.open-database")}
      </Dropdown.Item>
      <input
        ref={input}
        type="file"
        hidden
        accept=".json,application/json"
        aria-labelledby="uploadDatabaseButton"
        onChange={onUploadFileSelected}
      />
    </>
  );
}
