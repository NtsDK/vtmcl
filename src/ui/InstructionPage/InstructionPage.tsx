import React from "react";
import { useTranslation } from "react-i18next";
import Card from "react-bootstrap/cjs/Card";

import DocumentTitle from "../../DocumentTitle";

import { InstructionRu } from "./InstructionRu";
import { InstructionEn } from "./InstructionEn";
import "./InstructionPage.css";

interface InstructionPageProps {}

export function InstructionPage(
  props: InstructionPageProps,
): import("react").JSX.Element {
  const { t, i18n } = useTranslation();

  return (
    <DocumentTitle title={t("instruction.header")}>
      <main
        className="InstructionPage tw-mx-auto"
        style={{
          width: "45rem",
        }}
      >
        <Card>
          <Card.Body>
            {i18n.language === "ru" && <InstructionRu />}
            {i18n.language === "en" && <InstructionEn />}
          </Card.Body>
        </Card>
      </main>
    </DocumentTitle>
  );
}
