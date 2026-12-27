import { Field } from "../../field/index.js";
import { LifeEventKind as K } from "../../life/index.js";
import type { ScientistFacts } from "../../localized/index.js";
import { commons, FILE, UPLOAD } from "../constants.js";
import { mendel } from "../images/index.js";

const hartl = {
  title:
    "Daniel L. Hartl, Gregor Johann Mendel: From peasant to priest, pedagogue, and prelate (PNAS, 2022)",
  url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9335201/",
};
const fairbanks = {
  title:
    "Daniel J. Fairbanks, Demystifying the mythical Mendel: a biographical review (Heredity, 2022)",
  url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9273628/",
};
const museum = {
  title: "Mendel Museum, Masaryk University, G. J. Mendel CV (2014)",
  url: "https://web.archive.org/web/20190410150755/https://mendelmuseum.muni.cz/en/g-j-mendel/zivotopis",
};
const paper = {
  title:
    "Gregor Mendel, Experiments in Plant Hybridization, trans. Druery and Bateson (MendelWeb, 1901)",
  url: "http://www.mendelweb.org/Mendel.html",
};
const richter = {
  title:
    "Clemens Richter OSA, «Remembering Johann Gregor Mendel: a human, a Catholic priest, an Augustinian " +
    "monk, and abbot», Molecular Genetics & Genomic Medicine (2015)",
  url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4694133/",
};
const genome = {
  title:
    "National Human Genome Research Institute, Mendel, Johann (Gregor) (Talking Glossary)",
  url: "https://www.genome.gov/genetics-glossary/Gregor-Johann-Mendel",
};

