import React from "react";
import Accordion from "react-bootstrap/cjs/Accordion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronUp } from "@fortawesome/free-solid-svg-icons";

interface AccordionToggleProps {
  title: string;
  ariaId: string;
  ariaControls: string;
}

export function AccordionToggle({
  title,
  ariaId,
  ariaControls,
}: AccordionToggleProps): React.JSX.Element {
  return (
    <h2 className="AccordionToggle">
      <Accordion.Button
        bsPrefix="accordion-toggle"
        id={ariaId}
        aria-controls={ariaControls}
      >
        {title}
        <FontAwesomeIcon className="accordion-chevron" icon={faChevronUp} />
      </Accordion.Button>
    </h2>
  );
}
