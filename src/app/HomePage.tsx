import type { ReactElement } from "react";
import { Link } from "react-router-dom";

import { features } from "@features";

export function HomePage(): ReactElement {
  return (
    <>
      <h1>Ciencia y Fe</h1>
      <nav aria-label="Main">
        <ul>
          {features.homeEntries().map((entry) => (
            <li key={entry.path}>
              <Link to={entry.path}>{entry.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
