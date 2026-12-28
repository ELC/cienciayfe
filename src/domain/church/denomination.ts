export const Denomination = {
  Catholic: "catholic",
  Lutheran: "lutheran",
  Anglican: "anglican",
  Presbyterian: "presbyterian",
  Sandemanian: "sandemanian",
} as const;

export type Denomination = (typeof Denomination)[keyof typeof Denomination];
