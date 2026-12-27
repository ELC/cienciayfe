import { Field } from "../disciplinaryField.js";
import { galileo } from "./images/index.js";
import { FILE, NVI, PD, UPLOAD, commons } from "./constants.js";
import { LifeEventKind as K, type Scientist } from "../types.js";

const galileoChronology = {
  title:
    "Albert Van Helden, Chronology of Galileo's Life (The Galileo Project, Rice University, 1995)",
  url: "http://galileo.rice.edu/chron/galileo.html",
};

const galileoMacTutor = {
  title:
    "J. J. O'Connor y E. F. Robertson, Galileo Galilei (MacTutor, University of St Andrews)",
  url: "https://mathshistory.st-andrews.ac.uk/Biographies/Galileo/",
};
const galileoSep = {
  title:
    "David Marshall Miller, Galileo Galilei (Stanford Encyclopedia of Philosophy, 2025)",
  url: "https://plato.stanford.edu/entries/galileo/",
};
const galileoChristina = {
  title:
    "Galileo Galilei, Letter to the Grand Duchess Christina, trad. Stillman Drake (Inters.org)",
  url: "https://inters.org/galilei-madame-christina-Lorraine",
};
const galileoPendulum = {
  title:
    "Albert Van Helden, Pendulum Clock (The Galileo Project, Rice University, 1995)",
  url: "http://galileo.rice.edu/sci/instruments/pendulum.html",
};
const galileoQuotes = {
  title: "Quotations by Galileo Galilei (MacTutor, University of St Andrews)",
  url: "https://mathshistory.st-andrews.ac.uk/Biographies/Galileo/quotations/",
};

