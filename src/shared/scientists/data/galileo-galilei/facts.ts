import { Field } from "../../field/index.js";
import { LifeEventKind as K } from "../../life/index.js";
import type { ScientistFacts } from "../../localized/index.js";
import { commons, FILE, UPLOAD } from "../constants.js";
import { galileo } from "../images/index.js";

const chronology = {
  title:
    "Albert Van Helden, Chronology of Galileo's Life (The Galileo Project, Rice University, 1995)",
  url: "http://galileo.rice.edu/chron/galileo.html",
};
const macTutor = {
  title:
    "J. J. O'Connor and E. F. Robertson, Galileo Galilei (MacTutor, University of St Andrews)",
  url: "https://mathshistory.st-andrews.ac.uk/Biographies/Galileo/",
};
const sep = {
  title:
    "David Marshall Miller, Galileo Galilei (Stanford Encyclopedia of Philosophy, 2025)",
  url: "https://plato.stanford.edu/entries/galileo/",
};
const christina = {
  title:
    "Galileo Galilei, Letter to the Grand Duchess Christina, trans. Stillman Drake (Inters.org)",
  url: "https://inters.org/galilei-madame-christina-Lorraine",
};
const pendulum = {
  title:
    "Albert Van Helden, Pendulum Clock (The Galileo Project, Rice University, 1995)",
  url: "http://galileo.rice.edu/sci/instruments/pendulum.html",
};
const quotes = {
  title: "Quotations by Galileo Galilei (MacTutor, University of St Andrews)",
  url: "https://mathshistory.st-andrews.ac.uk/Biographies/Galileo/quotations/",
};

