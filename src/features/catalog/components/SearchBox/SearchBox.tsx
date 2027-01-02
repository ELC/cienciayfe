import type { ChangeEvent, ReactElement } from "react";

import { useCatalogPage } from "../../hooks/index.js";
import "./SearchBox.scss";

type SearchBoxProps = { value: string; onChange: (value: string) => void };

type ClearButtonProps = { value: string; label: string; onClear: () => void };

function ClearButton({
  value,
  label,
  onClear,
}: ClearButtonProps): ReactElement | null {
  if (value === "") return null;
  return (
    <button
      type="button"
      className="search-box__clear"
      aria-label={label}
      title={label}
      onClick={onClear}
    >
      ×
    </button>
  );
}

/** Searches scientists by name, with a button to clear it. */
export function SearchBox({ value, onChange }: SearchBoxProps): ReactElement {
  const { search } = useCatalogPage().text;
  const handleChange = (event: ChangeEvent<HTMLInputElement>): void =>
    onChange(event.target.value);
  const handleClear = (): void => onChange("");
  const placeholder = `${search.label}…`;

  return (
    <div className="search-box">
      <input
        className="search-box__input"
        type="search"
        placeholder={placeholder}
        aria-label={search.label}
        value={value}
        onChange={handleChange}
      />
      <ClearButton value={value} label={search.clear} onClear={handleClear} />
    </div>
  );
}
