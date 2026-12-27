import { Field } from "../../field/index.js";
import { LifeEventKind as K } from "../../life/index.js";
import type { ScientistFacts } from "../../localized/index.js";
import { commons, FILE, UPLOAD } from "../constants.js";
import { lemaitre } from "../images/index.js";

const mitton = {
  title:
    "Simon A. Mitton, Georges Lemaître and the foundations of Big Bang cosmology (Antiquarian Astronomer, 2020)",
  url: "https://arxiv.org/pdf/2007.09459",
};
const archives = {
  title:
    "Archives Georges Lemaître, Qui était Georges Lemaître ? (UCLouvain, IRMP)",
  url:
    "https://uclouvain.be/system/files/uclouvain_assetmanager/groups/cms-editors-irmp/" +
    "Qui%20e%CC%81tait%20Georges%20Lemaitre.pdf",
};
const lambert = {
  title:
    "Dominique Lambert, Einstein and Lemaître: two friends, two cosmologies… (Inters.org)",
  url: "https://inters.org/einstein-lemaitre",
};
const gionti = {
  title:
    "Gabriele Gionti, God and the Big-Bang: Past and Modern Debates Between Science and Theology (arXiv, 2023)",
  url: "https://arxiv.org/pdf/2310.19175",
};
const luminet2013 = {
  title:
    "Jean-Pierre Luminet, Editorial note to 'A Homogeneous Universe…' (Gen. Rel. Grav., 2013)",
  url: "https://arxiv.org/html/1305.6470",
};
const luminet2014 = {
  title:
    "Jean-Pierre Luminet, Lemaître's Big Bang (Frontiers of Fundamental Physics 14, 2014)",
  url: "https://arxiv.org/pdf/1503.08304",
};
const nature = {
  title:
    "G. Lemaître, The Beginning of the World from the Point of View of Quantum Theory (Nature, 1931)",
  url: "https://www.nature.com/articles/127706b0",
};
const shaviv = {
  title: "Giora Shaviv, Did Edwin Hubble plagiarize? (arXiv, 2011)",
  url: "https://arxiv.org/abs/1107.0442",
};
const piusXii1951 = {
  title:
    "Pius XII, address «Un'ora» to the Pontifical Academy of Sciences, 22 November 1951 (vatican.va)",
  url: "https://www.vatican.va/content/pius-xii/it/speeches/1951/documents/hf_p-xii_spe_19511122_di-serena.html",
};

