import type { CSSProperties, ReactElement } from "react";

import { Field, fieldLabels } from "../../scientist.js";

import "./FieldLegend.scss";

const allFields = Object.values(Field);
const legendStyle = { "--n": allFields.length } as CSSProperties;

export function FieldLegend({
  selected,
  onToggle,
}: {
  selected: Field | null;
  onToggle: (field: Field) => void;
}): ReactElement {
  const items = allFields.map((field) => {
    const isSelected = field === selected;
    const selectedClass = isSelected ? " field-legend__item--selected" : "";
    const dimmedClass = selected !== null && !isSelected ? " field-legend__item--dimmed" : "";
    const itemClass = `field-legend__item field-legend__item--${field}${selectedClass}${dimmedClass}`;
    const handleClick = (): void => onToggle(field);

    return (
      <li key={field}>
        <button
          type="button"
          className={itemClass}
          aria-pressed={isSelected}
          onClick={handleClick}
        >
          {fieldLabels[field]}
        </button>
      </li>
    );
  });

  return (
    <ul className="field-legend" aria-label="Filtrar por campo" style={legendStyle}>
      {items}
    </ul>
  );
}
