import { type ScientistContent, LifeEventKind } from "./types.js";

export const scientistContent: ScientistContent = {
  notFound: "Científico no encontrado",
  back: "← Volver al catálogo",
  appendix: {
    jump: "Saltar la historia e ir directo a la reflexión ↓",
    title: "Su vida en detalle",
    biography: "Biografía",
    contributions: "Contribuciones científicas",
    faith: "Fe",
    controversies: "Controversias",
    references: "Referencias",
  },
  epilogueTitle: "Una vida que señala al cielo",
  neighbors: {
    title: "Otros científicos de fe",
    previous: "← Anterior",
    next: "Siguiente →",
  },
  timeline: {
    label: "Línea de vida",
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
  },
  closeGallery: "Cerrar",
};
