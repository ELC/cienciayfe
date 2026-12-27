import { Field } from "../disciplinaryField.js";
import { pascal } from "./images/index.js";
import { FILE, NTV, PD, UPLOAD, commons } from "./constants.js";
import { LifeEventKind as K, type Scientist } from "../types.js";

const pascalMacTutor = {
  title:
    "J. J. O'Connor y E. F. Robertson, Blaise Pascal (MacTutor, University of St Andrews, 1996)",
  url: "https://mathshistory.st-andrews.ac.uk/Biographies/Pascal/",
};
const pascalSep = {
  title:
    "Desmond Clarke y William Wood, Blaise Pascal (Stanford Encyclopedia of Philosophy, 2015)",
  url: "https://plato.stanford.edu/entries/pascal/",
};
const pascalPerier = {
  title:
    "Gilberte Périer, Vie de Blaise Pascal (Œuvres complètes, Hachette, 1871; Wikisource)",
  url:
    "https://fr.wikisource.org/wiki/%C5%92uvres_compl%C3%A8tes_de_Blaise_Pascal_(Hachette,_1871)/" +
    "Vie_de_Blaise_Pascal",
};
const pascalPensees = {
  title:
    "Blaise Pascal, Pensées, trad. W. F. Trotter (Dutton, 1958; Project Gutenberg)",
  url: "https://www.gutenberg.org/cache/epub/18269/pg18269-images.html",
};

