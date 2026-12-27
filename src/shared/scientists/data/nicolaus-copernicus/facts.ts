import { Field } from "../../field/index.js";
import { LifeEventKind as K } from "../../life/index.js";
import type { ScientistFacts } from "../../localized/index.js";
import { commons, FILE, UPLOAD } from "../constants.js";
import { copernicus } from "../images/index.js";

const galileoChronology = {
  title:
    "Albert Van Helden, Chronology of Galileo's Life (The Galileo Project, Rice University, 1995)",
  url: "http://galileo.rice.edu/chron/galileo.html",
};
const macTutor = {
  title:
    "J. J. O'Connor and E. F. Robertson, Nicolaus Copernicus (MacTutor, University of St Andrews, 2002)",
  url: "https://mathshistory.st-andrews.ac.uk/Biographies/Copernicus/",
};
const sep = {
  title:
    "Sheila Rabin, Nicolaus Copernicus (Stanford Encyclopedia of Philosophy, 2023)",
  url: "https://plato.stanford.edu/entries/copernicus/",
};

export const facts: ScientistFacts = {
  slug: "nicolaus-copernicus",
  personal: {
    born: 1473,
    died: 1543,
    field: Field.Astronomy,
    portrait: {
      src: copernicus,
      attribution: commons("Nikolaus_Kopernikus_MOT.jpg"),
    },
  },
  editorial: { verified: true, featured: false },
  life: [
    {
      id: "born",
      year: 1473,
      kind: K.Born,
      reference: {
        ...sep,
        quote: "the youngest of four children of Nicolaus Copernicus",
      },
    },
    {
      id: "father-dies",
      year: 1483,
      kind: K.Family,
      reference: {
        ...macTutor,
        quote: "When young Nicolaus was ten years old his father died",
      },
    },
    {
      id: "cathedral-school",
      year: 1488,
      kind: K.Studied,
      reference: {
        ...macTutor,
        quote: "where he received a good standard humanist education",
      },
    },
    {
      id: "krakow",
      year: 1491,
      kind: K.Studied,
      reference: {
        ...macTutor,
        quote: "Copernicus purchased a copy of the Latin translation of Euclid",
      },
    },
    {
      id: "bologna",
      year: 1496,
      kind: K.Studied,
      reference: {
        ...sep,
        quote: "a mind that dared to challenge the authority of",
      },
    },
    {
      id: "aldebaran",
      year: 1497,
      kind: K.Discovery,
      reference: {
        ...macTutor,
        quote: "he observed the Moon eclipse the star Aldebaran",
      },
    },
    {
      id: "rome",
      year: 1500,
      kind: K.Work,
      reference: {
        ...sep,
        quote: "Copernicus also gave a lecture on mathematics in Rome",
      },
    },
    {
      id: "doctorate",
      year: 1503,
      kind: K.Studied,
      reference: {
        ...macTutor,
        quote: "he decided formally to obtain his doctorate in Canon Law",
      },
    },
    {
      id: "commentariolus",
      year: 1514,
      kind: K.Published,
      reference: {
        ...macTutor,
        quote: "theory of a universe with the sun at its centre",
      },
    },
    {
      id: "calendar",
      year: 1514,
      kind: K.Work,
      reference: {
        ...macTutor,
        quote: "the Pope appealed to experts for advice in 1514",
      },
    },
    {
      id: "olsztyn",
      year: 1520,
      kind: K.Work,
      reference: {
        ...sep,
        quote: "He was responsible for the administration of various holdings",
      },
    },
    {
      id: "never-priest",
      year: 1531,
      kind: K.Controversy,
      reference: {
        ...macTutor,
        quote: "Although Copernicus was a canon, he had never become a priest",
      },
    },
    {
      id: "rheticus",
      year: 1539,
      kind: K.Work,
      reference: {
        ...macTutor,
        quote:
          "Rheticus arrived at Frauenburg where he spent about two years with Copernicus",
      },
    },
    {
      id: "first-account",
      year: 1540,
      kind: K.Published,
      reference: {
        ...sep,
        quote: "Most importantly, he convinced Copernicus to publish",
      },
    },
    {
      id: "de-revolutionibus",
      year: 1543,
      kind: K.Published,
      reference: { ...sep, quote: "He added a dedication to Pope Paul III" },
    },
    {
      id: "died",
      year: 1543,
      kind: K.Died,
      reference: { ...macTutor, quote: "for the first time on his deathbed" },
    },
  ],
  gallery: {
    "1473-born": [
      {
        src: `${UPLOAD}c/c9/Torun_Merian_1641.jpg`,
        source: `${FILE}Torun_Merian_1641.jpg`,
      },
    ],
    "1491-studied": [
      {
        src: `${UPLOAD}thumb/2/2f/Nuremberg_chronicles_-_CRACOVIA.png/1280px-Nuremberg_chronicles_-_CRACOVIA.png`,
        source: `${FILE}Nuremberg_chronicles_-_CRACOVIA.png`,
      },
    ],
    "1543-published": [
      {
        src: `${UPLOAD}5/5d/Copernican_heliocentrism_diagram.jpg`,
        source: `${FILE}Copernican_heliocentrism_diagram.jpg`,
      },
      {
        src: `${UPLOAD}e/e8/De_Revolutionibus_manuscript_p9b.jpg`,
        source: `${FILE}De_Revolutionibus_manuscript_p9b.jpg`,
      },
    ],
  },
  denomination: {
    title:
      "J. J. O'Connor and E. F. Robertson, «Nicolaus Copernicus», MacTutor History of Mathematics",
    url: "https://mathshistory.st-andrews.ac.uk/Biographies/Copernicus/",
    quote: "officially installed as a canon of the Ermland Chapter",
  },
  detail: {
    contributions: [
      {
        reference: {
          ...macTutor,
          quote: "It contains seven axioms which Copernicus gives",
        },
      },
      {
        reference: {
          ...sep,
          quote: "he admired the elimination of the equant",
        },
      },
      {
        reference: {
          ...macTutor,
          quote: "Fifth Lateran Council decided to improve the calendar",
        },
      },
      {
        reference: {
          ...sep,
          quote: "the first completely Copernican work by an adherent",
        },
      },
    ],
    faith: [
      {
        reference: {
          ...macTutor,
          quote: "his bishop threatened to take away his income",
        },
      },
      {
        reference: {
          ...sep,
          quote:
            "He gave credit to Schönberg and Giese for encouraging him to publish",
        },
      },
      {
        reference: {
          ...macTutor,
          quote: "badly distorting some passages of Scripture to their purpose",
        },
      },
    ],
    controversies: [
      {
        references: [
          {
            ...sep,
            quote: "Osiander appended an anonymous preface to the work",
          },
          {
            ...macTutor,
            quote:
              "the true author of the letter was not revealed publicly until Kepler did so",
          },
        ],
      },
      {
        references: [
          {
            ...sep,
            quote:
              "in 1600 there was no official Catholic position on the Copernican system",
          },
          {
            ...galileoChronology,
            quote:
              "The Congregation of the Index suspends Copernicus's On the Revolutions until corrected",
          },
        ],
      },
    ],
  },
};
