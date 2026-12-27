export const UPLOAD = "https://upload.wikimedia.org/wikipedia/commons/";
export const FILE = "https://commons.wikimedia.org/wiki/File:";
export const PD = "Dominio público, vía Wikimedia Commons";

export const RVR1960 = "Reina-Valera 1960";
export const NVI = "Nueva Versión Internacional";
export const NTV = "Nueva Traducción Viviente";

export function commons(file: string): string {
  return `Wikimedia Commons, File:${file}`;
}
