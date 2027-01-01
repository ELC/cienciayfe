import type { ScientistText } from "@scientist";
import { credits } from "../constants.js";
import { SpanishBible } from "../../bible/index.js";

const { es: credit } = credits;

export const es: ScientistText = {
  personal: {
    name: "James Clerk Maxwell",
    hook: "En la escuela lo llamaban «Dafty». De niño solo quería saber una cosa: «¿cómo funciona eso?».",
    riddle:
      "De niño lo preguntaba todo: «¿y eso cómo funciona?». De mayor tomé " +
      "la primera foto en color de la historia: una cinta de tela escocesa.",
    portraitAlt: "Fotografía de James Clerk Maxwell",
  },
  life: {
    born: {
      title: "Llega James",
      place: "Edimburgo",
      story:
        "Su padre, *John Clerk Maxwell*, es abogado y aficionado a los experimentos; su madre es " +
        "*Frances Cay*. Crece en el campo preguntando por todo: «¿*cómo funciona eso*?».",
    },
    "mother-died": {
      title: "¿Cómo funciona eso?",
      place: "Escocia",
      story:
        "Su madre lo educa y le enseña a mirar *la naturaleza hacia Dios*. Muere tras una operación " +
        "sin anestesia. Cuando le dicen que está en el cielo, James, de ocho años, dice: «Ahora *ya no le " +
        "va a doler*».",
    },
    ovals: {
      title: "Óvalos con hilo",
      place: "Edimburgo",
      story:
        "En el colegio sus compañeros le dicen *«Dafty»*. Con catorce años escribe un trabajo sobre " +
        "cómo *dibujar óvalos* con hilo y alfileres, y un profesor lo lee ante los sabios.",
    },
    "borrowed-apparatus": {
      title: "Aparatos prestados",
      place: "Edimburgo",
      story:
        "El profesor *James Forbes* le deja usar los aparatos de la clase para sus propios " +
        "experimentos. James se lleva a casa libros de *Newton* y Fourier.",
    },
    "glorify-god": {
      title: "Glorificar a Dios",
      place: "Cambridge",
      story:
        "Llega con un saber inmenso pero *desordenado*. Le escribe a su amigo *Lewis Campbell* que " +
        "cree que «el fin principal del hombre es *glorificar a Dios* y gozar de Él para siempre».",
    },
    "second-wrangler": {
      title: "Segundo entre los mejores",
      place: "Cambridge",
      story:
        "Termina *segundo* en los exigentes exámenes de matemáticas, y empata el primer puesto en un " +
        "premio. Empieza a estudiar *las líneas de fuerza* de [Faraday](michael-faraday).",
    },
    "father-died": {
      title: "Un padre que se va",
      place: "Aberdeen",
      story:
        "Su padre enferma y *muere*. Ese mismo año James empieza a dar clases como *profesor* en otra " +
        "universidad.",
    },
    "saturn-rings": {
      title: "Anillos hechos de partículas",
      place: "Aberdeen",
      story:
        "Gana un premio con un ensayo sobre *los anillos de Saturno*: dice que deben estar hechos de " +
        "muchas partículas pequeñas. Mucho después, las *sondas Voyager* le darán la razón.",
    },
    katherine: {
      title: "Katherine",
      place: "Aberdeen",
      story:
        "Se casa con *Katherine Dewar*, hija del director del colegio. Le escribe: cuanto más entremos " +
        "juntos en *la obra de Cristo*, más lugar tendrá Él para obrar en nosotros.",
    },
    "workers-classes": {
      title: "Clases para obreros",
      place: "Londres",
      story:
        "Un amigo le gana otra cátedra, y un diario duda de que sepa *explicar*. James consigue un " +
        "puesto donde enseña nueve meses al año, más *clases nocturnas para obreros*.",
    },
    colors: {
      title: "Colores en una imagen",
      place: "Londres",
      story:
        "Muestra por primera vez cómo *reproducir colores* en una imagen. En esos años calcula " +
        "además que los efectos electromagnéticos viajan *a la velocidad de la luz*.",
    },
    "light-wave": {
      title: "La luz es una onda",
      place: "Londres",
      story:
        "Presenta las ecuaciones del campo electromagnético y concluye que *la luz misma* es una onda " +
        "electromagnética. Después vuelve a vivir *al campo*.",
    },
    laboratory: {
      title: "Un laboratorio por diseñar",
      place: "Cambridge",
      story:
        "Acepta *a regañadientes* ser el primer profesor de física experimental de un nuevo " +
        "laboratorio. Él mismo *lo diseña*.",
    },
    "reading-faraday": {
      title: "Leer primero a Faraday",
      place: "Oxford",
      story:
        "Cuenta que, antes de leer matemáticas sobre el tema, *leyó entero a Faraday*, y que su forma " +
        "de pensar también era matemática. Aquí aparecen por primera vez completas *sus ecuaciones*.",
    },
    "great-works": {
      title: "Grandes son las obras",
      place: "Cambridge",
      story:
        "Sobre la puerta del laboratorio hace tallar un salmo en latín: «*Grandes son las obras del " +
        "Señor*, dignas de estudio para todos los que se deleitan en ellas».",
    },
    "learn-from-christ": {
      title: "Aprender de Cristo",
      place: "Cambridge",
      story:
        "Lo invitan a una sociedad que busca armonizar ciencia y fe, y dice que no. Escribe que los " +
        "hombres de ciencia *necesitan aprender de Cristo*, pero que sus intentos de armonía no deben " +
        "llevar *el sello de una sociedad*.",
    },
    died: {
      title: "Nadie con más calma",
      place: "Cambridge",
      story:
        "Muere a los cuarenta y ocho años, de la *misma enfermedad* que su madre. Su médico dice que " +
        "nadie enfrentó la muerte *con más calma*. De sus ecuaciones nacen la *radio*, la televisión y la " +
        "relatividad de Einstein.",
    },
  },
  gallery: {
    "1831-born": [
      {
        alt: "Grabado de Edimburgo visto desde una colina con las ruinas de una capilla en primer plano",
        caption:
          "Edimburgo desde la capilla de San Antonio, grabado de William Miller según Stanfield, 1843.",
        credit: credit(),
      },
    ],
    "1850-studied": [
      {
        alt: "Grabado coloreado de la fachada de un colegio universitario frente a una calle",
        caption:
          "Peterhouse (St. Peter's College), Cambridge, grabado publicado por Rudolph Ackermann, 1815.",
        credit: credit(),
      },
    ],
    "1856-family": [
      {
        alt: "Fotografía coloreada de un edificio universitario de granito con torre",
        caption:
          "El Marischal College de Aberdeen en un fotocromo de entre 1890 y 1900.",
        credit: credit(),
      },
    ],
    "1861-discovery": [
      {
        alt: "Fotografía en color de una cinta de tela escocesa con un lazo",
        caption:
          "La cinta de tartán, primera fotografía en color por el método de tres colores, 1861.",
        credit: credit(),
      },
    ],
  },
  epilogue: {
    denomination: "Iglesia de Escocia (presbiteriano)",
    reflection: [
      "Maxwell creció preguntando «¿cómo funciona eso?». Su madre lo educó en casa, lo animó a mirar a " +
        "través de la naturaleza al Dios de la naturaleza y, según su biografía, a los ocho años podía recitar " +
        "entero el Salmo 119. Ese mismo año ella murió tras una operación sin anestesia. En la escuela lo " +
        "llamaban «Dafty»; a los catorce escribió su primer trabajo científico, y años después concluyó que " +
        "la *luz* es una perturbación electromagnética.",
      "Su vida recuerda a la de *Timoteo*, que desde la niñez conoció las Sagradas Escrituras por la fe de " +
        "su madre y de su abuela (2 Timoteo 1:5; 3:15). Maxwell fue anciano de su parroquia, hizo grabar en " +
        "la puerta de su laboratorio que grandes son las obras del Señor y murió a los cuarenta y ocho años, " +
        "de la misma enfermedad y a la misma edad que su madre. Su médico dijo que nadie afrontó la muerte con " +
        "más calma.",
    ],
    verse: {
      text: "Grandes son las obras del Señor; estudiadas por todos los que en ellas se deleitan.",
      citation: "Salmos 111:2",
      translation: SpanishBible.NVI,
    },
  },
  detail: {
    biography: [
      "James Clerk Maxwell nació en Edimburgo en 1831 y creció en la finca familiar de Glenlair, en Escocia. De " +
        "niño preguntaba sin parar cómo funcionaban las cosas. Su madre murió cuando él tenía ocho años. A los " +
        "catorce escribió su primer artículo científico, sobre cómo dibujar óvalos con hilo y alfileres.",
      "Estudió en Edimburgo y en Cambridge, donde fue segundo de su promoción en matemáticas (1854). Fue profesor " +
        "en Aberdeen, donde se casó con Katherine Dewar, y después en el King's College de Londres (1860–1865).",
      "En 1871 fue el primer profesor Cavendish de física experimental en Cambridge y diseñó el Laboratorio " +
        "Cavendish. Murió en Cambridge en 1879, a los 48 años, de la misma enfermedad que su madre, y fue enterrado " +
        "en Parton, cerca de Glenlair.",
    ],
    contributions: [
      "En 1865 presentó las ecuaciones del campo electromagnético y concluyó que la luz es una onda " +
        "electromagnética.",
      "Su Tratado de electricidad y magnetismo (1873) reunió esas ecuaciones en forma plenamente " +
        "desarrollada.",
      "Junto con Boltzmann, e independientemente, fundó la teoría cinética de los gases.",
      "Mostró que los anillos de Saturno deben estar formados por muchas partículas pequeñas (1857), algo " +
        "que confirmaron las sondas Voyager, y en 1861 hizo la primera demostración de fotografía en color.",
      "En el prefacio del Tratado contó que antes de leer matemáticas sobre electricidad leyó entera la obra " +
        "de Faraday, cuyo modo de pensar consideraba matemático aunque no usara símbolos.",
    ],
    faith: [
      "Era presbiteriano, de la Iglesia de Escocia: como señor de Glenlair ayudó a sostener al pastor de la " +
        "parroquia de Corsock, y en 1863 fue nombrado anciano de esa congregación.",
      "En 1851 escribió: «Creo, con los teólogos de Westminster […], que “el fin principal del hombre es " +
        "glorificar a Dios y gozar de Él para siempre”» (traducción propia).",
      "Hizo grabar en latín sobre la puerta del Laboratorio Cavendish el Salmo 111:2: «Grandes son las " +
        "obras del Señor».",
      "Escribió que los cristianos de mente científica deben estudiar la ciencia «para que su visión de la " +
        "gloria de Dios sea tan amplia como su ser lo permita» (traducción propia).",
    ],
    controversies: [],
  },
  quotes: [
    {
      quote: "Maxwell wrote a paper on ovals",
      from: "en",
      wording: "Maxwell escribió un artículo sobre óvalos",
    },
    {
      quote:
        "being admitted to the free use of the class apparatus for original experiments",
      from: "en",
      wording:
        "se le permitía usar libremente el material de clase para realizar experimentos originales",
    },
    {
      quote: "he obtained the position of Second Wrangler",
      from: "en",
      wording: "obtuvo el puesto de Segundo",
    },
    {
      quote:
        "father became ill and Maxwell wanted to be able to spend more time with him",
      from: "en",
      wording:
        "el padre de Maxwell enfermó y Maxwell deseaba poder pasar más tiempo con",
    },
    {
      quote: "won the Adams Prize, University of Cambridge",
      from: "en",
      wording: "ganó el Premio Adams de la Universidad",
    },
    {
      quote: "He will have the more room to work His work in us",
      from: "en",
      wording: "obra de Cristo, más espacio tendrá Él para obrar en nosotros",
    },
    {
      quote: "as the junior of the department, had to seek another post",
      from: "en",
      wording: "del departamento, tuvo que buscar otro puesto",
    },
    {
      quote: "first demonstration on colour reproduction",
      from: "en",
      wording: "primera demostración sobre reproducción en color",
    },
    {
      quote: "strong reason to conclude that light itself",
      from: "en",
      wording: "razones de peso para concluir que la luz misma",
    },
    {
      quote: "rather reluctantly, accepted an offer from Cambridge",
      from: "en",
      wording: "aceptó una oferta de Cambridge",
    },
    {
      quote: "before I began the study of electricity I resolved to read no",
      from: "en",
      wording: "antes de que yo empezara El estudio de la electricidad",
    },
    {
      quote: "pondered by all who delight in them",
      from: "en",
      wording: "en ellas meditan todos los que se deleitan",
    },
    {
      quote: "a boy with a Presbyterian father",
      from: "en",
      wording: "un niño con un padre presbiteriano",
    },
    {
      quote: "an electromagnetic disturbance in the form of waves",
      from: "en",
      wording: "una perturbación electromagnética en forma de ondas",
    },
    {
      quote:
        "first appeared in fully developed form in Electricity and Magnetism",
      from: "en",
      wording:
        "aparecieron por primera vez en su forma completamente desarrollada en Electricity and Magnetism",
    },
    {
      quote: "he formulated, independently of Ludwig",
      from: "en",
      wording: "formuló, independientemente de Ludwig",
    },
    {
      quote: "won the Adams Prize",
      from: "en",
      wording: "ganó el Premio Adams",
    },
    {
      quote: "the study of electricity I resolved to read no",
      from: "en",
      wording: "El estudio de la electricidad me impulsó a no leer",
    },
    {
      quote: "became an Elder in the congregation in 1863",
      from: "en",
      wording: "se convirtió en anciano de la congregación en 1863",
    },
    {
      quote: "have inscribed on the main doors the words of Psalm 111",
      from: "en",
      wording: "en las puertas principales las palabras del Salmo 111",
    },
    {
      quote: "bound to study science that their view of the glory of God",
      from: "en",
      wording:
        "obligados a estudiar ciencia para que su visión de la gloria de Dios",
    },
  ],
};
