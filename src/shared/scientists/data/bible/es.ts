/** Spanish Bible translations quoted in the epilogues, by abbreviation. */
export const SpanishBible = {
  RVR1960: "Reina-Valera 1960",
  NVI: "Nueva Versión Internacional",
  NTV: "Nueva Traducción Viviente",
} as const;

export type SpanishBible = (typeof SpanishBible)[keyof typeof SpanishBible];
