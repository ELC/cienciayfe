import type { HomeContent } from "./types.js";

export const en: HomeContent = {
  meta: {
    title: "Ciencia y Fe",
    description:
      "Scientists who studied creation to know its Creator. " +
      "Every claim, with its source.",
  },
  nav: { home: "Home" },
  quiz: {
    heading: "Lives that changed history...",
    prompt: "One riddle, three choices. Ready for the challenge?",
    start: "Start",
    next: "Next card",
    skip: "Skip the game",
  },
  score: {
    points: "points",
    outOf: "of",
    correct: "right",
    verdicts: {
      excellent: "Remarkable. You clearly know your history.",
      good: "Well played! Did any of them surprise you?",
      fair: "Not bad. There's a lot left to discover.",
      low: "Plenty of new names to meet. That's the fun part.",
    },
    retry: "Try again",
  },
  reveal: {
    afterPlaying: {
      question: "What did all of these people have in common?",
      title: "Every one of them believed in God",
      lede:
        "And they weren't alone: science and faith walked together far " +
        "more than we're told.",
    },
    afterSkipping: {
      question: "Four scientists who changed history...",
      title: "...and they all believed in God",
      lede:
        "Science and faith walked together more often than we tend to " +
        "hear. Discover their stories.",
    },
    cta: "Meet all the scientists",
  },
};
