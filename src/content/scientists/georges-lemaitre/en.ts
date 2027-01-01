import type { ScientistText } from "@scientist";
import { credits } from "../constants.js";
import { EnglishBible } from "../../bible/index.js";

const { en: credit } = credits;

export const en: ScientistText = {
  personal: {
    name: "Georges Lemaître",
    hook: "A soldier in the trenches, then a priest. Einstein found his big idea «abominable».",
    riddle:
      "Einstein told me my physics was «abominable». Years later he applauded my idea that the universe had a beginning.",
    portraitAlt: "Photograph of Georges Lemaître",
  },
  life: {
    born: {
      title: "Georges arrives",
      place: "Charleroi",
      story:
        "His father, *Joseph*, owns a glass factory; his mother is named *Marguerite*. Georges is " +
        "the eldest of three surviving children, in a devoutly Catholic family.",
    },
    "double-vocation": {
      title: "Priest and scientist",
      place: "Charleroi",
      story:
        "At nine he already feels a double calling: to be *a priest and a scientist*. With the " +
        "Jesuits, his talent for *mathematics* shows right away.",
    },
    "factory-fire": {
      title: "The factory in flames",
      place: "Brussels",
      story:
        "A fire destroys his father's factory and the family is left *on the brink of ruin*. " +
        "Joseph borrows money to pay his workers and finds another job. Georges changes schools.",
    },
    leuven: {
      title: "Better with numbers",
      place: "Leuven",
      story:
        "He reads Euclid in Greek and the great mathematicians in Latin. He does well in mathematics " +
        "and physics, *less so in engineering*.",
    },
    trenches: {
      title: "A volunteer in the trenches",
      place: "Yser",
      story:
        "War breaks out, and he and his brother *Jacques* volunteer. At the front he studies " +
        "*Poincaré*'s physics. He points out an error in the artillery manual and is accused of " +
        "insubordination. He receives the *Croix de Guerre*.",
    },
    doctorate: {
      title: "From engineer to mathematician",
      place: "Leuven",
      story:
        "On his return he trades engineering for *mathematics and physics*, and earns his doctorate " +
        "under *Charles de la Vallée Poussin*. The war left its mark, and he enters the *seminary*.",
    },
    ordained: {
      title: "A priest's hands",
      place: "Mechelen",
      story:
        "Cardinal *Désiré-Joseph Mercier* encourages him to keep studying *relativity*, and ordains " +
        "him a priest himself.",
    },
    eddington: {
      title: "Alongside Eddington",
      place: "Cambridge",
      story:
        "A scholarship takes him to study with the astronomer *Arthur Eddington*, who teaches him " +
        "stellar astronomy and *numerical methods*.",
    },
    america: {
      title: "Across the Atlantic",
      place: "United States",
      story:
        "He crosses the Atlantic and works at an observatory with *Harlow Shapley*. He also enrolls " +
        "in a *doctorate*.",
    },
    "expanding-universe": {
      title: "A growing universe",
      place: "Brussels",
      story:
        "Using Einstein's equations he proposes that *the universe is expanding*, and that galaxies " +
        "recede faster the farther away they are. He doesn't publicize the work, and *almost no one " +
        "reads it*.",
    },
    abominable: {
      title: "Abominable physics",
      place: "Brussels",
      story:
        "He walks through a park with *Albert Einstein*. Einstein approves the math, but says that, " +
        "physically, the idea strikes him as *completely abominable*.",
    },
    "self-translated": {
      title: "Translated by himself",
      place: "London",
      story:
        "He reminds Eddington of his work, and Eddington *promotes it*. Georges translates it himself " +
        "and decides to leave out his calculation of the expansion.",
    },
    "single-quantum": {
      title: "A single quantum",
      place: "London",
      story:
        "Eddington says the idea of a beginning is repugnant to him. Georges replies that all the " +
        "energy could have been in *a single quantum*. Before sending it, he crosses out a sentence: " +
        "God is *essentially hidden*.",
    },
    "most-beautiful": {
      title: "The most beautiful explanation",
      place: "Pasadena",
      story:
        "Einstein distrusts the idea because it reminds him too much of *creation*. Even so, after " +
        "hearing him, he says it is the *most beautiful* explanation of creation he has heard, perhaps " +
        "with a touch of irony.",
    },
    pope: {
      title: "Two paths before the pope",
      place: "Rome",
      story:
        "The pope had spoken as if science confirmed creation. Georges always distinguishes the " +
        "*natural beginning* from theological creation, and intervenes with the pope. His next speech " +
        "*does not repeat* that idea.",
    },
    computer: {
      title: "A machine that calculates",
      place: "Leuven",
      story:
        "He brings his university's first *electronic computer* and programs it himself. Numerical " +
        "calculation absorbs him *to the very end*.",
    },
    academy: {
      title: "Head of the Academy",
      place: "Vatican City",
      story:
        "He is named *president of the Pontifical Academy of Sciences*. He defends the *two paths* " +
        "to truth, that of science and that of Revelation.",
    },
    died: {
      title: "A history for the universe",
      place: "Leuven",
      story:
        "As he lies gravely ill, his successor *Odon Godart* tells him the *background radiation* of " +
        "the universe has been detected, and he thanks him for the news. Today the law of expansion " +
        "bears his name and, as his archives say, Lemaître *gave the universe a history*.",
    },
  },
  gallery: {
    "1911-studied": [
      {
        alt: "Postcard of a large Gothic church with a tram in the square in front",
        caption:
          "St. Peter's Church in Leuven on a postcard from between 1912 and 1914.",
        credit: credit(),
      },
    ],
  },
  epilogue: {
    denomination: "Catholic (priest)",
    reflection: [
      "By the age of nine, according to the Leuven archives, Lemaître already felt a double calling: priest " +
        "and scientist. He saw his family on the brink of ruin after the fire at his father's factory, fought " +
        "in the trenches of the Yser and studied physics between his battery's positions. The war left its " +
        "mark: he entered the seminary, was ordained a priest and, in 1927, proposed that the universe is " +
        "*expanding*. Einstein approved his calculations, but found his physics «abominable».",
      "He always distinguished the natural beginning of the universe from the creation theology speaks of, " +
        "and liked to recall that science and Revelation are two paths to the truth. In a crossed-out draft he " +
        "wrote that God is essentially hidden, words that recall Isaiah's cry before the God who hides himself " +
        "(Isaiah 45:15). Already very ill, he learned that the echo of that beginning, the cosmic background " +
        "radiation, had been found, and he was grateful for the news.",
    ],
    verse: {
      text: "Truly you are a God who has been hiding himself, the God and Savior of Israel.",
      citation: "Isaiah 45:15",
      translation: EnglishBible.NIV,
    },
  },
  detail: {
    biography: [
      "Georges Lemaître was born in Charleroi (Belgium) in 1894 into a devout Catholic family, and studied with " +
        "the Jesuits. He began engineering at Leuven in 1911, but in 1914 he volunteered, fought on the Yser and " +
        "received the Croix de Guerre with palms.",
      "After the war he earned a doctorate in mathematics (1920), entered the seminary of Mechelen and was " +
        "ordained a priest in 1923. He studied with Arthur Eddington at Cambridge and then at Harvard and MIT.",
      "From 1927 he was a professor at Leuven. He presided over the Pontifical Academy of Sciences from 1960 and " +
        "brought his university its first electronic computer. He died in Leuven in 1966, shortly after learning " +
        "of the discovery of the cosmic background radiation.",
    ],
    contributions: [
      "In 1927, using Einstein's equations, he proposed that the universe is expanding, and deduced that " +
        "galaxies recede at a speed proportional to their distance, two years before Hubble.",
      "In a letter to Nature (1931) he proposed that the world had a beginning in which all its energy was " +
        "«packed in a few or even in a unique quantum».",
      "Unlike Einstein, he defended the cosmological constant and sought a quantum origin for it, something " +
        "that anticipates today's «dark energy».",
      "In 2018 the International Astronomical Union recommended calling the expansion law the «Hubble–Lemaître " +
        "law» in his honor.",
    ],
    faith: [
      "He was a Catholic priest of the Archdiocese of Mechelen, ordained in 1923, and a member of a priestly " +
        "fraternity, «Les Amis de Jésus», whose members took religious vows.",
      "He liked to recall that there are «two paths» to the truth, that of science and that of Revelation, " +
        "and he defended the autonomy of both.",
      "In the draft of his 1931 letter he wrote, and then crossed out, that whoever believes in a supreme " +
        "being «believes also that God is essentially hidden».",
    ],
    controversies: [
      {
        title: "Pius XII and the beginning of the universe",
        summary:
          "In 1951 Pius XII said that science seemed to have witnessed the initial «Fiat lux», though he made clear " +
          "that this was not absolute proof of creation. According to Lemaître's archives, he successfully " +
          "intervened so that the pope would stop linking the two; a historian of the Vatican Observatory notes " +
          "that the content of that conversation is unknown.",
      },
      {
        title: "Did Hubble steal the discovery?",
        summary:
          "The English translation of his 1927 paper left out his calculation of the expansion rate. Mitton " +
          "notes that Lemaître translated it himself and that the Royal Astronomical Society asked for only " +
          "part of the text. The accusation of plagiarism against Hubble has no support.",
      },
    ],
  },
  quotes: [
    {
      quote: "sia riuscita a farsi testimone di quel primordiale",
      from: "it",
      wording: "witness to that primordial",
    },
  ],
};
