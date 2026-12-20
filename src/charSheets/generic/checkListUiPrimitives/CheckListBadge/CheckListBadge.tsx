import React from "react";
import { useTranslation } from "react-i18next";
import classnames from "classnames";

import "./CheckListBadge.css";

interface CheckListBadgeProps {
  checked: boolean;
  className?: string;
}

export function CheckListBadge(
  props: CheckListBadgeProps,
): import("react").JSX.Element {
  const { checked, className } = props;
  const { t } = useTranslation();
  return (
    <span
      className={classnames("CheckListBadge", className)}
      role="img"
      aria-label={t(checked ? "common.yes" : "common.no")}
      data-checked={checked}
    />
  );
}
