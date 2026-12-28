/** English Bible translations quoted in the epilogues, by abbreviation. */
export const EnglishBible = {
  KJV: "King James Version",
  NIV: "New International Version",
  NLT: "New Living Translation",
} as const;

export type EnglishBible = (typeof EnglishBible)[keyof typeof EnglishBible];
