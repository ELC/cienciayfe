import type { ScientistText } from "@scientist";
import { credits } from "../constants.js";
import { EnglishBible } from "../../bible/index.js";

const { en: credit } = credits;

export const en: ScientistText = {
  personal: {
    name: "Gregor Mendel",
    hook:
      "Too shy to be a parish priest and without a teaching degree, " +
      "he found his place in a monastery garden.",
    riddle:
      "I failed the exam to become a teacher twice, so I started growing peas in a garden… tens of thousands of them.",
    portraitAlt: "Photograph of Gregor Mendel",
  },
  life: {
    born: {
      title: "Johann arrives",
      place: "Heinzendorf, Silesia",
      story:
        "His name is *Johann*. His parents, *Anton* and *Rosine*, are peasants. Anton teaches him to " +
        "*graft* fruit trees. Johann is the second of five children, and a roof tile at home reads: " +
        "«*Thy will be done*».",
    },
    tutoring: {
      title: "Lessons to pay for lessons",
      place: "Opava",
      story:
        "His teacher *Thomas Makitta* sees his talent, and his mother persuades his father to pay for " +
        "school. At the gymnasium Johann supports himself by *tutoring*.",
    },
    "father-injured": {
      title: "A log and a wounded father",
      place: "Heinzendorf",
      story:
        "A log *crushes his father* during the forced labor owed to the lord. Anton can no longer " +
        "help him pay for school.",
    },
    "studying-poor": {
      title: "Studying on little",
      place: "Olomouc",
      story:
        "He studies *on very little money*. A nervous illness sends him home for months and costs him " +
        "a year. He will write that his sad youth taught him *to work*.",
    },
    theresia: {
      title: "Theresia's gift",
      place: "Heinzendorf",
      story:
        "His father sells the farm to his sister Veronika's husband. His younger sister, *Theresia*, " +
        "gives up part of her dowry so Johann can keep studying. He will later pay for *her children's " +
        "education*.",
    },
    "new-name": {
      title: "A new name",
      place: "Brno",
      story:
        "His professor *Friedrich Franz* recommends him: «in my subject he is *almost the best*». He " +
        "takes the name *Gregor*. Abbot *Cyril Napp* is already wondering what is inherited, and how.",
    },
    ordained: {
      title: "Among scholars and monks",
      place: "Brno",
      story:
        "He is ordained a priest. At the abbey he lives among scholars such as the philosopher " +
        "*Matouš Klácel*, his mentor, and the composer *Pavel Křížkovský*.",
    },
    teaching: {
      title: "From the sickbed to the classroom",
      place: "Znojmo",
      story:
        "As a parish priest he fails: *unconquerable shyness* paralyzes him beside the sick. So Napp " +
        "sends him to *teach* at a school.",
    },
    "failed-exam": {
      title: "An exam that slips away",
      place: "Austrian Empire",
      story:
        "He sits the exam to become a full teacher and *fails natural history*, which he had taught himself.",
    },
    vienna: {
      title: "Physics with Doppler",
      place: "Vienna",
      story:
        "The abbey pays for his studies. The bishop allows it as long as he doesn't stray from *his " +
        "vocation*. He learns physics from *Christian Doppler* and botany from *Franz Unger*.",
    },
    "pea-varieties": {
      title: "Thirty-four peas",
      place: "Brno",
      story:
        "He teaches physics and natural history at a school. In the abbey garden he tests *34 pea " +
        "varieties* to see which ones breed true.",
    },
    "counting-seeds": {
      title: "Counting every seed",
      place: "Brno",
      story:
        "He falls ill during his second exam and *never earns the degree*. But he starts crossing " +
        "peas and *counting every seed*.",
    },
    "three-to-one": {
      title: "Almost three to one",
      place: "Brno",
      story:
        "He reads his work at two meetings of a natural science society. Of 7,324 seeds, 5,474 are " +
        "round and 1,850 wrinkled: almost *three to one*.",
    },
    "unread-paper": {
      title: "A paper nobody reads",
      place: "Brno",
      story:
        "He writes that *some courage* is needed for such a long labor, but that it is «the only right " +
        "way». He sends the paper to the botanist *Carl Nägeli*, who *doesn't understand it*.",
    },
    abbot: {
      title: "He would send a telegram",
      place: "Brno",
      story:
        "Napp dies, and he is elected *abbot*. Earlier he had written to his brother-in-law that, if " +
        "elected, which «I hardly venture to hope», he would send *a telegram*.",
    },
    "tax-dispute": {
      title: "Not paying what is unjust",
      place: "Brno",
      story:
        "He refuses to pay a tax on monasteries, even when the abbey's lands are *seized*. He regrets " +
        "having to *neglect his plants and his bees*.",
    },
    died: {
      title: "The beautiful and the good",
      place: "Brno",
      story:
        "Shortly before he dies he says that, despite bitter moments, *the beautiful and the good* " +
        "prevailed. A former pupil plays the organ at his funeral. Years later his work is rediscovered, " +
        "and Mendel becomes *the father of genetics*.",
    },
  },
  gallery: {
    "1843-faith": [
      {
        alt: "Entrance gate to an old monastery",
        caption:
          "The gate of the Augustinian abbey in Brno, which Mendel entered; present-day photo.",
        credit: credit("Dominik Matus, CC BY-SA 4.0"),
      },
      {
        alt: "Lithograph of a city with church towers and a fortress on a hill",
        caption: "View of Brno (Brünn) by Franz Xaver Sandmann, around 1850.",
        credit: credit(),
      },
    ],
    "1856-discovery": [
      {
        alt: "Stone foundations of a greenhouse in a garden",
        caption:
          "The foundations of Mendel's greenhouse at the Brno abbey; present-day photo.",
        credit: credit("Misa.jar, CC BY-SA 3.0"),
      },
    ],
    "1865-discovery": [
      {
        alt: "Handwritten pages in German displayed in a glass case",
        caption:
          "Mendel's original manuscript of his experiments on plant hybrids.",
        credit: credit("MusoBrno, CC BY-SA 4.0"),
      },
    ],
    "1866-published": [
      {
        alt: "Printed page in German titled Versuche über Pflanzen-Hybriden",
        caption:
          "First page of Versuche über Pflanzen-Hybriden, published in 1866.",
        credit: credit(),
      },
    ],
  },
  epilogue: {
    denomination: "Catholic (Augustinian friar)",
    reflection: [
      "The son of peasants who owed unpaid labor to their lord, Mendel learned from his father to graft " +
        "trees. He studied amid poverty and illness, partly because his sister Theresia gave up part of " +
        "her dowry, and entered the Augustinian abbey in Brno. He failed as a parish priest because of his " +
        "shyness with the sick and never earned his teaching degree; but in the monastery garden he crossed " +
        "peas for eight years and counted their *seeds*.",
      "His work was almost ignored in his lifetime, and as abbot he spent his last years in a bitter dispute " +
        "over the monastery's taxes. His story recalls that of *Joseph*, forgotten by the cupbearer he had " +
        "helped (Genesis 40:23) until his time came. Shortly before he died he said that, although he had " +
        "lived through many bitter moments, the beautiful and the good had prevailed. Sixteen years later, " +
        "the world rediscovered his laws.",
    ],
    verse: {
      text: "Let us not become weary in doing good, for at the proper time we will reap a harvest if we do not give up.",
      citation: "Galatians 6:9",
      translation: EnglishBible.NIV,
    },
  },
  detail: {
    biography: [
      "Johann Mendel was born in July 1822 in Heinzendorf (now Hynčice, Czech Republic), the son of peasants. " +
        "His father taught him to graft fruit trees. He paid his way through school by tutoring, and his " +
        "younger sister, Theresia, gave up part of her inheritance so he could keep studying.",
      "In 1843 he entered the Augustinian Abbey of St. Thomas in Brno, where he took the name Gregor; he was " +
        "ordained a priest in 1847. His shyness with the sick made him fail as a parish priest, so his abbot " +
        "sent him to teach and, from 1851 to 1853, to study science at the University of Vienna.",
      "From 1856 to 1863 he crossed peas in the abbey garden, and he published his results in 1866. In 1868 he " +
        "was elected abbot. He died in Brno in 1884; his work, almost ignored in his lifetime, was rediscovered " +
        "in 1900.",
    ],
    contributions: [
      "He studied heredity trait by trait, counting how many plants showed each character in each " +
        "generation. For example, of 7,324 seeds, 5,474 were round and 1,850 wrinkled: a ratio of " +
        "2.96 to 1.",
      "He proposed that characters depend on hereditary elements in pairs that separate when reproductive " +
        "cells form, what we now call genes and meiosis.",
      "Using the Mirabilis plant, he showed that a single pollen grain is enough for fertilization (1870).",
      "After their rediscovery in 1900, his experiments became the foundation of modern genetics.",
    ],
    faith: [
      "He was an Augustinian friar, a Catholic priest and, from 1868, abbot of St. Thomas in Brno.",
      "The bishop of Brno allowed him to study in Vienna on the condition that he not stray from his vocation.",
      "In the outline of a late sermon he preached that the world's injustice is overcome «by the eternal " +
        "glory and omnipotence of God».",
      "Months before he died he told a novice: «Although I have had to live through many bitter moments, I " +
        "must admit with gratitude that the beautiful and good prevailed».",
    ],
    controversies: [
      {
        title: "Data too good to be true?",
        summary:
          "In 1936 the statistician Ronald Fisher argued that his results fit expectations better than chance " +
          "allows. An analysis by Franklin and others (2008) concluded that no fraud need be assumed to explain " +
          "it, although the close fit still lacks a complete explanation.",
      },
      {
        title: "The dispute over the monastery tax",
        summary:
          "From 1874 he refused to pay a tax on monasteries, even when the abbey's property was seized in 1876.",
      },
    ],
  },
  quotes: [],
};
