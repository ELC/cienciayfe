import { Field } from "../../field/index.js";
import { LifeEventKind as K } from "../../life/index.js";
import type { ScientistFacts } from "../../localized/index.js";
import { commons, FILE, UPLOAD } from "../constants.js";
import { kepler } from "../images/index.js";

const newtonMacTutor = {
  title:
    "J. J. O'Connor and E. F. Robertson, Isaac Newton (MacTutor, University of St Andrews)",
  url: "https://mathshistory.st-andrews.ac.uk/Biographies/Newton/",
};
const macTutor = {
  title:
    "J. V. Field, Johannes Kepler (MacTutor, University of St Andrews, 1999)",
  url: "https://mathshistory.st-andrews.ac.uk/Biographies/Kepler/",
};
const sep = {
  title:
    "Daniel A. Di Liscia, Johannes Kepler (Stanford Encyclopedia of Philosophy, 2025)",
  url: "https://plato.stanford.edu/entries/kepler/",
};
const galileoProject = {
  title:
    "Albert Van Helden, Johannes Kepler (The Galileo Project, Rice University, 1995)",
  url: "http://galileo.rice.edu/sci/kepler.html",
};
const frisch = {
  title:
    "Christian Frisch (ed.), Joannis Kepleri astronomi opera omnia, vol. 8 (Heyder & Zimmer, 1871)",
  url: "https://archive.org/stream/p2operaomniaedid08kepluoft/p2operaomniaedid08kepluoft_djvu.txt",
};
const dsb = {
  title:
    "Owen Gingerich, Kepler, Johannes (Complete Dictionary of Scientific Biography, Encyclopedia.com)",
  url: "https://www.encyclopedia.com/people/science-and-technology/astronomy-biographies/johannes-kepler",
};
const quotes = {
  title:
    "Quotations by Johannes Kepler, trans. J. V. Field (MacTutor, University of St Andrews)",
  url: "https://mathshistory.st-andrews.ac.uk/Biographies/Kepler/quotations/",
};

