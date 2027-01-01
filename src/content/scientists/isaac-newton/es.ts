import type { ScientistText } from "@scientist";
import { credits } from "../constants.js";
import { SpanishBible } from "../../bible/index.js";

const { es: credit } = credits;

export const es: ScientistText = {
  personal: {
    name: "Isaac Newton",
    hook: "Nació tan pequeño que habría cabido en una jarra. De joven escribió a Dios la lista de sus pecados.",
    riddle:
      "Me metí una aguja detrás del ojo para estudiar la luz, y años " +
      "después perseguía falsificadores como jefe de la Casa de la Moneda.",
    portraitAlt: "Retrato de Isaac Newton",
  },
  life: {
    born: {
      title: "Llega Isaac",
      place: "Woolsthorpe",
      story:
        "Su padre, también *Isaac*, un granjero que no sabe firmar, muere tres meses antes de que " +
        "nazca. Su madre, *Hannah Ayscough*, le contará que era *tan chiquito* que cabía en una jarra.",
    },
    "mother-leaves": {
      title: "Una madre que se va",
      place: "Woolsthorpe",
      story:
        "Hannah se casa con *Barnabas Smith*, un pastor, y se va a vivir con él. Isaac, de tres años, " +
        "queda con *su abuela*. De joven anotará entre sus pecados haber amenazado con *quemarles la casa*.",
    },
    farm: {
      title: "Una granja mal llevada",
      place: "Woolsthorpe",
      story:
        "Muere Smith y Hannah vuelve con *tres hijos pequeños*. Lo saca de la escuela para que maneje " +
        "la granja, y él *es un desastre*. Su director y su tío la convencen de mandarlo a la universidad.",
    },
    cambridge: {
      title: "Un estudiante que sirve",
      place: "Cambridge",
      story:
        "Entra como *estudiante que sirve* a otros para pagarse los estudios. Casi ignora el programa " +
        "y lee a [Boyle](robert-boyle) y la mecánica de [Galileo](galileo-galilei). En su cuaderno anota: " +
        "mi mejor amiga es *la verdad*.",
    },
    sins: {
      title: "Pecados en clave",
      place: "Cambridge",
      story:
        "Pasa por una *crisis religiosa*. Escribe en clave una lista de pecados dirigida a Dios, como " +
        "«poner mi corazón en el dinero, el saber y el placer *más que en Ti*».",
    },
    plague: {
      title: "La peste y la gravedad",
      place: "Woolsthorpe",
      story:
        "La peste cierra la universidad y vuelve a casa. Sienta las bases del *cálculo*, muestra que " +
        "la luz blanca es *una mezcla de colores* y, con las leyes de [Kepler](johannes-kepler), deduce " +
        "cómo disminuye la gravedad con la distancia. El triángulo de [Pascal](blaise-pascal) lo lleva al " +
        "*teorema del binomio*.",
    },
    "lucasian-chair": {
      title: "La cátedra de su maestro",
      place: "Cambridge",
      story:
        "Su maestro *Isaac Barrow* lo recomienda para sucederlo en la *cátedra lucasiana* de matemáticas.",
    },
    "light-dispute": {
      title: "Pelea por la luz",
      place: "Cambridge",
      story:
        "Publica su teoría sobre *la luz y los colores*. Las críticas de *Robert Hooke* abren una " +
        "pelea amarga que dura años.",
    },
    halley: {
      title: "Una pregunta de Halley",
      place: "Cambridge",
      story:
        "El astrónomo *Edmond Halley* le pregunta qué órbita sigue un cuerpo bajo la gravedad. Newton " +
        "responde de inmediato: *una elipse*. Halley lo convence de escribir la teoría completa.",
    },
    principia: {
      title: "Las leyes del universo",
      place: "Londres",
      story:
        "Halley *paga la impresión*. Las mismas leyes explican la caída de los cuerpos, los cometas, " +
        "las mareas y la Luna. Fuera de su país, al principio, *pocos se convencen*.",
    },
    "against-the-king": {
      title: "Firme ante el rey",
      place: "Cambridge",
      story:
        "El rey quiere que la universidad dé un título sin los juramentos exigidos. Newton se opone y " +
        "escribe: «Sean valientes y *firmes ante la ley*».",
    },
    bentley: {
      title: "Para creer en una Deidad",
      place: "Cambridge",
      story:
        "Le escribe al teólogo *Richard Bentley* que, al escribir su obra, pensó en principios que " +
        "ayudaran a creer *en una Deidad*: «nada puede *alegrarme más*».",
    },
    mint: {
      title: "Cazador de falsificadores",
      place: "Londres",
      story:
        "Tras una crisis nerviosa, deja la universidad por la *Casa de la Moneda*. Primero es guardián " +
        "y después director, y persigue *a los falsificadores* con energía.",
    },
    "royal-society": {
      title: "Al frente de los sabios",
      place: "Londres",
      story:
        "Muere su rival Hooke, y Newton es elegido *presidente de la Royal Society*. Lo reelegirán " +
        "*todos los años* hasta su muerte.",
    },
    opticks: {
      title: "La luz desarmada",
      place: "Londres",
      story:
        "Ahora sí cuenta todo lo que sabe sobre la luz. En ediciones posteriores escribe que la " +
        "ciencia busca causas hasta llegar a *la primera Causa*, «que ciertamente *no es mecánica*».",
    },
    knighted: {
      title: "Sir Isaac",
      place: "Inglaterra",
      story:
        "La reina *Ana* lo nombra caballero. Es el primer científico que recibe ese honor *por su trabajo*.",
    },
    "general-scholium": {
      title: "Un cierre dedicado a Dios",
      place: "Inglaterra",
      story:
        "Agrega un cierre sobre Dios: este bellísimo sistema del Sol, los planetas y los cometas solo " +
        "pudo venir de *un ser inteligente y poderoso*. Lo reverenciamos y *lo adoramos*.",
    },
    died: {
      title: "Un cortejo de sabios",
      place: "Kensington",
      story:
        "Preside su última reunión, enferma y muere a los ochenta y cuatro años, *sin casarse*. Los " +
        "miembros de la Royal Society siguen su ataúd, y su monumento dice que defendió *la majestad de " +
        "Dios*. Sus leyes explican con las mismas reglas la caída de una piedra y *la órbita de la Luna*.",
    },
  },
  gallery: {
    "1661-studied": [
      {
        alt: "Grabado a vista de pájaro de un colegio con un gran patio, portada y biblioteca",
        caption:
          "Vista a vuelo de pájaro del Trinity College de Cambridge grabada por David Loggan, 1690.",
        credit: credit(),
      },
    ],
    "1643-born": [
      {
        alt: "Casa de piedra de dos plantas con techo de tejas y un jardín delante",
        caption:
          "Woolsthorpe Manor, la casa natal de Newton, en una foto actual.",
        credit: credit("Hel-hama, CC BY-SA 3.0"),
      },
    ],
    "1687-published": [
      {
        alt: "Portada impresa en latín con el título Philosophiae Naturalis Principia Mathematica",
        caption:
          "Portada de la primera edición de los Principia, Londres, 1687.",
        credit: credit(),
      },
    ],
    "1704-published": [
      {
        alt: "Portada impresa en inglés con el título Opticks",
        caption: "Portada de la primera edición de Opticks, 1704.",
        credit: credit(),
      },
    ],
    "1713-published": [
      {
        alt: "Página impresa de los Principia con anotaciones y correcciones manuscritas",
        caption:
          "El ejemplar de los Principia de Newton, con sus correcciones a mano para la 2.ª edición.",
        credit: credit("CC0"),
      },
    ],
  },
  epilogue: {
    denomination: "Anglicano (con creencias antitrinitarias privadas)",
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
      translation: SpanishBible.RVR1960,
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
      "Los Principia (1687) formularon las leyes del movimiento y la gravitación universal, que explicaban " +
        "con las mismas leyes la caída de los cuerpos, las órbitas de planetas y cometas y las mareas.",
      "Desarrolló el cálculo («fluxiones») en 1665–1666, independientemente de Leibniz.",
      "En la Óptica (1704) explicó que la luz blanca es una mezcla de rayos que se refractan de forma " +
        "distinta, cada uno con su color.",
      "Su telescopio de reflexión y sus estudios de la luz fundaron la óptica moderna.",
    ],
    faith: [
      "En 1662 escribió una lista de sus pecados dirigida a Dios, entre ellos «poner mi corazón en el " +
        "dinero, el saber y el placer más que en Ti» (traducción propia).",
      "En 1692 le escribió a Richard Bentley que, al escribir los Principia, buscaba principios que " +
        "ayudaran a los hombres reflexivos a creer en una Deidad, y que «nada puede alegrarme más» que verlo " +
        "útil para ese fin (traducción propia).",
      "En el Escolio general escribió que «este bellísimo sistema del Sol, los planetas y los cometas solo " +
        "pudo proceder del consejo y dominio de un ser inteligente y poderoso» (traducción propia).",
      "En la Óptica sostuvo que la filosofía natural debe ir de los efectos a las causas «hasta llegar a la " +
        "primera Causa, que ciertamente no es mecánica» (traducción propia).",
    ],
    controversies: [
      {
        title: "Sus creencias antitrinitarias",
        summary:
          "Estudiando la Biblia y a los Padres de la Iglesia concluyó que la doctrina de la Trinidad era un error " +
          "introducido en el siglo IV. El Newton Project lo llama «unitario convencido pero secreto», y la Stanford " +
          "Encyclopedia, «antitrinitario comprometido». Mantuvo estas ideas en un círculo pequeño y rechazó los " +
          "últimos sacramentos.",
      },
      {
        title: "La disputa con Leibniz por el cálculo",
        summary:
          "Ambos reclamaron la invención del cálculo. Newton escribió él mismo el informe supuestamente imparcial " +
          "de la Royal Society sobre el asunto y luego lo reseñó de forma anónima.",
      },
    ],
  },
  quotes: [
    {
      quote: "he was so little they could haue put him into a quart pot",
      from: "en",
      wording: "tan poco que podían tenermételo en una olla de un cuarto",
    },
    {
      quote: "Hannah Newton marries Barnabas Smith",
      from: "en",
      wording: "Hannah Newton se casa con Barnabas Smith",
    },
    {
      quote: "Perhaps wilfully, proves thoroughly incompetent",
      from: "en",
      wording:
        "Quizás deliberadamente, demuestra ser completamente incompetente",
    },
    {
      quote: "my best friend is truth",
      from: "en",
      wording: "mi mejor amiga es la verdad",
    },
    {
      quote: "draws up a list of his sins before and after Whitsun",
      from: "en",
      wording:
        "elabora una lista de sus pecados antes y después de Pentecostés",
    },
    {
      quote: "when the plague closed the University in the summer of 1665",
      from: "en",
      wording: "cuando la peste cerró la Universidad en el verano de 1665",
    },
    {
      quote: "recommends Newton to succeed him",
      from: "en",
      wording: "recomienda a Newton",
    },
    {
      quote: "Hooke and Huygens objected to Newton's attempt",
      from: "en",
      wording: "Hooke y Huygens objetaron el intento de Newton",
    },
    {
      quote: "Newton replied immediately that it would be an ellipse",
      from: "en",
      wording: "Newton respondió inmediatamente que sería una elipse",
    },
    {
      quote: "few outside England are initially convinced",
      from: "en",
      wording: "pocos fuera de Inglaterra se convencen inicialmente",
    },
    {
      quote: "Be courageous and steady to the Laws",
      from: "en",
      wording: "valiente y mantente firme en las leyes",
    },
    {
      quote:
        "such Principles as might work with considering men for the beleife of a Deity",
      from: "en",
      wording:
        "Principios que podrían aplicarse al considerar a los hombres para la creencia en una Deidad",
    },
    {
      quote: "particularly active in measures to prevent counterfeiting",
      from: "en",
      wording:
        "particularmente activo en las medidas para prevenir la falsificación",
    },
    {
      quote: "Elected President of the Royal Society, a post he holds",
      from: "en",
      wording: "Elegido presidente de la Royal Society, cargo que",
    },
    {
      quote:
        "till we come to the very first Cause, which certainly is not mechanical",
      from: "en",
      wording:
        "hasta llegar a la primera causa, que ciertamente no es mecánica",
    },
    {
      quote: "the first scientist to be so honoured for his work",
      from: "en",
      wording:
        "el primer científico en ser honrado de tal manera por su trabajo",
    },
    {
      quote: "we reverence and adore him on account of his dominion",
      from: "en",
      wording: "lo reverenciamos y adoramos enrelato de su dominio",
    },
    {
      quote: "he vindicated by his philosophy the majesty of God",
      from: "en",
      wording: "reivindicó con su filosofía la majestad de Dios",
    },
    {
      quote: "a convinced but secret unitarian",
      from: "en",
      wording: "unitario convencido pero secreto",
    },
    {
      quote: "the eccentric orbits of comets, the tides and their variations",
      from: "en",
      wording:
        "las órbitas excéntricas de los cometas, las mareas y sus variaciones",
    },
    {
      quote: "several years before its independent discovery by",
      from: "en",
      wording: "varios años antes de su descubrimiento independiente por",
    },
    {
      quote:
        "demonstrates the heterogeneity of white light through its separation by refraction",
      from: "en",
      wording:
        "de 1666, y demuestra la heterogeneidad de la luz blanca mediante su separación por refracción",
    },
    {
      quote: "He therefore proposed and constructed a reflecting telescope",
      from: "en",
      wording: "Por lo tanto, propuso y construyó un telescopio reflector",
    },
    {
      quote: "draws up a list of his sins",
      from: "en",
      wording: "elabora una lista de sus pecados",
    },
    {
      quote:
        "nothing can rejoyce me more then to find it usefull for that purpose",
      from: "en",
      wording: "nada me alegra más que encontrarlo útil para ese propósito",
    },
    {
      quote: "This most beautiful System of the Sun, Planets and Comets",
      from: "en",
      wording: "sistema del Sol, los planetas y los cometas",
    },
    {
      quote: "Newton was a committed anti-Trinitarian",
      from: "en",
      wording: "Newton era un antitrinitario",
    },
    {
      quote: "He wrote the official report of the committee",
      from: "en",
      wording: "el informe oficial del comité",
    },
    {
      quote: "campaign to destroy the reputation of Gottfried Leibniz",
      from: "en",
      wording: "campaña para destruir la reputación de Gottfried Leibniz",
    },
  ],
};
