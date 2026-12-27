import { Field } from "../../field/index.js";
import { LifeEventKind as K } from "../../life/index.js";
import type { ScientistFacts } from "../../localized/index.js";
import { commons, FILE, UPLOAD } from "../constants.js";
import { boyle } from "../images/index.js";

const works = {
  title:
    "Robert Boyle, An Account of Philaretus, and Thomas Birch, The Life of Robert Boyle (Works, vol. 1, 1744)",
  url: "https://archive.org/stream/boyleworks01/boyleworks01_djvu.txt",
};
const macTutor = {
  title:
    "J. J. O'Connor and E. F. Robertson, Robert Boyle (MacTutor, University of St Andrews, 2000)",
  url: "https://mathshistory.st-andrews.ac.uk/Biographies/Boyle/",
};
const sep = {
  title:
    "Peter Anstey and Jan-Erik Jones, Robert Boyle (Stanford Encyclopedia of Philosophy, 2025)",
  url: "https://plato.stanford.edu/entries/boyle/",
};
const sceptical = {
  title:
    "Robert Boyle, The Sceptical Chymist (J. Cadwell for J. Crooke, 1661; Project Gutenberg)",
  url: "https://www.gutenberg.org/cache/epub/22914/pg22914-images.html",
};
const virtuoso = {
  title:
    "Robert Boyle, The Christian Virtuoso (Works, vol. 5, 1744; Internet Archive)",
  url: "https://archive.org/stream/boyleworks05/boyleworks05_djvu.txt",
};

export const facts: ScientistFacts = {
  slug: "robert-boyle",
  personal: {
    born: 1627,
    died: 1691,
    field: Field.Chemistry,
    portrait: {
      src: boyle,
      attribution: commons("Robert_Boyle_by_Johann_Kerseboom.jpg"),
    },
  },
  editorial: { verified: true, featured: false },
  life: [
    {
      id: "born",
      year: 1627,
      kind: K.Born,
      reference: { ...macTutor, quote: "of his parents fifteen children" },
    },
    {
      id: "eton",
      year: 1635,
      kind: K.Studied,
      reference: { ...works, quote: "was by a ftorm beaten back again" },
    },
    {
      id: "thunderstorm",
      year: 1641,
      kind: K.Faith,
      reference: {
        ...works,
        quote: "more religioufly and watchfully employed",
      },
    },
    {
      id: "galileo",
      year: 1642,
      kind: K.Studied,
      reference: {
        ...works,
        quote: "lived at Florence, this famous Galileo died",
      },
    },
    {
      id: "stranded",
      year: 1643,
      kind: K.Family,
      reference: { ...macTutor, quote: "but the money never reached him" },
    },
    {
      id: "air-pump",
      year: 1660,
      kind: K.Published,
      reference: {
        ...macTutor,
        quote: "with the help of Hooke whom he employed as his assistant",
      },
    },
    {
      id: "royal-society",
      year: 1660,
      kind: K.Work,
      reference: { ...sep, quote: "Boyle is second only to the President" },
    },
    {
      id: "sceptical-chymist",
      year: 1661,
      kind: K.Published,
      reference: { ...sceptical, quote: "great Lover of Chymical Experiments" },
    },
    {
      id: "boyles-law",
      year: 1662,
      kind: K.Discovery,
      reference: {
        ...macTutor,
        quote: "appears in an appendix written in 1662",
      },
    },
    {
      id: "katherine",
      year: 1668,
      kind: K.Family,
      reference: {
        ...sep,
        quote: "the house of his sister Lady Ranelagh in Pall Mall",
      },
    },
    {
      id: "oaths",
      year: 1680,
      kind: K.Faith,
      reference: {
        ...macTutor,
        quote: "he could not swear to necessary oaths",
      },
    },
    {
      id: "christian-virtuoso",
      year: 1690,
      kind: K.Published,
      reference: {
        ...sep,
        quote: "a heedful inspection into the works of God",
      },
    },
    {
      id: "boyle-lectures",
      year: 1691,
      kind: K.Faith,
      reference: {
        ...works,
        quote: "and alfo to preach eight fermons in the year",
      },
    },
    {
      id: "died",
      year: 1691,
      kind: K.Died,
      reference: { ...works, quote: "He did not furvive her above a" },
    },
  ],
  gallery: {
    "1627-born": [
      {
        src:
          `${UPLOAD}thumb/b/b5/Lismore_Castle%2C_1835_%28IA_jstor-30003376%29_%28cropped%29.jpg/` +
          "1280px-Lismore_Castle%2C_1835_%28IA_jstor-30003376%29_%28cropped%29.jpg",
        source: `${FILE}Lismore_Castle,_1835_(IA_jstor-30003376)_(cropped).jpg`,
      },
    ],
    "1635-studied": [
      {
        src:
          `${UPLOAD}thumb/3/3a/Eton_College_by_Loggan_1690_-_R_-_slpl_ste02048_merge.jpeg/` +
          "1280px-Eton_College_by_Loggan_1690_-_R_-_slpl_ste02048_merge.jpeg",
        source: `${FILE}Eton_College_by_Loggan_1690_-_R_-_slpl_ste02048_merge.jpeg`,
      },
    ],
    "1660-published": [
      {
        src: `${UPLOAD}3/31/Boyle_air_pump.jpg`,
        source: `${FILE}Boyle_air_pump.jpg`,
      },
    ],
    "1661-published": [
      {
        src:
          `${UPLOAD}thumb/d/db/Sceptical_chymist_1661_Boyle_Title_page_AQ18_%283%29.jpg/` +
          "1280px-Sceptical_chymist_1661_Boyle_Title_page_AQ18_%283%29.jpg",
        source: `${FILE}Sceptical_chymist_1661_Boyle_Title_page_AQ18_(3).jpg`,
      },
    ],
  },
  denomination: {
    title:
      "Thomas Birch, «The Life of the Honourable Robert Boyle», in The Works of the Honourable Robert " +
      "Boyle, vol. 1 (London, 1744)",
    url: "https://archive.org/stream/boyleworks01/boyleworks01_djvu.txt",
    quote: "difcipline of the church of England, yet without that",
  },
  detail: {
    contributions: [
      {
        reference: {
          ...macTutor,
          quote: "he had proved that flame required air as did life",
        },
      },
      {
        reference: {
          ...macTutor,
          quote: "which relates volume and pressure in a gas",
        },
      },
      {
        reference: {
          ...sceptical,
          quote: "actually divided into little Particles of several sizes",
        },
      },
      {
        reference: {
          ...sep,
          quote: "often called the father of experimental philosophy",
        },
      },
    ],
    faith: [
      {
        reference: {
          ...works,
          quote: "that from that day he dated his converfion",
        },
      },
      {
        reference: {
          ...sep,
          quote:
            "a great Esteem of Experience, and a high Veneration for Religion",
        },
      },
      {
        reference: {
          ...virtuoso,
          quote: "the more auxiliary proofs he meets with to eftablifh",
        },
      },
      {
        reference: {
          ...works,
          quote:
            "not defcending lower to any controverfies, that are among Christians",
        },
      },
    ],
    controversies: [],
  },
};
