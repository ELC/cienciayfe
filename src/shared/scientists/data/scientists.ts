import { unverifiedReference as unverified } from "../../reference.js";
import { Field } from "../disciplinaryField.js";
import type { Scientist } from "../types.js";
import { ScientistCollection } from "../scientistCollection.js";
import {
  boyle,
  copernicus,
  faraday,
  galileo,
  kepler,
  lemaitre,
  maxwell,
  mendel,
  newton,
  pascal,
} from "./images/index.js";

function commons(file: string): string {
  return `Wikimedia Commons, File:${file}`;
}

const unsorted: Scientist[] = [
  {
    slug: "nicolas-copernico",
    name: "Nicolás Copérnico",
    born: 1473,
    died: 1543,
    field: Field.Astronomy,
    hook: "Canónigo de la Iglesia que dedicó su modelo heliocéntrico al papa Pablo III.",
    portrait: {
      src: copernicus,
      alt: "Retrato de Nicolás Copérnico",
      attribution: commons("Nikolaus_Kopernikus_MOT.jpg"),
    },
    references: {
      scientific: [unverified("Copernicus, De revolutionibus orbium coelestium (1543)")],
      faith: [unverified("Copernicus, De revolutionibus, dedication to Pope Paul III (1543)")],
    },
    controversies: [],
    verified: false,
    featured: false,
  },
  {
    slug: "johannes-kepler",
    name: "Johannes Kepler",
    born: 1571,
    died: 1630,
    field: Field.Astronomy,
    hook: "Buscó en las órbitas planetarias la armonía geométrica del Creador.",
    portrait: {
      src: kepler,
      alt: "Retrato de Johannes Kepler",
      attribution: commons("JKepler.jpg"),
    },
    references: {
      scientific: [unverified("Kepler, Astronomia nova (1609)")],
      faith: [unverified("Kepler, Harmonices Mundi (1619)")],
    },
    controversies: [],
    verified: false,
    featured: false,
  },
  {
    slug: "galileo-galilei",
    name: "Galileo Galilei",
    born: 1564,
    died: 1642,
    field: Field.Astronomy,
    hook: "Sostuvo que Dios escribió dos libros: la Escritura y la naturaleza.",
    portrait: {
      src: galileo,
      alt: "Retrato de Galileo Galilei",
      attribution: commons("Galileo_Galilei_(1564-1642)_RMG_BHC2700.tiff"),
    },
    references: {
      scientific: [unverified("Galileo, Sidereus nuncius (1610)")],
      faith: [unverified("Galileo, Letter to the Grand Duchess Christina (1615)")],
    },
    controversies: [
      {
        title: "El proceso de 1633",
        summary:
          "Condenado por la Inquisición; los historiadores discuten cuánto fue ciencia contra fe " +
          "y cuánto política y personalidades.",
        references: [unverified("Finocchiaro, Retrying Galileo, 1633–1992 (2005)")],
      },
    ],
    verified: false,
    featured: true,
  },
  {
    slug: "blaise-pascal",
    name: "Blaise Pascal",
    born: 1623,
    died: 1662,
    field: Field.Mathematics,
    hook: "Pionero de la probabilidad y autor de los Pensamientos, una defensa del cristianismo.",
    portrait: {
      src: pascal,
      alt: "Retrato de Blaise Pascal",
      attribution: commons("Blaise_Pascal_Versailles,_circa_1690.JPG"),
    },
    references: {
      scientific: [unverified("Pascal, Traité du triangle arithmétique (1665)")],
      faith: [unverified("Pascal, Pensées (1670)")],
    },
    controversies: [],
    verified: false,
    featured: false,
  },
  {
    slug: "robert-boyle",
    name: "Robert Boyle",
    born: 1627,
    died: 1691,
    field: Field.Chemistry,
    hook: "Padre de la química moderna, veía la investigación como un acto de culto.",
    portrait: {
      src: boyle,
      alt: "Retrato de Robert Boyle",
      attribution: commons("Robert_Boyle_by_Johann_Kerseboom.jpg"),
    },
    references: {
      scientific: [unverified("Boyle, The Sceptical Chymist (1661)")],
      faith: [unverified("Boyle, The Christian Virtuoso (1690)")],
    },
    controversies: [],
    verified: false,
    featured: false,
  },
  {
    slug: "isaac-newton",
    name: "Isaac Newton",
    born: 1643,
    died: 1727,
    field: Field.Physics,
    hook: "Concluyó sus Principia atribuyendo el orden del cosmos a un Ser inteligente.",
    portrait: {
      src: newton,
      alt: "Retrato de Isaac Newton",
      attribution: commons(
        "Portrait_of_Sir_Isaac_Newton,_1689_(brightened).jpg",
      ),
    },
    references: {
      scientific: [unverified("Newton, Philosophiæ Naturalis Principia Mathematica (1687)")],
      faith: [unverified("Newton, General Scholium, Principia 2nd ed. (1713)")],
    },
    controversies: [
      {
        title: "Sus creencias antitrinitarias",
        summary:
          "Sus manuscritos teológicos muestran una fe profunda pero heterodoxa.",
        references: [unverified("Snobelen, Isaac Newton, heretic (1999)")],
      },
    ],
    verified: false,
    featured: true,
  },
  {
    slug: "michael-faraday",
    name: "Michael Faraday",
    born: 1791,
    died: 1867,
    field: Field.Physics,
    hook: "Anciano de su iglesia, estudiaba el electromagnetismo como lectura de la creación.",
    portrait: {
      src: faraday,
      alt: "Fotografía de Michael Faraday",
      attribution: commons("Michael_Faraday_sitting_crop.jpg"),
    },
    references: {
      scientific: [unverified("Faraday, Experimental Researches in Electricity (1839–1855)")],
      faith: [unverified("Cantor, Michael Faraday: Sandemanian and Scientist (1991)")],
    },
    controversies: [],
    verified: false,
    featured: false,
  },
  {
    slug: "gregor-mendel",
    name: "Gregor Mendel",
    born: 1822,
    died: 1884,
    field: Field.Biology,
    hook: "Fraile agustino que descubrió las leyes de la herencia en el huerto de su abadía.",
    portrait: {
      src: mendel,
      alt: "Fotografía de Gregor Mendel",
      attribution: commons("Gregor_Mendel_2.jpg"),
    },
    references: {
      scientific: [unverified("Mendel, Versuche über Pflanzen-Hybriden (1866)")],
      faith: [unverified("Henig, The Monk in the Garden (2000)")],
    },
    controversies: [],
    verified: false,
    featured: true,
  },
  {
    slug: "james-clerk-maxwell",
    name: "James Clerk Maxwell",
    born: 1831,
    died: 1879,
    field: Field.Physics,
    hook: "Unificó electricidad, magnetismo y luz, y oraba por entender la obra de Dios.",
    portrait: {
      src: maxwell,
      alt: "Fotografía de James Clerk Maxwell",
      attribution: commons("James-Clerk-Maxwell-1831-1879.jpg"),
    },
    references: {
      scientific: [unverified("Maxwell, A Dynamical Theory of the Electromagnetic Field (1865)")],
      faith: [unverified("Campbell & Garnett, The Life of James Clerk Maxwell (1882)")],
    },
    controversies: [],
    verified: false,
    featured: false,
  },
  {
    slug: "georges-lemaitre",
    name: "Georges Lemaître",
    born: 1894,
    died: 1966,
    field: Field.Cosmology,
    hook: "Sacerdote católico que propuso el origen del universo en un «átomo primigenio».",
    portrait: {
      src: lemaitre,
      alt: "Fotografía de Georges Lemaître",
      attribution: commons("GLemaitre30.jpg"),
    },
    references: {
      scientific: [unverified("Lemaître, Un univers homogène de masse constante et de rayon croissant (1927)")],
      faith: [unverified("Farrell, The Day Without Yesterday (2005)")],
    },
    controversies: [],
    verified: false,
    featured: true,
  },
];

export const scientists = new ScientistCollection(unsorted);
