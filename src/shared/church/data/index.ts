import { localizeChurchEvents } from "../localize.js";
import { en } from "./en.js";
import { es } from "./es.js";
import { facts } from "./facts.js";

const texts = { es, en };

export const churchEvents = localizeChurchEvents(facts, texts);