export const galileoGalilei: Scientist = {
  slug: "galileo-galilei",
  personal: {
    name: "Galileo Galilei",
    born: 1564,
    died: 1642,
    field: Field.Astronomy,
    hook: "Pensó en ser monje, pulió sus propias lentes y acabó ciego, confinado en una villa junto a Florencia.",
    portrait: {
      src: galileo,
      alt: "Retrato de Galileo Galilei",
      attribution: commons("Galileo_Galilei_(1564-1642)_RMG_BHC2700.tiff"),
    },
  },
  editorial: { verified: true, featured: true },
  life: [
    {
      year: 1564,
      kind: K.Born,
      title: "Llega Galileo",
      place: "Pisa",
      story:
        "*Galileo* es el primer hijo de *Vincenzo Galilei*, laudista y teórico de la música, y de " +
        "*Giulia Ammannati*, de una familia de comerciantes de telas. Vincenzo prueba sus ideas *colgando " +
        "pesos de cuerdas*.",
      reference: {
        ...galileoSep,
        quote:
          "his mother, Giulia Ammannati, descended from Pisan cloth merchants",
      },
    },
    {
      year: 1572,
      kind: K.Family,
      title: "Un niño que se queda",
      place: "Pisa",
      story:
        "Su familia se muda y Galileo se queda dos años con *Muzio Tedaldi*, pariente de su madre. " +
        "Después estudia con unos monjes y piensa en *hacerse religioso*, pero su padre lo trae a casa.",
      reference: {
        ...galileoMacTutor,
        quote: "lived for two years with Muzio Tedaldi",
      },
    },
    {
      year: 1581,
      kind: K.Studied,
      title: "Medicina sin vocación",
      place: "Pisa",
      story:
        "Su padre lo quiere *médico*, pero Galileo nunca se toma en serio la medicina. Un matemático " +
        "de la corte, *Ostilio Ricci*, le enseña Euclides y convence a Vincenzo de dejarlo estudiar " +
        "*matemáticas*. Galileo deja la universidad sin título.",
      reference: {
        ...galileoMacTutor,
        quote: "Ostilio Ricci, who was the mathematician of the Tuscan Court",
      },
    },
    {
      year: 1586,
      kind: K.Discovery,
      title: "Una pequeña balanza",
      place: "Florencia",
      story:
        "Escribe su *primer trabajo científico*: una pequeña balanza para medir, con el método de " +
        "*Arquímedes*, cuánto pesa un material comparado con el agua.",
      reference: {
        ...galileoChronology,
        quote: "He invents a hydrostatic balance",
      },
    },
    {
      year: 1592,
      kind: K.Work,
      title: "Los años más felices",
      place: "Padua",
      story:
        "Consigue una cátedra de matemáticas. Más tarde llamará a esos *los años más felices* de su vida.",
      reference: {
        ...galileoMacTutor,
        quote: "years which he later described as the happiest of his life",
      },
    },
    {
      year: 1600,
      kind: K.Family,
      title: "Una hija llamada Virginia",
      place: "Padua",
      story:
        "Con *Marina Gamba*, con quien nunca se casa, tiene a *Virginia*, después a Livia y a " +
        "Vincenzo. Las dos hijas serán monjas, y Virginia tomará el nombre de *María Celeste*.",
      reference: {
        ...galileoChronology,
        quote:
          "Marina Gamba gives birth to a daughter who is baptized Virginia",
      },
    },
    {
      year: 1609,
      kind: K.Discovery,
      title: "Lentes pulidas a mano",
      place: "Padua",
      story:
        "Su amigo *Paolo Sarpi* le cuenta de un catalejo holandés. Galileo construye el suyo y aprende " +
        "a *pulir sus propias lentes*. Siempre dirá que *no lo inventó* él.",
      reference: {
        ...galileoMacTutor,
        quote: "learned how to grind and polish his own lenses",
      },
    },
    {
      year: 1610,
      kind: K.Published,
      title: "El mensajero de las estrellas",
      place: "Venecia",
      story:
        "Ve *montañas en la Luna*, estrellas sin cuenta en la Vía Láctea y cuatro lunas alrededor de " +
        "Júpiter, que bautiza *estrellas mediceas*. [Kepler](johannes-kepler) le escribe para apoyarlo.",
      reference: {
        ...galileoChronology,
        quote: "he has figured out that there are four satellites of Jupiter",
      },
    },
    {
      year: 1610,
      kind: K.Work,
      title: "Al servicio de los Médici",
      place: "Florencia",
      story:
        "Deja su cátedra para ser *matemático y filósofo* del gran duque *Cosimo II de Médici*, a " +
        "quien dedicó su libro.",
      reference: { ...galileoSep, quote: "Galileo moved back to Florence as" },
    },
    {
      year: 1611,
      kind: K.Work,
      title: "Cena entre astrónomos",
      place: "Roma",
      story:
        "Los astrónomos jesuitas del *Colegio Romano* organizan una cena en su honor. Entra además en " +
        "la *Accademia dei Lincei*.",
      reference: {
        ...galileoChronology,
        quote: "Galileo is inducted into the Lincean Academy",
      },
    },
    {
      year: 1615,
      kind: K.Published,
      title: "Dos verdades no chocan",
      place: "Florencia",
      story:
        "Un fraile predica contra él y otro lo denuncia. Galileo responde que *dos verdades no pueden " +
        "contradecirse*: la Escritura enseña *cómo se va al cielo*, no cómo va el cielo. No cree que Dios " +
        "nos diera sentidos y razón *para no usarlos*.",
      reference: {
        ...galileoChristina,
        quote: "two truths can never contradict each other",
      },
    },
    {
      year: 1616,
      kind: K.Controversy,
      title: "Ni sostener ni defender",
      place: "Roma",
      story:
        "El libro de [Copérnico](nicolas-copernico) queda suspendido «hasta ser corregido». El " +
        "cardenal *Roberto Belarmino* le advierte a Galileo que *no sostenga ni defienda* esa idea.",
      reference: {
        ...galileoSep,
        quote: "admonished not to teach or defend Copernican",
      },
    },
    {
      year: 1623,
      kind: K.Work,
      title: "Un amigo en el trono",
      place: "Roma",
      story:
        "Su amigo y protector *Maffeo Barberini* es elegido papa como *Urbano VIII*. Galileo tiene " +
        "seis audiencias con él y se siente libre de empezar *un nuevo libro*.",
      reference: { ...galileoSep, quote: "was elected Pope Urban VIII" },
    },
    {
      year: 1632,
      kind: K.Published,
      title: "Dos sistemas frente a frente",
      place: "Florencia",
      story:
        "Enfermo, tarda seis años en escribirlo. *Salviati* defiende la idea copernicana frente a " +
        "*Simplicio*, un aristotélico. Su argumento más fuerte, el de las mareas, *está equivocado*.",
      reference: {
        ...galileoMacTutor,
        quote: "Galileo's theory of the tides was entirely false",
      },
    },
    {
      year: 1633,
      kind: K.Controversy,
      title: "Sospechoso de herejía",
      place: "Roma",
      story:
        "El papa frena la venta del libro, y Galileo, enfermo, es juzgado. Lo declaran " +
        "*vehementemente sospechoso de herejía* y abjura. La prisión se cambia por *arresto domiciliario*.",
      reference: { ...galileoChronology, quote: "Galileo abjures his errors" },
    },
    {
      year: 1634,
      kind: K.Family,
      title: "Se va María Celeste",
      place: "Arcetri",
      story:
        "Muere *María Celeste*, la hija que lo sostenía. Galileo queda *deshecho* y no puede trabajar " +
        "durante meses.",
      reference: {
        ...galileoMacTutor,
        quote: "Galileo was shattered and could not work",
      },
    },
    {
      year: 1638,
      kind: K.Published,
      title: "Las leyes del movimiento",
      place: "Leiden",
      story:
        "Publica fuera de su país su gran obra sobre *el movimiento*: la caída de los cuerpos y la " +
        "trayectoria de los proyectiles. Ese año queda *completamente ciego*.",
      reference: {
        ...galileoChronology,
        quote: "Has lost vision in his left eye and is now totally blind",
      },
    },
    {
      year: 1642,
      kind: K.Died,
      title: "Se apaga una mirada",
      place: "Arcetri",
      story:
        "Ciego y bajo arresto, le describe a su hijo un *reloj de péndulo*. Muere cerca de un joven " +
        "[Robert Boyle](robert-boyle) que está de viaje. Su mecánica atrapa después a " +
        "[Newton](isaac-newton), y siglos más tarde la Iglesia reconoce *los errores de su caso*.",
      reference: {
        ...galileoMacTutor,
        quote: "admitted that errors had been made",
      },
    },
  ],
  gallery: {
    "1564-born": [
      {
        src: `${UPLOAD}f/fa/Nuremberg_chronicles_f_45v_1.png`,
        alt: "Xilografía de una ciudad amurallada con torres, iglesias y un río",
        caption:
          "Vista de Pisa en la Crónica de Núremberg de Hartmann Schedel, 1493.",
        credit: PD,
        source: `${FILE}Nuremberg_chronicles_f_45v_1.png`,
      },
    ],
    "1611-work": [
      {
        src: `${UPLOAD}b/b4/Theatrum_Vrbium_00095_Rom.jpg`,
        alt: "Grabado de una ciudad con murallas, cúpulas y ruinas antiguas a orillas de un río",
        caption:
          "Vista de Roma en el Theatrum Urbium de Abraham Saur, edición de 1610.",
        credit: PD,
        source: `${FILE}Theatrum_Vrbium_00095_Rom.jpg`,
      },
    ],
    "1609-discovery": [
      {
        src:
          `${UPLOAD}thumb/3/36/Galilei_telescopes%2C_Museo_Galileo%2C_Florence%2C_Inv._242%2C_2428%2C_224088.jpg/` +
          "1280px-Galilei_telescopes%2C_Museo_Galileo%2C_Florence%2C_Inv._242%2C_2428%2C_224088.jpg",
        alt: "Dos telescopios largos de madera y papel expuestos en una vitrina de museo",
        caption:
          "Telescopios construidos por Galileo hacia 1610, en el Museo Galileo de Florencia.",
        credit: "Zde, CC BY-SA 4.0, vía Wikimedia Commons",
        source: `${FILE}Galilei_telescopes,_Museo_Galileo,_Florence,_Inv._242,_2428,_224088.jpg`,
      },
    ],
    "1610-published": [
      {
        src: `${UPLOAD}7/77/Sidereus_Nuncius_1610.Galileo.jpg`,
        alt: "Portada impresa en latín de un libro antiguo con el título Sidereus nuncius",
        caption: "Portada de Sidereus nuncius, 1610.",
        credit: PD,
        source: `${FILE}Sidereus_Nuncius_1610.Galileo.jpg`,
      },
      {
        src: `${UPLOAD}thumb/7/7b/Galileo%27s_sketches_of_the_moon.png/1280px-Galileo%27s_sketches_of_the_moon.png`,
        alt: "Dibujos de la Luna en distintas fases con cráteres y sombras",
        caption:
          "Dibujos de la Luna de Galileo publicados en Sidereus nuncius, 1610.",
        credit: PD,
        source: `${FILE}Galileo%27s_sketches_of_the_moon.png`,
      },
    ],
    "1632-published": [
      {
        src: `${UPLOAD}thumb/c/ca/Galileos_Dialogue_Title_Page.png/1280px-Galileos_Dialogue_Title_Page.png`,
        alt: "Frontispicio grabado con tres hombres conversando junto a la portada impresa del libro",
        caption:
          "Frontispicio y portada del Diálogo sobre los dos máximos sistemas, Florencia, 1632.",
        credit: PD,
        source: `${FILE}Galileos_Dialogue_Title_Page.png`,
      },
    ],
    "1633-controversy": [
      {
        src: `${UPLOAD}thumb/b/bd/Galileo_before_the_Holy_Office.jpg/1280px-Galileo_before_the_Holy_Office.jpg`,
        alt: "Pintura de Galileo de pie ante un tribunal de clérigos en una sala sombría",
        caption:
          "Galileo ante el Santo Oficio, pintura de Joseph-Nicolas Robert-Fleury, siglo XIX.",
        credit: PD,
        source: `${FILE}Galileo_before_the_Holy_Office.jpg`,
      },
    ],
    "1638-published": [
      {
        src:
          `${UPLOAD}4/41/Title_page_of_Discorsi_e_dimostrazioni_matematiche%2C_intorno_a_due_nuove_scienze%3B_` +
          "with_device_showing_man_picking_fruit_from_tree_marked_%22non_Solus%22_LCCN92518460.jpg",
        alt: "Portada impresa en italiano con el emblema de un hombre que recoge fruta de un árbol",
        caption:
          "Portada de los Discursos sobre dos nuevas ciencias, Leiden, 1638.",
        credit: PD,
        source:
          `${FILE}Title_page_of_Discorsi_e_dimostrazioni_matematiche,_intorno_a_due_nuove_scienze;_` +
          "with_device_showing_man_picking_fruit_from_tree_marked_%22non_Solus%22_LCCN92518460.jpg",
      },
    ],
  },
  epilogue: {
    denomination: {
      label: "Católico",
      reference: {
        title:
          "David Marshall Miller, «Galileo Galilei», Stanford Encyclopedia of Philosophy",
        url: "https://plato.stanford.edu/entries/galileo/",
        quote: "where he considered a religious vocation",
      },
    },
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
      translation: NVI,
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
      {
        text:
          "Con su telescopio vio montañas en la Luna, que la Vía Láctea está hecha de innumerables estrellas y " +
          "cuatro lunas que giran alrededor de Júpiter. Lo publicó en Sidereus nuncius (1610).",
        reference: {
          ...galileoChronology,
          quote: "comes off the press in Venice",
        },
      },
      {
        text:
          "Las fases de Venus y las manchas solares que observó fueron pruebas fuertes, aunque no definitivas, " +
          "a favor del sistema de Copérnico.",
        reference: {
          ...galileoMacTutor,
          quote: "the planet Venus showed phases like those of the Moon",
        },
      },
      {
        text:
          "Su mecánica (la ley de caída de los cuerpos, la trayectoria parabólica de los proyectiles, la " +
          "inercia), publicada en las Dos nuevas ciencias (1638), es su principal aporte duradero a la física.",
        reference: {
          ...galileoSep,
          quote: "determined the parabolic trajectory of projectiles",
        },
      },
      {
        text:
          "En 1641, ya ciego, concibió un reloj de péndulo y se lo describió a su hijo Vincenzio, que intentó " +
          "construirlo.",
        reference: {
          ...galileoPendulum,
          quote: "In 1641, at the age of 77, totally blind",
        },
      },
    ],
    faith: [
      {
        text: "Fue católico toda su vida. De joven pensó en la vida religiosa con los monjes de Vallombrosa.",
        reference: {
          ...galileoSep,
          quote: "by the Camaldolese monks at Vallombrosa",
        },
      },
      {
        text:
          "En su Carta a la gran duquesa Cristina (1615) sostuvo que la Escritura no debe leerse al pie de la " +
          "letra cuando contradice hechos demostrados, porque «dos verdades no pueden contradecirse», y se apoyó en " +
          "san Agustín (traducción propia de la versión inglesa de Stillman Drake).",
        reference: {
          ...galileoChristina,
          quote: "two truths cannot contradict one another",
        },
      },
      {
        text:
          "En esa carta citó a un eclesiástico, que en una nota identifica con el cardenal Baronio: la intención " +
          "del Espíritu Santo es «enseñarnos cómo se va al cielo, y no cómo va el cielo» (traducción propia).",
        reference: {
          ...galileoChristina,
          quote: "how one goes to heaven, not how heaven goes",
        },
      },
    ],
    controversies: [
      {
        title: "El proceso de 1633",
        summary:
          "En 1616 el cardenal Belarmino le advirtió que no sostuviera ni defendiera la teoría de Copérnico. Su " +
          "Diálogo (1632) la favorecía claramente, y en 1633 fue hallado «vehementemente sospechoso de herejía» " +
          "(no condenado formalmente por herejía), abjuró y su prisión se conmutó por arresto domiciliario.",
        references: [
          {
            ...galileoSep,
            quote: "admonished not to teach or defend Copernican theory",
          },
          {
            ...galileoChronology,
            quote:
              "where he is under house arrest for the remainder of his life",
          },
        ],
      },
      {
        title: "¿Una guerra entre ciencia y fe?",
        summary:
          "Su caso lo convirtió más tarde en supuesto «mártir» de una guerra entre ciencia y religión, lectura " +
          "que la Stanford Encyclopedia presenta como una interpretación posterior. En 1992 Juan Pablo II " +
          "reconoció que los consejeros teológicos de su caso se equivocaron.",
        references: [
          {
            ...galileoSep,
            quote:
              "in the subsequent history of a supposed “warfare” between science and religion",
          },
          {
            ...galileoMacTutor,
            quote: "in which he admitted that errors had been made",
          },
        ],
      },
      {
        title: "Frases y experimentos legendarios",
        summary:
          "No hay pruebas de que dijera «Eppur si muove» («y sin embargo se mueve») tras abjurar: la frase es " +
          "apócrifa. El experimento de soltar pesos desde la torre de Pisa lo cuenta su primer biógrafo, Viviani, " +
          "y los historiadores lo ponen en duda.",
        references: [
          {
            ...galileoQuotes,
            quote:
              "Apocryphal words to himself after making his abjuration of heliocentricity",
          },
          {
            ...galileoChronology,
            quote:
              "dropping weights from the leaning tower of Pisa. This report has been doubted",
          },
        ],
      },
    ],
  },
};
