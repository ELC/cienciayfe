import type { ReactElement } from "react";
import { useLoaderData } from "@tanstack/react-router";

import { PaperColumns } from "./components/index.js";
import { detailOf } from "./data/index.js";

import "./page.scss";

export function ScientistPage(): ReactElement {
  const scientist = useLoaderData({ from: "/catalogo/$slug" });
  return (
    <PaperColumns scientist={scientist} detail={detailOf(scientist.slug)} />
  );
}
