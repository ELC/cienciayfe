import type { ScientistText } from "@scientist";
import { credits } from "../constants.js";
import { SpanishBible } from "../../bible/index.js";

const { es: credit } = credits;

export const es: ScientistText = {
  personal: {
    name: "Robert Boyle",
    hook: "Una tormenta en Ginebra le hizo creer que llegaba el día del juicio. Esa noche hizo una promesa.",
    riddle:
      "Fui el hijo número catorce de mi familia, y metí una campanilla en " +
      "un frasco sin aire solo para comprobar que así dejaba de sonar.",
    portraitAlt: "Retrato de Robert Boyle",
  },
  life: {
    born: {
      title: "Llega Robert",
      place: "Lismore, Irlanda",
      story:
        "Robert es el *decimocuarto de quince hijos* de *Richard Boyle*, conde de Cork, que llegó con " +
        "muy poco y levantó una de las mayores fortunas de su tiempo. Su madre, *Catherine Fenton*, muere " +
        "cuando él es muy chico. Lo crían lejos, con una *nodriza en el campo*.",
    },
    eton: {
      title: "Una pasión por saber",
      place: "Eton",
      story:
        "Con poco más de ocho años, su padre lo manda al colegio junto a su hermano *Francis*. Una " +
        "tormenta los obliga a volver en la primera travesía: Robert dirá que fue un *presagio*. El " +
        "director, *John Harrison*, le da una *fuerte pasión por saber*.",
    },
    thunderstorm: {
      title: "Truenos en la noche",
      place: "Ginebra",
      story:
        "Viaja por Europa con un tutor. Una noche lo despiertan *truenos tan fuertes* que cree llegado " +
        "el día del juicio. Promete que, si sobrevive, vivirá *de un modo más religioso y vigilante*, y " +
        "desde ese día fecha *su conversión*.",
    },
    galileo: {
      title: "Un vecino ilustre se despide",
      place: "Florencia",
      story:
        "Mientras vive en esa ciudad, a muy poca distancia muere [Galileo](galileo-galilei). Robert " +
        "anota el hecho, y estudia la obra del *famoso Galileo*.",
    },
    stranded: {
      title: "Lejos y sin dinero",
      place: "Ginebra",
      story:
        "Una rebelión en Irlanda consume la fortuna de su padre, y el dinero que le mandan *nunca " +
        "llega*. Robert vive del crédito de su tutor, y su padre *muere*. Para volver a casa tendrá que " +
        "vender unas joyas.",
    },
    "air-pump": {
      title: "El aire hecho experimento",
      place: "Oxford",
      story:
        "Con su ayudante *Robert Hooke* construye una *bomba de vacío*. Muestra que el sonido no viaja " +
        "sin aire, y que *la llama y la vida* lo necesitan.",
    },
    "royal-society": {
      title: "Entre los fundadores",
      place: "Londres",
      story:
        "Es uno de los *miembros fundadores* de la Royal Society. En la lista de fundadores su nombre " +
        "aparece *segundo*, después del presidente.",
    },
    "sceptical-chymist": {
      title: "El químico escéptico",
      place: "Londres",
      story:
        "Un personaje escéptico, *Carneades*, discute las ideas de los químicos sobre los elementos. " +
        "Boyle escribe que ama los *experimentos químicos*, pero que distingue entre ellos y las teorías.",
    },
    "boyles-law": {
      title: "Presión y volumen",
      place: "Oxford",
      story:
        "En un apéndice publica la relación entre *la presión y el volumen* de un gas: cuando una " +
        "sube, el otro baja. Hoy se la llama *ley de Boyle*.",
    },
    katherine: {
      title: "Bajo el techo de Katherine",
      place: "Londres",
      story:
        "Se muda a la casa de su hermana *Katherine*, lady Ranelagh. Es la misma hermana que de chico " +
        "se burlaba de él por *unas ciruelas* que se comió. Vivirán juntos el resto de su vida.",
    },
    oaths: {
      title: "Una conciencia sin juramentos",
      place: "Londres",
      story:
        "Le ofrecen la presidencia de la Royal Society. La rechaza: su *conciencia* no le permite " +
        "hacer los *juramentos* que exige el cargo.",
    },
    "christian-virtuoso": {
      title: "El sabio cristiano",
      place: "Londres",
      story:
        "Le preocupa que crezca la incredulidad entre los sabios. Escribe que *estimar la experiencia " +
        "y venerar la religión* pueden ir juntas, y que estudiar la naturaleza es estudiar *la obra de " +
        "Dios*.",
    },
    "boyle-lectures": {
      title: "Ocho sermones al año",
      place: "Londres",
      story:
        "Agrega a su testamento una renta para pagar *ocho sermones al año* que defiendan la fe " +
        "cristiana frente a los incrédulos, sin entrar en *peleas entre cristianos*.",
    },
    died: {
      title: "Una semana después de ella",
      place: "Londres",
      story:
        "Él y Katherine están muy enfermos; ella muere primero y él *no la sobrevive más de una " +
        "semana*. Lo recuerdan como el *padre de la filosofía experimental*, y [Newton](isaac-newton) cita " +
        "«el vacío del señor Boyle» en su gran obra.",
    },
  },
  gallery: {
    "1627-born": [
      {
        alt: "Grabado de un castillo almenado sobre un barranco arbolado junto a un río",
        caption:
          "El castillo de Lismore, grabado del Dublin Penny Journal, 1835, dos siglos después.",
        credit: credit(),
      },
    ],
    "1635-studied": [
      {
        alt: "Grabado a vista de pájaro de un colegio con patios, capilla gótica y jardines",
        caption:
          "Vista a vuelo de pájaro del Eton College grabada por David Loggan, 1690.",
        credit: credit(),
      },
    ],
    "1660-published": [
      {
        alt: "Grabado de una gran esfera de vidrio montada sobre un cilindro con manivela y soporte de madera",
        caption:
          "La bomba de vacío de Boyle, grabado de New Experiments Touching the Spring of the Air (ed. 1661).",
        credit: credit(),
      },
    ],
    "1661-published": [
      {
        alt: "Portada impresa en inglés de un libro antiguo con el título The Sceptical Chymist",
        caption: "Portada de The Sceptical Chymist, 1661.",
        credit: credit(),
      },
    ],
  },
  epilogue: {
    denomination: "Anglicano",
    reflection: [
      "Decimocuarto hijo de uno de los hombres más ricos de su época, Boyle creció lejos de sus padres, " +
        "perdió pronto a su madre y a los doce años salió de viaje por Europa. Una noche de verano en Ginebra, " +
        "despertado por una tormenta que tomó por el día del juicio, prometió que, si sobrevivía, viviría con " +
        "más piedad; desde entonces fechó su *conversión*. Estaba en Florencia cuando murió Galileo, y quedó " +
        "varado en el extranjero cuando la rebelión irlandesa consumió la fortuna familiar.",
      "Su vida recuerda a la de *Jacob*, que lejos de casa hizo voto en Betel: si Dios lo guardaba en el " +
        "camino, Jehová sería su Dios (Génesis 28:20–21). Boyle vio en el estudio de la naturaleza un deber " +
        "religioso, rechazó presidir la Royal Society por no poder jurar en conciencia y dejó en su testamento " +
        "unas conferencias para defender la fe cristiana. Murió una semana después de su hermana Katherine, " +
        "con quien había vivido más de veinte años.",
    ],
    verse: {
      text:
        "Porque desde la creación del mundo las cualidades invisibles de Dios, es decir, su eterno poder y su " +
        "naturaleza divina, se perciben claramente a través de lo que él creó, de modo que nadie tiene " +
        "excusa.",
      citation: "Romanos 1:20",
      translation: SpanishBible.NVI,
    },
  },
  detail: {
    biography: [
      "Robert Boyle nació en 1627 en Lismore (Irlanda), el decimocuarto de los quince hijos de Richard Boyle, conde " +
        "de Cork, uno de los hombres más ricos de su tiempo. Estudió en Eton desde los ocho años y luego viajó por " +
        "Europa con un tutor; vivía en Florencia cuando murió Galileo, en 1642.",
      "Hacia 1654–1656 se instaló en Oxford y se unió al grupo de John Wilkins. Nunca tuvo un cargo universitario. " +
        "Con su ayudante Robert Hooke construyó una bomba de vacío, y en 1660 fue uno de los fundadores de la " +
        "Royal Society.",
      "Desde 1668 vivió en Londres en casa de su hermana Katherine, lady Ranelagh. Murió apenas una semana después " +
        "que ella, a fines de diciembre de 1691, y fue enterrado en St Martin-in-the-Fields.",
    ],
    contributions: [
      "Con la bomba de vacío mostró que el sonido no se propaga en el vacío y que tanto la llama como la " +
        "vida necesitan aire (1660).",
      "En 1662 publicó la ley que lleva su nombre: a temperatura constante, la presión de un gas y su " +
        "volumen son inversamente proporcionales.",
      "En El químico escéptico (1661) cuestionó tanto los cuatro elementos de Aristóteles como los tres " +
        "principios de los alquimistas, y propuso que la materia está hecha de pequeñas partículas.",
      "Defendió el método experimental, que a comienzos del siglo XVIII se volvió la forma dominante de " +
        "estudiar la naturaleza; por eso se lo llama «padre de la filosofía experimental».",
    ],
    faith: [
      "Era anglicano. Siendo adolescente, en Ginebra, una tormenta nocturna le hizo creer que llegaba el día " +
        "del juicio; prometió vivir de un modo «más religioso y vigilante» y, según escribió, desde ese día fechó " +
        "su conversión (traducción propia).",
      "En El virtuoso cristiano (1690) defendió que «una gran estima por la experiencia y una alta " +
        "veneración por la religión» son compatibles en una misma persona (traducción propia).",
      "Escribió que cuantas más cosas maravillosas se descubren en las obras de la naturaleza, más pruebas " +
        "se encuentran de que hay un Dios (traducción propia).",
      "En su testamento financió sermones anuales en defensa del cristianismo frente a los incrédulos, " +
        "«sin descender a las controversias que hay entre cristianos»: las Conferencias Boyle (traducción propia).",
    ],
    controversies: [],
  },
  quotes: [
    {
      quote: "of his parents fifteen children",
      from: "en",
      wording: "quince hijos de sus padres",
    },
    {
      quote: "was by a ftorm beaten back again",
      from: "en",
      wording: "fue rechazado de nuevo por una tormenta",
    },
    {
      quote: "more religioufly and watchfully employed",
      from: "en",
      wording: "más religiosa y vigilante",
    },
    {
      quote: "lived at Florence, this famous Galileo died",
      from: "en",
      wording: "Este famoso Galileo vivió en Florencia y murió",
    },
    {
      quote: "but the money never reached him",
      from: "en",
      wording: "pero el dinero nunca le llegó",
    },
    {
      quote: "with the help of Hooke whom he employed as his assistant",
      from: "en",
      wording: "con la ayuda de Hooke , a quien empleó como asistente",
    },
    {
      quote: "Boyle is second only to the President",
      from: "en",
      wording: "Boyle ocupa el segundo lugar",
    },
    {
      quote: "great Lover of Chymical Experiments",
      from: "en",
      wording: "gran amante de los experimentos químicos",
    },
    {
      quote: "appears in an appendix written in 1662",
      from: "en",
      wording: "aparece en un apéndice escrito en 1662",
    },
    {
      quote: "the house of his sister Lady Ranelagh in Pall Mall",
      from: "en",
      wording: "la casa de su hermana, Lady Ranelagh, en Pall Mall",
    },
    {
      quote: "he could not swear to necessary oaths",
      from: "en",
      wording: "no podía prestar los juramentos necesarios",
    },
    {
      quote: "a heedful inspection into the works of God",
      from: "en",
      wording: "una inspección atenta de las obras de Dios",
    },
    {
      quote: "and alfo to preach eight fermons in the year",
      from: "en",
      wording: "en el año 102, y",
    },
    {
      quote: "He did not furvive her above a",
      from: "en",
      wording: "por encima del doble de un mutket-fhot. El",
    },
    {
      quote: "difcipline of the church of England, yet without that",
      from: "en",
      wording: "de la Iglesia, más lejos de Dios, pero",
    },
    {
      quote: "he had proved that flame required air as did life",
      from: "en",
      wording: "que la llama requiere aire, al igual que la vida",
    },
    {
      quote: "which relates volume and pressure in a gas",
      from: "en",
      wording: "que relaciona el volumen y la presión en un gas",
    },
    {
      quote: "actually divided into little Particles of several sizes",
      from: "en",
      wording: "dividida en pequeñas Partículas de varios tamaños",
    },
    {
      quote: "often called the father of experimental philosophy",
      from: "en",
      wording: "a menudo se le llamaba el padre de la filosofía experimental",
    },
    {
      quote: "that from that day he dated his converfion",
      from: "en",
      wording: "que desde ese día él data su conversión",
    },
    {
      quote: "a great Esteem of Experience, and a high Veneration for Religion",
      from: "en",
      wording:
        "una gran estima por la experiencia y una profunda veneración por la religión",
    },
    {
      quote: "the more auxiliary proofs he meets with to eftablifh",
      from: "en",
      wording: "cuanto más pruebas auxiliares encuentre, eftablifh",
    },
    {
      quote:
        "not defcending lower to any controverfies, that are among Christians",
      from: "en",
      wording:
        "ante ninguna controversia, que se encuentran entre los cristianos",
    },
  ],
};
