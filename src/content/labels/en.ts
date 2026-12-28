import { Denomination } from "@church";
import { Field, LifeEventKind } from "@scientist";

import type { Labels } from "./types.js";

export const en: Labels = {
  fields: {
    [Field.Astronomy]: "Astronomy",
    [Field.Physics]: "Physics",
    [Field.Chemistry]: "Chemistry",
    [Field.Mathematics]: "Mathematics",
    [Field.Biology]: "Biology",
    [Field.Cosmology]: "Cosmology",
  },
  kinds: {
    [LifeEventKind.Born]: "Birth",
    [LifeEventKind.Studied]: "Studies",
    [LifeEventKind.Family]: "Family",
    [LifeEventKind.Work]: "Work",
    [LifeEventKind.Faith]: "Faith",
    [LifeEventKind.Discovery]: "Discovery",
    [LifeEventKind.Published]: "Publication",
    [LifeEventKind.Controversy]: "Controversy",
    [LifeEventKind.Died]: "Death",
  },
  denominations: {
    [Denomination.Catholic]: "Catholic",
    [Denomination.Lutheran]: "Lutheran",
    [Denomination.Anglican]: "Anglican",
    [Denomination.Presbyterian]: "Presbyterian",
    [Denomination.Sandemanian]: "Sandemanian",
  },
};
