export const Field = {
  Astronomy: "astronomy",
  Physics: "physics",
  Chemistry: "chemistry",
  Mathematics: "mathematics",
  Biology: "biology",
  Cosmology: "cosmology",
} as const;

export type Field = (typeof Field)[keyof typeof Field];