export const blaisePascal: Scientist = {
  slug: "blaise-pascal",
  personal: {
    name: "Blaise Pascal",
    born: 1623,
    died: 1662,
    field: Field.Mathematics,
    hook: "Una noche de 1654 escribió «Fuego» en un papel y lo llevó cosido a su ropa hasta la muerte.",
    portrait: {
      src: pascal,
      alt: "Retrato de Blaise Pascal",
      attribution: commons("Blaise_Pascal_Versailles,_circa_1690.JPG"),
    },
  },
  editorial: { verified: true, featured: false },
  life: [
    {
      year: 1623,
      kind: K.Born,
      title: "Llega Blaise",
      place: "Clermont",
      story:
        "Su padre, *Étienne Pascal*, es juez en un tribunal de impuestos y un buen matemático. Su " +
        "madre es *Antoinette Begon*. Blaise es el *único hijo varón*, entre sus hermanas *Gilberte* y " +
        "*Jacqueline*.",
      reference: { ...pascalPerier, quote: "ma mère, Antoinette Begon" },
    },
    {
      year: 1626,
      kind: K.Family,
      title: "Una casa sin madre",
      place: "Clermont",
      story:
        "Blaise tiene tres años cuando *muere su madre*. Su salud es frágil desde muy chico. Étienne " +
        "decide educarlo *él mismo*.",
      reference: {
        ...pascalSep,
        quote: "Following his mother's death when he was three years old",
      },
    },
    {
      year: 1631,
      kind: K.Studied,
      title: "Euclides a escondidas",
      place: "París",
      story:
        "Blaise *nunca va a la escuela*. Su padre le esconde los libros de matemáticas para que " +
        "primero aprenda latín y griego. Según Gilberte, Blaise dibuja figuras *con carbón* en el piso y " +
        "llega solo a una proposición de Euclides; su padre *le da a Euclides*.",
      reference: {
        ...pascalPerier,
        quote: "il prenoit du charbon et faisoit des figures",
      },
    },
    {
      year: 1640,
      kind: K.Published,
      title: "Un adolescente entre sabios",
      place: "París",
      story:
        "Su padre lo lleva a las reuniones de los sabios del círculo de *Marin Mersenne*. Con apenas " +
        "dieciséis años, Blaise les presenta una hoja de *teoremas de geometría*, que se imprime.",
      reference: {
        ...pascalMacTutor,
        quote: "At the age of 14 Blaise Pascal started to accompany his father",
      },
    },
    {
      year: 1640,
      kind: K.Family,
      title: "Detrás de su padre",
      place: "Ruan",
      story:
        "Nombran a Étienne *funcionario de impuestos* después de una revuelta, y Blaise lo sigue. " +
        "Gilberte cuenta que desde los dieciocho años no pasa *un día sin dolor*.",
      reference: { ...pascalSep, quote: "he never passed a day without pain" },
    },
    {
      year: 1642,
      kind: K.Discovery,
      title: "Engranajes que suman",
      place: "Ruan",
      story:
        "Para ayudar a su padre con las cuentas de impuestos, diseña *una máquina de calcular*. " +
        "Trabaja en ella durante años: será una de *las primeras calculadoras* mecánicas.",
      reference: { ...pascalMacTutor, quote: "his work collecting taxes" },
    },
    {
      year: 1646,
      kind: K.Faith,
      title: "Una familia que se convierte",
      place: "Ruan",
      story:
        "Étienne se lastima una pierna, y lo cuidan dos hombres de un movimiento religioso. Toda la " +
        "familia queda marcada. Blaise descubre, dice Gilberte, que la fe *obliga a vivir solo para Dios*.",
      reference: {
        ...pascalMacTutor,
        quote: "looked after by two young brothers from a religious movement",
      },
    },
    {
      year: 1647,
      kind: K.Controversy,
      title: "Mucho vacío en la cabeza",
      place: "Francia",
      story:
        "Blaise estudia *el vacío*, y discute sobre él con el filósofo *René Descartes*. Descartes " +
        "escribe que Pascal tiene «*demasiado vacío en la cabeza*».",
      reference: {
        ...pascalMacTutor,
        quote: "has too much vacuum in his head",
      },
    },
    {
      year: 1648,
      kind: K.Discovery,
      title: "El aire pesa menos arriba",
      place: "Puy-de-Dôme",
      story:
        "Organiza un experimento con *barómetros* a distintas alturas de una montaña. Muestra que la " +
        "*presión del aire baja* cuanto más se sube.",
      reference: {
        ...pascalSep,
        quote:
          "one of the most famous experiments of the scientific revolution",
      },
    },
    {
      year: 1651,
      kind: K.Family,
      title: "Se va su único maestro",
      place: "Francia",
      story:
        "*Muere Étienne*, el padre que fue su único maestro. Blaise le escribe a una hermana una carta " +
        "sobre *el sentido cristiano de la muerte*.",
      reference: {
        ...pascalMacTutor,
        quote: "giving a deeply Christian meaning to death",
      },
    },
    {
      year: 1652,
      kind: K.Family,
      title: "Una hermana tras los muros",
      place: "Port-Royal",
      story:
        "Su hermana *Jacqueline* entra como monja en un convento, aunque él *se opone*. Blaise queda " +
        "solo y con la salud débil.",
      reference: {
        ...pascalSep,
        quote:
          "despite her brother's opposition, Jacqueline Pascal joined Port-Royal",
      },
    },
    {
      year: 1654,
      kind: K.Discovery,
      title: "Azar entre dos amigos",
      place: "Francia",
      story:
        "Todavía en cama, se escribe con el matemático *Pierre de Fermat* sobre juegos de azar. Juntos " +
        "ponen las bases de la *teoría de la probabilidad*.",
      reference: {
        ...pascalMacTutor,
        quote: "he laid the foundation for the theory of probability",
      },
    },
    {
      year: 1654,
      kind: K.Faith,
      title: "Noche de fuego",
      place: "París",
      story:
        "Una noche anota en un papel: «*Fuego*. Dios de Abraham, Dios de Isaac, Dios de Jacob. No de " +
        "los filósofos y de los sabios… Alegría, alegría, alegría, *lágrimas de alegría*». Lo cose en su " +
        "ropa y lo lleva consigo *hasta su muerte*.",
      reference: {
        ...pascalSep,
        quote:
          "which he sewed into his coat and carried with him until his death",
      },
    },
    {
      year: 1656,
      kind: K.Published,
      title: "Cartas que hacen reír",
      place: "París",
      story:
        "Su amigo, el teólogo *Antoine Arnauld*, está por ser censurado. Blaise lo defiende con " +
        "dieciocho cartas firmadas con *un seudónimo*. Usan *la sátira y la burla* contra la enseñanza " +
        "moral de los jesuitas.",
      reference: {
        ...pascalSep,
        quote: "The Letters rely on satire and ridicule",
      },
    },
    {
      year: 1662,
      kind: K.Died,
      title: "Que Dios no me abandone",
      place: "París",
      story:
        "Organiza los *carruajes de cinco soles*, coches que cualquiera puede tomar, y da su parte a " +
        "*los pobres* que pasan hambre. Muere con mucho dolor, a los treinta y nueve años. Sus últimas " +
        "palabras: «*Que Dios no me abandone jamás*».",
      reference: {
        ...pascalPerier,
        quote: "aimer les pauvres avec tant de tendresse",
      },
    },
    {
      year: 1670,
      kind: K.Published,
      title: "Razones del corazón",
      place: "París",
      story:
        "Entre sus papeles aparecen notas para *una defensa del cristianismo*: «el corazón tiene " +
        "*razones que la razón no conoce*». Su triángulo aritmético, por medio de John Wallis, lleva a " +
        "[Newton](isaac-newton) al teorema del binomio. Este libro lo vuelve una voz mayor del " +
        "*pensamiento cristiano*.",
      reference: {
        ...pascalMacTutor,
        quote:
          "was to lead Newton to his discovery of the general binomial theorem",
      },
    },
  ],
  gallery: {
    "1640-family": [
      {
        src: `${UPLOAD}8/8d/Theatrum_Vrbium_00118_Rouen.jpg`,
        alt: "Grabado de una ciudad con murallas y campanarios junto al río Sena",
        caption:
          "Vista de Ruan en el Theatrum Urbium de Abraham Saur, edición de 1610.",
        credit: PD,
        source: `${FILE}Theatrum_Vrbium_00118_Rouen.jpg`,
      },
    ],
    "1642-discovery": [
      {
        src:
          `${UPLOAD}thumb/8/80/Arts_et_Metiers_Pascaline_dsc03869.jpg/` +
          "1280px-Arts_et_Metiers_Pascaline_dsc03869.jpg",
        alt: "Caja de latón con ruedas dentadas y ventanillas numeradas en la tapa",
        caption:
          "Una pascalina firmada por Pascal en 1642, en el Musée des Arts et Métiers de París.",
        credit: "David Monniaux, CC BY-SA 3.0, vía Wikimedia Commons",
        source: `${FILE}Arts_et_Metiers_Pascaline_dsc03869.jpg`,
      },
      {
        src:
          `${UPLOAD}thumb/7/78/Pascaline-CnAM_823-1-IMG_1506-black.jpg/` +
          "1280px-Pascaline-CnAM_823-1-IMG_1506-black.jpg",
        alt: "Calculadora mecánica de latón con ruedas de dientes sobre fondo negro",
        caption:
          "Pascalina conservada en el Conservatoire national des arts et métiers de París.",
        credit: "Rama, CC BY-SA 3.0 FR, vía Wikimedia Commons",
        source: `${FILE}Pascaline-CnAM_823-1-IMG_1506-black.jpg`,
      },
    ],
    "1648-discovery": [
      {
        src:
          `${UPLOAD}thumb/f/f7/Blaise_pascal%2C_storia_del_grande_esperimento_dell%27equilibrio_dei_liquidi%2C_` +
          "per_charles_savreux%2C_parigi_1648.jpg/1280px-Blaise_pascal%2C_storia_del_grande_esperimento_" +
          "dell%27equilibrio_dei_liquidi%2C_per_charles_savreux%2C_parigi_1648.jpg",
        alt: "Libro antiguo abierto en una vitrina, con la portada impresa en francés",
        caption:
          "Relato de la gran experiencia del equilibrio de los líquidos, París, 1648.",
        credit: "Francesco Bini, CC BY-SA 4.0, vía Wikimedia Commons",
        source:
          `${FILE}Blaise_pascal,_storia_del_grande_esperimento_dell%27equilibrio_dei_liquidi,_` +
          "per_charles_savreux,_parigi_1648.jpg",
      },
    ],
  },
  epilogue: {
    denomination: {
      label: "Católico (vinculado al jansenismo de Port-Royal)",
      reference: {
        title:
          "Desmond Clarke y William Wood, «Blaise Pascal», Stanford Encyclopedia of Philosophy",
        url: "https://plato.stanford.edu/entries/pascal/",
        quote: "a book in defence of the Catholic faith",
      },
    },
    reflection: [
      "Pascal perdió a su madre a los tres años, nunca fue a la escuela y, según su hermana Gilberte, dedujo " +
        "por sí solo teoremas de geometría dibujando con carbón en el suelo. Inventó una calculadora para " +
        "ayudar a su padre, sentó con Fermat las bases de la probabilidad y desde los dieciocho años, decía, " +
        "no pasó un día sin dolor. La noche del 23 de noviembre de 1654 escribió en un papel que llevó cosido " +
        "a su ropa: «*Fuego*. Dios de Abraham, Dios de Isaac, Dios de Jacob».",
      "Su vida recuerda a la de *Moisés*, a quien Dios habló desde una zarza ardiente y se presentó con esas " +
        "mismas palabras (Éxodo 3). Después de aquel fuego, Pascal dio a los pobres hasta pedir prestado y " +
        "reunió apuntes para una defensa del cristianismo que serían los *Pensamientos*. Murió a los treinta y " +
        "nueve años; sus últimas palabras, según Gilberte, fueron: «Que Dios no me abandone jamás».",
    ],
    verse: {
      text:
        "Yo soy el Dios de tu padre, el Dios de Abraham, el Dios de Isaac y el Dios de Jacob. Cuando Moisés " +
        "oyó esto, se cubrió el rostro porque tenía miedo de mirar a Dios.",
      citation: "Éxodo 3:6",
      translation: NTV,
    },
  },
  detail: {
    biography: [
      "Blaise Pascal nació en Clermont (Francia) en 1623. Su madre murió cuando tenía tres años, y su padre, " +
        "Étienne, juez y matemático, lo educó él mismo en casa, en París desde 1631. Según su hermana Gilberte, " +
        "de niño redescubrió por su cuenta parte de la geometría de Euclides, aunque ella pudo exagerar.",
      "A los dieciséis presentó un ensayo sobre las cónicas y poco después diseñó una calculadora mecánica para " +
        "ayudar a su padre con los impuestos. Tuvo mala salud casi toda su vida. La noche del 23 de noviembre de " +
        "1654 vivió una experiencia religiosa que anotó en un papel, el Memorial, que llevó cosido a su ropa hasta " +
        "su muerte.",
      "Escribió las Cartas provinciales (1656–1657), organizó un servicio de carruajes públicos y daba a los pobres " +
        "incluso lo que no tenía. Murió en París en 1662, a los 39 años; sus notas para una defensa del " +
        "cristianismo se publicaron en 1670 como los Pensamientos.",
    ],
    contributions: [
      {
        text:
          "Su Ensayo sobre las cónicas (1640), escrito a los dieciséis años, incluía el teorema del «hexágono " +
          "místico» de la geometría proyectiva.",
        reference: {
          ...pascalMacTutor,
          quote: "It contained a number of projective geometry theorems",
        },
      },
      {
        text: "La pascalina, que construyó entre 1642 y 1645, es una de las primeras calculadoras mecánicas.",
        reference: {
          ...pascalMacTutor,
          quote: "He worked on it for three years between 1642 and 1645",
        },
      },
      {
        text:
          "En su correspondencia con Fermat (1654) sentó las bases de la teoría de la probabilidad, y su " +
          "estudio del triángulo aritmético llevó, a través de Wallis, al teorema del binomio de Newton.",
        reference: {
          ...pascalMacTutor,
          quote:
            "in correspondence with Fermat he laid the foundations for the theory of probability",
        },
      },
      {
        text:
          "Sus experimentos con el barómetro en el Puy-de-Dôme (1648) mostraron que la presión del aire " +
          "disminuye con la altura, y formuló la ley de la presión de los líquidos que lleva su nombre.",
        reference: {
          ...pascalMacTutor,
          quote: "the pressure of the atmosphere decreases with height",
        },
      },
    ],
    faith: [
      {
        text:
          "Fue católico, cercano al monasterio de Port-Royal y al jansenismo; su hermana Jacqueline entró allí " +
          "como religiosa en 1652.",
        reference: {
          ...pascalSep,
          quote: "which was under the spiritual supervision of Jansenists",
        },
      },
      {
        text:
          "El Memorial comienza: «Fuego. Dios de Abraham, Dios de Isaac, Dios de Jacob. No de los filósofos y " +
          "de los sabios. Certeza. Certeza. Sentimiento. Alegría. Paz. Dios de Jesucristo» (traducción propia).",
        reference: {
          ...pascalPerier,
          quote: "Certitude. Certitude. Sentiment. Joie. Paix",
        },
      },
      {
        text:
          "En los Pensamientos escribió: «El corazón tiene sus razones, que la razón no conoce» (traducción " +
          "propia de la versión inglesa de Trotter).",
        reference: {
          ...pascalPensees,
          quote: "The heart has its reasons, which reason does not know",
        },
      },
      {
        text: "Según Gilberte, sus últimas palabras fueron «¡Que Dios no me abandone nunca!» (traducción propia).",
        reference: {
          ...pascalPerier,
          quote: "Ce qui fut comme ses dernières paroles",
        },
      },
    ],
    controversies: [
      {
        title: "Las Cartas provinciales",
        summary:
          "Para defender al teólogo jansenista Antoine Arnauld, censurado en la Sorbona, publicó con seudónimo 18 " +
          "cartas abiertas que ridiculizaban la enseñanza moral de los jesuitas.",
        references: [
          {
            ...pascalSep,
            quote: "This provoked Pascal to write a series of open letters",
          },
          {
            ...pascalMacTutor,
            quote:
              "These were written in defence of his friend Antoine Arnauld",
          },
        ],
      },
      {
        title: "La apuesta: ¿una prueba de Dios?",
        summary:
          "Su famosa «apuesta» suele presentarse como un argumento para demostrar que Dios existe. La Stanford " +
          "Encyclopedia sostiene que está escrita desde la perspectiva de un creyente y no pretende probar la " +
          "existencia de Dios.",
        references: [
          {
            ...pascalSep,
            quote:
              "does it presuppose a philosophical argument in favour of God's existence",
          },
          {
            ...pascalPensees,
            quote: "Let us weigh the gain and the loss in wagering that God is",
          },
        ],
      },
    ],
  },
};
