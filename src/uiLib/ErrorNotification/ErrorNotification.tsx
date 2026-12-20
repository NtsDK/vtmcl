import React from "react";
import Alert from "react-bootstrap/cjs/Alert";
import { useTranslation } from "react-i18next";

import { useStore } from "../../charSheets/root/services/store";

export function StorageWarning(): React.JSX.Element | null {
  const { storageError } = useStore();
  const { t } = useTranslation();
  return storageError ? (
    <Alert className="storage-warning" variant="warning">
      {t(`errors.${storageError}`)}
    </Alert>
  ) : null;
}

export function ErrorNotification(): React.JSX.Element | null {
  const { t } = useTranslation();
  const { errorDescription, setErrorDescription } = useStore();
  if (!errorDescription) return null;

  return (
    <div className="ErrorNotification">
      <Alert
        variant="danger"
        onClose={() => setErrorDescription(null)}
        closeLabel={t("common.close")}
        dismissible
      >
        <Alert.Heading>{errorDescription.title}</Alert.Heading>
        <p>{errorDescription.text}</p>
      </Alert>
    </div>
  );
}
