import type { ReactElement } from "react";
import { Link } from "react-router-dom";

export function AboutPage(): ReactElement {
  return (
    <>
      <h1>Acerca de</h1>
      <p>Ciencia y Fe.</p>
      <Link to="/">Volver</Link>
    </>
  );
}
