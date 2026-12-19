import React from "react";
import { useTranslation } from "react-i18next";
import Dropdown from "react-bootstrap/cjs/Dropdown";
import classnames from "classnames";

import { useErrorDescription } from "../../../../charSheets/root/services/storageAdapter";

interface FullscreenButtonProps {
  className?: string;
}

export function FullscreenButton(
  props: FullscreenButtonProps,
): React.JSX.Element {
  const { t } = useTranslation();
  const { className } = props;

  const { setErrorDescription } = useErrorDescription();

  async function onClick(): Promise<void> {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await document.documentElement.requestFullscreen();
      }
    } catch {
      setErrorDescription({ title: t("errors.fullscreen"), text: "" });
    }
  }

  return (
    <Dropdown.Item
      as="button"
      type="button"
      onClick={onClick}
      className={classnames("FullscreenButton", className)}
    >
      {t("actionMenu.fullscreen-toggle")}
    </Dropdown.Item>
  );
}