export const facts: ScientistFacts = {
  slug: "georges-lemaitre",
  personal: {
    born: 1894,
    died: 1966,
    field: Field.Cosmology,
    portrait: { src: lemaitre, attribution: commons("GLemaitre30.jpg") },
  },
  editorial: { verified: true, featured: true },
  life: [
    {
      id: "born",
      year: 1894,
      kind: K.Born,
      reference: {
        ...mitton,
        quote: "Georges, the eldest of the children, was born on",
      },
    },
    {
      id: "double-vocation",
      year: 1904,
      kind: K.Studied,
      reference: {
        ...archives,
        quote: "Lemaître pressent sa double vocation",
      },
    },
    {
      id: "factory-fire",
      year: 1910,
      kind: K.Family,
      reference: { ...mitton, quote: "The Lemaître family faced ruin" },
    },
    {
      id: "leuven",
      year: 1911,
      kind: K.Studied,
      reference: {
        ...mitton,
        quote: "mathematics and physics but not in engineering",
      },
    },
    {
      id: "trenches",
      year: 1914,
      kind: K.Work,
      reference: {
        ...mitton,
        quote: "Georges and his younger brother Jacques",
      },
    },
    {
      id: "doctorate",
      year: 1920,
      kind: K.Studied,
      reference: {
        ...archives,
        quote: "sous la direction de Charles de la Vallée Poussin",
      },
    },
    {
      id: "ordained",
      year: 1923,
      kind: K.Faith,
      reference: {
        ...mitton,
        quote: "Mercier ordained Lemaître on 1923 September 22",
      },
    },
    {
      id: "eddington",
      year: 1923,
      kind: K.Studied,
      reference: {
        ...archives,
        quote:
          "qui l'initie à l'astronomie stellaire moderne et aux méthodes numériques",
      },
    },
    {
      id: "america",
      year: 1924,
      kind: K.Studied,
      reference: {
        ...archives,
        quote: "où il s'inscrit au doctorat en sciences",
      },
    },
    {
      id: "expanding-universe",
      year: 1927,
      kind: K.Published,
      reference: {
        ...luminet2013,
        quote: "it remained unread or poorly appreciated until 1930",
      },
    },
    {
      id: "abominable",
      year: 1927,
      kind: K.Controversy,
      reference: {
        ...luminet2013,
        quote:
          "physical point of view that appeared completely abominable to him",
      },
    },
    {
      id: "self-translated",
      year: 1931,
      kind: K.Published,
      reference: {
        ...luminet2014,
        quote: "Lemaître himself translated his article",
      },
    },
    {
      id: "single-quantum",
      year: 1931,
      kind: K.Published,
      reference: {
        ...luminet2014,
        quote: "believes also that God is essentially hidden",
      },
    },
    {
      id: "most-beautiful",
      year: 1933,
      kind: K.Work,
      reference: {
        ...lambert,
        quote: "most beautiful and satisfactory explanation of creation",
      },
    },
    {
      id: "pope",
      year: 1952,
      kind: K.Controversy,
      reference: {
        ...gionti,
        quote: "a position which he did not repeat later",
      },
    },
    {
      id: "computer",
      year: 1958,
      kind: K.Work,
      reference: {
        ...archives,
        quote:
          "Lemaître introduisit et programma le premier ordinateur de l'UCL",
      },
    },
    {
      id: "academy",
      year: 1960,
      kind: K.Work,
      reference: {
        ...archives,
        quote:
          "Devenu Président de l'Académie Pontificale des Sciences en 1960",
      },
    },
    {
      id: "died",
      year: 1966,
      kind: K.Died,
      reference: {
        ...luminet2014,
        quote:
          "his assistant informed him about the discovery of the fossil radiation",
      },
    },
  ],
  gallery: {
    "1911-studied": [
      {
        src: `${UPLOAD}thumb/f/f8/Leuven_Sint-Pieterskerk_briefkaart.jpg/1280px-Leuven_Sint-Pieterskerk_briefkaart.jpg`,
        source: `${FILE}Leuven_Sint-Pieterskerk_briefkaart.jpg`,
      },
    ],
  },
  denomination: {
    title:
      "Archives Georges Lemaître / IRMP, «Qui était Georges Lemaître ?», UCLouvain",
    url:
      "https://uclouvain.be/system/files/uclouvain_assetmanager/groups/cms-editors-irmp/" +
      "Qui%20e%CC%81tait%20Georges%20Lemaitre.pdf",
    quote: "Tout en étant un prêtre profondément attaché à sa foi",
  },
  detail: {
    contributions: [
      {
        reference: {
          ...archives,
          quote: "est proportionnelle à leur éloignement",
        },
      },
      {
        reference: {
          ...nature,
          quote: "packed in a few or even in a unique quantum",
        },
      },
      {
        reference: {
          ...luminet2014,
          quote:
            "including the acceleration of the expansion due to a repulsive dark energy",
        },
      },
      {
        reference: {
          ...mitton,
          quote: "renamed the Hubble law as the Hubble–Lemaître law",
        },
      },
    ],
    faith: [
      {
        reference: {
          ...archives,
          quote: "il était membre d'une fraternité sacerdotale",
        },
      },
      {
        reference: {
          ...archives,
          quote: "celui de la science et celui de la Révélation",
        },
      },
      {
        reference: {
          ...luminet2014,
          quote: "believes also that God is essentially hidden",
        },
      },
    ],
    controversies: [
      {
        references: [
          {
            ...piusXii1951,
            quote: "sia riuscita a farsi testimone di quel primordiale",
          },
          {
            ...archives,
            quote: "il intervint d'ailleurs, avec succès, auprès de Pie XII",
          },
          {
            ...gionti,
            quote:
              "we do not know the content of the conversation between the pope and Lemaître",
          },
        ],
      },
      {
        references: [
          { ...mitton, quote: "the translation should be of paragraphs 1–72" },
          { ...shaviv, quote: "plagiarized by Hubble, is not founded" },
        ],
      },
    ],
  },
};
