import { Field } from "../disciplinaryField.js";
import { newton } from "./images/index.js";
import { FILE, PD, RVR1960, UPLOAD, commons } from "./constants.js";
import { LifeEventKind as K, type Scientist } from "../types.js";

const newtonMacTutor = {
  title:
    "J. J. O'Connor y E. F. Robertson, Isaac Newton (MacTutor, University of St Andrews)",
  url: "https://mathshistory.st-andrews.ac.uk/Biographies/Newton/",
};

const newtonProject = {
  title:
    "The Newton Project, Newton's Life and Work at a Glance (University of Oxford)",
  url: "https://www.newtonproject.ox.ac.uk/his-life-and-work-at-a-glance",
};
const newtonConduitt = {
  title:
    "John Conduitt, memorandos sobre la vida de Newton, Keynes Ms. 130.03 (The Newton Project)",
  url: "https://www.newtonproject.ox.ac.uk/view/texts/normalized/THEM00166",
};
const newtonBentley = {
  title:
    "Isaac Newton, carta a Richard Bentley, 10 de diciembre de 1692 (The Newton Project)",
  url: "https://www.newtonproject.ox.ac.uk/view/texts/normalized/THEM00254",
};
const newtonScholium = {
  title:
    "Isaac Newton, General Scholium, trad. Andrew Motte (1729; The Newton Project)",
  url: "https://www.newtonproject.ox.ac.uk/view/texts/normalized/NATP00056",
};
const newtonOpticks = {
  title: "Isaac Newton, Opticks, 4.ª ed. (Londres, 1730; Project Gutenberg)",
  url: "https://www.gutenberg.org/cache/epub/33504/pg33504-images.html",
};
const newtonAbbey = {
  title: "Westminster Abbey, Sir Isaac Newton (Commemorations)",
  url: "https://www.westminster-abbey.org/abbey-commemorations/commemorations/sir-isaac-newton",
};
const newtonPersonal = {
  title:
    "The Newton Project, Isaac Newton's Personal Life (University of Oxford)",
  url: "https://www.newtonproject.ox.ac.uk/his-personal-life",
};
const newtonSep = {
  title:
    "Andrew Janiak, Newton's Philosophy (Stanford Encyclopedia of Philosophy, 2021)",
  url: "https://plato.stanford.edu/entries/newton-philosophy/",
};

