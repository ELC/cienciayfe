import type { ScientistText } from "@scientist";
import { credits } from "../constants.js";
import { SpanishBible } from "../../bible/index.js";

const { es: credit } = credits;

export const es: ScientistText = {
  personal: {
    name: "Nicolás Copérnico",
    hook:
      "Huérfano de padre a los diez años y canónigo sin ser sacerdote, " +
      "tardó casi treinta años en publicar su idea.",
    riddle:
      "Fui médico, administrador y hasta escribí sobre monedas falsas, " +
      "pero me recuerdan por sacar a la Tierra del centro del universo.",
    portraitAlt: "Retrato de Nicolás Copérnico",
  },
  life: {
    born: {
      title: "Llega Nicolás",
      place: "Toruń, Prusia Real",
      story:
        "Nicolás nace en la casa de *Nicolás Koppernigk*, un comerciante de cobre, y de *Barbara " +
        "Watzenrode*, hija de una familia importante de mercaderes. Es el *menor de cuatro hijos*: dos " +
        "varones y dos mujeres.",
    },
    "father-dies": {
      title: "Un tío como escudo",
      place: "Toruń",
      story:
        "Cuando Nicolás tiene unos diez años, *muere su padre*. Su tío materno, *Lucas Watzenrode*, " +
        "un clérigo que llegará a obispo, toma a los cuatro chicos bajo su protección. Él decidirá la " +
        "educación de Nicolás.",
    },
    "cathedral-school": {
      title: "Primeras letras en la catedral",
      place: "Włocławek",
      story:
        "Su tío lo manda a una *escuela catedralicia* para que reciba una educación humanista. Es el " +
        "primer paso de la carrera en la Iglesia que Lucas planea para él.",
    },
    krakow: {
      title: "Euclides con firma propia",
      place: "Cracovia",
      story:
        "Llega a la universidad junto a su hermano mayor, *Andreas*. Estudia latín, matemáticas y " +
        "*astronomía*, y se compra un Euclides y unas *tablas astronómicas* que todavía existen, con su " +
        "firma. Se va sin título, algo común entonces.",
    },
    bologna: {
      title: "Leyes de día, cielo de noche",
      place: "Bolonia",
      story:
        "Su tío lo manda a estudiar leyes, y parece que anda *corto de dinero*. Se aloja en casa del " +
        "astrónomo *Domenico Maria Novara*, quizás la primera mente que conoce capaz de discutir a " +
        "Ptolomeo. También aprende *griego*.",
    },
    aldebaran: {
      title: "La Luna tapa una estrella",
      place: "Bolonia",
      story:
        "Ayuda a Novara con sus observaciones. Una noche ven cómo la Luna pasa por delante de la " +
        "estrella *Aldebarán* y la tapa. Es una de sus primeras observaciones registradas del cielo.",
    },
    rome: {
      title: "Un eclipse en el año santo",
      place: "Roma",
      story:
        "Viaja con su hermano Andreas para el *año jubilar*. Allí da clases de matemáticas y " +
        "astronomía, y observa un *eclipse de Luna*.",
    },
    doctorate: {
      title: "Doctor al fin",
      place: "Ferrara",
      story:
        "Después de estudiar *medicina*, obtiene por fin su *doctorado en derecho canónico*. Ya tiene " +
        "asegurado un puesto de canónigo que le dará de qué vivir toda la vida.",
    },
    commentariolus: {
      title: "Un secreto escrito a mano",
      place: "Frombork",
      story:
        "Vive junto a la catedral y observa desde *una torre*. Escribe a mano un cuadernillo para " +
        "unos pocos amigos: la Tierra gira sobre sí misma y da vueltas *alrededor del Sol*. Promete una " +
        "obra mayor con las demostraciones.",
    },
    calendar: {
      title: "El calendario no cuadra",
      place: "Frombork",
      story:
        "Un concilio de la Iglesia le pide consejo para *reformar el calendario*. Responde por carta " +
        "que todavía no se conocen con suficiente precisión *los movimientos del cielo*.",
    },
    olsztyn: {
      title: "Médico, administrador, defensor",
      place: "Olsztyn",
      story:
        "Sus «ratos libres» no son tranquilos: administra tierras, trabaja como *médico* y escribe " +
        "sobre la moneda. Cuando atacan los *Caballeros Teutónicos*, él defiende un castillo.",
    },
    "never-priest": {
      title: "Canónigo, nunca sacerdote",
      place: "Frombork",
      story:
        "Es canónigo, pero *nunca se ordenó sacerdote*. Su obispo amenaza con quitarle sus ingresos " +
        "si no lo hace. Nicolás *se sigue negando*.",
    },
    rheticus: {
      title: "Un discípulo inesperado",
      place: "Frombork",
      story:
        "Un joven profesor luterano, *Georg Joachim Rético*, viaja a estudiar con él y se queda unos " +
        "dos años. Rético dirá que *obligó al venerable anciano* a compartir sus ideas antes.",
    },
    "first-account": {
      title: "El primer anuncio impreso",
      place: "Gdańsk",
      story:
        "Rético publica la *primera explicación impresa* de la teoría de su maestro. El obispo " +
        "*Tiedemann Giese* y un cardenal también le insisten a Nicolás: tiene que publicar.",
    },
    "de-revolutionibus": {
      title: "El Sol en el centro",
      place: "Núremberg",
      story:
        "Copérnico *dedica el libro al papa Pablo III*. Escribe que el Sol está en medio de todo, en " +
        "el cosmos, «ese *bellísimo templo*». Sin firma, alguien agrega un prólogo que dice lo contrario " +
        "del libro, y sus amigos protestan.",
    },
    died: {
      title: "Se cierra el libro",
      place: "Frombork",
      story:
        "Muere tras un derrame cerebral. Se cuenta que llega a tener *su libro terminado* entre las " +
        "manos en el lecho de muerte. No ve lo que sigue: [Kepler](johannes-kepler) y " +
        "[Galileo](galileo-galilei) defienden su idea, y la Tierra *deja de ser el centro*.",
    },
  },
  gallery: {
    "1473-born": [
      {
        alt: "Grabado panorámico de una ciudad amurallada con torres y campanarios a orillas de un río",
        caption: "Vista de Toruń grabada por Matthäus Merian, 1641.",
        credit: credit(),
      },
    ],
    "1491-studied": [
      {
        alt: "Xilografía de una ciudad amurallada con castillo, iglesias y torres sobre una colina",
        caption:
          "Vista de Cracovia en la Crónica de Núremberg de Hartmann Schedel, 1493.",
        credit: credit(),
      },
    ],
    "1543-published": [
      {
        alt: "Diagrama de círculos concéntricos con el Sol en el centro y las órbitas de los planetas alrededor",
        caption:
          "El sistema heliocéntrico tal como aparece en De revolutionibus, 1543.",
        credit: credit(),
      },
      {
        alt: "Página manuscrita en latín con un diagrama de órbitas concéntricas dibujado a mano",
        caption:
          "Página del manuscrito autógrafo de De revolutionibus con el esquema heliocéntrico.",
        credit: credit(),
      },
    ],
  },
  epilogue: {
    denomination: "Católico (canónigo de Frombork)",
    reflection: [
      "Huérfano de padre a los diez años, Copérnico creció bajo la tutela de su tío Lucas, que le trazó una " +
        "carrera en la Iglesia. Estudió en Cracovia, Bolonia, Padua y Ferrara, y fue canónigo de Frombork sin " +
        "llegar a ordenarse sacerdote: administró tierras, defendió un castillo y atendió enfermos. En sus ratos " +
        "libres miraba el cielo desde una torre, y durante casi treinta años guardó en manuscrito una idea " +
        "audaz: que la Tierra gira alrededor del *Sol*.",
      "Su historia recuerda en algo a la de *Ester*, huérfana criada por un pariente que la tomó por hija " +
        "(Ester 2:7). Copérnico dedicó su libro al papa Pablo III y advirtió contra quienes torcieran la " +
        "Escritura para juzgar lo que no entendían. Según una tradición, recibió el libro impreso en su lecho " +
        "de muerte, en 1543. Los cielos que estudió siguieron contando la gloria de su Creador.",
    ],
    verse: {
      text: "Los cielos proclaman la gloria de Dios y el firmamento despliega la destreza de sus manos.",
      citation: "Salmos 19:1",
      translation: SpanishBible.NTV,
    },
  },
  detail: {
    biography: [
      "Nicolás Copérnico nació en Toruń (hoy Polonia) en 1473, el menor de cuatro hijos de un comerciante de " +
        "cobre. Su padre murió cuando él tenía unos diez años, y su tío Lucas Watzenrode, que llegaría a obispo de " +
        "Warmia, se hizo cargo de su educación. Estudió artes en Cracovia, derecho canónico en Bolonia y medicina " +
        "en Padua, y se doctoró en derecho canónico en Ferrara en 1503.",
      "Gracias a su tío fue canónigo de la catedral de Frombork, un cargo de la Iglesia que le dio sustento de por " +
        "vida, aunque nunca se ordenó sacerdote. Administró tierras, defendió el castillo de Olsztyn contra los " +
        "caballeros teutónicos (1520–1521), escribió sobre la reforma de la moneda y trabajó como médico.",
      "Hacia 1510–1514 hizo circular entre amigos un breve manuscrito, el Commentariolus, con la idea de que la " +
        "Tierra gira alrededor del Sol. Su gran libro, De revolutionibus, se imprimió en Núremberg en 1543, después " +
        "de que el joven profesor luterano Rheticus lo convenciera de publicarlo. Murió en Frombork ese mismo año.",
    ],
    contributions: [
      "En el Commentariolus resumió su sistema en siete principios: la Tierra gira sobre sí misma cada día, " +
        "da una vuelta al Sol cada año, y el aparente retroceso de los planetas en el cielo es un efecto del " +
        "movimiento de la propia Tierra.",
      "De revolutionibus (1543) desarrolló con todas sus matemáticas un universo centrado en el Sol. Todavía " +
        "usaba círculos y epiciclos, pero muchos astrónomos admiraron sus modelos, sobre todo porque eliminaba el " +
        "«ecuante», un artificio de la astronomía de Ptolomeo.",
      "En 1514 el Concilio de Letrán V le pidió consejo sobre la reforma del calendario. Respondió por carta " +
        "que los movimientos del cielo aún no se conocían con suficiente precisión.",
      "Su obra abrió el camino a Kepler, cuyo Mysterium cosmographicum (1596) fue el primer libro " +
        "abiertamente heliocéntrico después del suyo, y a la defensa de Galileo.",
    ],
    faith: [
      "Fue canónigo católico del cabildo de Frombork toda su vida adulta. En 1531 su obispo lo amenazó con " +
        "retirarle sus ingresos si no se ordenaba sacerdote, y aun así no lo hizo.",
      "Dedicó De revolutionibus al papa Pablo III y agradeció en la dedicatoria al cardenal Nicolás " +
        "Schönberg y al obispo Tiedemann Giese, que lo habían animado a publicar.",
      "En esa dedicatoria previno contra los «habladores» que, sin saber matemáticas, juzgaran su obra " +
        "«torciendo gravemente algunos pasajes de la Escritura» a su favor (traducción propia).",
    ],
    controversies: [
      {
        title: "El prólogo que no escribió",
        summary:
          "El teólogo luterano Andreas Osiander, que supervisó el final de la impresión, añadió sin firmar una " +
          "carta al lector según la cual las hipótesis del libro «no necesitan ser verdaderas, ni siquiera " +
          "probables». Contradecía el libro; Rheticus y Giese protestaron, y Kepler reveló después quién la " +
          "había escrito.",
      },
      {
        title: "¿Lo condenó la Iglesia?",
        summary:
          "No en vida. Según la Stanford Encyclopedia, hacia 1600 no había una posición católica oficial sobre su " +
          "sistema y no se consideraba herejía. En 1616, en el contexto del caso Galileo, la Congregación del " +
          "Índice suspendió su libro «hasta que se corrija».",
      },
    ],
  },
  quotes: [
    {
      quote: "the youngest of four children of Nicolaus Copernicus",
      from: "en",
      wording: "el menor de cuatro hijos de Nicolás Copérnico",
    },
    {
      quote: "When young Nicolaus was ten years old his father died",
      from: "en",
      wording: "Cuando el joven Nicolás tenía diez años, su padre",
    },
    {
      quote: "where he received a good standard humanist education",
      from: "en",
      wording: "de Włocławek, donde recibió una buena formación humanista",
    },
    {
      quote: "Copernicus purchased a copy of the Latin translation of Euclid",
      from: "en",
      wording: "la traducción latina de los Elementos de Euclides",
    },
    {
      quote: "a mind that dared to challenge the authority of",
      from: "en",
      wording: "una mente que se atrevía a desafiar la autoridad de",
    },
    {
      quote: "he observed the Moon eclipse the star Aldebaran",
      from: "en",
      wording: "Observó el eclipse lunar de la estrella Aldebarán",
    },
    {
      quote: "Copernicus also gave a lecture on mathematics in Rome",
      from: "en",
      wording:
        "Copérnico también impartió una conferencia sobre matemáticas en Roma",
    },
    {
      quote: "he decided formally to obtain his doctorate in Canon Law",
      from: "en",
      wording: "decidió obtener formalmente su doctorado en Derecho Canónico",
    },
    {
      quote: "theory of a universe with the sun at its centre",
      from: "en",
      wording: "de un universo con el sol en su centro",
    },
    {
      quote: "the Pope appealed to experts for advice in 1514",
      from: "en",
      wording: "el Papa solicitó consejo a expertos en 1514",
    },
    {
      quote: "He was responsible for the administration of various holdings",
      from: "en",
      wording: "responsable de la administración de diversas",
    },
    {
      quote: "Although Copernicus was a canon, he had never become a priest",
      from: "en",
      wording: "Aunque Copérnico era canónigo, nunca se ordenó sacerdote",
    },
    {
      quote:
        "Rheticus arrived at Frauenburg where he spent about two years with Copernicus",
      from: "en",
      wording:
        "Rheticus llegó a Frauenburg, donde pasó cerca de dos años con Copérnico",
    },
    {
      quote: "Most importantly, he convinced Copernicus to publish",
      from: "en",
      wording: "lo que es más importante, convenció a Copérnico de publicar",
    },
    {
      quote: "He added a dedication to Pope Paul III",
      from: "en",
      wording: "Añadió una dedicatoria al papa Pablo III",
    },
    {
      quote: "for the first time on his deathbed",
      from: "en",
      wording: "por primera vez en su lecho de muerte",
    },
    {
      quote: "officially installed as a canon of the Ermland Chapter",
      from: "en",
      wording: "instalado oficialmente como canónigo del Capítulo de Ermland",
    },
    {
      quote: "It contains seven axioms which Copernicus gives",
      from: "en",
      wording: "Contiene siete axiomas que Copérnico da",
    },
    {
      quote: "he admired the elimination of the equant",
      from: "en",
      wording: "admiraba la eliminación del ecuante",
    },
    {
      quote: "Fifth Lateran Council decided to improve the calendar",
      from: "en",
      wording: "el Quinto Concilio de Letrán decidió mejorar el calendario",
    },
    {
      quote: "the first completely Copernican work by an adherent",
      from: "en",
      wording: "la primera obra completamente copernicana de un",
    },
    {
      quote: "his bishop threatened to take away his income",
      from: "en",
      wording: "su obispo amenazó con retirarle sus ingresos",
    },
    {
      quote:
        "He gave credit to Schönberg and Giese for encouraging him to publish",
      from: "en",
      wording: "Schönberg y Giese por haberlo animado a publicar",
    },
    {
      quote: "badly distorting some passages of Scripture to their purpose",
      from: "en",
      wording: "distorsionando groseramente algunos pasajes de las Escrituras",
    },
    {
      quote: "Osiander appended an anonymous preface to the work",
      from: "en",
      wording: "añadió un prefacio anónimo a la obra",
    },
    {
      quote:
        "the true author of the letter was not revealed publicly until Kepler did so",
      from: "en",
      wording:
        "La carta no estaba firmada y su verdadero autor no se reveló públicamente hasta que Kepler lo hizo",
    },
    {
      quote:
        "in 1600 there was no official Catholic position on the Copernican system",
      from: "en",
      wording:
        "en 1600 no existía una postura oficial católica sobre el sistema copernicano",
    },
  ],
};
