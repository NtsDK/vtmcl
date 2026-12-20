import React, { memo, useRef } from "react";
import Button from "react-bootstrap/cjs/Button";
import { useTranslation } from "react-i18next";

import { useImageUpload } from "../../../../ui/useImageUpload";
import { AppearanceService } from "../../application/ports";

interface CharacterImageSectionProps extends AppearanceService {}

export const CharacterImageSection = memo(function CharacterImageSection(
  props: CharacterImageSectionProps,
) {
  const { characterImage, setCharacterImage } = props;
  const { t } = useTranslation();

  const input = useRef<HTMLInputElement>(null);
  const readImage = useImageUpload(setCharacterImage);

  return (
    <div className="CharacterImageSection">
      {characterImage !== "" && (
        <img
          className="tw-max-h-64 tw-mx-auto tw-px-8 tw-mb-4"
          src={characterImage}
          alt={t("charsheet.characterImage")}
        />
      )}
      <input
        ref={input}
        hidden
        type="file"
        accept="image/*"
        aria-labelledby="uploadCharacterImageButton"
        onChange={readImage}
      />
      <Button
        className="custom-btn-bg-color print:tw-hidden"
        id="uploadCharacterImageButton"
        onClick={() => input.current?.click()}
      >
        {t("charsheet.uploadCharacterImage")}
      </Button>
    </div>
  );
});
