import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const folder = path.resolve(
  import.meta.dirname,
  "../../node_modules/.cache/quotes",
);

/** A JSON map on disk, so reruns skip work Google already let through. */
export async function openCache(name) {
  const file = path.join(folder, `${name}.json`);
  let entries = {};
  try {
    entries = JSON.parse(await readFile(file, "utf8"));
  } catch {
    entries = {};
  }
  return {
    get: (key) => entries[key],
    async set(key, value) {
      entries[key] = value;
      await mkdir(folder, { recursive: true });
      await writeFile(file, JSON.stringify(entries));
    },
    async delete(key) {
      delete entries[key];
      await writeFile(file, JSON.stringify(entries));
    },
  };
}
