export const Denomination = {
  Catholic: "catholic",
  Lutheran: "lutheran",
  Anglican: "anglican",
  Presbyterian: "presbyterian",
  Sandemanian: "sandemanian",
} as const;

export type Denomination = (typeof Denomination)[keyof typeof Denomination];

export const denominationLabels: Record<Denomination, string> = {
  [Denomination.Catholic]: "Católica",
  [Denomination.Lutheran]: "Luterana",
  [Denomination.Anglican]: "Anglicana",
  [Denomination.Presbyterian]: "Presbiteriana",
  [Denomination.Sandemanian]: "Sandemaniana",
};
