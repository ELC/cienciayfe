import type { CSSProperties, ReactElement } from "react";

import { Field, fieldColorStyle } from "@scientist";

import { useCatalogPage } from "../../hooks/index.js";
import "./FieldLegend.scss";

const allFields = Object.values(Field);
const legendStyle = { "--n": allFields.length } as CSSProperties;

type FieldLegendProps = {
  selected: Field | null;
  onChange: (field: Field | null) => void;
};

type FieldLegendItemProps = {
  field: Field;
  selected: Field | null;
  onChange: (field: Field | null) => void;
};

/** One field's toggle: picks it, or clears it when already picked. */
function FieldLegendItem({
  field,
  selected,
  onChange,
}: FieldLegendItemProps): ReactElement {
  const { fields: labels } = useCatalogPage();
  const isSelected = field === selected;
  const selectedClass = isSelected ? " field-legend__item--selected" : "";
  const dimmedClass =
    selected !== null && !isSelected ? " field-legend__item--dimmed" : "";
  const itemClass = `field-legend__item${selectedClass}${dimmedClass}`;
  const handleClick = (): void => onChange(isSelected ? null : field);
  const itemStyle = fieldColorStyle(field);
  const label = labels[field];
  return (
    <li>
      <button
        type="button"
        className={itemClass}
        style={itemStyle}
        aria-pressed={isSelected}
        onClick={handleClick}
      >
        {label}
      </button>
    </li>
  );
}

export function FieldLegend({
  selected,
  onChange,
}: FieldLegendProps): ReactElement {
  const { text: content } = useCatalogPage();
  const items = allFields.map((field) => (
    <FieldLegendItem
      key={field}
      field={field}
      selected={selected}
      onChange={onChange}
    />
  ));

  return (
    <ul
      className="field-legend"
      aria-label={content.legendLabel}
      style={legendStyle}
    >
      {items}
    </ul>
  );
}
