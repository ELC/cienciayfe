import type { ScientistText } from "@scientist";
import { credits } from "../constants.js";
import { EnglishBible } from "../../bible/index.js";

const { en: credit } = credits;

export const en: ScientistText = {
  personal: {
    name: "Isaac Newton",
    hook: "He was born so small he could have fit in a quart pot. As a young man he wrote God a list of his sins.",
    riddle:
      "I poked a needle behind my own eye to study light, and years later " +
      "I hunted down counterfeiters as head of the Royal Mint.",
    portraitAlt: "Portrait of Isaac Newton",
  },
  life: {
    born: {
      title: "Isaac arrives",
      place: "Woolsthorpe",
      story:
        "His father, also *Isaac*, a farmer who cannot sign his name, dies three months before he is " +
        "born. His mother, *Hannah Ayscough*, will tell him he was *so tiny* he could fit in a quart pot.",
    },
    "mother-leaves": {
      title: "A mother who leaves",
      place: "Woolsthorpe",
      story:
        "Hannah marries *Barnabas Smith*, a minister, and goes to live with him. Isaac, aged three, " +
        "stays with *his grandmother*. As a young man he will list among his sins threatening to *burn " +
        "their house* down.",
    },
    farm: {
      title: "A badly run farm",
      place: "Woolsthorpe",
      story:
        "Smith dies and Hannah returns with *three small children*. She takes him out of school to run " +
        "the farm, and he *is a disaster*. His headmaster and his uncle persuade her to send him to university.",
    },
    cambridge: {
      title: "A student who serves",
      place: "Cambridge",
      story:
        "He enters as a *student who serves* others to pay for his studies. He nearly ignores the " +
        "curriculum and reads [Boyle](robert-boyle) and the mechanics of [Galileo](galileo-galilei). In " +
        "his notebook he writes: my best friend is *truth*.",
    },
    sins: {
      title: "Sins in code",
      place: "Cambridge",
      story:
        "He goes through a *religious crisis*. In shorthand he writes a list of sins addressed to God, " +
        "such as «Setting my heart on money learning pleasure *more than Thee*».",
    },
    plague: {
      title: "The plague and gravity",
      place: "Woolsthorpe",
      story:
        "The plague closes the university and he goes home. He lays the foundations of *calculus*, " +
        "shows that white light is *a mixture of colors* and, with [Kepler](johannes-kepler)'s laws, " +
        "works out how gravity weakens with distance. [Pascal](blaise-pascal)'s triangle leads him to " +
        "the *binomial theorem*.",
    },
    "lucasian-chair": {
      title: "His teacher's chair",
      place: "Cambridge",
      story:
        "His teacher *Isaac Barrow* recommends him to succeed him in the *Lucasian chair* of mathematics.",
    },
    "light-dispute": {
      title: "A fight over light",
      place: "Cambridge",
      story:
        "He publishes his theory of *light and colors*. *Robert Hooke*'s criticism sets off a bitter " +
        "fight that lasts for years.",
    },
    halley: {
      title: "A question from Halley",
      place: "Cambridge",
      story:
        "The astronomer *Edmond Halley* asks him what orbit a body follows under gravity. Newton answers " +
        "at once: *an ellipse*. Halley persuades him to write out the full theory.",
    },
    principia: {
      title: "The laws of the universe",
      place: "London",
      story:
        "Halley *pays for the printing*. The same laws explain falling bodies, comets, the tides and the " +
        "Moon. Outside his country, at first, *few are convinced*.",
    },
    "against-the-king": {
      title: "Standing firm before the king",
      place: "Cambridge",
      story:
        "The king wants the university to grant a degree without the required oaths. Newton opposes it " +
        "and writes: «Be courageous and *steady to the Laws*».",
    },
    bentley: {
      title: "To believe in a Deity",
      place: "Cambridge",
      story:
        "He writes to the theologian *Richard Bentley* that, when writing his work, he had in mind " +
        "principles that would help people believe *in a Deity*: «nothing can *rejoyce me more*».",
    },
    mint: {
      title: "Counterfeiter hunter",
      place: "London",
      story:
        "After a nervous breakdown, he leaves the university for the *Royal Mint*. First he is Warden " +
        "and then Master, and he pursues *counterfeiters* vigorously.",
    },
    "royal-society": {
      title: "At the head of the scholars",
      place: "London",
      story:
        "His rival Hooke dies, and Newton is elected *President of the Royal Society*. He will be " +
        "re-elected *every year* until his death.",
    },
    opticks: {
      title: "Light taken apart",
      place: "London",
      story:
        "Now he finally tells everything he knows about light. In later editions he writes that science " +
        "seeks causes until it reaches *the very first Cause*, «which certainly *is not mechanical*».",
    },
    knighted: {
      title: "Sir Isaac",
      place: "England",
      story:
        "Queen *Anne* knights him. He is the first scientist to receive that honor *for his work*.",
    },
    "general-scholium": {
      title: "A closing devoted to God",
      place: "England",
      story:
        "He adds a closing section about God: this most beautiful system of the Sun, planets and comets " +
        "could only come from *an intelligent and powerful Being*. We reverence him and *adore him*.",
    },
    died: {
      title: "A procession of scholars",
      place: "Kensington",
      story:
        "He chairs his last meeting, falls ill and dies at eighty-four, *never having married*. The " +
        "members of the Royal Society follow his coffin, and his monument says he vindicated *the majesty " +
        "of God*. His laws explain by the same rules the fall of a stone and *the orbit of the Moon*.",
    },
  },
  gallery: {
    "1661-studied": [
      {
        alt: "Bird's-eye engraving of a college with a large courtyard, a gatehouse and a library",
        caption:
          "Bird's-eye view of Trinity College, Cambridge, engraved by David Loggan, 1690.",
        credit: credit(),
      },
    ],
    "1643-born": [
      {
        alt: "Two-story stone house with a tiled roof and a garden in front",
        caption:
          "Woolsthorpe Manor, Newton's birthplace, in a present-day photo.",
        credit: credit("Hel-hama, CC BY-SA 3.0"),
      },
    ],
    "1687-published": [
      {
        alt: "Printed Latin title page reading Philosophiae Naturalis Principia Mathematica",
        caption:
          "Title page of the first edition of the Principia, London, 1687.",
        credit: credit(),
      },
    ],
    "1704-published": [
      {
        alt: "Printed English title page reading Opticks",
        caption: "Title page of the first edition of Opticks, 1704.",
        credit: credit(),
      },
    ],
    "1713-published": [
      {
        alt: "Printed page of the Principia with handwritten notes and corrections",
        caption:
          "Newton's own copy of the Principia, with his handwritten corrections for the 2nd edition.",
        credit: credit("CC0"),
      },
    ],
  },
  epilogue: {
    denomination: "Anglican (with private anti-Trinitarian beliefs)",
    reflection: [
      "Newton was born three months after his father's death, so small that, as his mother told it, he " +
        "could have fit in a quart pot. Raised by his grandmother, at nineteen he wrote God a list of his " +
        "sins. In the plague years, withdrawn to Woolsthorpe, he laid the foundations of calculus and " +
        "optics; with the *Principia* he showed that the same laws govern falling bodies and the paths of " +
        "planets and comets.",
      "He wrote that he had composed his work with an eye to principles that would lead thoughtful men to " +
        "believe in a Deity. He studied Scripture all his life and, in private, rejected the doctrine of " +
        "the Trinity. His life recalls that of *Solomon*, to whom God gave wisdom to speak of trees, animals " +
        "and birds (1 Kings 4:29–33). He was buried in Westminster Abbey, whose monument remembers him for " +
        "having vindicated by his philosophy the majesty of God.",
    ],
    verse: {
      text: "It is the glory of God to conceal a thing: but the honour of kings is to search out a matter.",
      citation: "Proverbs 25:2",
      translation: EnglishBible.KJV,
    },
  },
  detail: {
    biography: [
      "Isaac Newton was born in Woolsthorpe (England) on Christmas Day 1642 by the calendar of the time " +
        "(4 January 1643 by today's). His father had died months earlier, and his mother, on remarrying, " +
        "left him with his grandmother. He entered Trinity College, Cambridge, in 1661.",
      "During the plague years (1665–1667), at home, he laid the foundations of calculus and discovered " +
        "that white light is a mixture of colors. He was Lucasian Professor at Cambridge from 1669, and in " +
        "1687 he published the Principia, encouraged and funded by Edmond Halley.",
      "From 1696 he worked at the Royal Mint, presided over the Royal Society from 1703 until his death " +
        "and was knighted in 1705. He died in Kensington in 1727 and was buried in Westminster Abbey.",
    ],
    contributions: [
      "The Principia (1687) set out the laws of motion and universal gravitation, which explained by the " +
        "same laws falling bodies, the orbits of planets and comets, and the tides.",
      "He developed calculus («fluxions») in 1665–1666, independently of Leibniz.",
      "In Opticks (1704) he explained that white light is a mixture of rays that are refracted " +
        "differently, each with its own color.",
      "His reflecting telescope and his studies of light founded modern optics.",
    ],
    faith: [
      "In 1662 he wrote a list of his sins addressed to God, among them «Setting my heart on money " +
        "learning pleasure more than Thee».",
      "In 1692 he wrote to Richard Bentley that, when writing the Principia, he had sought principles " +
        "that would help thoughtful men believe in a Deity, and that «nothing can rejoyce me more then to " +
        "find it usefull for that purpose».",
      "In the General Scholium he wrote that «This most beautiful System of the Sun, Planets and Comets, " +
        "could only proceed from the counsel and dominion of an intelligent and powerful Being».",
      "In Opticks he held that natural philosophy must go from effects to causes «till we come to the " +
        "very first Cause, which certainly is not mechanical».",
    ],
    controversies: [
      {
        title: "His anti-Trinitarian beliefs",
        summary:
          "Studying the Bible and the Church Fathers, he concluded that the doctrine of the Trinity was an " +
          "error introduced in the fourth century. The Newton Project calls him «a convinced but secret " +
          "unitarian», and the Stanford Encyclopedia «a committed anti-Trinitarian». He kept these ideas " +
          "within a small circle and refused the last sacraments.",
      },
      {
        title: "The calculus dispute with Leibniz",
        summary:
          "Both claimed the invention of calculus. Newton himself wrote the Royal Society's supposedly " +
          "impartial report on the matter and then reviewed it anonymously.",
      },
    ],
  },
  quotes: [],
};