export const facts: ScientistFacts = {
  slug: "gregor-mendel",
  personal: {
    born: 1822,
    died: 1884,
    field: Field.Biology,
    portrait: { src: mendel, attribution: commons("Gregor_Mendel_2.jpg") },
  },
  editorial: { verified: true, featured: true },
  life: [
    {
      id: "born",
      year: 1822,
      kind: K.Born,
      reference: {
        ...hartl,
        quote: "grafting of fruit trees, in all of which Johann excelled",
      },
    },
    {
      id: "tutoring",
      year: 1834,
      kind: K.Studied,
      reference: { ...hartl, quote: "Long-time teacher Thomas Makitta" },
    },
    {
      id: "father-injured",
      year: 1838,
      kind: K.Family,
      reference: {
        ...hartl,
        quote: "a huge log had rolled over him and crushed part of his chest",
      },
    },
    {
      id: "studying-poor",
      year: 1840,
      kind: K.Studied,
      reference: { ...hartl, quote: "a severe but unspecified illness" },
    },
    {
      id: "theresia",
      year: 1841,
      kind: K.Family,
      reference: {
        ...fairbanks,
        quote: "his father sold the farmstead to Alois Sturm",
      },
    },
    {
      id: "new-name",
      year: 1843,
      kind: K.Faith,
      reference: { ...hartl, quote: "In my own branch he is almost the best" },
    },
    {
      id: "ordained",
      year: 1847,
      kind: K.Faith,
      reference: { ...hartl, quote: "both philosophers, and the composer" },
    },
    {
      id: "teaching",
      year: 1849,
      kind: K.Work,
      reference: {
        ...museum,
        quote: "Abbot Napp removed Mendel from his work in the parish",
      },
    },
    {
      id: "failed-exam",
      year: 1850,
      kind: K.Studied,
      reference: {
        ...hartl,
        quote: "awkwardly uninformed answers in natural history",
      },
    },
    {
      id: "vienna",
      year: 1851,
      kind: K.Studied,
      reference: {
        ...hartl,
        quote:
          "he attended lectures in experimental physics from Christian Andreas Doppler",
      },
    },
    {
      id: "pea-varieties",
      year: 1854,
      kind: K.Work,
      reference: {
        ...fairbanks,
        quote: "preliminary experiments with the commercial pea varieties",
      },
    },
    {
      id: "counting-seeds",
      year: 1856,
      kind: K.Discovery,
      reference: {
        ...hartl,
        quote: "he fell ill during the written examination",
      },
    },
    {
      id: "three-to-one",
      year: 1865,
      kind: K.Discovery,
      reference: {
        ...paper,
        quote:
          "Among them were 5474 round or roundish ones and 1850 angular wrinkled ones",
      },
    },
    {
      id: "unread-paper",
      year: 1866,
      kind: K.Published,
      reference: {
        ...paper,
        quote: "It requires indeed some courage to undertake a labor",
      },
    },
    {
      id: "abbot",
      year: 1868,
      kind: K.Work,
      reference: { ...hartl, quote: "which I hardly venture to hope" },
    },
    {
      id: "tax-dispute",
      year: 1874,
      kind: K.Controversy,
      reference: {
        ...hartl,
        quote: "having to neglect my plants and my bees so completely",
      },
    },
    {
      id: "died",
      year: 1884,
      kind: K.Died,
      reference: { ...hartl, quote: "the beautiful and good prevailed" },
    },
  ],
  gallery: {
    "1843-faith": [
      {
        src:
          `${UPLOAD}thumb/5/52/Br%C3%A1na_do_augustini%C3%A1nsk%C3%A9ho_opatstv%C3%AD.jpg/` +
          "1280px-Br%C3%A1na_do_augustini%C3%A1nsk%C3%A9ho_opatstv%C3%AD.jpg",
        source: `${FILE}Br%C3%A1na_do_augustini%C3%A1nsk%C3%A9ho_opatstv%C3%AD.jpg`,
      },
      {
        src:
          `${UPLOAD}thumb/0/0b/Brno_in_1850_by_Franz_Xaver_Sandmann.jpg/` +
          "1280px-Brno_in_1850_by_Franz_Xaver_Sandmann.jpg",
        source: `${FILE}Brno_in_1850_by_Franz_Xaver_Sandmann.jpg`,
      },
    ],
    "1856-discovery": [
      {
        src: `${UPLOAD}5/5f/Mendel%C5%AFv_sklen%C3%ADk.JPG`,
        source: `${FILE}Mendel%C5%AFv_sklen%C3%ADk.JPG`,
      },
    ],
    "1865-discovery": [
      {
        src: `${UPLOAD}thumb/f/f9/Origin%C3%A1l_Mendelova_rukopisu.jpg/1280px-Origin%C3%A1l_Mendelova_rukopisu.jpg`,
        source: `${FILE}Origin%C3%A1l_Mendelova_rukopisu.jpg`,
      },
    ],
    "1866-published": [
      {
        src: `${UPLOAD}c/c3/Mendel_paper.jpg`,
        source: `${FILE}Mendel_paper.jpg`,
      },
    ],
  },
  denomination: {
    ...richter,
    quote: "remember him as a human being and a Catholic priest as well",
  },
  detail: {
    contributions: [
      {
        reference: { ...paper, quote: "Therefrom the ratio 2.96:1 is deduced" },
      },
      {
        reference: {
          ...hartl,
          quote: "from each other again when reproductive cells are formed",
        },
      },
      {
        reference: {
          ...fairbanks,
          quote: "From fertilization with single pollen grains",
        },
      },
      {
        reference: {
          ...genome,
          quote: "provided the basis of modern genetics",
        },
      },
    ],
    faith: [
      {
        reference: { ...museum, quote: "Mendel became abbot after Abbot Napp" },
      },
      {
        reference: {
          ...hartl,
          quote: "not become estranged from his profession",
        },
      },
      {
        reference: {
          ...richter,
          quote: "overcome by the eternal glory and omnipotence of God",
        },
      },
      {
        reference: {
          ...hartl,
          quote:
            "I must admit with gratitude that the beautiful and good prevailed",
        },
      },
    ],
    controversies: [
      {
        references: [
          { ...fairbanks, quote: "can be explained without any fraud" },
        ],
      },
      {
        references: [
          {
            ...hartl,
            quote:
              "the exasperated authorities sequestered the monasterial estates",
          },
        ],
      },
    ],
  },
};
