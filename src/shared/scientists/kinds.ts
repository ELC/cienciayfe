import { LifeEventKind } from "./types.js";

export const lifeEventKindLabels: Record<LifeEventKind, string> = {
  [LifeEventKind.Born]: "Nacimiento",
  [LifeEventKind.Studied]: "Estudios",
  [LifeEventKind.Family]: "Familia",
  [LifeEventKind.Work]: "Trabajo",
  [LifeEventKind.Faith]: "Fe",
  [LifeEventKind.Discovery]: "Descubrimiento",
  [LifeEventKind.Published]: "Publicación",
  [LifeEventKind.Controversy]: "Controversia",
  [LifeEventKind.Died]: "Muerte",
};
