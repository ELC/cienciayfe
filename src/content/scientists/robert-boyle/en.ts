import type { ScientistText } from "@scientist";
import { credits } from "../constants.js";
import { EnglishBible } from "../../bible/index.js";

const { en: credit } = credits;

export const en: ScientistText = {
  personal: {
    name: "Robert Boyle",
    hook: "A thunderstorm in Geneva made him think Judgment Day had come. That night he made a promise.",
    riddle:
      "I was the fourteenth child in my family, and I put a bell in a jar with no air just to prove it would go silent.",
    portraitAlt: "Portrait of Robert Boyle",
  },
  life: {
    born: {
      title: "Robert arrives",
      place: "Lismore, Ireland",
      story:
        "Robert is the *fourteenth of fifteen children* of *Richard Boyle*, Earl of Cork, who arrived with " +
        "very little and built one of the greatest fortunes of his time. His mother, *Catherine Fenton*, dies " +
        "when he is very young. He is raised far away, by a *wet nurse in the country*.",
    },
    eton: {
      title: "A passion for learning",
      place: "Eton",
      story:
        "When he is just over eight, his father sends him to school with his brother *Francis*. A storm " +
        "forces them back on their first crossing: Robert will call it an *omen*. The headmaster, " +
        "*John Harrison*, gives him a *strong passion for learning*.",
    },
    thunderstorm: {
      title: "Thunder in the night",
      place: "Geneva",
      story:
        "He travels around Europe with a tutor. One night he is woken by *thunder so loud* that he thinks " +
        "Judgment Day has come. He promises that, if he survives, he will live *more religiously and " +
        "watchfully*, and from that day he dates *his conversion*.",
    },
    galileo: {
      title: "A famous neighbor says goodbye",
      place: "Florence",
      story:
        "While he lives in that city, [Galileo](galileo-galilei) dies very close by. Robert notes the " +
        "event, and studies the work of the *famous Galileo*.",
    },
    stranded: {
      title: "Far away and penniless",
      place: "Geneva",
      story:
        "A rebellion in Ireland eats up his father's fortune, and the money sent to him *never arrives*. " +
        "Robert lives on his tutor's credit, and his father *dies*. To get home he will have to sell some " +
        "jewels.",
    },
    "air-pump": {
      title: "Air made into an experiment",
      place: "Oxford",
      story:
        "With his assistant *Robert Hooke* he builds an *air pump*. He shows that sound doesn't travel " +
        "without air, and that *flame and life* need it.",
    },
    "royal-society": {
      title: "Among the founders",
      place: "London",
      story:
        "He is one of the *founding members* of the Royal Society. On the list of founders his name comes " +
        "*second*, after the president.",
    },
    "sceptical-chymist": {
      title: "The sceptical chemist",
      place: "London",
      story:
        "A sceptical character, *Carneades*, challenges the chemists' ideas about the elements. Boyle " +
        "writes that he loves *chemical experiments*, but that he tells them apart from the theories.",
    },
    "boyles-law": {
      title: "Pressure and volume",
      place: "Oxford",
      story:
        "In an appendix he publishes the relationship between *the pressure and the volume* of a gas: " +
        "when one goes up, the other goes down. Today it is called *Boyle's law*.",
    },
    katherine: {
      title: "Under Katherine's roof",
      place: "London",
      story:
        "He moves into the house of his sister *Katherine*, Lady Ranelagh. She is the same sister who " +
        "teased him as a boy over *some plums* he had eaten. They will live together for the rest of his life.",
    },
    oaths: {
      title: "A conscience without oaths",
      place: "London",
      story:
        "He is offered the presidency of the Royal Society. He turns it down: his *conscience* doesn't " +
        "allow him to take the *oaths* the post requires.",
    },
    "christian-virtuoso": {
      title: "The Christian scholar",
      place: "London",
      story:
        "He is worried by the growing unbelief among scholars. He writes that *esteeming experience and " +
        "venerating religion* can go together, and that studying nature is studying *the work of God*.",
    },
    "boyle-lectures": {
      title: "Eight sermons a year",
      place: "London",
      story:
        "He adds to his will an income to pay for *eight sermons a year* defending the Christian faith " +
        "against unbelievers, without getting into *quarrels among Christians*.",
    },
    died: {
      title: "A week after her",
      place: "London",
      story:
        "He and Katherine are very ill; she dies first and he *does not survive her by more than a " +
        "week*. He is remembered as the *father of experimental philosophy*, and [Newton](isaac-newton) " +
        "cites «Mr. Boyle's vacuum» in his great work.",
    },
  },
  gallery: {
    "1627-born": [
      {
        alt: "Engraving of a battlemented castle above a wooded ravine by a river",
        caption:
          "Lismore Castle, engraving from the Dublin Penny Journal, 1835, two centuries later.",
        credit: credit(),
      },
    ],
    "1635-studied": [
      {
        alt: "Bird's-eye engraving of a college with courtyards, a Gothic chapel and gardens",
        caption:
          "Bird's-eye view of Eton College engraved by David Loggan, 1690.",
        credit: credit(),
      },
    ],
    "1660-published": [
      {
        alt: "Engraving of a large glass sphere mounted on a cylinder with a crank and a wooden stand",
        caption:
          "Boyle's air pump, engraving from New Experiments Touching the Spring of the Air (1661 ed.).",
        credit: credit(),
      },
    ],
    "1661-published": [
      {
        alt: "Printed English title page of an old book titled The Sceptical Chymist",
        caption: "Title page of The Sceptical Chymist, 1661.",
        credit: credit(),
      },
    ],
  },
  epilogue: {
    denomination: "Anglican",
    reflection: [
      "The fourteenth child of one of the richest men of his age, Boyle grew up far from his parents, " +
        "lost his mother early and at twelve set off on a journey through Europe. One summer night in Geneva, " +
        "woken by a storm he took for Judgment Day, he promised that, if he survived, he would live more " +
        "piously; from then on he dated his *conversion*. He was in Florence when Galileo died, and was " +
        "stranded abroad when the Irish rebellion ate up the family fortune.",
      "His life recalls that of *Jacob*, who far from home made a vow at Bethel: if God kept him on the " +
        "way, the Lord would be his God (Genesis 28:20–21). Boyle saw the study of nature as a religious " +
        "duty, declined to preside over the Royal Society because he could not in conscience take the oaths, " +
        "and left lectures in his will to defend the Christian faith. He died a week after his sister " +
        "Katherine, with whom he had lived for more than twenty years.",
    ],
    verse: {
      text:
        "For since the creation of the world God's invisible qualities—his eternal power and divine " +
        "nature—have been clearly seen, being understood from what has been made, so that people are " +
        "without excuse.",
      citation: "Romans 1:20",
      translation: EnglishBible.NIV,
    },
  },
  detail: {
    biography: [
      "Robert Boyle was born in 1627 in Lismore (Ireland), the fourteenth of the fifteen children of Richard " +
        "Boyle, Earl of Cork, one of the richest men of his time. He studied at Eton from the age of eight and " +
        "then traveled around Europe with a tutor; he was living in Florence when Galileo died, in 1642.",
      "Around 1654–1656 he settled in Oxford and joined John Wilkins's circle. He never held a university " +
        "post. With his assistant Robert Hooke he built an air pump, and in 1660 he was one of the founders " +
        "of the Royal Society.",
      "From 1668 he lived in London in the house of his sister Katherine, Lady Ranelagh. He died barely a " +
        "week after her, at the end of December 1691, and was buried at St Martin-in-the-Fields.",
    ],
    contributions: [
      "With the air pump he showed that sound does not travel through a vacuum and that both flame and " +
        "life need air (1660).",
      "In 1662 he published the law that bears his name: at constant temperature, the pressure of a gas " +
        "and its volume are inversely proportional.",
      "In The Sceptical Chymist (1661) he questioned both Aristotle's four elements and the alchemists' " +
        "three principles, and proposed that matter is made of small particles.",
      "He championed the experimental method, which by the early 18th century had become the dominant way " +
        "of studying nature; that is why he is called «the father of experimental philosophy».",
    ],
    faith: [
      "He was an Anglican. As a teenager in Geneva, a night storm made him think Judgment Day had come; he " +
        "promised that his life would be «more religiously and watchfully employed» and, as he wrote, from " +
        "that day he dated his conversion.",
      "In The Christian Virtuoso (1690) he argued that «a great Esteem of Experience, and a high Veneration " +
        "for Religion» are compatible in one and the same person.",
      "He wrote that the more wonderful things are discovered in the works of nature, the more proofs are " +
        "found that there is a God.",
      "In his will he funded yearly sermons defending Christianity against unbelievers, «not descending " +
        "lower to any controversies, that are among Christians»: the Boyle Lectures.",
    ],
    controversies: [],
  },
  quotes: [],
};