export const facts: ScientistFacts = {
  slug: "johannes-kepler",
  personal: {
    born: 1571,
    died: 1630,
    field: Field.Astronomy,
    portrait: { src: kepler, attribution: commons("JKepler.jpg") },
  },
  editorial: { verified: true, featured: false },
  life: [
    {
      id: "born",
      year: 1571,
      kind: K.Born,
      reference: {
        ...frisch,
        quote: "Avus  Sebaldus,  consul  oppidi  imperialis  Wilae",
      },
    },
    {
      id: "smallpox",
      year: 1575,
      kind: K.Family,
      reference: {
        ...frisch,
        quote: "Variolis  pene  enecatus  fui;  dein  duriter  habitus",
      },
    },
    {
      id: "comet",
      year: 1577,
      kind: K.Family,
      reference: { ...frisch, quote: "etiam  sum  in  locum  altum  a  matre" },
    },
    {
      id: "tubingen",
      year: 1589,
      kind: K.Studied,
      reference: {
        ...macTutor,
        quote:
          "select pupils to whom he chose to teach more advanced astronomy",
      },
    },
    {
      id: "graz-teacher",
      year: 1594,
      kind: K.Work,
      reference: {
        ...sep,
        quote: "Before concluding his theology studies at Tübingen",
      },
    },
    {
      id: "five-solids",
      year: 1595,
      kind: K.Discovery,
      reference: {
        ...quotes,
        quote: "Now, behold, God is praised by my work even in astronomy",
      },
    },
    {
      id: "mysterium",
      year: 1596,
      kind: K.Published,
      reference: {
        ...macTutor,
        quote: "the book was seen through the press in Tübingen by",
      },
    },
    {
      id: "marriage",
      year: 1597,
      kind: K.Family,
      reference: {
        ...galileoProject,
        quote: "two had been born in Graz but died within months",
      },
    },
    {
      id: "banished",
      year: 1600,
      kind: K.Controversy,
      reference: {
        ...dsb,
        quote:
          "among the sixty-one men banished from Graz for refusing to change their faith",
      },
    },
    {
      id: "imperial-mathematician",
      year: 1601,
      kind: K.Work,
      reference: { ...sep, quote: "succeeded him as Imperial Mathematician" },
    },
    {
      id: "astronomia-nova",
      year: 1609,
      kind: K.Published,
      reference: {
        ...macTutor,
        quote:
          "the orbit of Mars was an ellipse with the Sun in one of its foci",
      },
    },
    {
      id: "galileo",
      year: 1610,
      kind: K.Published,
      reference: {
        ...quotes,
        quote: "Geometry is one and eternal shining in the mind of God",
      },
    },
    {
      id: "darkest-year",
      year: 1611,
      kind: K.Family,
      reference: { ...sep, quote: "Barbara Müller, died" },
    },
    {
      id: "remarriage",
      year: 1613,
      kind: K.Family,
      reference: { ...sep, quote: "with whom he had six children" },
    },
    {
      id: "witch-trial",
      year: 1615,
      kind: K.Controversy,
      reference: {
        ...macTutor,
        quote: "his mother was charged with witchcraft",
      },
    },
    {
      id: "harmonices",
      year: 1619,
      kind: K.Published,
      reference: { ...quotes, quote: "build a tabernacle to my God" },
    },
    {
      id: "rudolphine-tables",
      year: 1627,
      kind: K.Published,
      reference: {
        ...sep,
        quote: "In pursuit of an accurate printer for the Tabulae Rudolphinae",
      },
    },
    {
      id: "died",
      year: 1630,
      kind: K.Died,
      reference: {
        ...newtonMacTutor,
        quote:
          "third law of planetary motion, Newton deduced the inverse-square law",
      },
    },
  ],
  gallery: {
    "1601-work": [
      {
        src: `${UPLOAD}thumb/e/eb/Praha_Hrad_1607.jpg/1280px-Praha_Hrad_1607.jpg`,
        source: `${FILE}Praha_Hrad_1607.jpg`,
      },
    ],
    "1613-family": [
      {
        src: `${UPLOAD}thumb/e/e5/LINSVM_AVSTRIAE_Anno_1594.JPG/1280px-LINSVM_AVSTRIAE_Anno_1594.JPG`,
        source: `${FILE}LINSVM_AVSTRIAE_Anno_1594.JPG`,
      },
    ],
    "1630-died": [
      {
        src: `${UPLOAD}6/61/Braun_Regensburg_UBHD.jpg`,
        source: `${FILE}Braun_Regensburg_UBHD.jpg`,
      },
    ],
    "1596-published": [
      {
        src: `${UPLOAD}1/19/Kepler-solar-system-1.png`,
        source: `${FILE}Kepler-solar-system-1.png`,
      },
    ],
    "1609-published": [
      {
        src: `${UPLOAD}6/62/Astronomia_Nova.jpg`,
        source: `${FILE}Astronomia_Nova.jpg`,
      },
    ],
    "1627-published": [
      {
        src: `${UPLOAD}c/c8/Tabulae_Rudolphinae_-_Frontispiece.png`,
        source: `${FILE}Tabulae_Rudolphinae_-_Frontispiece.png`,
      },
    ],
  },
  denomination: {
    title: "J. V. Field, «Johannes Kepler», MacTutor History of Mathematics",
    url: "https://mathshistory.st-andrews.ac.uk/Biographies/Kepler/",
    quote: "not entirely in accord with the orthodox Lutheranism",
  },
  detail: {
    contributions: [
      {
        reference: {
          ...macTutor,
          quote:
            "Kepler saw his cosmological theory as providing evidence for the Copernican theory",
        },
      },
      {
        reference: {
          ...galileoProject,
          quote: "which contained his first two laws",
        },
      },
      {
        reference: {
          ...macTutor,
          quote: "The Harmony of the World also contains what is now known as",
        },
      },
      {
        reference: {
          ...macTutor,
          quote:
            "the first correct explanation of the working of the human eye",
        },
      },
      {
        reference: {
          ...macTutor,
          quote: "they proved to be accurate over decades",
        },
      },
    ],
    faith: [
      {
        reference: {
          ...quotes,
          quote: "I wanted to be a theologian; for a long time I was unhappy",
        },
      },
      {
        reference: {
          ...galileoProject,
          quote: "forced to convert to Catholicism or leave the province",
        },
      },
      { reference: { ...macTutor, quote: "This caused him much pain" } },
      {
        reference: {
          ...quotes,
          quote: "That share in it accorded to men is one of the reasons",
        },
      },
    ],
    controversies: [
      {
        references: [
          { ...macTutor, quote: "his mother was charged with witchcraft" },
          {
            ...galileoProject,
            quote: "his own mother was accused of being a witch",
          },
        ],
      },
      {
        references: [
          { ...sep, quote: "portraying him as the assassin of Tycho Brahe" },
        ],
      },
    ],
  },
};
