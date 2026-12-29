import type { ChangeEvent, ReactElement } from "react";

import { useCatalogPage } from "../../hooks/index.js";
import "./SearchBox.scss";

type SearchBoxProps = { value: string; onChange: (value: string) => void };

/** Searches scientists by name, with a button to clear it. */
export function SearchBox({ value, onChange }: SearchBoxProps): ReactElement {
  const { search } = useCatalogPage().text;
  const handleChange = (event: ChangeEvent<HTMLInputElement>): void =>
    onChange(event.target.value);
  const clear =
    value === "" ? null : (
      <button
        type="button"
        className="search-box__clear"
        aria-label={search.clear}
        title={search.clear}
        onClick={() => onChange("")}
      >
        ×
      </button>
    );

  return (
    <div className="search-box">
      <input
        className="search-box__input"
        type="search"
        placeholder={`${search.label}…`}
        aria-label={search.label}
        value={value}
        onChange={handleChange}
      />
      {clear}
    </div>
  );
}
