import type { ScientistText } from "@scientist";
import { credits } from "../constants.js";
import { EnglishBible } from "../../bible/index.js";

const { en: credit } = credits;

export const en: ScientistText = {
  personal: {
    name: "Johannes Kepler",
    hook: "A frail child, a mother accused of witchcraft and a sky that refused to be a circle.",
    riddle:
      "I wrote one of the first science fiction stories, a trip to the " +
      "Moon, and had to defend my mother when she was accused of witchcraft.",
    portraitAlt: "Portrait of Johannes Kepler",
  },
  life: {
    born: {
      title: "Johannes arrives",
      place: "Weil der Stadt",
      story:
        "*Heinrich Kepler*, a mercenary soldier, and *Katharina Guldenmann* have their first child: " +
        "*Johannes*. He is born early and grows up frail. His grandfather is the town's mayor.",
    },
    smallpox: {
      title: "Smallpox nearly took him",
      place: "Weil der Stadt",
      story:
        "Heinrich goes off to fight other people's wars. Johannes, about three years old, *nearly dies of " +
        "smallpox*. He will later note that it left his *hands almost useless*.",
    },
    comet: {
      title: "A comet from on high",
      place: "Leonberg",
      story:
        "Johannes is five. His mother, Katharina, takes him to *a high place* to watch " +
        "*a great comet*. He will remember it all his life.",
    },
    tubingen: {
      title: "A pastor who looks at the sky",
      place: "Tübingen",
      story:
        "Thanks to a scholarship, the frail boy reaches the university to become a *pastor*. His professor " +
        "*Michael Mästlin* shows a few students an idea almost no one accepts: that of " +
        "[Copernicus](nicolaus-copernicus), with *the Sun at the center*. Johannes believes it is true.",
    },
    "graz-teacher": {
      title: "Calendars that come true",
      place: "Graz",
      story:
        "Before finishing theology, he accepts a post as a *mathematics teacher*. He also teaches " +
        "Virgil and prepares calendars. When his predictions come true, *he becomes famous*.",
    },
    "five-solids": {
      title: "Five perfect solids",
      place: "Graz",
      story:
        "One day he thinks he sees *the order behind the planets*: five perfect solids " +
        "nested between their spheres. He writes to Mästlin: «I wanted to be a theologian… Now, behold, " +
        "*God is praised* by my work even in astronomy».",
    },
    mysterium: {
      title: "The secret of the cosmos",
      place: "Tübingen",
      story:
        "Mästlin oversees the printing of the book, the *first openly Copernican one* since Copernicus. " +
        "Johannes becomes known overnight and sends it to *Tycho Brahe*, who is looking for an assistant.",
    },
    marriage: {
      title: "A home with early griefs",
      place: "Graz",
      story:
        "He marries *Barbara Müller*. Their first two children *die within months*.",
    },
    banished: {
      title: "Exile rather than silence",
      place: "Graz",
      story:
        "Protestants are ordered to convert or leave. Johannes *refuses* and is one of the sixty-one " +
        "men banished. He goes to work with *Tycho Brahe*, the best observer of the sky.",
    },
    "imperial-mathematician": {
      title: "Tycho's legacy",
      place: "Prague",
      story:
        "Working with Tycho is *very difficult*. But Tycho dies, and within two days Johannes is appointed " +
        "*imperial mathematician* to Emperor Rudolf II. He inherits Tycho's observations, which he will call " +
        "«this *gift of God*».",
    },
    "astronomia-nova": {
      title: "A thousand pages on Mars",
      place: "Heidelberg",
      story:
        "He fills nearly a thousand pages with calculations in his «war with Mars». A tiny discrepancy with " +
        "Tycho's data forces him to abandon circles: the orbit is *an ellipse* with the Sun at one " +
        "focus. He brings *physics to the heavens*.",
    },
    galileo: {
      title: "Reply to the starry messenger",
      place: "Prague",
      story:
        "Many doubt [Galileo](galileo-galilei)'s discoveries with the telescope. Johannes " +
        "backs them *in public*. He writes that geometry shines in *the mind of God*, and that sharing in it " +
        "is part of why man is his image.",
    },
    "darkest-year": {
      title: "The darkest year",
      place: "Prague",
      story:
        "Barbara falls gravely ill and their three children have smallpox. His favorite son, " +
        "*Friedrich*, dies, and then *Barbara dies*. The emperor who protected him is forced to abdicate.",
    },
    remarriage: {
      title: "Starting over",
      place: "Linz",
      story:
        "He starts again and marries *Susanna Reuttinger*. They have six children; *three die " +
        "young*. The local pastor denies him *communion*, and it pains him for years.",
    },
    "witch-trial": {
      title: "A son defends his mother",
      place: "Württemberg",
      story:
        "His mother, Katharina, is *accused of witchcraft*. The trial lasts years, and Johannes himself " +
        "leads *her defense*. In the end, she is set free.",
    },
    harmonices: {
      title: "The harmony of the world",
      place: "Linz",
      story:
        "While the book is at the printer he finds *his third law*: the one linking the size of each " +
        "orbit to its period. He writes that with it he builds «a tabernacle *to my God*».",
    },
    "rudolphine-tables": {
      title: "Tables that survive the fire",
      place: "Ulm",
      story:
        "A fire destroys much of the printing of his tables, and he finishes them far away. He is " +
        "told that to stay in the emperor's service he must become Catholic; he looks for *another patron*. " +
        "His tables will remain *accurate for decades*.",
    },
    died: {
      title: "I measured the heavens",
      place: "Regensburg",
      story:
        "He is owed years of salary. He travels to claim it, falls ill with fever and *dies far from home*. " +
        "The war erases his grave, but his epitaph remains: «I measured the heavens, now I measure *the " +
        "shadows of the Earth*». From his *three laws*, [Newton](isaac-newton) will deduce the law of gravity.",
    },
  },
  gallery: {
    "1601-work": [
      {
        alt: "Panoramic engraving of Prague Castle and the Malá Strana above the river",
        caption:
          "Prague Castle in the time of Rudolf II, engraving by Aegidius Sadeler, 1607.",
        credit: credit(),
      },
    ],
    "1613-family": [
      {
        alt: "Engraving of a city beside the Danube with a castle on the hill",
        caption:
          "View of Linz by Lucas van Valckenborch, published by Georg Hoefnagel, 1594.",
        credit: credit(),
      },
    ],
    "1630-died": [
      {
        alt: "Colored engraving of a walled city beside a river with a long stone bridge",
        caption:
          "View of Regensburg in Braun and Hogenberg's Civitates Orbis Terrarum, 1572.",
        credit: credit(),
      },
    ],
    "1596-published": [
      {
        alt: "Engraving of spheres and regular polyhedra nested one inside another",
        caption:
          "The nested Platonic solids model from the Mysterium Cosmographicum, 1596.",
        credit: credit(),
      },
    ],
    "1609-published": [
      {
        alt: "Printed Latin title page of an old book titled Astronomia nova",
        caption: "Title page of Astronomia nova, 1609.",
        credit: credit(),
      },
    ],
    "1627-published": [
      {
        alt: "Engraving of a columned temple where astronomers from different eras converse",
        caption:
          "Frontispiece of the Rudolphine Tables, engraved by Georg Köler, 1627.",
        credit: credit(),
      },
    ],
  },
  epilogue: {
    denomination: "Lutheran",
    reflection: [
      "Kepler was born premature, nearly died of smallpox at three and grew up with a father who abandoned the " +
        "family. He wanted to be a theologian, but was sent to teach mathematics. Banished from Graz for refusing " +
        "to renounce his faith, he lost his wife Barbara and several children, his own church denied him communion " +
        "and he had to defend his mother, accused of witchcraft. Even so he wrote: «Now, behold, God is praised by " +
        "my work even in astronomy».",
      "His life recalls that of *Job*, who lost his children (Job 1:18–19) and whom God himself, out of the " +
        "whirlwind, invited to look at the Pleiades and Orion (Job 38). Kepler married twice, buried several of " +
        "his children and died far from home, in Regensburg, claiming what he was owed; his grave disappeared in " +
        "the war. But he left his epitaph written: he measured the heavens, and his mind was *heavenly*.",
    ],
    verse: {
      text:
        "Canst thou bind the sweet influences of Pleiades, or loose the bands of Orion? Canst thou bring forth " +
        "Mazzaroth in his season? or canst thou guide Arcturus with his sons? Knowest thou the ordinances of " +
        "heaven? canst thou set the dominion thereof in the earth?",
      citation: "Job 38:31–33",
      translation: EnglishBible.KJV,
    },
  },
  detail: {
    biography: [
      "Johannes Kepler was born in 1571 in Weil der Stadt (Württemberg, Germany). His father was a mercenary soldier " +
        "who ended up abandoning the family. He was a frail, short-sighted child; according to his own notes, at " +
        "three smallpox nearly killed him. With scholarships from the Duke of Württemberg he studied at the Tübingen " +
        "seminary to become a Lutheran pastor.",
      "In 1594 he was sent to teach mathematics in Graz. In 1600 he was banished for refusing to become Catholic and " +
        "went to Prague to work with the astronomer Tycho Brahe; on Tycho's death, in 1601, he was appointed " +
        "imperial mathematician. In 1611 he lost his son Friedrich and his wife Barbara, and from Linz he had to " +
        "defend his mother, accused of witchcraft.",
      "He finished printing the Rudolphine Tables in Ulm in 1627. He was told he had to become Catholic to stay in " +
        "the emperor's service, and he did not. He died in Regensburg in 1630, where he had gone to claim the money " +
        "he was owed; his grave disappeared during the Thirty Years' War.",
    ],
    contributions: [
      "His Mysterium cosmographicum (1596) was the first fully Copernican book since Copernicus and made him " +
        "famous overnight.",
      "In Astronomia nova (1609), after years of calculations with Tycho's observations, he showed that Mars " +
        "moves in an ellipse with the Sun at one of its foci and sweeps out equal areas in equal times: his first " +
        "two laws.",
      "In Harmonices mundi (1619) he published his third law, which relates the time each planet takes to " +
        "go around the Sun to its mean distance.",
      "In optics he gave the first correct explanation of how the eye forms an inverted image on the " +
        "retina, and his design with two convex lenses became the astronomical telescope.",
      "His Rudolphine Tables (1627) remained accurate for decades, and that accuracy was itself " +
        "an argument for his laws.",
    ],
    faith: [
      "He was a Lutheran and wanted to be a theologian. In 1595 he wrote to his teacher Maestlin: «I wanted to be " +
        "a theologian; for a long time I was unhappy. Now, behold, God is praised by my work even in " +
        "astronomy» (J. V. Field's English translation).",
      "He did not renounce his faith to keep his post: in 1600 he was one of the 61 men banished from Graz " +
        "for refusing to convert.",
      "In Linz the Lutheran pastor denied him communion because he would not sign the Formula of Concord. Despite " +
        "his repeated pleas it was never restored to him, which caused him much pain.",
      "He wrote that geometry is «shining in the mind of God» and that «that share in it accorded to men is one " +
        "of the reasons that Man is the image of God» (1610).",
    ],
    controversies: [
      {
        title: "His mother's witchcraft trial",
        summary:
          "Between 1615 and 1620 his mother, Katharina, was tried for witchcraft in Württemberg. Kepler traveled " +
          "to lead her defense himself, and she was released in 1620.",
      },
      {
        title: "Did Kepler poison Tycho Brahe?",
        summary:
          "It is an accusation from popular fiction. The Stanford Encyclopedia calls it charlatanry and " +
          "notes that it is not even proven that Tycho died of poisoning.",
      },
    ],
  },
  quotes: [
    {
      quote: "Avus  Sebaldus,  consul  oppidi  imperialis  Wilae",
      from: "la",
      wording: "Grandfather Sebaldus, consul of the imperial town of Wila",
    },
    {
      quote: "Variolis  pene  enecatus  fui;  dein  duriter  habitus",
      from: "la",
      wording: "was almost killed by smallpox; then I was roughly treated",
    },
    {
      quote: "etiam  sum  in  locum  altum  a  matre",
      from: "la",
      wording: "I was also led to a high place by my mother",
    },
  ],
};
