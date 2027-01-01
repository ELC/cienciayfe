import type { ScientistText } from "@scientist";
import { credits } from "../constants.js";
import { SpanishBible } from "../../bible/index.js";

const { es: credit } = credits;

export const es: ScientistText = {
  personal: {
    name: "Georges Lemaître",
    hook: "Soldado en las trincheras, sacerdote después. A Einstein, su gran idea le pareció «abominable».",
    riddle:
      "Einstein me dijo que mi física era «abominable». Años después aplaudió mi idea de que el universo tuvo un comienzo.",
    portraitAlt: "Fotografía de Georges Lemaître",
  },
  life: {
    born: {
      title: "Llega Georges",
      place: "Charleroi",
      story:
        "Su padre, *Joseph*, tiene una fábrica de vidrio; su madre se llama *Marguerite*. Georges es " +
        "el mayor de tres hijos que sobreviven, en una familia muy católica.",
    },
    "double-vocation": {
      title: "Sacerdote y científico",
      place: "Charleroi",
      story:
        "A los nueve años ya siente una doble vocación: ser *sacerdote y científico*. Con los " +
        "jesuitas, su talento para *las matemáticas* aparece enseguida.",
    },
    "factory-fire": {
      title: "La fábrica en llamas",
      place: "Bruselas",
      story:
        "Un incendio destruye la fábrica de su padre y la familia queda *al borde de la ruina*. " +
        "Joseph pide prestado para pagar a sus obreros y consigue otro trabajo. Georges cambia de colegio.",
    },
    leuven: {
      title: "Mejor en números",
      place: "Lovaina",
      story:
        "Lee a Euclides en griego y a los grandes matemáticos en latín. Le va bien en matemáticas y " +
        "física, *no tanto en ingeniería*.",
    },
    trenches: {
      title: "Voluntario en las trincheras",
      place: "Yser",
      story:
        "Estalla la guerra, y él y su hermano *Jacques* se ofrecen como voluntarios. En el frente " +
        "estudia física de *Poincaré*. Señala un error en el manual de artillería y lo acusan de " +
        "insubordinación. Recibe la *Cruz de Guerra*.",
    },
    doctorate: {
      title: "De ingeniero a matemático",
      place: "Lovaina",
      story:
        "Al volver cambia la ingeniería por *las matemáticas y la física*, y se doctora con *Charles " +
        "de la Vallée Poussin*. La guerra lo marcó, y entra al *seminario*.",
    },
    ordained: {
      title: "Las manos de un sacerdote",
      place: "Malinas",
      story:
        "El cardenal *Désiré-Joseph Mercier* lo anima a seguir estudiando *la relatividad*, y él mismo " +
        "lo ordena sacerdote.",
    },
    eddington: {
      title: "Junto a Eddington",
      place: "Cambridge",
      story:
        "Con una beca viaja a estudiar con el astrónomo *Arthur Eddington*, que le enseña astronomía " +
        "de las estrellas y *métodos numéricos*.",
    },
    america: {
      title: "Al otro lado del Atlántico",
      place: "Estados Unidos",
      story:
        "Cruza el Atlántico y trabaja en un observatorio con *Harlow Shapley*. Se inscribe además en " +
        "un *doctorado*.",
    },
    "expanding-universe": {
      title: "Un universo que crece",
      place: "Bruselas",
      story:
        "Con las ecuaciones de Einstein propone que *el universo se expande*, y que las galaxias se " +
        "alejan más rápido cuanto más lejos están. No difunde el trabajo, y *casi nadie lo lee*.",
    },
    abominable: {
      title: "Una física abominable",
      place: "Bruselas",
      story:
        "Camina por un parque con *Albert Einstein*. Einstein aprueba las cuentas, pero dice que, " +
        "físicamente, la idea le parece *completamente abominable*.",
    },
    "self-translated": {
      title: "Traducido por él mismo",
      place: "Londres",
      story:
        "Le recuerda a Eddington su trabajo, y Eddington *lo promueve*. Georges lo traduce él mismo " +
        "y decide dejar afuera su cálculo de la expansión.",
    },
    "single-quantum": {
      title: "Un único cuanto",
      place: "Londres",
      story:
        "Eddington dice que la idea de un comienzo le repugna. Georges responde que toda la energía " +
        "pudo estar en *un único cuanto*. Tacha antes de enviarla una frase: Dios está *esencialmente " +
        "oculto*.",
    },
    "most-beautiful": {
      title: "La más bella explicación",
      place: "Pasadena",
      story:
        "Einstein desconfía de la idea porque le recuerda demasiado *la creación*. Aun así, después de " +
        "oírlo, dice que es la explicación de la creación *más bella* que escuchó, quizás con algo de " +
        "ironía.",
    },
    pope: {
      title: "Dos caminos ante el papa",
      place: "Roma",
      story:
        "El papa había hablado como si la ciencia confirmara la creación. Georges distingue siempre " +
        "el *comienzo natural* de la creación teológica, e interviene ante el papa. Su siguiente discurso " +
        "*no repite* esa idea.",
    },
    computer: {
      title: "Una máquina que calcula",
      place: "Lovaina",
      story:
        "Trae la primera *computadora electrónica* de su universidad y la programa él mismo. Los " +
        "cálculos numéricos lo atrapan *hasta el final*.",
    },
    academy: {
      title: "Al frente de la Academia",
      place: "Ciudad del Vaticano",
      story:
        "Lo nombran *presidente de la Academia Pontificia de las Ciencias*. Defiende los *dos " +
        "caminos* hacia la verdad, el de la ciencia y el de la Revelación.",
    },
    died: {
      title: "Una historia para el universo",
      place: "Lovaina",
      story:
        "Gravemente enfermo, su sucesor *Odon Godart* le cuenta que se detectó la *radiación de " +
        "fondo* del universo, y él le agradece la noticia. Hoy la ley de la expansión lleva su nombre, y " +
        "como dicen sus archivos, Lemaître *le dio una historia al universo*.",
    },
  },
  gallery: {
    "1911-studied": [
      {
        alt: "Postal de una gran iglesia gótica con un tranvía en la plaza delante",
        caption:
          "La iglesia de San Pedro de Lovaina en una postal de entre 1912 y 1914.",
        credit: credit(),
      },
    ],
  },
  epilogue: {
    denomination: "Católico (sacerdote)",
    reflection: [
      "A los nueve años, según los archivos de Lovaina, Lemaître ya sentía una doble vocación: sacerdote y " +
        "científico. Vio a su familia al borde de la ruina tras el incendio de la fábrica de su padre, combatió " +
        "en las trincheras del Yser y estudió física entre las posiciones de su batería. La guerra lo marcó: " +
        "entró en el seminario, fue ordenado sacerdote y, en 1927, propuso que el universo se *expande*. " +
        "Einstein aprobó sus cálculos, pero su física le pareció «abominable».",
      "Distinguió siempre el comienzo natural del universo de la creación de la que habla la teología, y " +
        "recordaba que ciencia y Revelación son dos caminos hacia la verdad. En un borrador tachado escribió " +
        "que Dios está esencialmente oculto, palabras que recuerdan la exclamación de Isaías ante el Dios que " +
        "se encubre (Isaías 45:15). Ya muy enfermo, supo que se había hallado el eco de aquel comienzo, la " +
        "radiación de fondo cósmico, y agradeció la noticia.",
    ],
    verse: {
      text: "Tú, Dios y Salvador de Israel, eres un Dios que se oculta.",
      citation: "Isaías 45:15",
      translation: SpanishBible.NVI,
    },
  },
  detail: {
    biography: [
      "Georges Lemaître nació en Charleroi (Bélgica) en 1894, en una familia católica devota, y estudió con los " +
        "jesuitas. Empezó ingeniería en Lovaina en 1911, pero en 1914 se alistó como voluntario, combatió en el " +
        "Yser y recibió la Cruz de Guerra con palmas.",
      "Después de la guerra se doctoró en matemáticas (1920), entró en el seminario de Malinas y fue ordenado " +
        "sacerdote en 1923. Estudió con Arthur Eddington en Cambridge y luego en Harvard y el MIT.",
      "Desde 1927 fue profesor en Lovaina. Presidió la Pontificia Academia de las Ciencias desde 1960 y llevó a su " +
        "universidad su primera computadora electrónica. Murió en Lovaina en 1966, poco después de enterarse del " +
        "descubrimiento de la radiación de fondo cósmico.",
    ],
    contributions: [
      "En 1927 propuso, con las ecuaciones de Einstein, que el universo se expande, y dedujo que las " +
        "galaxias se alejan a una velocidad proporcional a su distancia, dos años antes que Hubble.",
      "En una carta a Nature (1931) propuso que el mundo tuvo un comienzo en el que toda su energía estaba " +
        "concentrada en «unos pocos cuantos o incluso un único cuanto» (traducción propia).",
      "A diferencia de Einstein, defendió la constante cosmológica y le buscó un origen cuántico, algo que " +
        "anticipa la actual «energía oscura».",
      "En 2018 la Unión Astronómica Internacional recomendó llamar a la ley de expansión «ley de " +
        "Hubble–Lemaître» en su honor.",
    ],
    faith: [
      "Fue sacerdote católico de la archidiócesis de Malinas, ordenado en 1923, y miembro de una " +
        "fraternidad sacerdotal, «Les Amis de Jésus», cuyos miembros hacían votos religiosos.",
      "Le gustaba recordar que hay «dos caminos» hacia la verdad, el de la ciencia y el de la Revelación, " +
        "y defendió la autonomía de ambos.",
      "En el borrador de su carta de 1931 escribió, y luego tachó, que quien cree en un ser supremo cree " +
        "también que «Dios está esencialmente oculto» (traducción propia).",
    ],
    controversies: [
      {
        title: "Pío XII y el comienzo del universo",
        summary:
          "En 1951 Pío XII dijo que la ciencia parecía haber presenciado el «Fiat lux» inicial, aunque aclaró que " +
          "eso no era una prueba absoluta de la creación. Según los archivos de Lemaître, él intervino con éxito " +
          "para que el papa dejara de vincular ambas cosas; un historiador del Observatorio Vaticano señala que " +
          "no se conoce el contenido de esa conversación.",
      },
      {
        title: "¿Le robó Hubble el descubrimiento?",
        summary:
          "La traducción inglesa de su artículo de 1927 omitió su cálculo de la velocidad de expansión. Mitton " +
          "señala que la tradujo el propio Lemaître y que la Royal Astronomical Society pidió solo una " +
          "parte del texto. La acusación de plagio contra Hubble no tiene apoyo.",
      },
    ],
  },
  quotes: [
    {
      quote: "it remained unread or poorly appreciated until 1930",
      from: "en",
      wording: "permaneció desconocida o poco valorada hasta 1930",
    },
    {
      quote:
        "physical point of view that appeared completely abominable to him",
      from: "en",
      wording:
        "punto de vista físico, aquello le parecía completamente abominable",
    },
    {
      quote: "most beautiful and satisfactory explanation of creation",
      from: "en",
      wording: "la explicación más bella y satisfactoria de la creación",
    },
    {
      quote: "sia riuscita a farsi testimone di quel primordiale",
      from: "it",
      wording: "ha logrado dar testimonio de aquel",
    },
    {
      quote: "plagiarized by Hubble, is not founded",
      from: "en",
      wording: "plagiado por Hubble, carece de fundamento",
    },
  ],
};
