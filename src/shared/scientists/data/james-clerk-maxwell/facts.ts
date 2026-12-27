import { Field } from "../../field/index.js";
import { LifeEventKind as K } from "../../life/index.js";
import type { ScientistFacts } from "../../localized/index.js";
import { commons, FILE, UPLOAD } from "../constants.js";
import { maxwell } from "../images/index.js";

const life = {
  title:
    "Lewis Campbell and William Garnett, The Life of James Clerk Maxwell (Macmillan, 1882)",
  url: "https://archive.org/stream/lifeofjamesclerk00campuoft/lifeofjamesclerk00campuoft_djvu.txt",
};
const macTutor = {
  title:
    "J. J. O'Connor and E. F. Robertson, James Clerk Maxwell (MacTutor, University of St Andrews, 1997)",
  url: "https://mathshistory.st-andrews.ac.uk/Biographies/Maxwell/",
};
const foundation = {
  title:
    "James Clerk Maxwell Foundation, Who was James Clerk Maxwell? (clerkmaxwellfoundation.org)",
  url: "https://www.clerkmaxwellfoundation.org/html/about_maxwell.html",
};
const faith = {
  title:
    "Mark McCartney, 'Great are the works of the Lord': The Christian faith of James Clerk Maxwell " +
    "(James Clerk Maxwell Foundation)",
  url: "https://www.clerkmaxwellfoundation.org/html/JCM_faith.html",
};
const treatise = {
  title:
    "James Clerk Maxwell, A Treatise on Electricity and Magnetism, vol. I (Clarendon Press, 1873)",
  url: "https://archive.org/stream/bub_gb_92QSAAAAIAAJ/bub_gb_92QSAAAAIAAJ_djvu.txt",
};

