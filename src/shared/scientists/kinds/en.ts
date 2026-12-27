import { LifeEventKind } from "../types.js";

export const en: Record<LifeEventKind, string> = {
  [LifeEventKind.Born]: "Birth",
  [LifeEventKind.Studied]: "Studies",
  [LifeEventKind.Family]: "Family",
  [LifeEventKind.Work]: "Work",
  [LifeEventKind.Faith]: "Faith",
  [LifeEventKind.Discovery]: "Discovery",
  [LifeEventKind.Published]: "Publication",
  [LifeEventKind.Controversy]: "Controversy",
  [LifeEventKind.Died]: "Death",
};