export const isaacNewton: Scientist = {
  slug: "isaac-newton",
  personal: {
    name: "Isaac Newton",
    born: 1643,
    died: 1727,
    field: Field.Physics,
    hook: "Nació tan pequeño que habría cabido en una jarra. De joven escribió a Dios la lista de sus pecados.",
    portrait: {
      src: newton,
      alt: "Retrato de Isaac Newton",
      attribution: commons(
        "Portrait_of_Sir_Isaac_Newton,_1689_(brightened).jpg",
      ),
    },
  },
  editorial: { verified: true, featured: true },
  life: [
    {
      year: 1643,
      kind: K.Born,
      title: "Llega Isaac",
      place: "Woolsthorpe",
      story:
        "Su padre, también *Isaac*, un granjero que no sabe firmar, muere tres meses antes de que " +
        "nazca. Su madre, *Hannah Ayscough*, le contará que era *tan chiquito* que cabía en una jarra.",
      reference: {
        ...newtonConduitt,
        quote: "he was so little they could haue put him into a quart pot",
      },
    },
    {
      year: 1646,
      kind: K.Family,
      title: "Una madre que se va",
      place: "Woolsthorpe",
      story:
        "Hannah se casa con *Barnabas Smith*, un pastor, y se va a vivir con él. Isaac, de tres años, " +
        "queda con *su abuela*. De joven anotará entre sus pecados haber amenazado con *quemarles la casa*.",
      reference: {
        ...newtonProject,
        quote: "Hannah Newton marries Barnabas Smith",
      },
    },
    {
      year: 1653,
      kind: K.Family,
      title: "Una granja mal llevada",
      place: "Woolsthorpe",
      story:
        "Muere Smith y Hannah vuelve con *tres hijos pequeños*. Lo saca de la escuela para que maneje " +
        "la granja, y él *es un desastre*. Su director y su tío la convencen de mandarlo a la universidad.",
      reference: {
        ...newtonProject,
        quote: "Perhaps wilfully, proves thoroughly incompetent",
      },
    },
    {
      year: 1661,
      kind: K.Studied,
      title: "Un estudiante que sirve",
      place: "Cambridge",
      story:
        "Entra como *estudiante que sirve* a otros para pagarse los estudios. Casi ignora el programa " +
        "y lee a [Boyle](robert-boyle) y la mecánica de [Galileo](galileo-galilei). En su cuaderno anota: " +
        "mi mejor amiga es *la verdad*.",
      reference: { ...newtonMacTutor, quote: "my best friend is truth" },
    },
    {
      year: 1662,
      kind: K.Faith,
      title: "Pecados en clave",
      place: "Cambridge",
      story:
        "Pasa por una *crisis religiosa*. Escribe en clave una lista de pecados dirigida a Dios, como " +
        "«poner mi corazón en el dinero, el saber y el placer *más que en Ti*».",
      reference: {
        ...newtonProject,
        quote: "draws up a list of his sins before and after Whitsun",
      },
    },
    {
      year: 1665,
      kind: K.Discovery,
      title: "La peste y la gravedad",
      place: "Woolsthorpe",
      story:
        "La peste cierra la universidad y vuelve a casa. Sienta las bases del *cálculo*, muestra que " +
        "la luz blanca es *una mezcla de colores* y, con las leyes de [Kepler](johannes-kepler), deduce " +
        "cómo disminuye la gravedad con la distancia. El triángulo de [Pascal](blaise-pascal) lo lleva al " +
        "*teorema del binomio*.",
      reference: {
        ...newtonMacTutor,
        quote: "when the plague closed the University in the summer of 1665",
      },
    },
    {
      year: 1669,
      kind: K.Work,
      title: "La cátedra de su maestro",
      place: "Cambridge",
      story:
        "Su maestro *Isaac Barrow* lo recomienda para sucederlo en la *cátedra lucasiana* de matemáticas.",
      reference: {
        ...newtonProject,
        quote: "recommends Newton to succeed him",
      },
    },
    {
      year: 1672,
      kind: K.Controversy,
      title: "Pelea por la luz",
      place: "Cambridge",
      story:
        "Publica su teoría sobre *la luz y los colores*. Las críticas de *Robert Hooke* abren una " +
        "pelea amarga que dura años.",
      reference: {
        ...newtonMacTutor,
        quote: "Hooke and Huygens objected to Newton's attempt",
      },
    },
    {
      year: 1684,
      kind: K.Work,
      title: "Una pregunta de Halley",
      place: "Cambridge",
      story:
        "El astrónomo *Edmond Halley* le pregunta qué órbita sigue un cuerpo bajo la gravedad. Newton " +
        "responde de inmediato: *una elipse*. Halley lo convence de escribir la teoría completa.",
      reference: {
        ...newtonMacTutor,
        quote: "Newton replied immediately that it would be an ellipse",
      },
    },
    {
      year: 1687,
      kind: K.Published,
      title: "Las leyes del universo",
      place: "Londres",
      story:
        "Halley *paga la impresión*. Las mismas leyes explican la caída de los cuerpos, los cometas, " +
        "las mareas y la Luna. Fuera de su país, al principio, *pocos se convencen*.",
      reference: {
        ...newtonProject,
        quote: "few outside England are initially convinced",
      },
    },
    {
      year: 1687,
      kind: K.Controversy,
      title: "Firme ante el rey",
      place: "Cambridge",
      story:
        "El rey quiere que la universidad dé un título sin los juramentos exigidos. Newton se opone y " +
        "escribe: «Sean valientes y *firmes ante la ley*».",
      reference: {
        ...newtonMacTutor,
        quote: "Be courageous and steady to the Laws",
      },
    },
    {
      year: 1692,
      kind: K.Faith,
      title: "Para creer en una Deidad",
      place: "Cambridge",
      story:
        "Le escribe al teólogo *Richard Bentley* que, al escribir su obra, pensó en principios que " +
        "ayudaran a creer *en una Deidad*: «nada puede *alegrarme más*».",
      reference: {
        ...newtonBentley,
        quote:
          "such Principles as might work with considering men for the beleife of a Deity",
      },
    },
    {
      year: 1696,
      kind: K.Work,
      title: "Cazador de falsificadores",
      place: "Londres",
      story:
        "Tras una crisis nerviosa, deja la universidad por la *Casa de la Moneda*. Primero es guardián " +
        "y después director, y persigue *a los falsificadores* con energía.",
      reference: {
        ...newtonMacTutor,
        quote: "particularly active in measures to prevent counterfeiting",
      },
    },
    {
      year: 1703,
      kind: K.Work,
      title: "Al frente de los sabios",
      place: "Londres",
      story:
        "Muere su rival Hooke, y Newton es elegido *presidente de la Royal Society*. Lo reelegirán " +
        "*todos los años* hasta su muerte.",
      reference: {
        ...newtonProject,
        quote: "Elected President of the Royal Society, a post he holds",
      },
    },
    {
      year: 1704,
      kind: K.Published,
      title: "La luz desarmada",
      place: "Londres",
      story:
        "Ahora sí cuenta todo lo que sabe sobre la luz. En ediciones posteriores escribe que la " +
        "ciencia busca causas hasta llegar a *la primera Causa*, «que ciertamente *no es mecánica*».",
      reference: {
        ...newtonOpticks,
        quote:
          "till we come to the very first Cause, which certainly is not mechanical",
      },
    },
    {
      year: 1705,
      kind: K.Work,
      title: "Sir Isaac",
      place: "Inglaterra",
      story:
        "La reina *Ana* lo nombra caballero. Es el primer científico que recibe ese honor *por su trabajo*.",
      reference: {
        ...newtonMacTutor,
        quote: "the first scientist to be so honoured for his work",
      },
    },
    {
      year: 1713,
      kind: K.Published,
      title: "Un cierre dedicado a Dios",
      place: "Inglaterra",
      story:
        "Agrega un cierre sobre Dios: este bellísimo sistema del Sol, los planetas y los cometas solo " +
        "pudo venir de *un ser inteligente y poderoso*. Lo reverenciamos y *lo adoramos*.",
      reference: {
        ...newtonScholium,
        quote: "we reverence and adore him on account of his dominion",
      },
    },
    {
      year: 1727,
      kind: K.Died,
      title: "Un cortejo de sabios",
      place: "Kensington",
      story:
        "Preside su última reunión, enferma y muere a los ochenta y cuatro años, *sin casarse*. Los " +
        "miembros de la Royal Society siguen su ataúd, y su monumento dice que defendió *la majestad de " +
        "Dios*. Sus leyes explican con las mismas reglas la caída de una piedra y *la órbita de la Luna*.",
      reference: {
        ...newtonAbbey,
        quote: "he vindicated by his philosophy the majesty of God",
      },
    },
  ],
  gallery: {
    "1661-studied": [
      {
        src: `${UPLOAD}thumb/8/87/Trinity_College_Cambridge_1690.jpg/1280px-Trinity_College_Cambridge_1690.jpg`,
        alt: "Grabado a vista de pájaro de un colegio con un gran patio, portada y biblioteca",
        caption:
          "Vista a vuelo de pájaro del Trinity College de Cambridge grabada por David Loggan, 1690.",
        credit: PD,
        source: `${FILE}Trinity_College_Cambridge_1690.jpg`,
      },
    ],
    "1643-born": [
      {
        src: `${UPLOAD}thumb/d/d3/Woolsthorpe_Manor.jpg/1280px-Woolsthorpe_Manor.jpg`,
        alt: "Casa de piedra de dos plantas con techo de tejas y un jardín delante",
        caption:
          "Woolsthorpe Manor, la casa natal de Newton, en una foto actual.",
        credit: "Hel-hama, CC BY-SA 3.0, vía Wikimedia Commons",
        source: `${FILE}Woolsthorpe_Manor.jpg`,
      },
    ],
    "1687-published": [
      {
        src: `${UPLOAD}thumb/3/3e/Newton%27s_Principia_title_page.png/1280px-Newton%27s_Principia_title_page.png`,
        alt: "Portada impresa en latín con el título Philosophiae Naturalis Principia Mathematica",
        caption:
          "Portada de la primera edición de los Principia, Londres, 1687.",
        credit: PD,
        source: `${FILE}Newton%27s_Principia_title_page.png`,
      },
    ],
    "1704-published": [
      {
        src: `${UPLOAD}8/8d/Newton_Opticks_titlepage.jpg`,
        alt: "Portada impresa en inglés con el título Opticks",
        caption: "Portada de la primera edición de Opticks, 1704.",
        credit: PD,
        source: `${FILE}Newton_Opticks_titlepage.jpg`,
      },
    ],
    "1713-published": [
      {
        src: `${UPLOAD}4/41/NewtonsPrincipia.jpg`,
        alt: "Página impresa de los Principia con anotaciones y correcciones manuscritas",
        caption:
          "El ejemplar de los Principia de Newton, con sus correcciones a mano para la 2.ª edición.",
        credit: "CC0, vía Wikimedia Commons",
        source: `${FILE}NewtonsPrincipia.jpg`,
      },
    ],
  },
  epilogue: {
    denomination: {
      label: "Anglicano (con creencias antitrinitarias privadas)",
      reference: {
        title:
          "The Newton Project, «Newton's Life and Work at a Glance», University of Oxford",
        url: "https://www.newtonproject.ox.ac.uk/his-life-and-work-at-a-glance",
        quote: "a convinced but secret unitarian",
      },
    },
    reflection: [
      "Newton nació tres meses después de la muerte de su padre, tan pequeño que, según contaba su madre, " +
        "habría cabido en una jarra. Criado por su abuela, a los diecinueve años escribió a Dios una lista de " +
        "sus pecados. En los años de la peste, retirado en Woolsthorpe, sentó las bases del cálculo y de la " +
        "óptica; con los *Principia* mostró que unas mismas leyes gobiernan la caída de los cuerpos y el curso " +
        "de planetas y cometas.",
      "Escribió que había compuesto su obra pensando en principios que llevaran a los hombres reflexivos a " +
        "creer en una Deidad. Estudió la Escritura toda su vida y, en privado, rechazó la doctrina de la " +
        "Trinidad. Su vida recuerda a la de *Salomón*, a quien Dios dio sabiduría para hablar de árboles, " +
        "animales y aves (1 Reyes 4:29–33). Fue enterrado en la Abadía de Westminster, cuyo monumento lo " +
        "recuerda por haber vindicado con su filosofía la majestad de Dios.",
    ],
    verse: {
      text: "Gloria de Dios es encubrir un asunto; Pero honra del rey es escudriñarlo.",
      citation: "Proverbios 25:2",
      translation: RVR1960,
    },
  },
  detail: {
    biography: [
      "Isaac Newton nació en Woolsthorpe (Inglaterra) el día de Navidad de 1642 según el calendario de entonces " +
        "(4 de enero de 1643 en el actual). Su padre había muerto meses antes, y su madre, al volver a casarse, lo " +
        "dejó con su abuela. Entró en el Trinity College de Cambridge en 1661.",
      "Durante los años de la peste (1665–1667), en casa, sentó las bases del cálculo y descubrió que la luz blanca " +
        "es una mezcla de colores. Fue profesor lucasiano en Cambridge desde 1669, y en 1687 publicó los " +
        "Principia, animado y financiado por Edmond Halley.",
      "Desde 1696 trabajó en la Casa de la Moneda, presidió la Royal Society desde 1703 hasta su muerte y fue " +
        "nombrado caballero en 1705. Murió en Kensington en 1727 y fue enterrado en la abadía de Westminster.",
    ],
    contributions: [
      {
        text:
          "Los Principia (1687) formularon las leyes del movimiento y la gravitación universal, que explicaban " +
          "con las mismas leyes la caída de los cuerpos, las órbitas de planetas y cometas y las mareas.",
        reference: {
          ...newtonMacTutor,
          quote:
            "the eccentric orbits of comets, the tides and their variations",
        },
      },
      {
        text: "Desarrolló el cálculo («fluxiones») en 1665–1666, independientemente de Leibniz.",
        reference: {
          ...newtonMacTutor,
          quote: "several years before its independent discovery by",
        },
      },
      {
        text:
          "En la Óptica (1704) explicó que la luz blanca es una mezcla de rayos que se refractan de forma " +
          "distinta, cada uno con su color.",
        reference: {
          ...newtonProject,
          quote:
            "demonstrates the heterogeneity of white light through its separation by refraction",
        },
      },
      {
        text: "Su telescopio de reflexión y sus estudios de la luz fundaron la óptica moderna.",
        reference: {
          ...newtonMacTutor,
          quote: "He therefore proposed and constructed a reflecting telescope",
        },
      },
    ],
    faith: [
      {
        text:
          "En 1662 escribió una lista de sus pecados dirigida a Dios, entre ellos «poner mi corazón en el " +
          "dinero, el saber y el placer más que en Ti» (traducción propia).",
        reference: { ...newtonProject, quote: "draws up a list of his sins" },
      },
      {
        text:
          "En 1692 le escribió a Richard Bentley que, al escribir los Principia, buscaba principios que " +
          "ayudaran a los hombres reflexivos a creer en una Deidad, y que «nada puede alegrarme más» que verlo " +
          "útil para ese fin (traducción propia).",
        reference: {
          ...newtonBentley,
          quote:
            "nothing can rejoyce me more then to find it usefull for that purpose",
        },
      },
      {
        text:
          "En el Escolio general escribió que «este bellísimo sistema del Sol, los planetas y los cometas solo " +
          "pudo proceder del consejo y dominio de un ser inteligente y poderoso» (traducción propia).",
        reference: {
          ...newtonScholium,
          quote: "This most beautiful System of the Sun, Planets and Comets",
        },
      },
      {
        text:
          "En la Óptica sostuvo que la filosofía natural debe ir de los efectos a las causas «hasta llegar a la " +
          "primera Causa, que ciertamente no es mecánica» (traducción propia).",
        reference: {
          ...newtonOpticks,
          quote:
            "till we come to the very first Cause, which certainly is not mechanical",
        },
      },
    ],
    controversies: [
      {
        title: "Sus creencias antitrinitarias",
        summary:
          "Estudiando la Biblia y a los Padres de la Iglesia concluyó que la doctrina de la Trinidad era un error " +
          "introducido en el siglo IV. El Newton Project lo llama «unitario convencido pero secreto», y la Stanford " +
          "Encyclopedia, «antitrinitario comprometido». Mantuvo estas ideas en un círculo pequeño y rechazó los " +
          "últimos sacramentos.",
        references: [
          { ...newtonProject, quote: "a convinced but secret unitarian" },
          { ...newtonSep, quote: "Newton was a committed anti-Trinitarian" },
        ],
      },
      {
        title: "La disputa con Leibniz por el cálculo",
        summary:
          "Ambos reclamaron la invención del cálculo. Newton escribió él mismo el informe supuestamente imparcial " +
          "de la Royal Society sobre el asunto y luego lo reseñó de forma anónima.",
        references: [
          {
            ...newtonMacTutor,
            quote: "He wrote the official report of the committee",
          },
          {
            ...newtonPersonal,
            quote: "campaign to destroy the reputation of Gottfried Leibniz",
          },
        ],
      },
    ],
  },
};
