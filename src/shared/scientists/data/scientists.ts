import { ScientistCollection } from "../scientistCollection.js";
import type { Scientist } from "../types.js";
import { blaisePascal } from "./blaise-pascal.js";
import { galileoGalilei } from "./galileo-galilei.js";
import { georgesLemaitre } from "./georges-lemaitre.js";
import { gregorMendel } from "./gregor-mendel.js";
import { isaacNewton } from "./isaac-newton.js";
import { jamesClerkMaxwell } from "./james-clerk-maxwell.js";
import { johannesKepler } from "./johannes-kepler.js";
import { michaelFaraday } from "./michael-faraday.js";
import { nicolasCopernico } from "./nicolas-copernico.js";
import { robertBoyle } from "./robert-boyle.js";

const all: Scientist[] = [
  nicolasCopernico,
  johannesKepler,
  galileoGalilei,
  blaisePascal,
  robertBoyle,
  isaacNewton,
  michaelFaraday,
  gregorMendel,
  jamesClerkMaxwell,
  georgesLemaitre,
];

export const scientists = new ScientistCollection(all);
