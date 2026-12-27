import { Field } from "../disciplinaryField.js";
import { lemaitre } from "./images/index.js";
import { FILE, NVI, PD, UPLOAD, commons } from "./constants.js";
import { LifeEventKind as K, type Scientist } from "../types.js";

const lemaitreMitton = {
  title:
    "Simon A. Mitton, Georges Lemaître and the foundations of Big Bang cosmology (Antiquarian Astronomer, 2020)",
  url: "https://arxiv.org/pdf/2007.09459",
};
const lemaitreArchives = {
  title:
    "Archives Georges Lemaître, Qui était Georges Lemaître ? (UCLouvain, IRMP)",
  url:
    "https://uclouvain.be/system/files/uclouvain_assetmanager/groups/cms-editors-irmp/" +
    "Qui%20e%CC%81tait%20Georges%20Lemaitre.pdf",
};
const lemaitreLambert = {
  title:
    "Dominique Lambert, Einstein and Lemaître: two friends, two cosmologies… (Inters.org)",
  url: "https://inters.org/einstein-lemaitre",
};
const lemaitreGionti = {
  title:
    "Gabriele Gionti, God and the Big-Bang: Past and Modern Debates Between Science and Theology (arXiv, 2023)",
  url: "https://arxiv.org/pdf/2310.19175",
};
const lemaitreLuminet2013 = {
  title:
    "Jean-Pierre Luminet, Editorial note to 'A Homogeneous Universe…' (Gen. Rel. Grav., 2013)",
  url: "https://arxiv.org/html/1305.6470",
};
const lemaitreLuminet2014 = {
  title:
    "Jean-Pierre Luminet, Lemaître's Big Bang (Frontiers of Fundamental Physics 14, 2014)",
  url: "https://arxiv.org/pdf/1503.08304",
};
const lemaitreNature = {
  title:
    "G. Lemaître, The Beginning of the World from the Point of View of Quantum Theory (Nature, 1931)",
  url: "https://www.nature.com/articles/127706b0",
};
const lemaitreShaviv = {
  title: "Giora Shaviv, Did Edwin Hubble plagiarize? (arXiv, 2011)",
  url: "https://arxiv.org/abs/1107.0442",
};
const piusXii1951 = {
  title:
    "Pío XII, discurso «Un'ora» a la Pontificia Academia de las Ciencias, 22 de noviembre de 1951 (vatican.va)",
  url: "https://www.vatican.va/content/pius-xii/it/speeches/1951/documents/hf_p-xii_spe_19511122_di-serena.html",
};

