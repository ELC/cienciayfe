import type { ScientistText } from "@scientist";
import { credits } from "../constants.js";
import { EnglishBible } from "../../bible/index.js";

const { en: credit } = credits;

export const en: ScientistText = {
  personal: {
    name: "Michael Faraday",
    hook: "The son of a poor blacksmith and a bookbinder's apprentice, he read the books he was given to bind.",
    riddle:
      "I left school at 13 to bind books, and became a scientist by secretly reading the ones I was supposed to be sewing.",
    portraitAlt: "Photograph of Michael Faraday",
  },
  life: {
    born: {
      title: "Michael arrives",
      place: "Newington Butts, London",
      story:
        "His father, *James*, is a blacksmith in poor health; his mother, *Margaret Hastwell*, is a " +
        "farmer's daughter. Michael is the *third child*. The family is poor and belongs to a small church, " +
        "the *Sandemanians*.",
    },
    newspapers: {
      title: "Newspapers door to door",
      place: "London",
      story:
        "At school he barely learned to read, write and count. At thirteen he starts work " +
        "*delivering newspapers* for the bookseller *George Riebau*.",
    },
    apprentice: {
      title: "Books to read and to bind",
      place: "London",
      story:
        "Riebau takes him on as an apprentice bookbinder. Michael binds books and *reads them*: he " +
        "loves some *conversations on chemistry* and an encyclopedia's articles on electricity.",
    },
    "brother-pays": {
      title: "A brother pays the fee",
      place: "London",
      story:
        "His older brother, *Robert*, also a blacksmith, pays his fee for some science lectures. " +
        "There he meets *lifelong friends*.",
    },
    "davy-notes": {
      title: "Notes that ask for a job",
      place: "London",
      story:
        "A customer gives him tickets to hear the chemist *Humphry Davy*. Michael writes up his notes, " +
        "binds them and sends them to Davy, asking him for *a job in science*.",
    },
    "chemical-assistant": {
      title: "A harsh mistress",
      place: "London",
      story:
        "Davy warns him that science is *a harsh mistress*. But when his assistant is dismissed, he " +
        "hires Michael as *chemical assistant*.",
    },
    continent: {
      title: "The Continent with Davy",
      place: "Europe",
      story:
        "He tours the Continent with Davy and meets *Ampère* and *Volta*. He also has to act as a " +
        "*servant*, which brings friction with Davy's wife.",
    },
    sarah: {
      title: "Sarah",
      place: "London",
      story:
        "He marries *Sarah Barnard*, the daughter of an elder of his church. He will say that nothing " +
        "contributed more to *his earthly happiness*.",
    },
    confession: {
      title: "Between me and my God",
      place: "London",
      story:
        "A month later he makes his *confession of faith* in public, without telling Sarah first. " +
        "According to his biographers, when she asks him why, he replies: «That is *between me and my God*».",
    },
    rotation: {
      title: "Something that turns",
      place: "London",
      story:
        "He discovers how to make something turn with *electricity and magnetism*. It is the principle " +
        "of the *electric motor*.",
    },
    "christmas-lectures": {
      title: "Science for Christmas",
      place: "London",
      story:
        "He creates *Christmas lectures* for children and young people. They are still given today, and " +
        "are even broadcast *on television*.",
    },
    induction: {
      title: "A magnet that makes current",
      place: "London",
      story:
        "He writes to a friend that he thinks he has got hold of something good, though «it may be *a " +
        "weed* instead of a fish». It is *electromagnetic induction*: a moving magnet produces a current.",
    },
    "lines-of-force": {
      title: "Lines of force",
      place: "London",
      story:
        "He collects years of papers *at a moderate price*. His books have no equations: he thinks in " +
        "*lines of force*. The effort costs him his health, and for a while he barely does research.",
    },
    "weeks-out": {
      title: "A few weeks out",
      place: "London",
      story:
        "His church excludes him from communion for a few weeks, for *absolutely private* reasons that " +
        "have nothing to do with a conflict between *his faith and his science*.",
    },
    "thinking-well": {
      title: "Thinking well",
      place: "London",
      story:
        "Before Prince Albert, he speaks about how to think well. He says he has never seen anything " +
        "incompatible between what man can know and *those higher things* concerning his future.",
    },
    "science-over-money": {
      title: "Science more than money",
      place: "London",
      story:
        "He is offered the presidency of the Royal Society and *says no*. He writes that he always loved " +
        "*science more than money*.",
    },
    house: {
      title: "A house as a gift",
      place: "Hampton Court",
      story:
        "Queen Victoria gives him *a house* for his last years. His niece *Jane* looks after him. He " +
        "writes: «I bow before Him who is *Lord of all*».",
    },
    died: {
      title: "Silence and a plain gravestone",
      place: "Hampton Court",
      story:
        "He dies sitting in his armchair and is buried *in silence*, under a plain gravestone. His " +
        "induction turns electricity into a *powerful technology*, and [Maxwell](james-clerk-maxwell) " +
        "gives mathematical form to his lines of force.",
    },
  },
  gallery: {
    "1812-studied": [
      {
        alt: "Columned facade of a building on a London street with carriages",
        caption:
          "The Royal Institution on Albemarle Street, painting by Thomas Hosmer Shepherd, around 1838.",
        credit: credit(),
      },
    ],
    "1813-work": [
      {
        alt: "Engraving of a laboratory with furnaces, tables and chemical apparatus",
        caption: "The Royal Institution laboratory in 1819.",
        credit: credit(),
      },
    ],
    "1821-discovery": [
      {
        alt: "Drawing of two vessels with magnets and wires connected to a battery",
        caption:
          "Faraday's drawing of his electromagnetic rotation experiment, 1821.",
        credit: credit(),
      },
    ],
    "1826-work": [
      {
        alt: "Engraving of Faraday speaking before a packed lecture theater",
        caption:
          "Faraday gives a Christmas Lecture at the Royal Institution, December 27, 1855.",
        credit: credit(),
      },
    ],
    "1831-discovery": [
      {
        alt: "Drawing of an iron ring with two coils of wire wound around it",
        caption:
          "Faraday's induction ring, with two coils on an iron core, 1831.",
        credit: credit(),
      },
      {
        alt: "Painting of Faraday working among apparatus in a laboratory with shelves",
        caption:
          "Faraday in his laboratory at the Royal Institution, painting by Harriet Moore, 19th century.",
        credit: credit(),
      },
    ],
    "1858-family": [
      {
        alt: "Brick facade of a Georgian house facing a green",
        caption:
          "Faraday House, on Hampton Court Green, the house the Queen gave him; present-day photo.",
        credit: credit("AndyScott, CC BY-SA 4.0"),
      },
    ],
  },
  epilogue: {
    denomination: "Sandemanian",
    reflection: [
      "The son of a sickly blacksmith, Faraday left school barely able to read, write and count. As an " +
        "apprentice bookbinder he read the books that passed through his hands, attended Davy's lectures and " +
        "sent him his bound notes asking for a job. Without mathematics, he discovered electromagnetic " +
        "induction. A month after marrying Sarah he made his confession of faith in his small church; to " +
        "her, so the story goes, he said: «That is between me and my God».",
      "His life recalls that of *Bezalel*, the craftsman whom God filled with wisdom and understanding to " +
        "work with his hands (Exodus 31:1–5). Faraday was twice an elder of his congregation, loved science " +
        "more than money and, at the end of his life, wrote that he waited patiently for the time and manner " +
        "in which God would release him. He died sitting in his armchair and was buried in silence, under a " +
        "gravestone bearing his name and two dates.",
    ],
    verse: {
      text:
        "But God chose the foolish things of the world to shame the wise; God chose the weak things of the " +
        "world to shame the strong. God chose the lowly things of this world and the despised things—and the " +
        "things that are not—to nullify the things that are, so that no one may boast before him.",
      citation: "1 Corinthians 1:27–29",
      translation: EnglishBible.NIV,
    },
  },
  detail: {
    biography: [
      "Michael Faraday was born in 1791 in Newington Butts, then a village near London. His father was a " +
        "blacksmith in frail health and the family was poor. They belonged to the Sandemanians, a small " +
        "Christian church, and he barely went to school.",
      "At fourteen he was apprenticed to a bookbinder and read the scientific books that passed through his " +
        "hands. In 1812 he attended lectures by Humphry Davy and sent him his bound notes, and in 1813 Davy " +
        "hired him as an assistant at the Royal Institution, where he worked for the rest of his life.",
      "In 1821 he married Sarah Barnard. In 1858 Queen Victoria gave him a house at Hampton Court, where he " +
        "died in 1867. He was buried in the Sandemanian plot of Highgate Cemetery, under a plain gravestone.",
    ],
    contributions: [
      "In 1821 he discovered electromagnetic rotation, the principle of the electric motor.",
      "In 1831 he discovered electromagnetic induction, the principle of the transformer and the generator, " +
        "which made it possible to turn electricity into a powerful technology.",
      "He thought in terms of «lines of force» and fields, an idea to which James Clerk Maxwell gave " +
        "mathematical form.",
      "He collected his papers in Experimental Researches in Electricity; the first volume (1839) gathered " +
        "the first fourteen series published in the Royal Society's Philosophical Transactions.",
      "With William Whewell he coined words such as electrode, anode, cathode and ion, and at the Royal " +
        "Institution he founded the Christmas Lectures for young people (1826), which are still given.",
    ],
    faith: [
      "He was a Sandemanian, a church that took the Bible as its only guide and had unpaid elders. In 1821 " +
        "he made his confession of faith before the congregation, and he was an elder twice (1840–1844 and " +
        "1860–1864).",
      "In 1844 he wrote to Ada Lovelace: «There is no philosophy in my religion. I am of a very small and " +
        "despised sect of Christians […] and our hope is founded on the faith that is in Christ».",
      "In an 1854 lecture he cited Romans 1:20 and said he had never seen anything incompatible between " +
        "those things of man which can be known by the spirit of man within him and those higher things " +
        "concerning his future.",
    ],
    controversies: [
      {
        title: "His separation from the church in 1844",
        summary:
          "In 1844 he ceased to be an elder and was excluded from communion for a few weeks. Gladstone says " +
          "the reason was known only to those involved; his niece Jane Barnard denied that it had anything to " +
          "do with a conflict between his faith and his science.",
      },
      {
        title: "The 1835 pension",
        summary:
          "He turned down a government pension after Lord Melbourne spoke of such pensions in terms he found " +
          "offensive (Tyndall recalls the word «humbug»). He accepted it when Melbourne wrote him a " +
          "conciliatory letter.",
      },
    ],
  },
  quotes: [],
};
