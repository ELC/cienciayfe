export const Field = {
  Astronomy: "astronomy",
  Physics: "physics",
  Chemistry: "chemistry",
  Mathematics: "mathematics",
  Biology: "biology",
  Cosmology: "cosmology",
} as const;

export type Field = (typeof Field)[keyof typeof Field];

export const fieldLabels: Record<Field, string> = {
  [Field.Astronomy]: "Astronomía",
  [Field.Physics]: "Física",
  [Field.Chemistry]: "Química",
  [Field.Mathematics]: "Matemáticas",
  [Field.Biology]: "Biología",
  [Field.Cosmology]: "Cosmología",
};
