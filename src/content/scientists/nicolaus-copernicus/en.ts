import type { ScientistText } from "@scientist";
import { credits } from "../constants.js";
import { EnglishBible } from "../../bible/index.js";

const { en: credit } = credits;

export const en: ScientistText = {
  personal: {
    name: "Nicolaus Copernicus",
    hook:
      "Fatherless at ten and a canon who was never a priest, " +
      "he took nearly thirty years to publish his idea.",
    riddle:
      "I was a doctor, an administrator and even wrote about bad coins, " +
      "but I'm remembered for moving the Earth away from the centre of the " +
      "universe.",
    portraitAlt: "Portrait of Nicolaus Copernicus",
  },
  life: {
    born: {
      title: "Nicolaus arrives",
      place: "Toruń, Royal Prussia",
      story:
        "Nicolaus is born into the home of *Nicolaus Koppernigk*, a copper merchant, and *Barbara " +
        "Watzenrode*, daughter of a prominent merchant family. He is the *youngest of four children*: two " +
        "boys and two girls.",
    },
    "father-dies": {
      title: "An uncle as a shield",
      place: "Toruń",
      story:
        "When Nicolaus is about ten, *his father dies*. His maternal uncle, *Lucas Watzenrode*, " +
        "a cleric who will become a bishop, takes the four children under his protection. He will decide " +
        "Nicolaus's education.",
    },
    "cathedral-school": {
      title: "First lessons at the cathedral",
      place: "Włocławek",
      story:
        "His uncle sends him to a *cathedral school* to receive a humanist education. It is the " +
        "first step of the career in the Church that Lucas plans for him.",
    },
    krakow: {
      title: "A Euclid with his signature",
      place: "Kraków",
      story:
        "He arrives at the university with his older brother, *Andreas*. He studies Latin, mathematics and " +
        "*astronomy*, and buys a Euclid and some *astronomical tables* that still exist, bearing his " +
        "signature. He leaves without a degree, which was common then.",
    },
    bologna: {
      title: "Law by day, sky by night",
      place: "Bologna",
      story:
        "His uncle sends him to study law, and he seems to be *short of money*. He lodges in the house of " +
        "the astronomer *Domenico Maria Novara*, perhaps the first mind he meets that dares to challenge " +
        "Ptolemy. He also learns *Greek*.",
    },
    aldebaran: {
      title: "The Moon hides a star",
      place: "Bologna",
      story:
        "He helps Novara with his observations. One night they watch the Moon pass in front of the " +
        "star *Aldebaran* and hide it. It is one of his first recorded observations of the sky.",
    },
    rome: {
      title: "An eclipse in the holy year",
      place: "Rome",
      story:
        "He travels with his brother Andreas for the *jubilee year*. There he lectures on mathematics and " +
        "astronomy, and observes a *lunar eclipse*.",
    },
    doctorate: {
      title: "A doctor at last",
      place: "Ferrara",
      story:
        "After studying *medicine*, he finally earns his *doctorate in canon law*. He already has a " +
        "secure post as a canon that will provide him a living for life.",
    },
    commentariolus: {
      title: "A handwritten secret",
      place: "Frombork",
      story:
        "He lives beside the cathedral and observes from *a tower*. He writes out by hand a booklet for " +
        "a few friends: the Earth spins on its axis and travels *around the Sun*. He promises a " +
        "larger work with the proofs.",
    },
    calendar: {
      title: "The calendar doesn't add up",
      place: "Frombork",
      story:
        "A Church council asks his advice on *reforming the calendar*. He replies by letter " +
        "that *the motions of the heavens* are not yet known precisely enough.",
    },
    olsztyn: {
      title: "Physician, administrator, defender",
      place: "Olsztyn",
      story:
        "His «spare time» is not quiet: he manages estates, works as a *physician* and writes " +
        "about currency. When the *Teutonic Knights* attack, he defends a castle.",
    },
    "never-priest": {
      title: "A canon, never a priest",
      place: "Frombork",
      story:
        "He is a canon, but *was never ordained a priest*. His bishop threatens to take away his income " +
        "if he doesn't. Nicolaus *still refuses*.",
    },
    rheticus: {
      title: "An unexpected disciple",
      place: "Frombork",
      story:
        "A young Lutheran professor, *Georg Joachim Rheticus*, travels to study with him and stays about " +
        "two years. Rheticus will say he *forced the venerable old man* to share his ideas sooner.",
    },
    "first-account": {
      title: "The first printed announcement",
      place: "Gdańsk",
      story:
        "Rheticus publishes the *first printed account* of his teacher's theory. Bishop " +
        "*Tiedemann Giese* and a cardinal also press Nicolaus: he must publish.",
    },
    "de-revolutionibus": {
      title: "The Sun at the center",
      place: "Nuremberg",
      story:
        "Copernicus *dedicates the book to Pope Paul III*. He writes that the Sun sits in the midst of all, " +
        "in the cosmos, «this *most beautiful temple*». Unsigned, someone adds a preface that says the " +
        "opposite of the book, and his friends protest.",
    },
    died: {
      title: "The book closes",
      place: "Frombork",
      story:
        "He dies after a stroke. It is said that he got to hold *his finished book* in his hands on his " +
        "deathbed. He doesn't see what follows: [Kepler](johannes-kepler) and " +
        "[Galileo](galileo-galilei) defend his idea, and the Earth *stops being the center*.",
    },
  },
  gallery: {
    "1473-born": [
      {
        alt: "Panoramic engraving of a walled city with towers and steeples on a riverbank",
        caption: "View of Toruń engraved by Matthäus Merian, 1641.",
        credit: credit(),
      },
    ],
    "1491-studied": [
      {
        alt: "Woodcut of a walled city with a castle, churches and towers on a hill",
        caption:
          "View of Kraków in Hartmann Schedel's Nuremberg Chronicle, 1493.",
        credit: credit(),
      },
    ],
    "1543-published": [
      {
        alt: "Diagram of concentric circles with the Sun at the center and the planets' orbits around it",
        caption:
          "The heliocentric system as it appears in De revolutionibus, 1543.",
        credit: credit(),
      },
      {
        alt: "Handwritten page in Latin with a hand-drawn diagram of concentric orbits",
        caption:
          "A page of the autograph manuscript of De revolutionibus with the heliocentric scheme.",
        credit: credit(),
      },
    ],
  },
  epilogue: {
    denomination: "Catholic (canon of Frombork)",
    reflection: [
      "Fatherless at ten, Copernicus grew up under the guardianship of his uncle Lucas, who mapped out a " +
        "career in the Church for him. He studied in Kraków, Bologna, Padua and Ferrara, and was a canon of " +
        "Frombork without ever being ordained a priest: he managed estates, defended a castle and tended the " +
        "sick. In his spare time he watched the sky from a tower, and for nearly thirty years he kept a bold " +
        "idea in manuscript: that the Earth goes around the *Sun*.",
      "His story somewhat recalls that of *Esther*, an orphan raised by a relative who took her as his own " +
        "daughter (Esther 2:7). Copernicus dedicated his book to Pope Paul III and warned against those who " +
        "would twist Scripture to judge what they did not understand. According to tradition, he received the " +
        "printed book on his deathbed, in 1543. The heavens he studied went on declaring the glory of their " +
        "Creator.",
    ],
    verse: {
      text: "The heavens proclaim the glory of God. The skies display his craftsmanship.",
      citation: "Psalm 19:1",
      translation: EnglishBible.NLT,
    },
  },
  detail: {
    biography: [
      "Nicolaus Copernicus was born in Toruń (now Poland) in 1473, the youngest of four children of a copper " +
        "merchant. His father died when he was about ten, and his uncle Lucas Watzenrode, who would become bishop " +
        "of Warmia, took charge of his education. He studied arts in Kraków, canon law in Bologna and medicine " +
        "in Padua, and earned his doctorate in canon law in Ferrara in 1503.",
      "Thanks to his uncle he became a canon of Frombork Cathedral, a Church post that gave him a living for " +
        "life, although he was never ordained a priest. He managed estates, defended Olsztyn Castle against the " +
        "Teutonic Knights (1520–1521), wrote on currency reform and worked as a physician.",
      "Around 1510–1514 he circulated among friends a short manuscript, the Commentariolus, with the idea that " +
        "the Earth goes around the Sun. His great book, De revolutionibus, was printed in Nuremberg in 1543, after " +
        "the young Lutheran professor Rheticus persuaded him to publish it. He died in Frombork that same year.",
    ],
    contributions: [
      "In the Commentariolus he summarized his system in seven principles: the Earth turns on its axis each day, " +
        "goes once around the Sun each year, and the apparent backward motion of the planets in the sky is an " +
        "effect of the Earth's own motion.",
      "De revolutionibus (1543) worked out, with all its mathematics, a universe centered on the Sun. It still " +
        "used circles and epicycles, but many astronomers admired its models, above all because it eliminated the " +
        "«equant», a device of Ptolemy's astronomy.",
      "In 1514 the Fifth Lateran Council asked his advice on calendar reform. He replied by letter " +
        "that the motions of the heavens were not yet known precisely enough.",
      "His work paved the way for Kepler, whose Mysterium cosmographicum (1596) was the first openly " +
        "heliocentric book after his own, and for Galileo's defense.",
    ],
    faith: [
      "He was a Catholic canon of the Frombork chapter all his adult life. In 1531 his bishop threatened to " +
        "take away his income if he was not ordained a priest, and still he was not.",
      "He dedicated De revolutionibus to Pope Paul III and, in the dedication, thanked Cardinal Nikolaus " +
        "Schönberg and Bishop Tiedemann Giese, who had encouraged him to publish.",
      "In that dedication he warned against «babblers» who, ignorant of mathematics, might judge his work " +
        "«badly distorting some passages of Scripture to their purpose».",
    ],
    controversies: [
      {
        title: "The preface he didn't write",
        summary:
          "The Lutheran theologian Andreas Osiander, who oversaw the end of the printing, added an unsigned " +
          "letter to the reader stating that the book's hypotheses «need not be true nor even probable». It " +
          "contradicted the book; Rheticus and Giese protested, and Kepler later revealed who had written it.",
      },
      {
        title: "Did the Church condemn him?",
        summary:
          "Not in his lifetime. According to the Stanford Encyclopedia, around 1600 there was no official Catholic " +
          "position on his system and it was not considered heresy. In 1616, in the context of the Galileo affair, " +
          "the Congregation of the Index suspended his book «until corrected».",
      },
    ],
  },
  quotes: [],
};
