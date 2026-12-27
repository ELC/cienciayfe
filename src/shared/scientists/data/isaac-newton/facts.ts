import { Field } from "../../field/index.js";
import { LifeEventKind as K } from "../../life/index.js";
import type { ScientistFacts } from "../../localized/index.js";
import { commons, FILE, UPLOAD } from "../constants.js";
import { newton } from "../images/index.js";

const macTutor = {
  title:
    "J. J. O'Connor and E. F. Robertson, Isaac Newton (MacTutor, University of St Andrews)",
  url: "https://mathshistory.st-andrews.ac.uk/Biographies/Newton/",
};
const project = {
  title:
    "The Newton Project, Newton's Life and Work at a Glance (University of Oxford)",
  url: "https://www.newtonproject.ox.ac.uk/his-life-and-work-at-a-glance",
};
const conduitt = {
  title:
    "John Conduitt, memoranda on Newton's life, Keynes Ms. 130.03 (The Newton Project)",
  url: "https://www.newtonproject.ox.ac.uk/view/texts/normalized/THEM00166",
};
const bentley = {
  title:
    "Isaac Newton, letter to Richard Bentley, 10 December 1692 (The Newton Project)",
  url: "https://www.newtonproject.ox.ac.uk/view/texts/normalized/THEM00254",
};
const scholium = {
  title:
    "Isaac Newton, General Scholium, trans. Andrew Motte (1729; The Newton Project)",
  url: "https://www.newtonproject.ox.ac.uk/view/texts/normalized/NATP00056",
};
const opticks = {
  title: "Isaac Newton, Opticks, 4th ed. (London, 1730; Project Gutenberg)",
  url: "https://www.gutenberg.org/cache/epub/33504/pg33504-images.html",
};
const abbey = {
  title: "Westminster Abbey, Sir Isaac Newton (Commemorations)",
  url: "https://www.westminster-abbey.org/abbey-commemorations/commemorations/sir-isaac-newton",
};
const personalLife = {
  title:
    "The Newton Project, Isaac Newton's Personal Life (University of Oxford)",
  url: "https://www.newtonproject.ox.ac.uk/his-personal-life",
};
const sep = {
  title:
    "Andrew Janiak, Newton's Philosophy (Stanford Encyclopedia of Philosophy, 2021)",
  url: "https://plato.stanford.edu/entries/newton-philosophy/",
};
const firstCause =
  "till we come to the very first Cause, which certainly is not mechanical";

