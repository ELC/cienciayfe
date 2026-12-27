import { Field } from "../../field/index.js";
import { LifeEventKind as K } from "../../life/index.js";
import type { ScientistFacts } from "../../localized/index.js";
import { commons, FILE, UPLOAD } from "../constants.js";
import { pascal } from "../images/index.js";

const macTutor = {
  title:
    "J. J. O'Connor and E. F. Robertson, Blaise Pascal (MacTutor, University of St Andrews, 1996)",
  url: "https://mathshistory.st-andrews.ac.uk/Biographies/Pascal/",
};
const sep = {
  title:
    "Desmond Clarke and William Wood, Blaise Pascal (Stanford Encyclopedia of Philosophy, 2015)",
  url: "https://plato.stanford.edu/entries/pascal/",
};
const perier = {
  title:
    "Gilberte Périer, Vie de Blaise Pascal (Œuvres complètes, Hachette, 1871; Wikisource)",
  url:
    "https://fr.wikisource.org/wiki/%C5%92uvres_compl%C3%A8tes_de_Blaise_Pascal_(Hachette,_1871)/" +
    "Vie_de_Blaise_Pascal",
};
const pensees = {
  title:
    "Blaise Pascal, Pensées, trans. W. F. Trotter (Dutton, 1958; Project Gutenberg)",
  url: "https://www.gutenberg.org/cache/epub/18269/pg18269-images.html",
};

