import React from "react";
import { useTranslation } from "react-i18next";
import classnames from "classnames";

import { CheckListItem } from "../../../generic/checkList";
import { checkGlamour, EXPECTED_GLAMOUR_DOTS } from "../../checkListLogic";
import { useStatus } from "../../../generic/services/storageAdapter";

interface GlamourCheckProps {
  className?: string;
}

export function GlamourCheck(
  props: GlamourCheckProps,
): import("react").JSX.Element {
  const { className } = props;
  const { t } = useTranslation();

  const { state, setState } = useStatus();

  return (
    <CheckListItem
      className={classnames("GlamourCheck", className)}
      checked={checkGlamour(state)}
      text={t("checklist.glamour-dots", {
        value: state.glamourRating,
        expected: EXPECTED_GLAMOUR_DOTS,
      })}
      onFix={() => setState("glamourRating", EXPECTED_GLAMOUR_DOTS)}
    />
  );
}
