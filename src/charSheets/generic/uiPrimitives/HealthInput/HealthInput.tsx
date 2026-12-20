import React from "react";
import { useTranslation } from "react-i18next";

import "./HealthInput.css";

interface HealthInputProps {
  label: string;
  value: number;
  onClick: (value: number) => void;
}

const damageTypes = [
  "no-damage",
  "bashing-damage",
  "lethal-damage",
  "aggravated-damage",
] as const;

export function HealthInput({
  label,
  value,
  onClick,
}: HealthInputProps): React.JSX.Element {
  const { t } = useTranslation();
  const damage = damageTypes[value] ?? damageTypes[0];
  const description = t(`charsheet.status.${damage}`);

  function step(delta: number): void {
    onClick((value + delta + damageTypes.length) % damageTypes.length);
  }

  return (
    <button
      type="button"
      className="HealthInput"
      title={description}
      aria-label={`${label}, ${description}`}
      data-damage-type={damage}
      onClick={() => step(1)}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight" || event.key === "ArrowDown") {
          event.preventDefault();
          step(1);
        } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
          event.preventDefault();
          step(-1);
        }
      }}
    />
  );
}
