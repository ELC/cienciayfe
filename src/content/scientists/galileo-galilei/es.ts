import type { ScientistText } from "@scientist";
import { credits } from "../constants.js";
import { SpanishBible } from "../../bible/index.js";

const { es: credit } = credits;

export const es: ScientistText = {
  personal: {
    name: "Galileo Galilei",
    hook: "Pensó en ser monje, pulió sus propias lentes y acabó ciego, confinado en una villa junto a Florencia.",
    riddle:
      "Hoy uno de mis dedos se exhibe en un museo de Florencia, y fui de " +
      "los primeros en ver lunas dando vueltas alrededor de Júpiter.",
    portraitAlt: "Retrato de Galileo Galilei",
  },
  life: {
    born: {
      title: "Llega Galileo",
      place: "Pisa",
      story:
        "*Galileo* es el primer hijo de *Vincenzo Galilei*, laudista y teórico de la música, y de " +
        "*Giulia Ammannati*, de una familia de comerciantes de telas. Vincenzo prueba sus ideas *colgando " +
        "pesos de cuerdas*.",
    },
    "stays-behind": {
      title: "Un niño que se queda",
      place: "Pisa",
      story:
        "Su familia se muda y Galileo se queda dos años con *Muzio Tedaldi*, pariente de su madre. " +
        "Después estudia con unos monjes y piensa en *hacerse religioso*, pero su padre lo trae a casa.",
    },
    medicine: {
      title: "Medicina sin vocación",
      place: "Pisa",
      story:
        "Su padre lo quiere *médico*, pero Galileo nunca se toma en serio la medicina. Un matemático " +
        "de la corte, *Ostilio Ricci*, le enseña Euclides y convence a Vincenzo de dejarlo estudiar " +
        "*matemáticas*. Galileo deja la universidad sin título.",
    },
    balance: {
      title: "Una pequeña balanza",
      place: "Florencia",
      story:
        "Escribe su *primer trabajo científico*: una pequeña balanza para medir, con el método de " +
        "*Arquímedes*, cuánto pesa un material comparado con el agua.",
    },
    padua: {
      title: "Los años más felices",
      place: "Padua",
      story:
        "Consigue una cátedra de matemáticas. Más tarde llamará a esos *los años más felices* de su vida.",
    },
    virginia: {
      title: "Una hija llamada Virginia",
      place: "Padua",
      story:
        "Con *Marina Gamba*, con quien nunca se casa, tiene a *Virginia*, después a Livia y a " +
        "Vincenzo. Las dos hijas serán monjas, y Virginia tomará el nombre de *María Celeste*.",
    },
    lenses: {
      title: "Lentes pulidas a mano",
      place: "Padua",
      story:
        "Su amigo *Paolo Sarpi* le cuenta de un catalejo holandés. Galileo construye el suyo y aprende " +
        "a *pulir sus propias lentes*. Siempre dirá que *no lo inventó* él.",
    },
    "starry-messenger": {
      title: "El mensajero de las estrellas",
      place: "Venecia",
      story:
        "Ve *montañas en la Luna*, estrellas sin cuenta en la Vía Láctea y cuatro lunas alrededor de " +
        "Júpiter, que bautiza *estrellas mediceas*. [Kepler](johannes-kepler) le escribe para apoyarlo.",
    },
    medici: {
      title: "Al servicio de los Médici",
      place: "Florencia",
      story:
        "Deja su cátedra para ser *matemático y filósofo* del gran duque *Cosimo II de Médici*, a " +
        "quien dedicó su libro.",
    },
    "jesuit-dinner": {
      title: "Cena entre astrónomos",
      place: "Roma",
      story:
        "Los astrónomos jesuitas del *Colegio Romano* organizan una cena en su honor. Entra además en " +
        "la *Accademia dei Lincei*.",
    },
    "two-truths": {
      title: "Dos verdades no chocan",
      place: "Florencia",
      story:
        "Un fraile predica contra él y otro lo denuncia. Galileo responde que *dos verdades no pueden " +
        "contradecirse*: la Escritura enseña *cómo se va al cielo*, no cómo va el cielo. No cree que Dios " +
        "nos diera sentidos y razón *para no usarlos*.",
    },
    admonished: {
      title: "Ni sostener ni defender",
      place: "Roma",
      story:
        "El libro de [Copérnico](nicolaus-copernicus) queda suspendido «hasta ser corregido». El " +
        "cardenal *Roberto Belarmino* le advierte a Galileo que *no sostenga ni defienda* esa idea.",
    },
    "urban-viii": {
      title: "Un amigo en el trono",
      place: "Roma",
      story:
        "Su amigo y protector *Maffeo Barberini* es elegido papa como *Urbano VIII*. Galileo tiene " +
        "seis audiencias con él y se siente libre de empezar *un nuevo libro*.",
    },
    dialogue: {
      title: "Dos sistemas frente a frente",
      place: "Florencia",
      story:
        "Enfermo, tarda seis años en escribirlo. *Salviati* defiende la idea copernicana frente a " +
        "*Simplicio*, un aristotélico. Su argumento más fuerte, el de las mareas, *está equivocado*.",
    },
    trial: {
      title: "Sospechoso de herejía",
      place: "Roma",
      story:
        "El papa frena la venta del libro, y Galileo, enfermo, es juzgado. Lo declaran " +
        "*vehementemente sospechoso de herejía* y abjura. La prisión se cambia por *arresto domiciliario*.",
    },
    "maria-celeste": {
      title: "Se va María Celeste",
      place: "Arcetri",
      story:
        "Muere *María Celeste*, la hija que lo sostenía. Galileo queda *deshecho* y no puede trabajar " +
        "durante meses.",
    },
    "two-new-sciences": {
      title: "Las leyes del movimiento",
      place: "Leiden",
      story:
        "Publica fuera de su país su gran obra sobre *el movimiento*: la caída de los cuerpos y la " +
        "trayectoria de los proyectiles. Ese año queda *completamente ciego*.",
    },
    died: {
      title: "Se apaga una mirada",
      place: "Arcetri",
      story:
        "Ciego y bajo arresto, le describe a su hijo un *reloj de péndulo*. Muere cerca de un joven " +
        "[Robert Boyle](robert-boyle) que está de viaje. Su mecánica atrapa después a " +
        "[Newton](isaac-newton), y siglos más tarde la Iglesia reconoce *los errores de su caso*.",
    },
  },
  gallery: {
    "1564-born": [
      {
        alt: "Xilografía de una ciudad amurallada con torres, iglesias y un río",
        caption:
          "Vista de Pisa en la Crónica de Núremberg de Hartmann Schedel, 1493.",
        credit: credit(),
      },
    ],
    "1611-work": [
      {
        alt: "Grabado de una ciudad con murallas, cúpulas y ruinas antiguas a orillas de un río",
        caption:
          "Vista de Roma en el Theatrum Urbium de Abraham Saur, edición de 1610.",
        credit: credit(),
      },
    ],
    "1609-discovery": [
      {
        alt: "Dos telescopios largos de madera y papel expuestos en una vitrina de museo",
        caption:
          "Telescopios construidos por Galileo hacia 1610, en el Museo Galileo de Florencia.",
        credit: credit("Zde, CC BY-SA 4.0"),
      },
    ],
    "1610-published": [
      {
        alt: "Portada impresa en latín de un libro antiguo con el título Sidereus nuncius",
        caption: "Portada de Sidereus nuncius, 1610.",
        credit: credit(),
      },
      {
        alt: "Dibujos de la Luna en distintas fases con cráteres y sombras",
        caption:
          "Dibujos de la Luna de Galileo publicados en Sidereus nuncius, 1610.",
        credit: credit(),
      },
    ],
    "1632-published": [
      {
        alt: "Frontispicio grabado con tres hombres conversando junto a la portada impresa del libro",
        caption:
          "Frontispicio y portada del Diálogo sobre los dos máximos sistemas, Florencia, 1632.",
        credit: credit(),
      },
    ],
    "1633-controversy": [
      {
        alt: "Pintura de Galileo de pie ante un tribunal de clérigos en una sala sombría",
        caption:
          "Galileo ante el Santo Oficio, pintura de Joseph-Nicolas Robert-Fleury, siglo XIX.",
        credit: credit(),
      },
    ],
    "1638-published": [
      {
        alt: "Portada impresa en italiano con el emblema de un hombre que recoge fruta de un árbol",
        caption:
          "Portada de los Discursos sobre dos nuevas ciencias, Leiden, 1638.",
        credit: credit(),
      },
    ],
  },
  epilogue: {
    denomination: "Católico",
    reflection: [
      "Hijo de un músico, Galileo pensó de niño en la vida religiosa, estudió medicina sin convicción y se " +
        "enamoró de Euclides y Arquímedes. Con un telescopio de lentes pulidas por sus propias manos vio " +
        "montañas en la Luna y lunas alrededor de Júpiter, y sostuvo que dos verdades no pueden contradecirse. " +
        "Hallado «vehementemente sospechoso de herejía», pasó sus últimos años confinado en Arcetri, donde " +
        "perdió a su hija sor María Celeste y después la vista.",
      "Ciego, todavía concibió un reloj de péndulo y se lo describió a su hijo. Su deseo de ser enterrado " +
        "junto a su padre en Santa Croce se cumplió casi un siglo después, en 1737. Su historia recuerda a la " +
        "de *José*, que pidió que sus huesos fueran llevados a la tierra prometida y fue obedecido generaciones " +
        "más tarde (Génesis 50:25; Éxodo 13:19). Quien enseñó a levantar los ojos al cielo terminó sin verlo.",
    ],
    verse: {
      text:
        "Alcen los ojos y miren a los cielos: ¿Quién ha creado todo esto? El que ordena la multitud de " +
        "estrellas una por una, y llama a cada una por su nombre. ¡Es tan grande su poder y tan poderosa su " +
        "fuerza, que no falta ninguna de ellas!",
      citation: "Isaías 40:26",
      translation: SpanishBible.NVI,
    },
  },
  detail: {
    biography: [
      "Galileo Galilei nació en Pisa en 1564, primer hijo de Vincenzo Galilei, músico y teórico de la música. De " +
        "niño lo educaron los monjes camaldulenses de Vallombrosa, donde pensó en hacerse religioso, hasta que su " +
        "padre lo llevó a casa. Empezó medicina en Pisa, pero se pasó a las matemáticas y dejó la universidad sin " +
        "título en 1585.",
      "Fue profesor en Padua desde 1592. Con Marina Gamba, con quien no se casó, tuvo tres hijos; sus dos hijas se " +
        "hicieron monjas en Arcetri, la mayor como sor María Celeste. En 1609 construyó su propio telescopio y en " +
        "1610 pasó a ser matemático y filósofo del gran duque de Toscana.",
      "En 1633, tras publicar su Diálogo, fue hallado «vehementemente sospechoso de herejía» y pasó el resto de su " +
        "vida confinado en su villa de Arcetri. Allí escribió las Dos nuevas ciencias (1638), quedó ciego y murió " +
        "en 1642.",
    ],
    contributions: [
      "Con su telescopio vio montañas en la Luna, que la Vía Láctea está hecha de innumerables estrellas y " +
        "cuatro lunas que giran alrededor de Júpiter. Lo publicó en Sidereus nuncius (1610).",
      "Las fases de Venus y las manchas solares que observó fueron pruebas fuertes, aunque no definitivas, " +
        "a favor del sistema de Copérnico.",
      "Su mecánica (la ley de caída de los cuerpos, la trayectoria parabólica de los proyectiles, la " +
        "inercia), publicada en las Dos nuevas ciencias (1638), es su principal aporte duradero a la física.",
      "En 1641, ya ciego, concibió un reloj de péndulo y se lo describió a su hijo Vincenzio, que intentó " +
        "construirlo.",
    ],
    faith: [
      "Fue católico toda su vida. De joven pensó en la vida religiosa con los monjes de Vallombrosa.",
      "En su Carta a la gran duquesa Cristina (1615) sostuvo que la Escritura no debe leerse al pie de la " +
        "letra cuando contradice hechos demostrados, porque «dos verdades no pueden contradecirse», y se apoyó en " +
        "san Agustín (traducción propia de la versión inglesa de Stillman Drake).",
      "En esa carta citó a un eclesiástico, que en una nota identifica con el cardenal Baronio: la intención " +
        "del Espíritu Santo es «enseñarnos cómo se va al cielo, y no cómo va el cielo» (traducción propia).",
    ],
    controversies: [
      {
        title: "El proceso de 1633",
        summary:
          "En 1616 el cardenal Belarmino le advirtió que no sostuviera ni defendiera la teoría de Copérnico. Su " +
          "Diálogo (1632) la favorecía claramente, y en 1633 fue hallado «vehementemente sospechoso de herejía» " +
          "(no condenado formalmente por herejía), abjuró y su prisión se conmutó por arresto domiciliario.",
      },
      {
        title: "¿Una guerra entre ciencia y fe?",
        summary:
          "Su caso lo convirtió más tarde en supuesto «mártir» de una guerra entre ciencia y religión, lectura " +
          "que la Stanford Encyclopedia presenta como una interpretación posterior. En 1992 Juan Pablo II " +
          "reconoció que los consejeros teológicos de su caso se equivocaron.",
      },
      {
        title: "Frases y experimentos legendarios",
        summary:
          "No hay pruebas de que dijera «Eppur si muove» («y sin embargo se mueve») tras abjurar: la frase es " +
          "apócrifa. El experimento de soltar pesos desde la torre de Pisa lo cuenta su primer biógrafo, Viviani, " +
          "y los historiadores lo ponen en duda.",
      },
    ],
  },
  quotes: [
    {
      quote:
        "his mother, Giulia Ammannati, descended from Pisan cloth merchants",
      from: "en",
      wording:
        "su madre, Giulia Ammannati, descendía de comerciantes de telas pisanos",
    },
    {
      quote: "lived for two years with Muzio Tedaldi",
      from: "en",
      wording: "vivió dos años con Muzio Tedaldi",
    },
    {
      quote: "Ostilio Ricci, who was the mathematician of the Tuscan Court",
      from: "en",
      wording: "Ostilio Ricci, matemático de la corte toscana",
    },
    {
      quote: "years which he later described as the happiest of his life",
      from: "en",
      wording: "años que más tarde describiría como los más felices de su vida",
    },
    {
      quote: "learned how to grind and polish his own lenses",
      from: "en",
      wording: "aprendió a pulir sus propias lentes y",
    },
    {
      quote: "Galileo moved back to Florence as",
      from: "en",
      wording: "Galileo regresó a Florencia como",
    },
    {
      quote: "two truths can never contradict each other",
      from: "en",
      wording: "dos verdades nunca pueden contradecirse",
    },
    {
      quote: "admonished not to teach or defend Copernican",
      from: "en",
      wording: "no enseñara ni defendiera la teoría copernicana",
    },
    {
      quote: "was elected Pope Urban VIII",
      from: "en",
      wording: "fue elegido Papa Urbano VIII",
    },
    {
      quote: "Galileo's theory of the tides was entirely false",
      from: "en",
      wording: "la teoría de las mareas de Galileo. Esta teoría era",
    },
    {
      quote: "Galileo was shattered and could not work",
      from: "en",
      wording: "Galileo quedó devastado y no pudo trabajar",
    },
    {
      quote: "admitted that errors had been made",
      from: "en",
      wording: "admitió que los teólogos habían cometido errores",
    },
    {
      quote: "where he considered a religious vocation",
      from: "en",
      wording: "donde consideró la vocación religiosa",
    },
    {
      quote: "the planet Venus showed phases like those of the Moon",
      from: "en",
      wording: "el planeta Venus mostraba fases similares a las de la Luna",
    },
    {
      quote: "determined the parabolic trajectory of projectiles",
      from: "en",
      wording: "determinó la trayectoria parabólica de los proyectiles",
    },
    {
      quote: "by the Camaldolese monks at Vallombrosa",
      from: "en",
      wording: "los monjes camaldulenses de Vallombrosa",
    },
    {
      quote: "two truths cannot contradict one another",
      from: "en",
      wording: "dos verdades no pueden contradecirse",
    },
    {
      quote: "how one goes to heaven, not how heaven goes",
      from: "en",
      wording: "cómo se va al cielo, no cómo se va al cielo",
    },
    {
      quote: "admonished not to teach or defend Copernican theory",
      from: "en",
      wording: "no enseñara ni defendiera la teoría copernicana",
    },
    {
      quote:
        "in the subsequent history of a supposed “warfare” between science and religion",
      from: "en",
      wording:
        "en la historia posterior de una supuesta «guerra» entre ciencia y religión",
    },
    {
      quote: "in which he admitted that errors had been made",
      from: "en",
      wording: "en el que admitió que los teólogos habían cometido errores",
    },
    {
      quote:
        "Apocryphal words to himself after making his abjuration of heliocentricity",
      from: "en",
      wording:
        "Palabras apócrifas que se dijo a sí mismo tras renunciar al heliocentrismo",
    },
  ],
};
