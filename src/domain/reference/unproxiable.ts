/**
 * Sources Google Translate's page proxy can't serve. No imports: the
 * `local/complete-translations` ESLint rule loads this file too.
 */
export const unproxiable = [
  /^http:\/\//,
  /\.pdf($|[?#])/i,
  /^https:\/\/arxiv\.org\/pdf\//,
  /^https:\/\/books\.google\./,
  /^https:\/\/web\.archive\.org\//,
  /^https:\/\/www\.nature\.com\//,
  // Google stops translating this book's transcript long before the end.
  /^https:\/\/archive\.org\/stream\/lifeofjamesclerk00campuoft\//,
];
