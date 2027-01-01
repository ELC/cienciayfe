import type { ScientistText } from "@scientist";
import { credits } from "../constants.js";
import { EnglishBible } from "../../bible/index.js";

const { en: credit } = credits;

export const en: ScientistText = {
  personal: {
    name: "James Clerk Maxwell",
    hook: "At school they called him «Dafty». As a child he only wanted to know one thing: «What's the go o' that?».",
    riddle:
      "As a child I kept asking «how does that work?». As a grown-up I took the first colour photograph ever: a tartan ribbon.",
    portraitAlt: "Photograph of James Clerk Maxwell",
  },
  life: {
    born: {
      title: "James arrives",
      place: "Edinburgh",
      story:
        "His father, *John Clerk Maxwell*, is a lawyer with a taste for experiments; his mother is " +
        "*Frances Cay*. He grows up in the country asking about everything: «*What's the go o' that*?».",
    },
    "mother-died": {
      title: "What's the go o' that?",
      place: "Scotland",
      story:
        "His mother teaches him and shows him how to look *through nature to God*. She dies after an " +
        "operation without anesthesia. When he is told she is in heaven, eight-year-old James says: «Now " +
        "*she'll have no more pain*».",
    },
    ovals: {
      title: "Ovals with string",
      place: "Edinburgh",
      story:
        "At school his classmates call him *«Dafty»*. At fourteen he writes a paper on how to *draw " +
        "ovals* with string and pins, and a professor reads it before the learned society.",
    },
    "borrowed-apparatus": {
      title: "Borrowed apparatus",
      place: "Edinburgh",
      story:
        "Professor *James Forbes* lets him use the class apparatus for his own experiments. James takes " +
        "home books by *Newton* and Fourier.",
    },
    "glorify-god": {
      title: "To glorify God",
      place: "Cambridge",
      story:
        "He arrives with vast but *disorganized* knowledge. He writes to his friend *Lewis Campbell* that " +
        "he believes «man's chief end is *to glorify God* and to enjoy him for ever».",
    },
    "second-wrangler": {
      title: "Second among the best",
      place: "Cambridge",
      story:
        "He finishes *second* in the demanding mathematics exams, and ties for first place in a prize. " +
        "He begins to study [Faraday](michael-faraday)'s *lines of force*.",
    },
    "father-died": {
      title: "A father passes",
      place: "Aberdeen",
      story:
        "His father falls ill and *dies*. That same year James starts teaching as a *professor* at " +
        "another university.",
    },
    "saturn-rings": {
      title: "Rings made of particles",
      place: "Aberdeen",
      story:
        "He wins a prize with an essay on *Saturn's rings*: he says they must be made of many small " +
        "particles. Much later, the *Voyager probes* will prove him right.",
    },
    katherine: {
      title: "Katherine",
      place: "Aberdeen",
      story:
        "He marries *Katherine Dewar*, the daughter of the college principal. He writes to her: the more " +
        "we enter together into *the work of Christ*, the more room He will have to work His work in us.",
    },
    "workers-classes": {
      title: "Classes for working men",
      place: "London",
      story:
        "A friend beats him to another chair, and a newspaper doubts he can *explain*. James finds a post " +
        "where he teaches nine months a year, plus *evening classes for working men*.",
    },
    colors: {
      title: "Colors in a picture",
      place: "London",
      story:
        "He shows for the first time how to *reproduce colors* in a picture. In those years he also " +
        "calculates that electromagnetic effects travel *at the speed of light*.",
    },
    "light-wave": {
      title: "Light is a wave",
      place: "London",
      story:
        "He presents the equations of the electromagnetic field and concludes that *light itself* is an " +
        "electromagnetic wave. Afterwards he goes back to live *in the country*.",
    },
    laboratory: {
      title: "A laboratory to design",
      place: "Cambridge",
      story:
        "He *reluctantly* agrees to be the first professor of experimental physics at a new laboratory. " +
        "He *designs it* himself.",
    },
    "reading-faraday": {
      title: "Reading Faraday first",
      place: "Oxford",
      story:
        "He says that, before reading any mathematics on the subject, he *read all of Faraday*, and that " +
        "Faraday's way of thinking was mathematical too. Here *his equations* first appear complete.",
    },
    "great-works": {
      title: "Great are the works",
      place: "Cambridge",
      story:
        "Over the laboratory door he has a psalm carved in Latin: «*Great are the works of the Lord*, " +
        "pondered by all who delight in them».",
    },
    "learn-from-christ": {
      title: "Learning from Christ",
      place: "Cambridge",
      story:
        "He is invited to join a society that seeks to harmonize science and faith, and says no. He writes " +
        "that men of science *need to learn from Christ*, but that their attempts at harmony should not " +
        "receive *the stamp of a society*.",
    },
    died: {
      title: "No one more calmly",
      place: "Cambridge",
      story:
        "He dies at forty-eight, of the *same illness* as his mother. His doctor says no man ever met " +
        "death *more calmly*. From his equations come *radio*, television and Einstein's relativity.",
    },
  },
  gallery: {
    "1831-born": [
      {
        alt: "Engraving of Edinburgh seen from a hill with the ruins of a chapel in the foreground",
        caption:
          "Edinburgh from St Anthony's Chapel, engraving by William Miller after Stanfield, 1843.",
        credit: credit(),
      },
    ],
    "1850-studied": [
      {
        alt: "Colored engraving of the facade of a university college facing a street",
        caption:
          "Peterhouse (St. Peter's College), Cambridge, engraving published by Rudolph Ackermann, 1815.",
        credit: credit(),
      },
    ],
    "1856-family": [
      {
        alt: "Colored photograph of a granite university building with a tower",
        caption:
          "Marischal College, Aberdeen, in a photochrom from between 1890 and 1900.",
        credit: credit(),
      },
    ],
    "1861-discovery": [
      {
        alt: "Color photograph of a tartan ribbon tied in a bow",
        caption:
          "The tartan ribbon, the first color photograph made by the three-color method, 1861.",
        credit: credit(),
      },
    ],
  },
  epilogue: {
    denomination: "Church of Scotland (Presbyterian)",
    reflection: [
      "Maxwell grew up asking «What's the go o' that?». His mother taught him at home, encouraged him to look " +
        "through nature to the God of nature and, according to his biography, at eight he could recite all " +
        "of Psalm 119. That same year she died after an operation without anesthesia. At school they called " +
        "him «Dafty»; at fourteen he wrote his first scientific paper, and years later he concluded that " +
        "*light* is an electromagnetic disturbance.",
      "His life recalls that of *Timothy*, who from childhood knew the Holy Scriptures through the faith of " +
        "his mother and grandmother (2 Timothy 1:5; 3:15). Maxwell was an elder of his parish, had the words " +
        "that great are the works of the Lord carved on the door of his laboratory, and died at forty-eight, " +
        "of the same illness and at the same age as his mother. His doctor said no man ever met death more " +
        "calmly.",
    ],
    verse: {
      text: "Great are the works of the LORD; they are pondered by all who delight in them.",
      citation: "Psalm 111:2",
      translation: EnglishBible.NIV,
    },
  },
  detail: {
    biography: [
      "James Clerk Maxwell was born in Edinburgh in 1831 and grew up on the family estate of Glenlair, in " +
        "Scotland. As a child he kept asking how things worked. His mother died when he was eight. At fourteen " +
        "he wrote his first scientific paper, on how to draw ovals with string and pins.",
      "He studied at Edinburgh and at Cambridge, where he graduated second in mathematics in his year (1854). " +
        "He was a professor in Aberdeen, where he married Katherine Dewar, and then at King's College London " +
        "(1860–1865).",
      "In 1871 he became the first Cavendish Professor of Experimental Physics at Cambridge and designed the " +
        "Cavendish Laboratory. He died in Cambridge in 1879, aged 48, of the same illness as his mother, and " +
        "was buried at Parton, near Glenlair.",
    ],
    contributions: [
      "In 1865 he presented the equations of the electromagnetic field and concluded that light is an " +
        "electromagnetic wave.",
      "His Treatise on Electricity and Magnetism (1873) brought those equations together in fully developed " +
        "form.",
      "Together with Boltzmann, though independently, he founded the kinetic theory of gases.",
      "He showed that Saturn's rings must be made of many small particles (1857), something the Voyager " +
        "probes confirmed, and in 1861 he gave the first demonstration of color photography.",
      "In the preface to the Treatise he said that before reading any mathematics on electricity he read all " +
        "of Faraday's work, whose way of thinking he considered mathematical even though it used no symbols.",
    ],
    faith: [
      "He was a Presbyterian of the Church of Scotland: as laird of Glenlair he helped support the minister of " +
        "the parish of Corsock, and in 1863 he was made an elder of that congregation.",
      "In 1851 he wrote: «I believe, with the Westminster Divines […] that “Man's chief end is to glorify God " +
        "and to enjoy him for ever”».",
      "He had Psalm 111:2 carved in Latin over the door of the Cavendish Laboratory: «Great are the works of " +
        "the Lord».",
      "He wrote that scientifically minded Christians are bound to study science «that their view of the " +
        "glory of God may be as extensive as their being is capable of».",
    ],
    controversies: [],
  },
  quotes: [],
};
