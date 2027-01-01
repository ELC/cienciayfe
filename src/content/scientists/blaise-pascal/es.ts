import type { ScientistText } from "@scientist";
import { credits } from "../constants.js";
import { SpanishBible } from "../../bible/index.js";

const { es: credit } = credits;

export const es: ScientistText = {
  personal: {
    name: "Blaise Pascal",
    hook: "Una noche de 1654 escribió «Fuego» en un papel y lo llevó cosido a su ropa hasta la muerte.",
    riddle:
      "De adolescente inventé una calculadora para ayudar a mi padre con " +
      "los impuestos, y también ideé uno de los primeros autobuses de París.",
    portraitAlt: "Retrato de Blaise Pascal",
  },
  life: {
    born: {
      title: "Llega Blaise",
      place: "Clermont",
      story:
        "Su padre, *Étienne Pascal*, es juez en un tribunal de impuestos y un buen matemático. Su " +
        "madre es *Antoinette Begon*. Blaise es el *único hijo varón*, entre sus hermanas *Gilberte* y " +
        "*Jacqueline*.",
    },
    "mother-dies": {
      title: "Una casa sin madre",
      place: "Clermont",
      story:
        "Blaise tiene tres años cuando *muere su madre*. Su salud es frágil desde muy chico. Étienne " +
        "decide educarlo *él mismo*.",
    },
    "secret-euclid": {
      title: "Euclides a escondidas",
      place: "París",
      story:
        "Blaise *nunca va a la escuela*. Su padre le esconde los libros de matemáticas para que " +
        "primero aprenda latín y griego. Según Gilberte, Blaise dibuja figuras *con carbón* en el piso y " +
        "llega solo a una proposición de Euclides; su padre *le da a Euclides*.",
    },
    mersenne: {
      title: "Un adolescente entre sabios",
      place: "París",
      story:
        "Su padre lo lleva a las reuniones de los sabios del círculo de *Marin Mersenne*. Con apenas " +
        "dieciséis años, Blaise les presenta una hoja de *teoremas de geometría*, que se imprime.",
    },
    rouen: {
      title: "Detrás de su padre",
      place: "Ruan",
      story:
        "Nombran a Étienne *funcionario de impuestos* después de una revuelta, y Blaise lo sigue. " +
        "Gilberte cuenta que desde los dieciocho años no pasa *un día sin dolor*.",
    },
    calculator: {
      title: "Engranajes que suman",
      place: "Ruan",
      story:
        "Para ayudar a su padre con las cuentas de impuestos, diseña *una máquina de calcular*. " +
        "Trabaja en ella durante años: será una de *las primeras calculadoras* mecánicas.",
    },
    conversion: {
      title: "Una familia que se convierte",
      place: "Ruan",
      story:
        "Étienne se lastima una pierna, y lo cuidan dos hombres de un movimiento religioso. Toda la " +
        "familia queda marcada. Blaise descubre, dice Gilberte, que la fe *obliga a vivir solo para Dios*.",
    },
    vacuum: {
      title: "Mucho vacío en la cabeza",
      place: "Francia",
      story:
        "Blaise estudia *el vacío*, y discute sobre él con el filósofo *René Descartes*. Descartes " +
        "escribe que Pascal tiene «*demasiado vacío en la cabeza*».",
    },
    "puy-de-dome": {
      title: "El aire pesa menos arriba",
      place: "Puy-de-Dôme",
      story:
        "Organiza un experimento con *barómetros* a distintas alturas de una montaña. Muestra que la " +
        "*presión del aire baja* cuanto más se sube.",
    },
    "father-dies": {
      title: "Se va su único maestro",
      place: "Francia",
      story:
        "*Muere Étienne*, el padre que fue su único maestro. Blaise le escribe a una hermana una carta " +
        "sobre *el sentido cristiano de la muerte*.",
    },
    jacqueline: {
      title: "Una hermana tras los muros",
      place: "Port-Royal",
      story:
        "Su hermana *Jacqueline* entra como monja en un convento, aunque él *se opone*. Blaise queda " +
        "solo y con la salud débil.",
    },
    fermat: {
      title: "Azar entre dos amigos",
      place: "Francia",
      story:
        "Todavía en cama, se escribe con el matemático *Pierre de Fermat* sobre juegos de azar. Juntos " +
        "ponen las bases de la *teoría de la probabilidad*.",
    },
    "night-of-fire": {
      title: "Noche de fuego",
      place: "París",
      story:
        "Una noche anota en un papel: «*Fuego*. Dios de Abraham, Dios de Isaac, Dios de Jacob. No de " +
        "los filósofos y de los sabios… Alegría, alegría, alegría, *lágrimas de alegría*». Lo cose en su " +
        "ropa y lo lleva consigo *hasta su muerte*.",
    },
    "provincial-letters": {
      title: "Cartas que hacen reír",
      place: "París",
      story:
        "Su amigo, el teólogo *Antoine Arnauld*, está por ser censurado. Blaise lo defiende con " +
        "dieciocho cartas firmadas con *un seudónimo*. Usan *la sátira y la burla* contra la enseñanza " +
        "moral de los jesuitas.",
    },
    died: {
      title: "Que Dios no me abandone",
      place: "París",
      story:
        "Organiza los *carruajes de cinco soles*, coches que cualquiera puede tomar, y da su parte a " +
        "*los pobres* que pasan hambre. Muere con mucho dolor, a los treinta y nueve años. Sus últimas " +
        "palabras: «*Que Dios no me abandone jamás*».",
    },
    pensees: {
      title: "Razones del corazón",
      place: "París",
      story:
        "Entre sus papeles aparecen notas para *una defensa del cristianismo*: «el corazón tiene " +
        "*razones que la razón no conoce*». Su triángulo aritmético, por medio de John Wallis, lleva a " +
        "[Newton](isaac-newton) al teorema del binomio. Este libro lo vuelve una voz mayor del " +
        "*pensamiento cristiano*.",
    },
  },
  gallery: {
    "1640-family": [
      {
        alt: "Grabado de una ciudad con murallas y campanarios junto al río Sena",
        caption:
          "Vista de Ruan en el Theatrum Urbium de Abraham Saur, edición de 1610.",
        credit: credit(),
      },
    ],
    "1642-discovery": [
      {
        alt: "Caja de latón con ruedas dentadas y ventanillas numeradas en la tapa",
        caption:
          "Una pascalina firmada por Pascal en 1642, en el Musée des Arts et Métiers de París.",
        credit: credit("David Monniaux, CC BY-SA 3.0"),
      },
      {
        alt: "Calculadora mecánica de latón con ruedas de dientes sobre fondo negro",
        caption:
          "Pascalina conservada en el Conservatoire national des arts et métiers de París.",
        credit: credit("Rama, CC BY-SA 3.0 FR"),
      },
    ],
    "1648-discovery": [
      {
        alt: "Libro antiguo abierto en una vitrina, con la portada impresa en francés",
        caption:
          "Relato de la gran experiencia del equilibrio de los líquidos, París, 1648.",
        credit: credit("Francesco Bini, CC BY-SA 4.0"),
      },
    ],
  },
  epilogue: {
    denomination: "Católico (vinculado al jansenismo de Port-Royal)",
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
      translation: SpanishBible.NTV,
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
      "Su Ensayo sobre las cónicas (1640), escrito a los dieciséis años, incluía el teorema del «hexágono " +
        "místico» de la geometría proyectiva.",
      "La pascalina, que construyó entre 1642 y 1645, es una de las primeras calculadoras mecánicas.",
      "En su correspondencia con Fermat (1654) sentó las bases de la teoría de la probabilidad, y su " +
        "estudio del triángulo aritmético llevó, a través de Wallis, al teorema del binomio de Newton.",
      "Sus experimentos con el barómetro en el Puy-de-Dôme (1648) mostraron que la presión del aire " +
        "disminuye con la altura, y formuló la ley de la presión de los líquidos que lleva su nombre.",
    ],
    faith: [
      "Fue católico, cercano al monasterio de Port-Royal y al jansenismo; su hermana Jacqueline entró allí " +
        "como religiosa en 1652.",
      "El Memorial comienza: «Fuego. Dios de Abraham, Dios de Isaac, Dios de Jacob. No de los filósofos y " +
        "de los sabios. Certeza. Certeza. Sentimiento. Alegría. Paz. Dios de Jesucristo» (traducción propia).",
      "En los Pensamientos escribió: «El corazón tiene sus razones, que la razón no conoce» (traducción " +
        "propia de la versión inglesa de Trotter).",
      "Según Gilberte, sus últimas palabras fueron «¡Que Dios no me abandone nunca!» (traducción propia).",
    ],
    controversies: [
      {
        title: "Las Cartas provinciales",
        summary:
          "Para defender al teólogo jansenista Antoine Arnauld, censurado en la Sorbona, publicó con seudónimo 18 " +
          "cartas abiertas que ridiculizaban la enseñanza moral de los jesuitas.",
      },
      {
        title: "La apuesta: ¿una prueba de Dios?",
        summary:
          "Su famosa «apuesta» suele presentarse como un argumento para demostrar que Dios existe. La Stanford " +
          "Encyclopedia sostiene que está escrita desde la perspectiva de un creyente y no pretende probar la " +
          "existencia de Dios.",
      },
    ],
  },
  quotes: [
    {
      quote: "Following his mother's death when he was three years old",
      from: "en",
      wording: "Tras la muerte de su madre cuando tenía tres años",
    },
    {
      quote: "At the age of 14 Blaise Pascal started to accompany his father",
      from: "en",
      wording: "A los 14 años , Blaise Pascal comenzó a acompañar a su padre",
    },
    {
      quote: "he never passed a day without pain",
      from: "en",
      wording: "un solo día sin dolor",
    },
    {
      quote: "his work collecting taxes",
      from: "en",
      wording: "su trabajo de recaudación",
    },
    {
      quote: "looked after by two young brothers from a religious movement",
      from: "en",
      wording: "por dos jóvenes hermanos de un movimiento religioso",
    },
    {
      quote: "has too much vacuum in his head",
      from: "en",
      wording: "tiene demasiado vacío en la cabeza",
    },
    {
      quote: "one of the most famous experiments of the scientific revolution",
      from: "en",
      wording:
        "uno de los experimentos más famosos de la revolución científica",
    },
    {
      quote: "giving a deeply Christian meaning to death",
      from: "en",
      wording: "dando un profundo significado cristiano a la muerte",
    },
    {
      quote:
        "despite her brother's opposition, Jacqueline Pascal joined Port-Royal",
      from: "en",
      wording:
        "a pesar de la oposición de su hermano, Jacqueline Pascal se unió a Port-Royal",
    },
    {
      quote: "he laid the foundation for the theory of probability",
      from: "en",
      wording: "sentó las bases de la teoría de la probabilidad",
    },
    {
      quote:
        "which he sewed into his coat and carried with him until his death",
      from: "en",
      wording: "que cosió a su abrigo y llevó consigo hasta su muerte",
    },
    {
      quote: "The Letters rely on satire and ridicule",
      from: "en",
      wording: "Las Cartas se basan tanto en la sátira y el ridículo",
    },
    {
      quote: "aimer les pauvres avec tant de tendresse",
      from: "fr",
      wording: "amar a los pobres con tal ternura",
    },
    {
      quote:
        "was to lead Newton to his discovery of the general binomial theorem",
      from: "en",
      wording:
        "binomiales condujo a Newton al descubrimiento del teorema general del binomio",
    },
    {
      quote: "a book in defence of the Catholic faith",
      from: "en",
      wording: "un libro en defensa de la fe católica",
    },
    {
      quote: "It contained a number of projective geometry theorems",
      from: "en",
      wording: "de 1639. Contenía varios teoremas de geometría proyectiva",
    },
    {
      quote: "He worked on it for three years between 1642 and 1645",
      from: "en",
      wording: "Trabajó en ella durante tres años, entre 1642 y 1645. El",
    },
    {
      quote:
        "in correspondence with Fermat he laid the foundations for the theory of probability",
      from: "en",
      wording:
        "en su correspondencia con Fermat sentó las bases de la teoría de la probabilidad",
    },
    {
      quote: "the pressure of the atmosphere decreases with height",
      from: "en",
      wording: "la presión atmosférica disminuye con la altura",
    },
    {
      quote: "which was under the spiritual supervision of Jansenists",
      from: "en",
      wording: "que estaba bajo la supervisión espiritual de los jansenistas",
    },
    {
      quote: "Certitude. Certitude. Sentiment. Joie. Paix",
      from: "fr",
      wording: "Certeza. Certeza. Sentimiento. Alegría. Paz",
    },
    {
      quote: "The heart has its reasons, which reason does not know",
      from: "en",
      wording: "El corazón tiene sus razones, que la razón",
    },
    {
      quote: "Ce qui fut comme ses dernières paroles",
      from: "fr",
      wording: "fueron como sus últimas palabras",
    },
    {
      quote: "This provoked Pascal to write a series of open letters",
      from: "en",
      wording: "Esto impulsó a Pascal a escribir una serie de cartas abiertas",
    },
    {
      quote: "These were written in defence of his friend Antoine Arnauld",
      from: "en",
      wording: "fueron escritas en defensa de su amigo Antoine Arnauld",
    },
    {
      quote:
        "does it presuppose a philosophical argument in favour of God's existence",
      from: "en",
      wording:
        "presupone un argumento filosófico a favor de la existencia de Dios",
    },
    {
      quote: "Let us weigh the gain and the loss in wagering that God is",
      from: "en",
      wording: "Sopesemos la ganancia y la pérdida al apostar que Dios",
    },
  ],
};