export const facts: ScientistFacts = {
  slug: "james-clerk-maxwell",
  personal: {
    born: 1831,
    died: 1879,
    field: Field.Physics,
    portrait: {
      src: maxwell,
      attribution: commons("James-Clerk-Maxwell-1831-1879.jpg"),
    },
  },
  editorial: { verified: true, featured: false },
  life: [
    {
      id: "born",
      year: 1831,
      kind: K.Born,
      reference: {
        ...life,
        quote: "James Clerk Maxwell was born at No. 14 India Street, Edinburgh",
      },
    },
    {
      id: "mother-died",
      year: 1839,
      kind: K.Family,
      reference: { ...life, quote: "Now she'll have no more pain" },
    },
    {
      id: "ovals",
      year: 1846,
      kind: K.Discovery,
      reference: { ...macTutor, quote: "Maxwell wrote a paper on ovals" },
    },
    {
      id: "borrowed-apparatus",
      year: 1847,
      kind: K.Studied,
      reference: {
        ...macTutor,
        quote:
          "being admitted to the free use of the class apparatus for original experiments",
      },
    },
    {
      id: "glorify-god",
      year: 1850,
      kind: K.Studied,
      reference: {
        ...life,
        quote: "is to glorify God and to enjoy him for ever",
      },
    },
    {
      id: "second-wrangler",
      year: 1854,
      kind: K.Studied,
      reference: {
        ...macTutor,
        quote: "he obtained the position of Second Wrangler",
      },
    },
    {
      id: "father-died",
      year: 1856,
      kind: K.Family,
      reference: {
        ...macTutor,
        quote:
          "father became ill and Maxwell wanted to be able to spend more time with him",
      },
    },
    {
      id: "saturn-rings",
      year: 1857,
      kind: K.Discovery,
      reference: {
        ...foundation,
        quote: "won the Adams Prize, University of Cambridge",
      },
    },
    {
      id: "katherine",
      year: 1858,
      kind: K.Family,
      reference: {
        ...faith,
        quote: "He will have the more room to work His work in us",
      },
    },
    {
      id: "workers-classes",
      year: 1860,
      kind: K.Work,
      reference: {
        ...macTutor,
        quote: "as the junior of the department, had to seek another post",
      },
    },
    {
      id: "colors",
      year: 1861,
      kind: K.Discovery,
      reference: {
        ...foundation,
        quote: "first demonstration on colour reproduction",
      },
    },
    {
      id: "light-wave",
      year: 1865,
      kind: K.Published,
      reference: {
        ...foundation,
        quote: "strong reason to conclude that light itself",
      },
    },
    {
      id: "laboratory",
      year: 1871,
      kind: K.Work,
      reference: {
        ...macTutor,
        quote: "rather reluctantly, accepted an offer from Cambridge",
      },
    },
    {
      id: "reading-faraday",
      year: 1873,
      kind: K.Published,
      reference: {
        ...treatise,
        quote: "before I began the study of electricity I resolved to read no",
      },
    },
    {
      id: "great-works",
      year: 1874,
      kind: K.Faith,
      reference: { ...faith, quote: "pondered by all who delight in them" },
    },
    {
      id: "learn-from-christ",
      year: 1875,
      kind: K.Faith,
      reference: {
        ...life,
        quote: "should not receive the stamp of a society",
      },
    },
    {
      id: "died",
      year: 1879,
      kind: K.Died,
      reference: {
        ...life,
        quote: "No man ever met death more consciously or more calmly",
      },
    },
  ],
  gallery: {
    "1831-born": [
      {
        src:
          `${UPLOAD}thumb/6/67/` +
          "Edinburgh%2C_from_St_Anthony%27s_Chapel_engraving_by_William_Miller_after_C_Stanfield.jpg/" +
          "1280px-Edinburgh%2C_from_St_Anthony%27s_Chapel_engraving_by_William_Miller_after_C_Stanfield.jpg",
        source: `${FILE}Edinburgh,_from_St_Anthony%27s_Chapel_engraving_by_William_Miller_after_C_Stanfield.jpg`,
      },
    ],
    "1850-studied": [
      {
        src: `${UPLOAD}thumb/9/95/St._Peter%27s_College_Cambridge.jpg/1280px-St._Peter%27s_College_Cambridge.jpg`,
        source: `${FILE}St._Peter%27s_College_Cambridge.jpg`,
      },
    ],
    "1856-family": [
      {
        src:
          `${UPLOAD}thumb/2/2c/Marischal_College%2C_Aberdeen%2C_Scotland-LCCN2001703571.jpg/` +
          "1280px-Marischal_College%2C_Aberdeen%2C_Scotland-LCCN2001703571.jpg",
        source: `${FILE}Marischal_College,_Aberdeen,_Scotland-LCCN2001703571.jpg`,
      },
    ],
    "1861-discovery": [
      {
        src: `${UPLOAD}7/7f/Tartan_Ribbon.jpg`,
        source: `${FILE}Tartan_Ribbon.jpg`,
      },
    ],
  },
  denomination: {
    title:
      "Mark McCartney, «\u2018Great are the works of the Lord\u2019: The Christian faith of James Clerk " +
      "Maxwell», James Clerk Maxwell Foundation",
    url: "https://www.clerkmaxwellfoundation.org/html/JCM_faith.html",
    quote: "a boy with a Presbyterian father",
  },
  detail: {
    contributions: [
      {
        reference: {
          ...foundation,
          quote: "an electromagnetic disturbance in the form of waves",
        },
      },
      {
        reference: {
          ...macTutor,
          quote:
            "first appeared in fully developed form in Electricity and Magnetism",
        },
      },
      {
        reference: {
          ...macTutor,
          quote: "he formulated, independently of Ludwig",
        },
      },
      { reference: { ...foundation, quote: "won the Adams Prize" } },
      {
        reference: {
          ...treatise,
          quote: "the study of electricity I resolved to read no",
        },
      },
    ],
    faith: [
      {
        reference: {
          ...faith,
          quote: "became an Elder in the congregation in 1863",
        },
      },
      {
        reference: {
          ...life,
          quote: "I believe, with the Westminster Divines and their",
        },
      },
      {
        reference: {
          ...faith,
          quote: "have inscribed on the main doors the words of Psalm 111",
        },
      },
      {
        reference: {
          ...faith,
          quote: "bound to study science that their view of the glory of God",
        },
      },
    ],
    controversies: [],
  },
};
