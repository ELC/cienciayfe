import { localize } from "../../i18n/index.js";
import { ScientistCollection } from "../scientistCollection.js";
import { blaisePascal } from "./blaise-pascal/index.js";
import { galileoGalilei } from "./galileo-galilei/index.js";
import { georgesLemaitre } from "./georges-lemaitre/index.js";
import { gregorMendel } from "./gregor-mendel/index.js";
import { isaacNewton } from "./isaac-newton/index.js";
import { jamesClerkMaxwell } from "./james-clerk-maxwell/index.js";
import { johannesKepler } from "./johannes-kepler/index.js";
import { michaelFaraday } from "./michael-faraday/index.js";
import { nicolausCopernicus } from "./nicolaus-copernicus/index.js";
import { robertBoyle } from "./robert-boyle/index.js";

const all = [
  nicolausCopernicus,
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

/** Every scientist, once per language. */
export const scientists = localize(
  (language) =>
    new ScientistCollection(all.map((scientist) => scientist[language])),
);
