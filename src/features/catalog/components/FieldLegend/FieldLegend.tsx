import type { CSSProperties, ReactElement } from "react";
import { flushSync } from "react-dom";

import { useLocalized } from "@i18n";
import { Field, fieldLabels, fieldColorStyle } from "@shared";

import { useCatalogContent } from "../../hooks/index.js";
import "./FieldLegend.scss";

const allFields = Object.values(Field);
const legendStyle = { "--n": allFields.length } as CSSProperties;

function withViewTransition(update: () => void): void {
  if (!document.startViewTransition) {
    update();
    return;
  }
  document.startViewTransition(() => flushSync(update));
}

type FieldLegendProps = {
  selected: Field | null;
  onChange: (field: Field | null) => void;
};

export function FieldLegend({
  selected,
  onChange,
}: FieldLegendProps): ReactElement {
  const content = useCatalogContent();
  const labels = useLocalized(fieldLabels);
  const items = allFields.map((field) => {
    const isSelected = field === selected;
    const selectedClass = isSelected ? " field-legend__item--selected" : "";
    const dimmedClass =
      selected !== null && !isSelected ? " field-legend__item--dimmed" : "";
    const itemClass = `field-legend__item${selectedClass}${dimmedClass}`;
    const handleClick = (): void =>
      withViewTransition(() => onChange(isSelected ? null : field));

    return (
      <li key={field}>
        <button
          type="button"
          className={itemClass}
          style={fieldColorStyle(field)}
          aria-pressed={isSelected}
          onClick={handleClick}
        >
          {labels[field]}
        </button>
      </li>
    );
  });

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
