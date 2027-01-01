import type { ScientistText } from "@scientist";
import { credits } from "../constants.js";
import { EnglishBible } from "../../bible/index.js";

const { en: credit } = credits;

export const en: ScientistText = {
  personal: {
    name: "Blaise Pascal",
    hook: "One night in 1654 he wrote «Fire» on a slip of paper and carried it sewn into his clothes until death.",
    riddle:
      "As a teenager I invented a calculator to help my father with his " +
      "taxes, and I also came up with one of the first buses in Paris.",
    portraitAlt: "Portrait of Blaise Pascal",
  },
  life: {
    born: {
      title: "Blaise arrives",
      place: "Clermont",
      story:
        "His father, *Étienne Pascal*, is a judge in a tax court and a fine mathematician. His " +
        "mother is *Antoinette Begon*. Blaise is the *only son*, between his sisters *Gilberte* and " +
        "*Jacqueline*.",
    },
    "mother-dies": {
      title: "A house without a mother",
      place: "Clermont",
      story:
        "Blaise is three years old when *his mother dies*. His health has been frail since he was very " +
        "small. Étienne decides to educate him *himself*.",
    },
    "secret-euclid": {
      title: "Euclid in secret",
      place: "Paris",
      story:
        "Blaise *never goes to school*. His father hides his mathematics books so that he will first " +
        "learn Latin and Greek. According to Gilberte, Blaise draws figures *with charcoal* on the floor " +
        "and works his way alone to one of Euclid's propositions; his father *gives him Euclid*.",
    },
    mersenne: {
      title: "A teenager among scholars",
      place: "Paris",
      story:
        "His father takes him to the meetings of the scholars in *Marin Mersenne*'s circle. At barely " +
        "sixteen, Blaise presents them a sheet of *geometry theorems*, which is printed.",
    },
    rouen: {
      title: "Following his father",
      place: "Rouen",
      story:
        "Étienne is appointed a *tax official* after a revolt, and Blaise follows him. " +
        "Gilberte says that from the age of eighteen he never spends *a day without pain*.",
    },
    calculator: {
      title: "Gears that add",
      place: "Rouen",
      story:
        "To help his father with the tax accounts, he designs *a calculating machine*. " +
        "He works on it for years: it will be one of *the first mechanical calculators*.",
    },
    conversion: {
      title: "A family converted",
      place: "Rouen",
      story:
        "Étienne injures his leg and is cared for by two men from a religious movement. The whole " +
        "family is changed. Blaise discovers, Gilberte says, that faith *requires living for God alone*.",
    },
    vacuum: {
      title: "Too much vacuum in his head",
      place: "France",
      story:
        "Blaise studies *the vacuum* and argues about it with the philosopher *René Descartes*. Descartes " +
        "writes that Pascal has «*too much vacuum in his head*».",
    },
    "puy-de-dome": {
      title: "Air weighs less up high",
      place: "Puy-de-Dôme",
      story:
        "He organizes an experiment with *barometers* at different heights on a mountain. It shows that " +
        "*air pressure drops* the higher you climb.",
    },
    "father-dies": {
      title: "His only teacher is gone",
      place: "France",
      story:
        "*Étienne dies*, the father who had been his only teacher. Blaise writes a letter to one of his " +
        "sisters about *the Christian meaning of death*.",
    },
    jacqueline: {
      title: "A sister behind the walls",
      place: "Port-Royal",
      story:
        "His sister *Jacqueline* enters a convent as a nun, though he *opposes it*. Blaise is left " +
        "alone and in poor health.",
    },
    fermat: {
      title: "Chance between two friends",
      place: "France",
      story:
        "Still bedridden, he corresponds with the mathematician *Pierre de Fermat* about games of chance. " +
        "Together they lay the foundations of *probability theory*.",
    },
    "night-of-fire": {
      title: "Night of fire",
      place: "Paris",
      story:
        "One night he writes on a slip of paper: «*Fire*. God of Abraham, God of Isaac, God of Jacob. Not of " +
        "the philosophers and the learned… Joy, joy, joy, *tears of joy*». He sews it into his " +
        "clothes and carries it with him *until his death*.",
    },
    "provincial-letters": {
      title: "Letters that make people laugh",
      place: "Paris",
      story:
        "His friend, the theologian *Antoine Arnauld*, is about to be censured. Blaise defends him with " +
        "eighteen letters signed with *a pseudonym*. They use *satire and ridicule* against the moral " +
        "teaching of the Jesuits.",
    },
    died: {
      title: "May God never abandon me",
      place: "Paris",
      story:
        "He organizes the *five-sol carriages*, coaches anyone can ride, and gives his share to " +
        "*the poor* who go hungry. He dies in great pain, at thirty-nine. His last " +
        "words: «*May God never abandon me*».",
    },
    pensees: {
      title: "Reasons of the heart",
      place: "Paris",
      story:
        "Among his papers are notes for *a defense of Christianity*: «the heart has " +
        "*its reasons, which reason does not know*». His arithmetical triangle, through John Wallis, leads " +
        "[Newton](isaac-newton) to the binomial theorem. This book makes him a major voice of " +
        "*Christian thought*.",
    },
  },
  gallery: {
    "1640-family": [
      {
        alt: "Engraving of a city with walls and bell towers beside the river Seine",
        caption:
          "View of Rouen in Abraham Saur's Theatrum Urbium, 1610 edition.",
        credit: credit(),
      },
    ],
    "1642-discovery": [
      {
        alt: "Brass box with toothed wheels and numbered windows on the lid",
        caption:
          "A Pascaline signed by Pascal in 1642, at the Musée des Arts et Métiers in Paris.",
        credit: credit("David Monniaux, CC BY-SA 3.0"),
      },
      {
        alt: "Brass mechanical calculator with toothed wheels on a black background",
        caption:
          "A Pascaline kept at the Conservatoire national des arts et métiers in Paris.",
        credit: credit("Rama, CC BY-SA 3.0 FR"),
      },
    ],
    "1648-discovery": [
      {
        alt: "Old book open in a display case, with its title page printed in French",
        caption:
          "Account of the great experiment on the equilibrium of liquids, Paris, 1648.",
        credit: credit("Francesco Bini, CC BY-SA 4.0"),
      },
    ],
  },
  epilogue: {
    denomination: "Catholic (linked to the Jansenism of Port-Royal)",
    reflection: [
      "Pascal lost his mother at three, never went to school and, according to his sister Gilberte, worked out " +
        "geometry theorems on his own by drawing with charcoal on the floor. He invented a calculator to " +
        "help his father, laid the foundations of probability with Fermat and, from the age of eighteen, he said, " +
        "never spent a day without pain. On the night of November 23, 1654, he wrote on a slip of paper that he " +
        "kept sewn into his clothes: «*Fire*. God of Abraham, God of Isaac, God of Jacob».",
      "His life recalls that of *Moses*, to whom God spoke from a burning bush and introduced himself with those " +
        "same words (Exodus 3). After that fire, Pascal gave to the poor even to the point of borrowing, and " +
        "gathered notes for a defense of Christianity that would become the *Pensées*. He died at thirty-nine; " +
        "his last words, according to Gilberte, were: «May God never abandon me».",
    ],
    verse: {
      text:
        "I am the God of your father—the God of Abraham, the God of Isaac, and the God of Jacob. When Moses " +
        "heard this, he covered his face because he was afraid to look at God.",
      citation: "Exodus 3:6",
      translation: EnglishBible.NLT,
    },
  },
  detail: {
    biography: [
      "Blaise Pascal was born in Clermont (France) in 1623. His mother died when he was three, and his father, " +
        "Étienne, a judge and mathematician, educated him himself at home, in Paris from 1631. According to his " +
        "sister Gilberte, as a child he rediscovered part of Euclid's geometry on his own, though she may have " +
        "exaggerated.",
      "At sixteen he presented an essay on conics, and soon after he designed a mechanical calculator to help " +
        "his father with the taxes. He was in poor health for most of his life. On the night of November 23, " +
        "1654, he had a religious experience that he wrote down on a slip of paper, the Memorial, which he kept " +
        "sewn into his clothes until his death.",
      "He wrote the Provincial Letters (1656–1657), organized a public carriage service and gave to the poor " +
        "even what he did not have. He died in Paris in 1662, aged 39; his notes for a defense of " +
        "Christianity were published in 1670 as the Pensées.",
    ],
    contributions: [
      "His Essay on Conics (1640), written at sixteen, included the «mystic hexagon» theorem of " +
        "projective geometry.",
      "The Pascaline, which he built between 1642 and 1645, is one of the first mechanical calculators.",
      "In his correspondence with Fermat (1654) he laid the foundations of probability theory, and his " +
        "study of the arithmetical triangle led, through Wallis, to Newton's binomial theorem.",
      "His barometer experiments on the Puy-de-Dôme (1648) showed that air pressure decreases with " +
        "height, and he formulated the law of fluid pressure that bears his name.",
    ],
    faith: [
      "He was a Catholic, close to the monastery of Port-Royal and to Jansenism; his sister Jacqueline entered " +
        "it as a nun in 1652.",
      "The Memorial begins: «Fire. God of Abraham, God of Isaac, God of Jacob. Not of the philosophers and " +
        "the learned. Certainty. Certainty. Feeling. Joy. Peace. God of Jesus Christ» (our translation).",
      "In the Pensées he wrote: «The heart has its reasons, which reason does not know».",
      "According to Gilberte, his last words were «May God never abandon me!» (our translation).",
    ],
    controversies: [
      {
        title: "The Provincial Letters",
        summary:
          "To defend the Jansenist theologian Antoine Arnauld, censured at the Sorbonne, he published under a " +
          "pseudonym 18 open letters that ridiculed the moral teaching of the Jesuits.",
      },
      {
        title: "The wager: a proof of God?",
        summary:
          "His famous «wager» is often presented as an argument to prove that God exists. The Stanford " +
          "Encyclopedia argues that it is written from a believer's perspective and does not aim to prove " +
          "God's existence.",
      },
    ],
  },
  quotes: [
    {
      quote: "ma mère, Antoinette Begon",
      from: "fr",
      wording: "my mother's was Antoinette Begon",
    },
    {
      quote: "aimer les pauvres avec tant de tendresse",
      from: "fr",
      wording: "love the poor with such tenderness",
    },
    {
      quote: "Certitude. Certitude. Sentiment. Joie. Paix",
      from: "fr",
      wording: "Certainty. Certainty. Feeling. Joy. Peace",
    },
    {
      quote: "Ce qui fut comme ses dernières paroles",
      from: "fr",
      wording: "like his last words",
    },
  ],
};
