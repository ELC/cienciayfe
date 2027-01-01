import type { ScientistText } from "@scientist";
import { credits } from "../constants.js";
import { SpanishBible } from "../../bible/index.js";

const { es: credit } = credits;

export const es: ScientistText = {
  personal: {
    name: "Michael Faraday",
    hook: "Hijo de un herrero pobre, aprendiz de encuadernador, leía los libros que le daban para coser.",
    riddle:
      "Dejé la escuela a los 13 años para encuadernar libros, y me hice " +
      "científico leyendo a escondidas los que tenía que coser.",
    portraitAlt: "Fotografía de Michael Faraday",
  },
  life: {
    born: {
      title: "Llega Michael",
      place: "Newington Butts, Londres",
      story:
        "Su padre, *James*, es herrero y tiene mala salud; su madre, *Margaret Hastwell*, es hija de " +
        "un granjero. Michael es el *tercer hijo*. La familia es pobre y pertenece a una pequeña iglesia, " +
        "los *sandemanianos*.",
    },
    newspapers: {
      title: "Diarios casa por casa",
      place: "Londres",
      story:
        "En la escuela apenas aprendió a leer, escribir y contar. Con trece años empieza a trabajar " +
        "*repartiendo diarios* para el librero *George Riebau*.",
    },
    apprentice: {
      title: "Libros para leer y coser",
      place: "Londres",
      story:
        "Riebau lo toma como aprendiz de encuadernador. Michael encuaderna libros y *los lee*: le " +
        "encantan unas *conversaciones sobre química* y los artículos de electricidad de una enciclopedia.",
    },
    "brother-pays": {
      title: "Un hermano paga la entrada",
      place: "Londres",
      story:
        "Su hermano mayor, *Robert*, también herrero, le paga la entrada a unas clases de ciencia. " +
        "Allí conoce *amigos para toda la vida*.",
    },
    "davy-notes": {
      title: "Notas que piden trabajo",
      place: "Londres",
      story:
        "Un cliente le regala entradas para escuchar al químico *Humphry Davy*. Michael pasa sus notas " +
        "en limpio, las encuaderna y se las manda pidiéndole *un trabajo en la ciencia*.",
    },
    "chemical-assistant": {
      title: "Una amante dura",
      place: "Londres",
      story:
        "Davy le advierte que la ciencia es *una amante dura*. Pero cuando despiden a su ayudante, " +
        "contrata a Michael como *asistente químico*.",
    },
    continent: {
      title: "El continente con Davy",
      place: "Europa",
      story:
        "Recorre el continente con Davy y conoce a *Ampère* y a *Volta*. También tiene que hacer de " +
        "*criado*, y eso le trae roces con la esposa de Davy.",
    },
    sarah: {
      title: "Sarah",
      place: "Londres",
      story:
        "Se casa con *Sarah Barnard*, hija de un anciano de su iglesia. Dirá que nada contribuyó " +
        "más a *su felicidad en la tierra*.",
    },
    confession: {
      title: "Entre mi Dios y yo",
      place: "Londres",
      story:
        "Un mes después hace en público su *profesión de fe*, sin avisarle antes a Sarah. Según sus " +
        "biógrafos, cuando ella le pregunta por qué, responde: «Eso es *entre mi Dios y yo*».",
    },
    rotation: {
      title: "Algo que gira",
      place: "Londres",
      story:
        "Descubre cómo hacer girar algo con *electricidad y magnetismo*. Es el principio del *motor eléctrico*.",
    },
    "christmas-lectures": {
      title: "Ciencia para Navidad",
      place: "Londres",
      story:
        "Crea unas *conferencias de Navidad* para chicos y jóvenes. Se siguen dando hoy, y hasta se " +
        "transmiten *por televisión*.",
    },
    induction: {
      title: "Un imán que da corriente",
      place: "Londres",
      story:
        "Le escribe a un amigo que cree tener algo bueno, aunque «puede ser *un yuyo* en vez de un " +
        "pez». Es la *inducción electromagnética*: un imán en movimiento produce corriente.",
    },
    "lines-of-force": {
      title: "Líneas de fuerza",
      place: "Londres",
      story:
        "Reúne años de trabajos *a precio moderado*. Sus libros no tienen ecuaciones: piensa en " +
        "*líneas de fuerza*. Ese esfuerzo le cuesta la salud, y durante un tiempo casi no investiga.",
    },
    "weeks-out": {
      title: "Unas semanas fuera",
      place: "Londres",
      story:
        "Su iglesia lo aparta unas semanas de la comunión, por razones *absolutamente privadas*, que " +
        "nada tienen que ver con un conflicto entre *su fe y su ciencia*.",
    },
    "thinking-well": {
      title: "Pensar bien",
      place: "Londres",
      story:
        "Ante el príncipe Alberto, habla de cómo pensar bien. Dice que nunca vio nada incompatible " +
        "entre lo que el hombre puede conocer y *las cosas más altas* de su futuro.",
    },
    "science-over-money": {
      title: "Más ciencia que dinero",
      place: "Londres",
      story:
        "Le ofrecen la presidencia de la Royal Society y *dice que no*. Escribe que siempre amó *la " +
        "ciencia más que el dinero*.",
    },
    house: {
      title: "Una casa regalada",
      place: "Hampton Court",
      story:
        "La reina Victoria le cede *una casa* para sus últimos años. Su sobrina *Jane* lo cuida. " +
        "Escribe: «Me inclino ante Aquel que es *Señor de todo*».",
    },
    died: {
      title: "Silencio y lápida simple",
      place: "Hampton Court",
      story:
        "Muere sentado en su sillón, y lo entierran *en silencio*, con una lápida simple. Su inducción " +
        "convierte la electricidad en una *tecnología poderosa*, y [Maxwell](james-clerk-maxwell) da forma " +
        "matemática a sus líneas de fuerza.",
    },
  },
  gallery: {
    "1812-studied": [
      {
        alt: "Fachada con columnas de un edificio en una calle londinense con carruajes",
        caption:
          "La Royal Institution en Albemarle Street, pintura de Thomas Hosmer Shepherd, hacia 1838.",
        credit: credit(),
      },
    ],
    "1813-work": [
      {
        alt: "Grabado de un laboratorio con hornos, mesas y aparatos de química",
        caption: "El laboratorio de la Royal Institution en 1819.",
        credit: credit(),
      },
    ],
    "1821-discovery": [
      {
        alt: "Dibujo de dos recipientes con imanes y alambres conectados a una pila",
        caption:
          "Dibujo de Faraday de su experimento de rotación electromagnética, 1821.",
        credit: credit(),
      },
    ],
    "1826-work": [
      {
        alt: "Grabado de Faraday hablando ante un auditorio lleno en un anfiteatro",
        caption:
          "Faraday da una Conferencia de Navidad en la Royal Institution, 27 de diciembre de 1855.",
        credit: credit(),
      },
    ],
    "1831-discovery": [
      {
        alt: "Dibujo de un anillo de hierro con dos bobinas de alambre enrolladas",
        caption:
          "El anillo de inducción de Faraday, con dos bobinas sobre un núcleo de hierro, 1831.",
        credit: credit(),
      },
      {
        alt: "Pintura de Faraday trabajando entre aparatos en un laboratorio con estanterías",
        caption:
          "Faraday en su laboratorio de la Royal Institution, pintura de Harriet Moore, siglo XIX.",
        credit: credit(),
      },
    ],
    "1858-family": [
      {
        alt: "Fachada de ladrillo de una casa georgiana frente a un prado",
        caption:
          "Faraday House, en Hampton Court Green, la casa que le cedió la reina; foto actual.",
        credit: credit("AndyScott, CC BY-SA 4.0"),
      },
    ],
  },
  epilogue: {
    denomination: "Sandemaniano",
    reflection: [
      "Hijo de un herrero enfermo, Faraday dejó la escuela sabiendo apenas leer, escribir y contar. Como " +
        "aprendiz de encuadernador leyó los libros que pasaban por sus manos, asistió a las conferencias de " +
        "Davy y le envió sus apuntes encuadernados pidiendo trabajo. Sin matemáticas, descubrió la inducción " +
        "electromagnética. Un mes después de casarse con Sarah hizo profesión de fe en su pequeña iglesia; " +
        "a ella, según se cuenta, le dijo: «Eso es entre mi Dios y yo».",
      "Su vida recuerda a la de *Bezaleel*, el artesano a quien Dios llenó de sabiduría e inteligencia para " +
        "trabajar con sus manos (Éxodo 31:1–5). Faraday fue dos veces anciano de su congregación, quiso más a " +
        "la ciencia que al dinero y, al final de su vida, escribió que esperaba con paciencia el tiempo y el " +
        "modo en que Dios lo liberaría. Murió sentado en su sillón y fue enterrado en silencio, bajo una " +
        "lápida con su nombre y dos fechas.",
    ],
    verse: {
      text:
        "Pero Dios escogió lo tonto del mundo para avergonzar a los sabios, y escogió lo débil del mundo para " +
        "avergonzar a los poderosos. También escogió Dios lo más bajo y despreciado, y lo que no es nada, " +
        "para anular lo que es, a fin de que en su presencia nadie pueda jactarse.",
      citation: "1 Corintios 1:27–29",
      translation: SpanishBible.NVI,
    },
  },
  detail: {
    biography: [
      "Michael Faraday nació en 1791 en Newington Butts, entonces un pueblo junto a Londres. Su padre era un " +
        "herrero de salud frágil y la familia era pobre. Pertenecían a los sandemanianos, una pequeña iglesia " +
        "cristiana, y apenas fue a la escuela.",
      "A los catorce años entró de aprendiz con un encuadernador y leía los libros científicos que pasaban por sus " +
        "manos. En 1812 asistió a unas conferencias de Humphry Davy, le envió sus notas encuadernadas y en 1813 " +
        "Davy lo contrató como asistente en la Royal Institution, donde trabajó el resto de su vida.",
      "En 1821 se casó con Sarah Barnard. En 1858 la reina Victoria le cedió una casa en Hampton Court, donde murió " +
        "en 1867. Fue enterrado en la parcela sandemaniana del cementerio de Highgate, con una lápida sencilla.",
    ],
    contributions: [
      "En 1821 descubrió la rotación electromagnética, el principio del motor eléctrico.",
      "En 1831 descubrió la inducción electromagnética, el principio del transformador y del generador, " +
        "que permitió convertir la electricidad en una tecnología poderosa.",
      "Pensaba en «líneas de fuerza» y campos, una idea a la que James Clerk Maxwell dio forma matemática.",
      "Reunió sus artículos en Experimental Researches in Electricity; el primer volumen (1839) recogía las " +
        "catorce primeras series publicadas en las Philosophical Transactions de la Royal Society.",
      "Acuñó, con William Whewell, palabras como electrodo, ánodo, cátodo e ion, y fundó en la Royal " +
        "Institution las Conferencias de Navidad para jóvenes (1826), que todavía se dan.",
    ],
    faith: [
      "Era sandemaniano, una iglesia que tenía la Biblia como única guía y ancianos no remunerados. En 1821 " +
        "hizo su profesión de fe ante la congregación y fue anciano dos veces (1840–1844 y 1860–1864).",
      "En 1844 escribió a Ada Lovelace: «No hay filosofía en mi religión. Pertenezco a una secta de " +
        "cristianos muy pequeña y despreciada […] y nuestra esperanza se funda en la fe que es en Cristo» " +
        "(traducción propia).",
      "En una conferencia de 1854 citó Romanos 1:20 y dijo que nunca había visto incompatibilidad entre lo " +
        "que el hombre puede conocer por sí mismo y las cosas más altas sobre su futuro (traducción propia).",
    ],
    controversies: [
      {
        title: "Su separación de la iglesia en 1844",
        summary:
          "En 1844 dejó de ser anciano y quedó apartado de la comunión durante unas semanas. Gladstone dice que " +
          "el motivo solo lo conocían los implicados; su sobrina Jane Barnard negó que tuviera algo que ver con " +
          "un conflicto entre su fe y su ciencia.",
      },
      {
        title: "La pensión de 1835",
        summary:
          "Rechazó una pensión del gobierno después de que lord Melbourne hablara de esas pensiones en términos " +
          "que le parecieron ofensivos (Tyndall recuerda la palabra «humbug», «patraña»). La aceptó cuando " +
          "Melbourne le escribió una carta conciliadora.",
      },
    ],
  },
  quotes: [
    {
      quote: "was the daughter of a farmer",
      from: "en",
      wording: "era hija de un",
    },
    {
      quote: "Whilst an apprentice I loved to read the scientific books",
      from: "en",
      wording: "era aprendiz, me encantaba leer los libros científicos",
    },
    {
      quote: "Faraday met Ampère and other scientists in Paris",
      from: "en",
      wording: "Faraday conoció a Ampère y a otros científicos en París",
    },
    {
      quote: "contributed to his earthly happiness",
      from: "en",
      wording: "contribuyó a su felicidad terrenal",
    },
    {
      quote: "That is between me and my God",
      from: "en",
      wording: "Eso es asunto mío y de Dios",
    },
    {
      quote: "It may be a weed instead of a fish",
      from: "en",
      wording: "Puede que sea una maleza en lugar de un pez",
    },
    {
      quote: "declined the offer of the Presidency of the Royal Society",
      from: "en",
      wording: "la oferta de la Presidencia de la Royal Society",
    },
    {
      quote: "In 1858 the Queen offered him a house at Hampton Court",
      from: "en",
      wording: "En 1858, la Reina le ofreció una casa en Hampton Court",
    },
    {
      quote: "Maxwell was building on the foundations Faraday had created",
      from: "en",
      wording: "Maxwell se basaba en los cimientos que Faraday había creado",
    },
    {
      quote:
        "collect in One Volume the Fourteen Series of Experimental Researches",
      from: "en",
      wording:
        "en un solo volumen las catorce series de investigaciones experimentales",
    },
    {
      quote: "There is no philosophy in my religion",
      from: "en",
      wording: "No hay filosofía en mi religión",
    },
    {
      quote: "unknown except to the parties immediately concerned",
      from: "en",
      wording: "desconocida excepto para las partes",
    },
    {
      quote:
        "had nothing to do with any conflict in his mind between his faith",
      from: "en",
      wording:
        "no tuvieron nada que ver con ningún conflicto interno entre su fe en",
    },
    {
      quote: "gave utterance to some hasty expressions",
      from: "en",
      wording: "algunas expresiones apresuradas",
    },
    {
      quote: "was incautiously employed by his Lordship",
      from: "en",
      wording: "Su Señoría empleó imprudentemente",
    },
  ],
};