export const facts: ScientistFacts = {
  slug: "isaac-newton",
  personal: {
    born: 1643,
    died: 1727,
    field: Field.Physics,
    portrait: {
      src: newton,
      attribution: commons(
        "Portrait_of_Sir_Isaac_Newton,_1689_(brightened).jpg",
      ),
    },
  },
  editorial: { verified: true, featured: true },
  life: [
    {
      id: "born",
      year: 1643,
      kind: K.Born,
      reference: {
        ...conduitt,
        quote: "he was so little they could haue put him into a quart pot",
      },
    },
    {
      id: "mother-leaves",
      year: 1646,
      kind: K.Family,
      reference: { ...project, quote: "Hannah Newton marries Barnabas Smith" },
    },
    {
      id: "farm",
      year: 1653,
      kind: K.Family,
      reference: {
        ...project,
        quote: "Perhaps wilfully, proves thoroughly incompetent",
      },
    },
    {
      id: "cambridge",
      year: 1661,
      kind: K.Studied,
      reference: { ...macTutor, quote: "my best friend is truth" },
    },
    {
      id: "sins",
      year: 1662,
      kind: K.Faith,
      reference: {
        ...project,
        quote: "draws up a list of his sins before and after Whitsun",
      },
    },
    {
      id: "plague",
      year: 1665,
      kind: K.Discovery,
      reference: {
        ...macTutor,
        quote: "when the plague closed the University in the summer of 1665",
      },
    },
    {
      id: "lucasian-chair",
      year: 1669,
      kind: K.Work,
      reference: { ...project, quote: "recommends Newton to succeed him" },
    },
    {
      id: "light-dispute",
      year: 1672,
      kind: K.Controversy,
      reference: {
        ...macTutor,
        quote: "Hooke and Huygens objected to Newton's attempt",
      },
    },
    {
      id: "halley",
      year: 1684,
      kind: K.Work,
      reference: {
        ...macTutor,
        quote: "Newton replied immediately that it would be an ellipse",
      },
    },
    {
      id: "principia",
      year: 1687,
      kind: K.Published,
      reference: {
        ...project,
        quote: "few outside England are initially convinced",
      },
    },
    {
      id: "against-the-king",
      year: 1687,
      kind: K.Controversy,
      reference: { ...macTutor, quote: "Be courageous and steady to the Laws" },
    },
    {
      id: "bentley",
      year: 1692,
      kind: K.Faith,
      reference: {
        ...bentley,
        quote:
          "such Principles as might work with considering men for the beleife of a Deity",
      },
    },
    {
      id: "mint",
      year: 1696,
      kind: K.Work,
      reference: {
        ...macTutor,
        quote: "particularly active in measures to prevent counterfeiting",
      },
    },
    {
      id: "royal-society",
      year: 1703,
      kind: K.Work,
      reference: {
        ...project,
        quote: "Elected President of the Royal Society, a post he holds",
      },
    },
    {
      id: "opticks",
      year: 1704,
      kind: K.Published,
      reference: { ...opticks, quote: firstCause },
    },
    {
      id: "knighted",
      year: 1705,
      kind: K.Work,
      reference: {
        ...macTutor,
        quote: "the first scientist to be so honoured for his work",
      },
    },
    {
      id: "general-scholium",
      year: 1713,
      kind: K.Published,
      reference: {
        ...scholium,
        quote: "we reverence and adore him on account of his dominion",
      },
    },
    {
      id: "died",
      year: 1727,
      kind: K.Died,
      reference: {
        ...abbey,
        quote: "he vindicated by his philosophy the majesty of God",
      },
    },
  ],
  gallery: {
    "1661-studied": [
      {
        src: `${UPLOAD}thumb/8/87/Trinity_College_Cambridge_1690.jpg/1280px-Trinity_College_Cambridge_1690.jpg`,
        source: `${FILE}Trinity_College_Cambridge_1690.jpg`,
      },
    ],
    "1643-born": [
      {
        src: `${UPLOAD}thumb/d/d3/Woolsthorpe_Manor.jpg/1280px-Woolsthorpe_Manor.jpg`,
        source: `${FILE}Woolsthorpe_Manor.jpg`,
      },
    ],
    "1687-published": [
      {
        src: `${UPLOAD}thumb/3/3e/Newton%27s_Principia_title_page.png/1280px-Newton%27s_Principia_title_page.png`,
        source: `${FILE}Newton%27s_Principia_title_page.png`,
      },
    ],
    "1704-published": [
      {
        src: `${UPLOAD}8/8d/Newton_Opticks_titlepage.jpg`,
        source: `${FILE}Newton_Opticks_titlepage.jpg`,
      },
    ],
    "1713-published": [
      {
        src: `${UPLOAD}4/41/NewtonsPrincipia.jpg`,
        source: `${FILE}NewtonsPrincipia.jpg`,
      },
    ],
  },
  denomination: {
    title:
      "The Newton Project, «Newton's Life and Work at a Glance», University of Oxford",
    url: "https://www.newtonproject.ox.ac.uk/his-life-and-work-at-a-glance",
    quote: "a convinced but secret unitarian",
  },
  detail: {
    contributions: [
      {
        reference: {
          ...macTutor,
          quote:
            "the eccentric orbits of comets, the tides and their variations",
        },
      },
      {
        reference: {
          ...macTutor,
          quote: "several years before its independent discovery by",
        },
      },
      {
        reference: {
          ...project,
          quote:
            "demonstrates the heterogeneity of white light through its separation by refraction",
        },
      },
      {
        reference: {
          ...macTutor,
          quote: "He therefore proposed and constructed a reflecting telescope",
        },
      },
    ],
    faith: [
      { reference: { ...project, quote: "draws up a list of his sins" } },
      {
        reference: {
          ...bentley,
          quote:
            "nothing can rejoyce me more then to find it usefull for that purpose",
        },
      },
      {
        reference: {
          ...scholium,
          quote: "This most beautiful System of the Sun, Planets and Comets",
        },
      },
      { reference: { ...opticks, quote: firstCause } },
    ],
    controversies: [
      {
        references: [
          { ...project, quote: "a convinced but secret unitarian" },
          { ...sep, quote: "Newton was a committed anti-Trinitarian" },
        ],
      },
      {
        references: [
          {
            ...macTutor,
            quote: "He wrote the official report of the committee",
          },
          {
            ...personalLife,
            quote: "campaign to destroy the reputation of Gottfried Leibniz",
          },
        ],
      },
    ],
  },
};
