import type { ScientistText } from "@scientist";
import { credits } from "../constants.js";
import { EnglishBible } from "../../bible/index.js";

const { en: credit } = credits;

export const en: ScientistText = {
  personal: {
    name: "Galileo Galilei",
    hook: "He thought of becoming a monk, polished his own lenses and ended up blind, confined to a villa near Florence.",
    riddle:
      "One of my fingers is on display in a museum in Florence, and I was among the first to see moons circling Jupiter.",
    portraitAlt: "Portrait of Galileo Galilei",
  },
  life: {
    born: {
      title: "Galileo arrives",
      place: "Pisa",
      story:
        "*Galileo* is the first child of *Vincenzo Galilei*, a lutenist and music theorist, and of " +
        "*Giulia Ammannati*, from a family of cloth merchants. Vincenzo tests his ideas by *hanging " +
        "weights from strings*.",
    },
    "stays-behind": {
      title: "A boy left behind",
      place: "Pisa",
      story:
        "His family moves and Galileo stays two years with *Muzio Tedaldi*, a relative of his mother. " +
        "Later he studies with some monks and thinks of *entering religious life*, but his father brings him home.",
    },
    medicine: {
      title: "Medicine without a calling",
      place: "Pisa",
      story:
        "His father wants him to be a *physician*, but Galileo never takes medicine seriously. A court " +
        "mathematician, *Ostilio Ricci*, teaches him Euclid and persuades Vincenzo to let him study " +
        "*mathematics*. Galileo leaves the university without a degree.",
    },
    balance: {
      title: "A small balance",
      place: "Florence",
      story:
        "He writes his *first scientific work*: a small balance to measure, using *Archimedes'* " +
        "method, how much a material weighs compared with water.",
    },
    padua: {
      title: "The happiest years",
      place: "Padua",
      story:
        "He wins a chair in mathematics. He will later call these *the happiest years* of his life.",
    },
    virginia: {
      title: "A daughter named Virginia",
      place: "Padua",
      story:
        "With *Marina Gamba*, whom he never marries, he has *Virginia*, then Livia and " +
        "Vincenzo. Both daughters will become nuns, and Virginia will take the name *Maria Celeste*.",
    },
    lenses: {
      title: "Hand-polished lenses",
      place: "Padua",
      story:
        "His friend *Paolo Sarpi* tells him about a Dutch spyglass. Galileo builds his own and learns " +
        "to *polish his own lenses*. He will always say he *didn't invent it*.",
    },
    "starry-messenger": {
      title: "The starry messenger",
      place: "Venice",
      story:
        "He sees *mountains on the Moon*, countless stars in the Milky Way and four moons around " +
        "Jupiter, which he names the *Medicean stars*. [Kepler](johannes-kepler) writes to support him.",
    },
    medici: {
      title: "In the service of the Medici",
      place: "Florence",
      story:
        "He leaves his chair to become *mathematician and philosopher* to Grand Duke *Cosimo II de' Medici*, " +
        "to whom he had dedicated his book.",
    },
    "jesuit-dinner": {
      title: "Dinner among astronomers",
      place: "Rome",
      story:
        "The Jesuit astronomers of the *Roman College* hold a dinner in his honor. He also joins " +
        "the *Accademia dei Lincei*.",
    },
    "two-truths": {
      title: "Two truths don't clash",
      place: "Florence",
      story:
        "One friar preaches against him and another denounces him. Galileo answers that *two truths cannot " +
        "contradict one another*: Scripture teaches *how one goes to heaven*, not how heaven goes. He doesn't " +
        "believe God gave us senses and reason *only to forgo their use*.",
    },
    admonished: {
      title: "Neither hold nor defend",
      place: "Rome",
      story:
        "[Copernicus](nicolaus-copernicus)'s book is suspended «until corrected». " +
        "Cardinal *Robert Bellarmine* warns Galileo *not to hold or defend* that idea.",
    },
    "urban-viii": {
      title: "A friend on the throne",
      place: "Rome",
      story:
        "His friend and patron *Maffeo Barberini* is elected pope as *Urban VIII*. Galileo has " +
        "six audiences with him and feels free to begin *a new book*.",
    },
    dialogue: {
      title: "Two systems face to face",
      place: "Florence",
      story:
        "Ill, he takes six years to write it. *Salviati* defends the Copernican idea against " +
        "*Simplicio*, an Aristotelian. His strongest argument, the one from the tides, *is wrong*.",
    },
    trial: {
      title: "Suspected of heresy",
      place: "Rome",
      story:
        "The pope halts the book's sale, and Galileo, ill, is put on trial. He is declared " +
        "*vehemently suspected of heresy* and abjures. His prison sentence is commuted to *house arrest*.",
    },
    "maria-celeste": {
      title: "Maria Celeste is gone",
      place: "Arcetri",
      story:
        "*Maria Celeste*, the daughter who sustained him, dies. Galileo is *shattered* and cannot work " +
        "for months.",
    },
    "two-new-sciences": {
      title: "The laws of motion",
      place: "Leiden",
      story:
        "Outside his country he publishes his great work on *motion*: falling bodies and the " +
        "path of projectiles. That year he goes *completely blind*.",
    },
    died: {
      title: "A gaze goes dark",
      place: "Arcetri",
      story:
        "Blind and under arrest, he describes a *pendulum clock* to his son. He dies near a young " +
        "[Robert Boyle](robert-boyle), who is passing through on his travels. His mechanics later captivates " +
        "[Newton](isaac-newton), and centuries later the Church admits *the errors in his case*.",
    },
  },
  gallery: {
    "1564-born": [
      {
        alt: "Woodcut of a walled city with towers, churches and a river",
        caption:
          "View of Pisa in Hartmann Schedel's Nuremberg Chronicle, 1493.",
        credit: credit(),
      },
    ],
    "1611-work": [
      {
        alt: "Engraving of a city with walls, domes and ancient ruins on the bank of a river",
        caption:
          "View of Rome in Abraham Saur's Theatrum Urbium, 1610 edition.",
        credit: credit(),
      },
    ],
    "1609-discovery": [
      {
        alt: "Two long wood and paper telescopes displayed in a museum case",
        caption:
          "Telescopes built by Galileo around 1610, at the Museo Galileo in Florence.",
        credit: credit("Zde, CC BY-SA 4.0"),
      },
    ],
    "1610-published": [
      {
        alt: "Printed Latin title page of an old book titled Sidereus nuncius",
        caption: "Title page of Sidereus nuncius, 1610.",
        credit: credit(),
      },
      {
        alt: "Drawings of the Moon in different phases with craters and shadows",
        caption:
          "Galileo's drawings of the Moon published in Sidereus nuncius, 1610.",
        credit: credit(),
      },
    ],
    "1632-published": [
      {
        alt: "Engraved frontispiece with three men talking next to the book's printed title page",
        caption:
          "Frontispiece and title page of the Dialogue Concerning the Two Chief World Systems, Florence, 1632.",
        credit: credit(),
      },
    ],
    "1633-controversy": [
      {
        alt: "Painting of Galileo standing before a tribunal of clergymen in a dark hall",
        caption:
          "Galileo before the Holy Office, painting by Joseph-Nicolas Robert-Fleury, 19th century.",
        credit: credit(),
      },
    ],
    "1638-published": [
      {
        alt: "Printed Italian title page with the emblem of a man picking fruit from a tree",
        caption:
          "Title page of the Discourses on Two New Sciences, Leiden, 1638.",
        credit: credit(),
      },
    ],
  },
  epilogue: {
    denomination: "Catholic",
    reflection: [
      "The son of a musician, Galileo considered religious life as a boy, studied medicine without conviction and " +
        "fell in love with Euclid and Archimedes. With a telescope whose lenses he polished with his own hands he " +
        "saw mountains on the Moon and moons around Jupiter, and he held that two truths cannot contradict one " +
        "another. Found «vehemently suspected of heresy», he spent his last years confined at Arcetri, where he " +
        "lost his daughter Sister Maria Celeste and then his sight.",
      "Blind, he still conceived a pendulum clock and described it to his son. His wish to be buried beside his " +
        "father in Santa Croce was fulfilled almost a century later, in 1737. His story recalls that of *Joseph*, " +
        "who asked that his bones be carried to the promised land and was obeyed generations later (Genesis 50:25; " +
        "Exodus 13:19). The man who taught us to lift our eyes to the sky ended up unable to see it.",
    ],
    verse: {
      text:
        "Lift up your eyes and look to the heavens: Who created all these? He who brings out the starry host " +
        "one by one and calls forth each of them by name. Because of his great power and mighty strength, not " +
        "one of them is missing.",
      citation: "Isaiah 40:26",
      translation: EnglishBible.NIV,
    },
  },
  detail: {
    biography: [
      "Galileo Galilei was born in Pisa in 1564, the first child of Vincenzo Galilei, a musician and music " +
        "theorist. As a boy he was educated by the Camaldolese monks of Vallombrosa, where he considered entering " +
        "religious life, until his father brought him home. He began medicine in Pisa, but switched to " +
        "mathematics and left the university without a degree in 1585.",
      "He taught at Padua from 1592. With Marina Gamba, whom he did not marry, he had three children; his two " +
        "daughters became nuns at Arcetri, the elder as Sister Maria Celeste. In 1609 he built his own telescope, " +
        "and in 1610 he became mathematician and philosopher to the Grand Duke of Tuscany.",
      "In 1633, after publishing his Dialogue, he was found «vehemently suspected of heresy» and spent the rest of " +
        "his life confined to his villa at Arcetri. There he wrote the Two New Sciences (1638), went blind and died " +
        "in 1642.",
    ],
    contributions: [
      "With his telescope he saw mountains on the Moon, that the Milky Way is made of countless stars, and " +
        "four moons orbiting Jupiter. He published it in Sidereus nuncius (1610).",
      "The phases of Venus and the sunspots he observed were strong, though not conclusive, evidence " +
        "for the Copernican system.",
      "His mechanics (the law of falling bodies, the parabolic path of projectiles, inertia), published " +
        "in the Two New Sciences (1638), is his main lasting contribution to physics.",
      "In 1641, already blind, he conceived a pendulum clock and described it to his son Vincenzio, who tried " +
        "to build it.",
    ],
    faith: [
      "He was a Catholic all his life. As a young man he considered religious life with the monks of Vallombrosa.",
      "In his Letter to the Grand Duchess Christina (1615) he argued that Scripture should not be read literally " +
        "when it contradicts demonstrated facts, because «two truths cannot contradict one another», and he drew " +
        "on Saint Augustine.",
      "In that letter he quoted a churchman, whom a note identifies as Cardinal Baronius: the intention of the " +
        "Holy Spirit is to teach us «how one goes to heaven, not how heaven goes».",
    ],
    controversies: [
      {
        title: "The 1633 trial",
        summary:
          "In 1616 Cardinal Bellarmine warned him not to hold or defend the Copernican theory. His Dialogue " +
          "(1632) clearly favored it, and in 1633 he was found «vehemently suspected of heresy» (not formally " +
          "convicted of heresy), abjured, and his prison sentence was commuted to house arrest.",
      },
      {
        title: "A war between science and faith?",
        summary:
          "His case later made him a supposed «martyr» in a war between science and religion, a reading the " +
          "Stanford Encyclopedia presents as a later interpretation. In 1992 John Paul II acknowledged that " +
          "the theological advisers in his case had erred.",
      },
      {
        title: "Legendary sayings and experiments",
        summary:
          "There is no evidence that he said «Eppur si muove» («and yet it moves») after abjuring: the phrase is " +
          "apocryphal. The experiment of dropping weights from the tower of Pisa is told by his first biographer, " +
          "Viviani, and historians doubt it.",
      },
    ],
  },
  quotes: [],
};
