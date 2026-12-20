export const CATALOG_PATH = "catalogo";

export function scientistPath(slug: string): string {
  return `/${CATALOG_PATH}/${slug}`;
}