export const facts: ScientistFacts = {
  slug: "galileo-galilei",
  personal: {
    born: 1564,
    died: 1642,
    field: Field.Astronomy,
    portrait: {
      src: galileo,
      attribution: commons("Galileo_Galilei_(1564-1642)_RMG_BHC2700.tiff"),
    },
  },
  editorial: { verified: true, featured: true },
  life: [
    {
      id: "born",
      year: 1564,
      kind: K.Born,
      reference: {
        ...sep,
        quote:
          "his mother, Giulia Ammannati, descended from Pisan cloth merchants",
      },
    },
    {
      id: "stays-behind",
      year: 1572,
      kind: K.Family,
      reference: {
        ...macTutor,
        quote: "lived for two years with Muzio Tedaldi",
      },
    },
    {
      id: "medicine",
      year: 1581,
      kind: K.Studied,
      reference: {
        ...macTutor,
        quote: "Ostilio Ricci, who was the mathematician of the Tuscan Court",
      },
    },
    {
      id: "balance",
      year: 1586,
      kind: K.Discovery,
      reference: { ...chronology, quote: "He invents a hydrostatic balance" },
    },
    {
      id: "padua",
      year: 1592,
      kind: K.Work,
      reference: {
        ...macTutor,
        quote: "years which he later described as the happiest of his life",
      },
    },
    {
      id: "virginia",
      year: 1600,
      kind: K.Family,
      reference: {
        ...chronology,
        quote:
          "Marina Gamba gives birth to a daughter who is baptized Virginia",
      },
    },
    {
      id: "lenses",
      year: 1609,
      kind: K.Discovery,
      reference: {
        ...macTutor,
        quote: "learned how to grind and polish his own lenses",
      },
    },
    {
      id: "starry-messenger",
      year: 1610,
      kind: K.Published,
      reference: {
        ...chronology,
        quote: "he has figured out that there are four satellites of Jupiter",
      },
    },
    {
      id: "medici",
      year: 1610,
      kind: K.Work,
      reference: { ...sep, quote: "Galileo moved back to Florence as" },
    },
    {
      id: "jesuit-dinner",
      year: 1611,
      kind: K.Work,
      reference: {
        ...chronology,
        quote: "Galileo is inducted into the Lincean Academy",
      },
    },
    {
      id: "two-truths",
      year: 1615,
      kind: K.Published,
      reference: {
        ...christina,
        quote: "two truths can never contradict each other",
      },
    },
    {
      id: "admonished",
      year: 1616,
      kind: K.Controversy,
      reference: {
        ...sep,
        quote: "admonished not to teach or defend Copernican",
      },
    },
    {
      id: "urban-viii",
      year: 1623,
      kind: K.Work,
      reference: { ...sep, quote: "was elected Pope Urban VIII" },
    },
    {
      id: "dialogue",
      year: 1632,
      kind: K.Published,
      reference: {
        ...macTutor,
        quote: "Galileo's theory of the tides was entirely false",
      },
    },
    {
      id: "trial",
      year: 1633,
      kind: K.Controversy,
      reference: { ...chronology, quote: "Galileo abjures his errors" },
    },
    {
      id: "maria-celeste",
      year: 1634,
      kind: K.Family,
      reference: {
        ...macTutor,
        quote: "Galileo was shattered and could not work",
      },
    },
    {
      id: "two-new-sciences",
      year: 1638,
      kind: K.Published,
      reference: {
        ...chronology,
        quote: "Has lost vision in his left eye and is now totally blind",
      },
    },
    {
      id: "died",
      year: 1642,
      kind: K.Died,
      reference: { ...macTutor, quote: "admitted that errors had been made" },
    },
  ],
  gallery: {
    "1564-born": [
      {
        src: `${UPLOAD}f/fa/Nuremberg_chronicles_f_45v_1.png`,
        source: `${FILE}Nuremberg_chronicles_f_45v_1.png`,
      },
    ],
    "1611-work": [
      {
        src: `${UPLOAD}b/b4/Theatrum_Vrbium_00095_Rom.jpg`,
        source: `${FILE}Theatrum_Vrbium_00095_Rom.jpg`,
      },
    ],
    "1609-discovery": [
      {
        src:
          `${UPLOAD}thumb/3/36/Galilei_telescopes%2C_Museo_Galileo%2C_Florence%2C_Inv._242%2C_2428%2C_224088.jpg/` +
          "1280px-Galilei_telescopes%2C_Museo_Galileo%2C_Florence%2C_Inv._242%2C_2428%2C_224088.jpg",
        source: `${FILE}Galilei_telescopes,_Museo_Galileo,_Florence,_Inv._242,_2428,_224088.jpg`,
      },
    ],
    "1610-published": [
      {
        src: `${UPLOAD}7/77/Sidereus_Nuncius_1610.Galileo.jpg`,
        source: `${FILE}Sidereus_Nuncius_1610.Galileo.jpg`,
      },
      {
        src: `${UPLOAD}thumb/7/7b/Galileo%27s_sketches_of_the_moon.png/1280px-Galileo%27s_sketches_of_the_moon.png`,
        source: `${FILE}Galileo%27s_sketches_of_the_moon.png`,
      },
    ],
    "1632-published": [
      {
        src: `${UPLOAD}thumb/c/ca/Galileos_Dialogue_Title_Page.png/1280px-Galileos_Dialogue_Title_Page.png`,
        source: `${FILE}Galileos_Dialogue_Title_Page.png`,
      },
    ],
    "1633-controversy": [
      {
        src: `${UPLOAD}thumb/b/bd/Galileo_before_the_Holy_Office.jpg/1280px-Galileo_before_the_Holy_Office.jpg`,
        source: `${FILE}Galileo_before_the_Holy_Office.jpg`,
      },
    ],
    "1638-published": [
      {
        src:
          `${UPLOAD}4/41/Title_page_of_Discorsi_e_dimostrazioni_matematiche%2C_intorno_a_due_nuove_scienze%3B_` +
          "with_device_showing_man_picking_fruit_from_tree_marked_%22non_Solus%22_LCCN92518460.jpg",
        source:
          `${FILE}Title_page_of_Discorsi_e_dimostrazioni_matematiche,_intorno_a_due_nuove_scienze;_` +
          "with_device_showing_man_picking_fruit_from_tree_marked_%22non_Solus%22_LCCN92518460.jpg",
      },
    ],
  },
  denomination: {
    title:
      "David Marshall Miller, «Galileo Galilei», Stanford Encyclopedia of Philosophy",
    url: "https://plato.stanford.edu/entries/galileo/",
    quote: "where he considered a religious vocation",
  },
  detail: {
    contributions: [
      { reference: { ...chronology, quote: "comes off the press in Venice" } },
      {
        reference: {
          ...macTutor,
          quote: "the planet Venus showed phases like those of the Moon",
        },
      },
      {
        reference: {
          ...sep,
          quote: "determined the parabolic trajectory of projectiles",
        },
      },
      {
        reference: {
          ...pendulum,
          quote: "In 1641, at the age of 77, totally blind",
        },
      },
    ],
    faith: [
      {
        reference: { ...sep, quote: "by the Camaldolese monks at Vallombrosa" },
      },
      {
        reference: {
          ...christina,
          quote: "two truths cannot contradict one another",
        },
      },
      {
        reference: {
          ...christina,
          quote: "how one goes to heaven, not how heaven goes",
        },
      },
    ],
    controversies: [
      {
        references: [
          {
            ...sep,
            quote: "admonished not to teach or defend Copernican theory",
          },
          {
            ...chronology,
            quote:
              "where he is under house arrest for the remainder of his life",
          },
        ],
      },
      {
        references: [
          {
            ...sep,
            quote:
              "in the subsequent history of a supposed “warfare” between science and religion",
          },
          {
            ...macTutor,
            quote: "in which he admitted that errors had been made",
          },
        ],
      },
      {
        references: [
          {
            ...quotes,
            quote:
              "Apocryphal words to himself after making his abjuration of heliocentricity",
          },
          {
            ...chronology,
            quote:
              "dropping weights from the leaning tower of Pisa. This report has been doubted",
          },
        ],
      },
    ],
  },
};
