import { ChangeEvent, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

import { useErrorDescription } from "../charSheets/root/services/storageAdapter";

export function useImageUpload(
  setImage: (url: string) => void,
): (event: ChangeEvent<HTMLInputElement>) => void {
  const { t } = useTranslation();
  const { setErrorDescription } = useErrorDescription();
  const pending = useRef<FileReader | null>(null);

  useEffect(
    () => () => {
      pending.current?.abort();
      pending.current = null;
    },
    [],
  );

  return (event) => {
    const file = event.currentTarget.files?.[0];
    if (!file) return;
    event.currentTarget.value = "";
    pending.current?.abort();
    const reader = new FileReader();
    pending.current = reader;

    function fail(): void {
      if (pending.current === reader) {
        pending.current = null;
        setErrorDescription({ title: t("errors.invalidImage"), text: "" });
      }
    }

    reader.onerror = fail;
    reader.onload = () => {
      if (typeof reader.result !== "string") return fail();
      const image = new Image();
      image.onerror = fail;
      image.onload = () => {
        if (pending.current !== reader) return;
        pending.current = null;
        setImage(image.src);
        setErrorDescription(null);
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  };
}
