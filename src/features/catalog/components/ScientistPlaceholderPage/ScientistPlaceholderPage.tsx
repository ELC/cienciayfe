import type { ReactElement } from "react";
import { Link, useParams } from "react-router-dom";

import { scientists } from "../../data/index.js";
import { CATALOG_PATH } from "../../paths.js";

export function ScientistPlaceholderPage(): ReactElement {
  const { slug } = useParams();
  const scientist = scientists.find((s) => s.slug === slug);
  const title = scientist?.name ?? "Científico no encontrado";

  return (
    <section className="page">
      <h1 className="page__title">{title}</h1>
      <p>Página de detalle próximamente.</p>
      <Link to={`/${CATALOG_PATH}`}>← Volver al catálogo</Link>
    </section>
  );
}
