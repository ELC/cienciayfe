import type { ScientistText } from "@scientist";
import { credits } from "../constants.js";
import { SpanishBible } from "../../bible/index.js";

const { es: credit } = credits;

export const es: ScientistText = {
  personal: {
    name: "Gregor Mendel",
    hook:
      "Demasiado tímido para ser párroco y sin título de maestro, " +
      "encontró su lugar en el huerto de un monasterio.",
    riddle:
      "Suspendí dos veces el examen para ser profesor, así que me puse a " +
      "cultivar guisantes en un huerto… decenas de miles de ellos.",
    portraitAlt: "Fotografía de Gregor Mendel",
  },
  life: {
    born: {
      title: "Llega Johann",
      place: "Heinzendorf, Silesia",
      story:
        "Se llama *Johann*. Sus padres, *Anton* y *Rosine*, son campesinos. Anton le enseña a " +
        "*injertar* frutales. Johann es el segundo de cinco hijos, y en la casa una teja dice: «*Hágase " +
        "tu voluntad*».",
    },
    tutoring: {
      title: "Clases para pagar las clases",
      place: "Opava",
      story:
        "Su maestro *Thomas Makitta* ve su talento, y su madre convence al padre de pagar los " +
        "estudios. En el gimnasio Johann se mantiene *dando clases particulares*.",
    },
    "father-injured": {
      title: "Un tronco y un padre herido",
      place: "Heinzendorf",
      story:
        "Un tronco *aplasta a su padre* durante el trabajo obligatorio para el señor. Anton ya no " +
        "puede ayudarlo con los estudios.",
    },
    "studying-poor": {
      title: "Estudiar con poco",
      place: "Olomouc",
      story:
        "Estudia *con muy poco dinero*. Una enfermedad nerviosa lo manda a casa por meses y le cuesta " +
        "un año. Escribirá que su juventud triste le enseñó *a trabajar*.",
    },
    theresia: {
      title: "El regalo de Theresia",
      place: "Heinzendorf",
      story:
        "Su padre vende la granja al esposo de su hermana Veronika. Su hermana menor, *Theresia*, " +
        "cede parte de su dote para que Johann siga estudiando. Él pagará después *la educación de sus " +
        "hijos*.",
    },
    "new-name": {
      title: "Un nuevo nombre",
      place: "Brno",
      story:
        "Su profesor *Friedrich Franz* lo recomienda: «en mi materia es *casi el mejor*». Toma el " +
        "nombre de *Gregor*. El abad *Cyril Napp* ya se pregunta qué se hereda y cómo.",
    },
    ordained: {
      title: "Entre sabios y monjes",
      place: "Brno",
      story:
        "Lo ordenan sacerdote. En la abadía vive entre sabios como el filósofo *Matouš Klácel*, su " +
        "mentor, y el compositor *Pavel Křížkovský*.",
    },
    teaching: {
      title: "De la cabecera al aula",
      place: "Znojmo",
      story:
        "Como párroco fracasa: lo paraliza *una timidez invencible* junto a los enfermos. Napp " +
        "lo manda entonces a *enseñar* en un colegio.",
    },
    "failed-exam": {
      title: "Un examen que se escapa",
      place: "Imperio austríaco",
      story:
        "Se presenta al examen para ser profesor titular y *reprueba historia natural*, que había aprendido solo.",
    },
    vienna: {
      title: "Física con Doppler",
      place: "Viena",
      story:
        "La abadía paga sus estudios. El obispo lo permite si no se aleja de *su vocación*. Aprende " +
        "física con *Christian Doppler* y botánica con *Franz Unger*.",
    },
    "pea-varieties": {
      title: "Treinta y cuatro guisantes",
      place: "Brno",
      story:
        "Enseña física e historia natural en una escuela. En el jardín de la abadía prueba *34 " +
        "variedades de guisantes* para ver cuáles se mantienen puras.",
    },
    "counting-seeds": {
      title: "Contar cada semilla",
      place: "Brno",
      story:
        "Enferma durante su segundo examen y *nunca obtiene el título*. Pero empieza a cruzar " +
        "guisantes y a *contar cada semilla*.",
    },
    "three-to-one": {
      title: "Casi tres a uno",
      place: "Brno",
      story:
        "Lee su trabajo en dos reuniones de una sociedad de ciencias. De 7.324 semillas, 5.474 son " +
        "redondas y 1.850 rugosas: casi *tres a uno*.",
    },
    "unread-paper": {
      title: "Un trabajo que nadie lee",
      place: "Brno",
      story:
        "Escribe que hace falta *algo de valor* para un trabajo tan largo, pero que es «el único " +
        "camino correcto». Le manda el artículo al botánico *Carl Nägeli*, que *no lo entiende*.",
    },
    abbot: {
      title: "Le mandaría un telegrama",
      place: "Brno",
      story:
        "Muere Napp, y lo eligen *abad*. Antes le había escrito a su cuñado que, si lo elegían, cosa " +
        "que «apenas me atrevo a esperar», le mandaría *un telegrama*.",
    },
    "tax-dispute": {
      title: "Sin pagar lo injusto",
      place: "Brno",
      story:
        "Se niega a pagar un impuesto a los monasterios, aun cuando *embargan* las tierras de la " +
        "abadía. Lamenta tener que *descuidar sus plantas y sus abejas*.",
    },
    died: {
      title: "Lo bello y lo bueno",
      place: "Brno",
      story:
        "Poco antes de morir dice que, pese a momentos amargos, *lo bello y lo bueno* prevalecieron. " +
        "Un antiguo alumno toca el órgano en su funeral. Años después redescubren su trabajo, y Mendel " +
        "pasa a ser *el padre de la genética*.",
    },
  },
  gallery: {
    "1843-faith": [
      {
        alt: "Portón de entrada a un antiguo monasterio",
        caption:
          "La puerta de la abadía agustina de Brno, donde ingresó Mendel; foto actual.",
        credit: credit("Dominik Matus, CC BY-SA 4.0"),
      },
      {
        alt: "Litografía de una ciudad con torres de iglesias y una fortaleza sobre una colina",
        caption: "Vista de Brno (Brünn) de Franz Xaver Sandmann, hacia 1850.",
        credit: credit(),
      },
    ],
    "1856-discovery": [
      {
        alt: "Cimientos de piedra de un invernadero en un jardín",
        caption:
          "Los cimientos del invernadero de Mendel en la abadía de Brno; foto actual.",
        credit: credit("Misa.jar, CC BY-SA 3.0"),
      },
    ],
    "1865-discovery": [
      {
        alt: "Hojas manuscritas en alemán expuestas en una vitrina",
        caption:
          "El manuscrito original de Mendel de sus experimentos con híbridos de plantas.",
        credit: credit("MusoBrno, CC BY-SA 4.0"),
      },
    ],
    "1866-published": [
      {
        alt: "Página impresa en alemán con el título Versuche über Pflanzen-Hybriden",
        caption:
          "Primera página de Versuche über Pflanzen-Hybriden, publicado en 1866.",
        credit: credit(),
      },
    ],
  },
  epilogue: {
    denomination: "Católico (fraile agustino)",
    reflection: [
      "Hijo de campesinos que debían trabajo gratuito a su señor, Mendel aprendió de su padre a injertar " +
        "árboles. Estudió entre la pobreza y la enfermedad, en parte gracias a que su hermana Theresia " +
        "renunció a parte de su dote, y entró en la abadía agustina de Brno. Fracasó como párroco por su " +
        "timidez ante los enfermos y no logró el título de maestro; pero en el huerto del monasterio cruzó " +
        "guisantes durante ocho años y contó sus *semillas*.",
      "Su trabajo fue casi ignorado en vida, y como abad pasó sus últimos años en un pleito amargo por los " +
        "impuestos del monasterio. Su historia recuerda a la de *José*, olvidado por el copero al que había " +
        "ayudado (Génesis 40:23) hasta que llegó su tiempo. Poco antes de morir dijo que, aunque había vivido " +
        "muchos momentos amargos, lo bello y lo bueno habían prevalecido. Dieciséis años después, el mundo " +
        "redescubrió sus leyes.",
    ],
    verse: {
      text: "No nos cansemos de hacer el bien, porque a su debido tiempo cosecharemos si no nos damos por vencidos.",
      citation: "Gálatas 6:9",
      translation: SpanishBible.NVI,
    },
  },
  detail: {
    biography: [
      "Johann Mendel nació en julio de 1822 en Heinzendorf (hoy Hynčice, República Checa), hijo de campesinos. Su " +
        "padre le enseñó a injertar árboles frutales. Estudió pagándose los gastos con clases particulares, y su " +
        "hermana menor, Theresia, renunció a parte de su herencia para que pudiera seguir estudiando.",
      "En 1843 entró en la abadía agustina de Santo Tomás, en Brno, donde tomó el nombre de Gregor; fue ordenado " +
        "sacerdote en 1847. Su timidez ante los enfermos lo hizo fracasar como párroco, así que su abad lo envió a " +
        "enseñar y, entre 1851 y 1853, a estudiar ciencias en la Universidad de Viena.",
      "Entre 1856 y 1863 cruzó guisantes en el huerto de la abadía y publicó sus resultados en 1866. En 1868 fue " +
        "elegido abad. Murió en Brno en 1884; su trabajo, casi ignorado en vida, fue redescubierto en 1900.",
    ],
    contributions: [
      "Estudió la herencia rasgo por rasgo, contando cuántas plantas mostraban cada carácter en cada " +
        "generación. Por ejemplo, de 7.324 semillas, 5.474 eran redondas y 1.850 rugosas: una proporción de " +
        "2,96 a 1.",
      "Propuso que los caracteres dependen de elementos hereditarios en pares que se separan al formarse " +
        "las células reproductoras, lo que hoy llamamos genes y meiosis.",
      "Demostró con la planta Mirabilis que basta un solo grano de polen para la fecundación (1870).",
      "Tras su redescubrimiento en 1900, sus experimentos se convirtieron en la base de la genética moderna.",
    ],
    faith: [
      "Fue fraile agustino, sacerdote católico y, desde 1868, abad de Santo Tomás de Brno.",
      "El obispo de Brno le permitió estudiar en Viena con la condición de que no se apartara de su vocación.",
      "En el esquema de un sermón tardío predicó que la injusticia del mundo es vencida por «la gloria " +
        "eterna y la omnipotencia de Dios» (traducción propia).",
      "Meses antes de morir le dijo a un novicio: «Aunque he tenido que vivir muchos momentos amargos, debo " +
        "admitir con gratitud que lo bello y lo bueno prevalecieron» (traducción propia).",
    ],
    controversies: [
      {
        title: "¿Datos demasiado perfectos?",
        summary:
          "En 1936 el estadístico Ronald Fisher sostuvo que sus resultados se ajustaban a lo esperado mejor de lo " +
          "que permite el azar. Un análisis de Franklin y otros (2008) concluyó que no hace falta suponer fraude " +
          "para explicarlo, aunque ese ajuste sigue sin una explicación completa.",
      },
      {
        title: "El pleito por el impuesto a los monasterios",
        summary:
          "Desde 1874 se negó a pagar un impuesto a los monasterios, incluso cuando en 1876 se embargaron bienes " +
          "de la abadía.",
      },
    ],
  },
  quotes: [
    {
      quote: "grafting of fruit trees, in all of which Johann excelled",
      from: "en",
      wording:
        "injerto de árboles frutales, actividades en las que Johann destacó",
    },
    {
      quote: "a huge log had rolled over him and crushed part of his chest",
      from: "en",
      wording: "un enorme tronco le cayó encima y le aplastó parte del pecho",
    },
    {
      quote: "a severe but unspecified illness",
      from: "en",
      wording: "una enfermedad grave pero no especificada",
    },
    {
      quote: "his father sold the farmstead to Alois Sturm",
      from: "en",
      wording: "su padre vendió la granja a Alois Sturm",
    },
    {
      quote: "In my own branch he is almost the best",
      from: "en",
      wording: "En mi rama es casi el mejor",
    },
    {
      quote: "awkwardly uninformed answers in natural history",
      from: "en",
      wording: "respuestas torpes y poco informadas en historia natural",
    },
    {
      quote:
        "he attended lectures in experimental physics from Christian Andreas Doppler",
      from: "en",
      wording:
        "asistió a clases de física experimental impartidas por Christian Andreas Doppler",
    },
    {
      quote: "preliminary experiments with the commercial pea varieties",
      from: "en",
      wording:
        "experimentos preliminares esenciales con las variedades comerciales de guisantes",
    },
    {
      quote: "he fell ill during the written examination",
      from: "en",
      wording: "enfermó durante el examen escrito",
    },
    {
      quote: "having to neglect my plants and my bees so completely",
      from: "en",
      wording: "tener que descuidar por completo mis plantas y mis abejas",
    },
    {
      quote: "the beautiful and good prevailed",
      from: "en",
      wording: "lo bello y lo bueno prevalecieron",
    },
    {
      quote: "remember him as a human being and a Catholic priest as well",
      from: "en",
      wording: "recordarlo como ser humano y también como sacerdote católico",
    },
    {
      quote: "from each other again when reproductive cells are formed",
      from: "en",
      wording: "nuevamente cuando se forman las células reproductivas",
    },
    {
      quote: "From fertilization with single pollen grains",
      from: "en",
      wording: "De la fecundación con granos de polen individuales",
    },
    {
      quote: "provided the basis of modern genetics",
      from: "en",
      wording: "de la genética moderna",
    },
    {
      quote: "not become estranged from his profession",
      from: "en",
      wording: "no se alejara de su profesión",
    },
    {
      quote: "overcome by the eternal glory and omnipotence of God",
      from: "en",
      wording: "vencida por la gloria eterna y la omnipotencia de Dios",
    },
    {
      quote:
        "I must admit with gratitude that the beautiful and good prevailed",
      from: "en",
      wording:
        "debo admitir con gratitud que lo bello y lo bueno prevalecieron",
    },
    {
      quote: "can be explained without any fraud",
      from: "en",
      wording: "pueden explicarse sin ningún fraude",
    },
    {
      quote: "the exasperated authorities sequestered the monasterial estates",
      from: "en",
      wording: "las exasperadas autoridades confiscaron los bienes monásticos",
    },
  ],
};
