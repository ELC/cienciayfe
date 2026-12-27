import { Field } from "../../field/index.js";
import { LifeEventKind as K } from "../../life/index.js";
import type { ScientistFacts } from "../../localized/index.js";
import { commons, FILE, UPLOAD } from "../constants.js";
import { faraday } from "../images/index.js";

const ri = {
  title:
    "Frank A. J. L. James, Michael Faraday: Brief Biography (Royal Institution, c. 2004)",
  url: "https://web.archive.org/web/20040312015850/http://www.rigb.org/rimain/heritage/faradaypage.jsp",
};
const thompson = {
  title:
    "Silvanus P. Thompson, Michael Faraday, His Life and Work (Cassell, 1898; Project Gutenberg)",
  url: "https://www.gutenberg.org/cache/epub/65735/pg65735-images.html",
};
const gladstone = {
  title:
    "J. H. Gladstone, Michael Faraday (Macmillan, 1872; Project Gutenberg)",
  url: "https://www.gutenberg.org/cache/epub/47396/pg47396-images.html",
};
const maxwell = {
  title:
    "James Clerk Maxwell, Faraday, Michael (Encyclopædia Britannica, 11th ed., 1911; Wikisource)",
  url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Faraday,_Michael",
};
const macTutor = {
  title:
    "J. J. O'Connor and E. F. Robertson, Michael Faraday (MacTutor, University of St Andrews, 2001)",
  url: "https://mathshistory.st-andrews.ac.uk/Biographies/Faraday/",
};
const researches = {
  title:
    "Michael Faraday, Experimental Researches in Electricity, vol. 1 (1839; Project Gutenberg)",
  url: "https://www.gutenberg.org/cache/epub/14986/pg14986-images.html",
};
const tyndall = {
  title:
    "John Tyndall, Faraday as a Discoverer (Longmans, 1868; Project Gutenberg)",
  url: "https://www.gutenberg.org/cache/epub/1225/pg1225-images.html",
};
const jerrold = {
  title: "Walter Jerrold, Michael Faraday, Man of Science (Project Gutenberg)",
  url: "https://www.gutenberg.org/cache/epub/46763/pg46763-images.html",
};

