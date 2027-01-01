import type { HomeContent } from "./types.js";

export const es: HomeContent = {
  meta: {
    title: "Ciencia y Fe",
    description:
      "Científicos que estudiaron la creación para conocer a su Creador. " +
      "Cada afirmación, con su fuente.",
  },
  nav: { home: "Inicio" },
  quiz: {
    heading: "Vidas que cambiaron la historia...",
    prompt: "Un acertijo, tres opciones, ¿listo para el desafío?",
    start: "Empezar",
    next: "Siguiente carta",
    skip: "Saltar el juego",
  },
  score: {
    points: "puntos",
    outOf: "de",
    correct: "aciertos",
    verdicts: {
      excellent: "Notable. Se nota que conoces la historia.",
      good: "¡Bien jugado! ¿Alguno te sorprendió?",
      fair: "Nada mal. Queda mucho por descubrir.",
      low: "Muchos nombres nuevos por conocer. Eso es lo divertido.",
    },
    retry: "Intentar de nuevo",
  },
  reveal: {
    afterPlaying: {
      question: "¿Qué tenían todos estos personajes en común?",
      title: "Todos ellos creían en Dios",
      lede:
        "Y no fueron los únicos: la ciencia y la fe caminaron juntas más " +
        "de lo que solemos oír.",
    },
    afterSkipping: {
      question: "Cuatro científicos que cambiaron la historia...",
      title: "...y todos creían en Dios",
      lede:
        "La ciencia y la fe caminaron juntas más de lo que solemos oír. " +
        "Conoce sus historias.",
    },
    cta: "Conoce a todos los científicos",
  },
};
