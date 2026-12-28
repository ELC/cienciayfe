import { Denomination } from "@church";
import { Field, LifeEventKind } from "@scientist";

import type { Labels } from "./types.js";

export const es: Labels = {
  fields: {
    [Field.Astronomy]: "Astronomía",
    [Field.Physics]: "Física",
    [Field.Chemistry]: "Química",
    [Field.Mathematics]: "Matemáticas",
    [Field.Biology]: "Biología",
    [Field.Cosmology]: "Cosmología",
  },
  kinds: {
    [LifeEventKind.Born]: "Nacimiento",
    [LifeEventKind.Studied]: "Estudios",
    [LifeEventKind.Family]: "Familia",
    [LifeEventKind.Work]: "Trabajo",
    [LifeEventKind.Faith]: "Fe",
    [LifeEventKind.Discovery]: "Descubrimiento",
    [LifeEventKind.Published]: "Publicación",
    [LifeEventKind.Controversy]: "Controversia",
    [LifeEventKind.Died]: "Muerte",
  },
  denominations: {
    [Denomination.Catholic]: "Católica",
    [Denomination.Lutheran]: "Luterana",
    [Denomination.Anglican]: "Anglicana",
    [Denomination.Presbyterian]: "Presbiteriana",
    [Denomination.Sandemanian]: "Sandemaniana",
  },
};
