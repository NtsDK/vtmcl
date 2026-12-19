import React, { useEffect, useRef, useState } from "react";
import Accordion from "react-bootstrap/cjs/Accordion";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import classnames from "classnames";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";

import { useMediaQuery } from "../useMediaQuery";
import { AccordionToggle } from "../../uiLib/AccordionToggle";

import { PageNav } from "./PageNav";
import { ActionList } from "./ActionList";
import { SettingsSection } from "./SettingsSection";
import "./ControlPanel.css";

interface ControlPanelProps {
  className?: string;
}

export function ControlPanel(
  props: ControlPanelProps,
): import("react").JSX.Element {
  const { t } = useTranslation();
  const compact = useMediaQuery("(max-width: 68rem)");
  const [expanded, setExpanded] = useState<boolean>();
  const showContent = expanded ?? !compact;
  const toggle = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setExpanded(undefined);
  }, [compact]);

  useEffect(() => {
    if (compact) setExpanded(false);
  }, [compact, pathname]);

  const label = t(showContent ? "buttons.hide-panel" : "buttons.show-panel");

  return (
    <div
      className={classnames("ControlPanel", props.className)}
      onKeyDown={(event) => {
        if (
          event.key === "Escape" &&
          showContent &&
          !event.defaultPrevented &&
          event.currentTarget.contains(event.target as Node)
        ) {
          setExpanded(false);
          toggle.current?.focus();
        }
      }}
    >
      <button
        ref={toggle}
        type="button"
        className="panel-toggle"
        aria-label={label}
        aria-expanded={showContent}
        aria-controls="panel-content"
        onClick={() => setExpanded(!showContent)}
      >
        {(showContent || compact) && <span>{label}</span>}
        <FontAwesomeIcon icon={showContent ? faChevronLeft : faChevronRight} />
      </button>
      <div id="panel-content" hidden={!showContent}>
        <PageNav className="tw-flex-col" />
        <Accordion as="aside" defaultActiveKey="0">
          <Accordion.Item eventKey="0">
            <AccordionToggle
              ariaId="actionMenu-toggle"
              title={t("actionMenu.header")}
              ariaControls="actionMenu-panel"
            />
            <Accordion.Collapse
              id="actionMenu-panel"
              eventKey="0"
              className="tw-bg-white"
              role="region"
              aria-labelledby="actionMenu-toggle"
            >
              <ActionList />
            </Accordion.Collapse>
          </Accordion.Item>
          <Accordion.Item eventKey="1">
            <AccordionToggle
              ariaId="visualSettings-toggle"
              title={t("visual-settings.header")}
              ariaControls="visualSettings-panel"
            />
            <Accordion.Collapse
              id="visualSettings-panel"
              eventKey="1"
              className="tw-bg-white"
              role="region"
              aria-labelledby="visualSettings-toggle"
            >
              <SettingsSection />
            </Accordion.Collapse>
          </Accordion.Item>
        </Accordion>
      </div>
    </div>
  );
}