export const facts: ScientistFacts = {
  slug: "michael-faraday",
  personal: {
    born: 1791,
    died: 1867,
    field: Field.Physics,
    portrait: {
      src: faraday,
      attribution: commons("Michael_Faraday_sitting_crop.jpg"),
    },
  },
  editorial: { verified: true, featured: false },
  life: [
    {
      id: "born",
      year: 1791,
      kind: K.Born,
      reference: { ...macTutor, quote: "was the daughter of a farmer" },
    },
    {
      id: "newspapers",
      year: 1804,
      kind: K.Work,
      reference: {
        ...ri,
        quote: "rudiments of reading, writing, and arithmetic",
      },
    },
    {
      id: "apprentice",
      year: 1805,
      kind: K.Studied,
      reference: {
        ...thompson,
        quote: "Whilst an apprentice I loved to read the scientific books",
      },
    },
    {
      id: "brother-pays",
      year: 1810,
      kind: K.Studied,
      reference: {
        ...ri,
        quote: "Faraday joined the City Philosophical Society in 1810",
      },
    },
    {
      id: "davy-notes",
      year: 1812,
      kind: K.Studied,
      reference: { ...ri, quote: "four tickets to hear Humphry Davy" },
    },
    {
      id: "chemical-assistant",
      year: 1813,
      kind: K.Work,
      reference: {
        ...ri,
        quote:
          "Faraday was appointed Chemical Assistant at the Royal Institution",
      },
    },
    {
      id: "continent",
      year: 1813,
      kind: K.Work,
      reference: {
        ...macTutor,
        quote: "Faraday met Ampère and other scientists in Paris",
      },
    },
    {
      id: "sarah",
      year: 1821,
      kind: K.Family,
      reference: {
        ...thompson,
        quote: "contributed to his earthly happiness",
      },
    },
    {
      id: "confession",
      year: 1821,
      kind: K.Faith,
      reference: { ...thompson, quote: "That is between me and my God" },
    },
    {
      id: "rotation",
      year: 1821,
      kind: K.Discovery,
      reference: { ...ri, quote: "the principle behind the electric motor" },
    },
    {
      id: "christmas-lectures",
      year: 1826,
      kind: K.Work,
      reference: { ...ri, quote: "the Christmas Lectures for juveniles" },
    },
    {
      id: "induction",
      year: 1831,
      kind: K.Discovery,
      reference: { ...maxwell, quote: "It may be a weed instead of a fish" },
    },
    {
      id: "lines-of-force",
      year: 1839,
      kind: K.Published,
      reference: { ...ri, quote: "Faraday suffered a breakdown in health" },
    },
    {
      id: "weeks-out",
      year: 1844,
      kind: K.Controversy,
      reference: {
        ...jerrold,
        quote: "the reasons for this were absolutely private",
      },
    },
    {
      id: "thinking-well",
      year: 1854,
      kind: K.Faith,
      reference: {
        ...maxwell,
        quote: "never seen anything incompatible between those things of man",
      },
    },
    {
      id: "science-over-money",
      year: 1857,
      kind: K.Work,
      reference: {
        ...macTutor,
        quote: "declined the offer of the Presidency of the Royal Society",
      },
    },
    {
      id: "house",
      year: 1858,
      kind: K.Family,
      reference: {
        ...gladstone,
        quote: "In 1858 the Queen offered him a house at Hampton Court",
      },
    },
    {
      id: "died",
      year: 1867,
      kind: K.Died,
      reference: {
        ...ri,
        quote: "buried in the Sandemanian plot in Highgate Cemetery",
      },
    },
  ],
  gallery: {
    "1812-studied": [
      {
        src: `${UPLOAD}thumb/6/62/Royal_Institution_Shepherd_TH.jpg/1280px-Royal_Institution_Shepherd_TH.jpg`,
        source: `${FILE}Royal_Institution_Shepherd_TH.jpg`,
      },
    ],
    "1813-work": [
      {
        src: `${UPLOAD}b/b0/Laboratory_at_the_Royal_Institution_1819.png`,
        source: `${FILE}Laboratory_at_the_Royal_Institution_1819.png`,
      },
    ],
    "1821-discovery": [
      {
        src: `${UPLOAD}0/05/Faraday_magnetic_rotation.jpg`,
        source: `${FILE}Faraday_magnetic_rotation.jpg`,
      },
    ],
    "1826-work": [
      {
        src: `${UPLOAD}b/b3/Faraday_Michael_Christmas_lecture.jpg`,
        source: `${FILE}Faraday_Michael_Christmas_lecture.jpg`,
      },
    ],
    "1831-discovery": [
      {
        src: `${UPLOAD}thumb/a/a7/Faradays_transformer.png/1280px-Faradays_transformer.png`,
        source: `${FILE}Faradays_transformer.png`,
      },
      {
        src: `${UPLOAD}thumb/c/c8/M_Faraday_Lab_H_Moore.jpg/1280px-M_Faraday_Lab_H_Moore.jpg`,
        source: `${FILE}M_Faraday_Lab_H_Moore.jpg`,
      },
    ],
    "1858-family": [
      {
        src:
          `${UPLOAD}thumb/0/0f/Hampton_Court_Green%2C_Faraday_House.jpg/` +
          "1280px-Hampton_Court_Green%2C_Faraday_House.jpg",
        source: `${FILE}Hampton_Court_Green,_Faraday_House.jpg`,
      },
    ],
  },
  denomination: {
    title:
      "Frank A. J. L. James, «Michael Faraday: Brief Biography», Royal Institution of Great Britain",
    url: "https://web.archive.org/web/20040312015850/http://www.rigb.org/rimain/heritage/faradaypage.jsp",
    quote: "a member of the Sandemanian sect of Christianity",
  },
  detail: {
    contributions: [
      {
        reference: {
          ...ri,
          quote: "culminated in his discovery of electro-magnetic rotation",
        },
      },
      {
        reference: {
          ...ri,
          quote:
            "This is the principle behind the electric transformer and generator",
        },
      },
      {
        reference: {
          ...macTutor,
          quote: "Maxwell was building on the foundations Faraday had created",
        },
      },
      {
        reference: {
          ...researches,
          quote:
            "collect in One Volume the Fourteen Series of Experimental Researches",
        },
      },
      {
        reference: {
          ...ri,
          quote: "he coined, with William Whewell, many of the words",
        },
      },
    ],
    faith: [
      {
        reference: {
          ...ri,
          quote: "made his Confession of Faith in the Sandemanian Church",
        },
      },
      {
        reference: {
          ...thompson,
          quote: "There is no philosophy in my religion",
        },
      },
      {
        reference: {
          ...maxwell,
          quote: "those higher things concerning his future",
        },
      },
    ],
    controversies: [
      {
        references: [
          {
            ...gladstone,
            quote: "unknown except to the parties immediately concerned",
          },
          {
            ...jerrold,
            quote:
              "had nothing to do with any conflict in his mind between his faith",
          },
        ],
      },
      {
        references: [
          { ...gladstone, quote: "gave utterance to some hasty expressions" },
          { ...tyndall, quote: "was incautiously employed by his Lordship" },
        ],
      },
    ],
  },
};
