export type NonEmptyArray<T> = [T, ...T[]];

export interface Reference {
  title: string;
  url: string;
}

export function scholarReference(title: string): Reference {
  return {
    title,
    url: `https://scholar.google.com/scholar?q=${encodeURIComponent(title)}`,
  };
}