export const facts: ScientistFacts = {
  slug: "blaise-pascal",
  personal: {
    born: 1623,
    died: 1662,
    field: Field.Mathematics,
    portrait: {
      src: pascal,
      attribution: commons("Blaise_Pascal_Versailles,_circa_1690.JPG"),
    },
  },
  editorial: { verified: true, featured: false },
  life: [
    {
      id: "born",
      year: 1623,
      kind: K.Born,
      reference: { ...perier, quote: "ma mère, Antoinette Begon" },
    },
    {
      id: "mother-dies",
      year: 1626,
      kind: K.Family,
      reference: {
        ...sep,
        quote: "Following his mother's death when he was three years old",
      },
    },
    {
      id: "secret-euclid",
      year: 1631,
      kind: K.Studied,
      reference: {
        ...perier,
        quote: "il prenoit du charbon et faisoit des figures",
      },
    },
    {
      id: "mersenne",
      year: 1640,
      kind: K.Published,
      reference: {
        ...macTutor,
        quote: "At the age of 14 Blaise Pascal started to accompany his father",
      },
    },
    {
      id: "rouen",
      year: 1640,
      kind: K.Family,
      reference: { ...sep, quote: "he never passed a day without pain" },
    },
    {
      id: "calculator",
      year: 1642,
      kind: K.Discovery,
      reference: { ...macTutor, quote: "his work collecting taxes" },
    },
    {
      id: "conversion",
      year: 1646,
      kind: K.Faith,
      reference: {
        ...macTutor,
        quote: "looked after by two young brothers from a religious movement",
      },
    },
    {
      id: "vacuum",
      year: 1647,
      kind: K.Controversy,
      reference: { ...macTutor, quote: "has too much vacuum in his head" },
    },
    {
      id: "puy-de-dome",
      year: 1648,
      kind: K.Discovery,
      reference: {
        ...sep,
        quote:
          "one of the most famous experiments of the scientific revolution",
      },
    },
    {
      id: "father-dies",
      year: 1651,
      kind: K.Family,
      reference: {
        ...macTutor,
        quote: "giving a deeply Christian meaning to death",
      },
    },
    {
      id: "jacqueline",
      year: 1652,
      kind: K.Family,
      reference: {
        ...sep,
        quote:
          "despite her brother's opposition, Jacqueline Pascal joined Port-Royal",
      },
    },
    {
      id: "fermat",
      year: 1654,
      kind: K.Discovery,
      reference: {
        ...macTutor,
        quote: "he laid the foundation for the theory of probability",
      },
    },
    {
      id: "night-of-fire",
      year: 1654,
      kind: K.Faith,
      reference: {
        ...sep,
        quote:
          "which he sewed into his coat and carried with him until his death",
      },
    },
    {
      id: "provincial-letters",
      year: 1656,
      kind: K.Published,
      reference: { ...sep, quote: "The Letters rely on satire and ridicule" },
    },
    {
      id: "died",
      year: 1662,
      kind: K.Died,
      reference: {
        ...perier,
        quote: "aimer les pauvres avec tant de tendresse",
      },
    },
    {
      id: "pensees",
      year: 1670,
      kind: K.Published,
      reference: {
        ...macTutor,
        quote:
          "was to lead Newton to his discovery of the general binomial theorem",
      },
    },
  ],
  gallery: {
    "1640-family": [
      {
        src: `${UPLOAD}8/8d/Theatrum_Vrbium_00118_Rouen.jpg`,
        source: `${FILE}Theatrum_Vrbium_00118_Rouen.jpg`,
      },
    ],
    "1642-discovery": [
      {
        src:
          `${UPLOAD}thumb/8/80/Arts_et_Metiers_Pascaline_dsc03869.jpg/` +
          "1280px-Arts_et_Metiers_Pascaline_dsc03869.jpg",
        source: `${FILE}Arts_et_Metiers_Pascaline_dsc03869.jpg`,
      },
      {
        src:
          `${UPLOAD}thumb/7/78/Pascaline-CnAM_823-1-IMG_1506-black.jpg/` +
          "1280px-Pascaline-CnAM_823-1-IMG_1506-black.jpg",
        source: `${FILE}Pascaline-CnAM_823-1-IMG_1506-black.jpg`,
      },
    ],
    "1648-discovery": [
      {
        src:
          `${UPLOAD}thumb/f/f7/Blaise_pascal%2C_storia_del_grande_esperimento_dell%27equilibrio_dei_liquidi%2C_` +
          "per_charles_savreux%2C_parigi_1648.jpg/1280px-Blaise_pascal%2C_storia_del_grande_esperimento_" +
          "dell%27equilibrio_dei_liquidi%2C_per_charles_savreux%2C_parigi_1648.jpg",
        source:
          `${FILE}Blaise_pascal,_storia_del_grande_esperimento_dell%27equilibrio_dei_liquidi,_` +
          "per_charles_savreux,_parigi_1648.jpg",
      },
    ],
  },
  denomination: {
    title:
      "Desmond Clarke and William Wood, «Blaise Pascal», Stanford Encyclopedia of Philosophy",
    url: "https://plato.stanford.edu/entries/pascal/",
    quote: "a book in defence of the Catholic faith",
  },
  detail: {
    contributions: [
      {
        reference: {
          ...macTutor,
          quote: "It contained a number of projective geometry theorems",
        },
      },
      {
        reference: {
          ...macTutor,
          quote: "He worked on it for three years between 1642 and 1645",
        },
      },
      {
        reference: {
          ...macTutor,
          quote:
            "in correspondence with Fermat he laid the foundations for the theory of probability",
        },
      },
      {
        reference: {
          ...macTutor,
          quote: "the pressure of the atmosphere decreases with height",
        },
      },
    ],
    faith: [
      {
        reference: {
          ...sep,
          quote: "which was under the spiritual supervision of Jansenists",
        },
      },
      {
        reference: {
          ...perier,
          quote: "Certitude. Certitude. Sentiment. Joie. Paix",
        },
      },
      {
        reference: {
          ...pensees,
          quote: "The heart has its reasons, which reason does not know",
        },
      },
      {
        reference: {
          ...perier,
          quote: "Ce qui fut comme ses dernières paroles",
        },
      },
    ],
    controversies: [
      {
        references: [
          {
            ...sep,
            quote: "This provoked Pascal to write a series of open letters",
          },
          {
            ...macTutor,
            quote:
              "These were written in defence of his friend Antoine Arnauld",
          },
        ],
      },
      {
        references: [
          {
            ...sep,
            quote:
              "does it presuppose a philosophical argument in favour of God's existence",
          },
          {
            ...pensees,
            quote: "Let us weigh the gain and the loss in wagering that God is",
          },
        ],
      },
    ],
  },
};