export const georgesLemaitre: Scientist = {
  slug: "georges-lemaitre",
  personal: {
    name: "Georges Lemaître",
    born: 1894,
    died: 1966,
    field: Field.Cosmology,
    hook: "Soldado en las trincheras, sacerdote después. A Einstein, su gran idea le pareció «abominable».",
    portrait: {
      src: lemaitre,
      alt: "Fotografía de Georges Lemaître",
      attribution: commons("GLemaitre30.jpg"),
    },
  },
  editorial: { verified: true, featured: true },
  life: [
    {
      year: 1894,
      kind: K.Born,
      title: "Llega Georges",
      place: "Charleroi",
      story:
        "Su padre, *Joseph*, tiene una fábrica de vidrio; su madre se llama *Marguerite*. Georges es " +
        "el mayor de tres hijos que sobreviven, en una familia muy católica.",
      reference: {
        ...lemaitreMitton,
        quote: "Georges, the eldest of the children, was born on",
      },
    },
    {
      year: 1904,
      kind: K.Studied,
      title: "Sacerdote y científico",
      place: "Charleroi",
      story:
        "A los nueve años ya siente una doble vocación: ser *sacerdote y científico*. Con los " +
        "jesuitas, su talento para *las matemáticas* aparece enseguida.",
      reference: {
        ...lemaitreArchives,
        quote: "Lemaître pressent sa double vocation",
      },
    },
    {
      year: 1910,
      kind: K.Family,
      title: "La fábrica en llamas",
      place: "Bruselas",
      story:
        "Un incendio destruye la fábrica de su padre y la familia queda *al borde de la ruina*. " +
        "Joseph pide prestado para pagar a sus obreros y consigue otro trabajo. Georges cambia de colegio.",
      reference: {
        ...lemaitreMitton,
        quote: "The Lemaître family faced ruin",
      },
    },
    {
      year: 1911,
      kind: K.Studied,
      title: "Mejor en números",
      place: "Lovaina",
      story:
        "Lee a Euclides en griego y a los grandes matemáticos en latín. Le va bien en matemáticas y " +
        "física, *no tanto en ingeniería*.",
      reference: {
        ...lemaitreMitton,
        quote: "mathematics and physics but not in engineering",
      },
    },
    {
      year: 1914,
      kind: K.Work,
      title: "Voluntario en las trincheras",
      place: "Yser",
      story:
        "Estalla la guerra, y él y su hermano *Jacques* se ofrecen como voluntarios. En el frente " +
        "estudia física de *Poincaré*. Señala un error en el manual de artillería y lo acusan de " +
        "insubordinación. Recibe la *Cruz de Guerra*.",
      reference: {
        ...lemaitreMitton,
        quote: "Georges and his younger brother Jacques",
      },
    },
    {
      year: 1920,
      kind: K.Studied,
      title: "De ingeniero a matemático",
      place: "Lovaina",
      story:
        "Al volver cambia la ingeniería por *las matemáticas y la física*, y se doctora con *Charles " +
        "de la Vallée Poussin*. La guerra lo marcó, y entra al *seminario*.",
      reference: {
        ...lemaitreArchives,
        quote: "sous la direction de Charles de la Vallée Poussin",
      },
    },
    {
      year: 1923,
      kind: K.Faith,
      title: "Las manos de un sacerdote",
      place: "Malinas",
      story:
        "El cardenal *Désiré-Joseph Mercier* lo anima a seguir estudiando *la relatividad*, y él mismo " +
        "lo ordena sacerdote.",
      reference: {
        ...lemaitreMitton,
        quote: "Mercier ordained Lemaître on 1923 September 22",
      },
    },
    {
      year: 1923,
      kind: K.Studied,
      title: "Junto a Eddington",
      place: "Cambridge",
      story:
        "Con una beca viaja a estudiar con el astrónomo *Arthur Eddington*, que le enseña astronomía " +
        "de las estrellas y *métodos numéricos*.",
      reference: {
        ...lemaitreArchives,
        quote:
          "qui l'initie à l'astronomie stellaire moderne et aux méthodes numériques",
      },
    },
    {
      year: 1924,
      kind: K.Studied,
      title: "Al otro lado del Atlántico",
      place: "Estados Unidos",
      story:
        "Cruza el Atlántico y trabaja en un observatorio con *Harlow Shapley*. Se inscribe además en " +
        "un *doctorado*.",
      reference: {
        ...lemaitreArchives,
        quote: "où il s'inscrit au doctorat en sciences",
      },
    },
    {
      year: 1927,
      kind: K.Published,
      title: "Un universo que crece",
      place: "Bruselas",
      story:
        "Con las ecuaciones de Einstein propone que *el universo se expande*, y que las galaxias se " +
        "alejan más rápido cuanto más lejos están. No difunde el trabajo, y *casi nadie lo lee*.",
      reference: {
        ...lemaitreLuminet2013,
        quote: "it remained unread or poorly appreciated until 1930",
      },
    },
    {
      year: 1927,
      kind: K.Controversy,
      title: "Una física abominable",
      place: "Bruselas",
      story:
        "Camina por un parque con *Albert Einstein*. Einstein aprueba las cuentas, pero dice que, " +
        "físicamente, la idea le parece *completamente abominable*.",
      reference: {
        ...lemaitreLuminet2013,
        quote:
          "physical point of view that appeared completely abominable to him",
      },
    },
    {
      year: 1931,
      kind: K.Published,
      title: "Traducido por él mismo",
      place: "Londres",
      story:
        "Le recuerda a Eddington su trabajo, y Eddington *lo promueve*. Georges lo traduce él mismo " +
        "y decide dejar afuera su cálculo de la expansión.",
      reference: {
        ...lemaitreLuminet2014,
        quote: "Lemaître himself translated his article",
      },
    },
    {
      year: 1931,
      kind: K.Published,
      title: "Un único cuanto",
      place: "Londres",
      story:
        "Eddington dice que la idea de un comienzo le repugna. Georges responde que toda la energía " +
        "pudo estar en *un único cuanto*. Tacha antes de enviarla una frase: Dios está *esencialmente " +
        "oculto*.",
      reference: {
        ...lemaitreLuminet2014,
        quote: "believes also that God is essentially hidden",
      },
    },
    {
      year: 1933,
      kind: K.Work,
      title: "La más bella explicación",
      place: "Pasadena",
      story:
        "Einstein desconfía de la idea porque le recuerda demasiado *la creación*. Aun así, después de " +
        "oírlo, dice que es la explicación de la creación *más bella* que escuchó, quizás con algo de " +
        "ironía.",
      reference: {
        ...lemaitreLambert,
        quote: "most beautiful and satisfactory explanation of creation",
      },
    },
    {
      year: 1952,
      kind: K.Controversy,
      title: "Dos caminos ante el papa",
      place: "Roma",
      story:
        "El papa había hablado como si la ciencia confirmara la creación. Georges distingue siempre " +
        "el *comienzo natural* de la creación teológica, e interviene ante el papa. Su siguiente discurso " +
        "*no repite* esa idea.",
      reference: {
        ...lemaitreGionti,
        quote: "a position which he did not repeat later",
      },
    },
    {
      year: 1958,
      kind: K.Work,
      title: "Una máquina que calcula",
      place: "Lovaina",
      story:
        "Trae la primera *computadora electrónica* de su universidad y la programa él mismo. Los " +
        "cálculos numéricos lo atrapan *hasta el final*.",
      reference: {
        ...lemaitreArchives,
        quote:
          "Lemaître introduisit et programma le premier ordinateur de l'UCL",
      },
    },
    {
      year: 1960,
      kind: K.Work,
      title: "Al frente de la Academia",
      place: "Ciudad del Vaticano",
      story:
        "Lo nombran *presidente de la Academia Pontificia de las Ciencias*. Defiende los *dos " +
        "caminos* hacia la verdad, el de la ciencia y el de la Revelación.",
      reference: {
        ...lemaitreArchives,
        quote:
          "Devenu Président de l'Académie Pontificale des Sciences en 1960",
      },
    },
    {
      year: 1966,
      kind: K.Died,
      title: "Una historia para el universo",
      place: "Lovaina",
      story:
        "Gravemente enfermo, su sucesor *Odon Godart* le cuenta que se detectó la *radiación de " +
        "fondo* del universo, y él le agradece la noticia. Hoy la ley de la expansión lleva su nombre, y " +
        "como dicen sus archivos, Lemaître *le dio una historia al universo*.",
      reference: {
        ...lemaitreLuminet2014,
        quote:
          "his assistant informed him about the discovery of the fossil radiation",
      },
    },
  ],
  gallery: {
    "1911-studied": [
      {
        src: `${UPLOAD}thumb/f/f8/Leuven_Sint-Pieterskerk_briefkaart.jpg/1280px-Leuven_Sint-Pieterskerk_briefkaart.jpg`,
        alt: "Postal de una gran iglesia gótica con un tranvía en la plaza delante",
        caption:
          "La iglesia de San Pedro de Lovaina en una postal de entre 1912 y 1914.",
        credit: PD,
        source: `${FILE}Leuven_Sint-Pieterskerk_briefkaart.jpg`,
      },
    ],
  },
  epilogue: {
    denomination: {
      label: "Católico (sacerdote)",
      reference: {
        title:
          "Archives Georges Lemaître / IRMP, «Qui était Georges Lemaître ?», UCLouvain",
        url:
          "https://uclouvain.be/system/files/uclouvain_assetmanager/groups/cms-editors-irmp/" +
          "Qui%20e%CC%81tait%20Georges%20Lemaitre.pdf",
        quote: "Tout en étant un prêtre profondément attaché à sa foi",
      },
    },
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
      translation: NVI,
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
      {
        text:
          "En 1927 propuso, con las ecuaciones de Einstein, que el universo se expande, y dedujo que las " +
          "galaxias se alejan a una velocidad proporcional a su distancia, dos años antes que Hubble.",
        reference: {
          ...lemaitreArchives,
          quote: "est proportionnelle à leur éloignement",
        },
      },
      {
        text:
          "En una carta a Nature (1931) propuso que el mundo tuvo un comienzo en el que toda su energía estaba " +
          "concentrada en «unos pocos cuantos o incluso un único cuanto» (traducción propia).",
        reference: {
          ...lemaitreNature,
          quote: "packed in a few or even in a unique quantum",
        },
      },
      {
        text:
          "A diferencia de Einstein, defendió la constante cosmológica y le buscó un origen cuántico, algo que " +
          "anticipa la actual «energía oscura».",
        reference: {
          ...lemaitreLuminet2014,
          quote:
            "including the acceleration of the expansion due to a repulsive dark energy",
        },
      },
      {
        text:
          "En 2018 la Unión Astronómica Internacional recomendó llamar a la ley de expansión «ley de " +
          "Hubble–Lemaître» en su honor.",
        reference: {
          ...lemaitreMitton,
          quote: "renamed the Hubble law as the Hubble-Lemaitre law",
        },
      },
    ],
    faith: [
      {
        text:
          "Fue sacerdote católico de la archidiócesis de Malinas, ordenado en 1923, y miembro de una " +
          "fraternidad sacerdotal, «Les Amis de Jésus», cuyos miembros hacían votos religiosos.",
        reference: {
          ...lemaitreArchives,
          quote: "il était membre d'une fraternité sacerdotale",
        },
      },
      {
        text:
          "Le gustaba recordar que hay «dos caminos» hacia la verdad, el de la ciencia y el de la Revelación, " +
          "y defendió la autonomía de ambos.",
        reference: {
          ...lemaitreArchives,
          quote: "celui de la science et celui de la Révélation",
        },
      },
      {
        text:
          "En el borrador de su carta de 1931 escribió, y luego tachó, que quien cree en un ser supremo cree " +
          "también que «Dios está esencialmente oculto» (traducción propia).",
        reference: {
          ...lemaitreLuminet2014,
          quote: "believes also that God is essentially hidden",
        },
      },
    ],
    controversies: [
      {
        title: "Pío XII y el comienzo del universo",
        summary:
          "En 1951 Pío XII dijo que la ciencia parecía haber presenciado el «Fiat lux» inicial, aunque aclaró que " +
          "eso no era una prueba absoluta de la creación. Según los archivos de Lemaître, él intervino con éxito " +
          "para que el papa dejara de vincular ambas cosas; un historiador del Observatorio Vaticano señala que " +
          "no se conoce el contenido de esa conversación.",
        references: [
          {
            ...piusXii1951,
            quote: "sia riuscita a farsi testimone di quel primordiale",
          },
          {
            ...lemaitreArchives,
            quote: "il intervint d'ailleurs, avec succès, auprès de Pie XII",
          },
          {
            ...lemaitreGionti,
            quote:
              "we do not know the content of the conversation between the pope and Lemaître",
          },
        ],
      },
      {
        title: "¿Le robó Hubble el descubrimiento?",
        summary:
          "La traducción inglesa de su artículo de 1927 omitió su cálculo de la velocidad de expansión. Mitton " +
          "señala que la tradujo el propio Lemaître y que la Royal Astronomical Society pidió solo una " +
          "parte del texto. La acusación de plagio contra Hubble no tiene apoyo.",
        references: [
          {
            ...lemaitreMitton,
            quote: "the translation should be of paragraphs 1–72",
          },
          {
            ...lemaitreShaviv,
            quote: "plagiarized by Hubble, is not founded",
          },
        ],
      },
    ],
  },
};
